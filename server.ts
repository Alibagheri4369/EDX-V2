import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import { z } from 'zod';
import {
  calculateProjectEstimate,
  DEFAULT_PRICING_CONFIG,
} from './src/utils/pricingEngine';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Bounded in-memory rate limiter with periodic pruning to prevent unbounded growth
const MAX_RATE_BUCKETS = 5000;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim().slice(0, 64);
  }
  if (Array.isArray(forwarded) && forwarded.length > 0) {
    return String(forwarded[0]).split(',')[0].trim().slice(0, 64);
  }
  return String(req.socket.remoteAddress || 'local').slice(0, 64);
}

function pruneExpiredBuckets(now: number): void {
  if (rateBuckets.size < MAX_RATE_BUCKETS) return;
  for (const [key, val] of rateBuckets.entries()) {
    if (now > val.resetAt) {
      rateBuckets.delete(key);
    }
  }
  if (rateBuckets.size >= MAX_RATE_BUCKETS) {
    const oldestKey = rateBuckets.keys().next().value;
    if (oldestKey) rateBuckets.delete(oldestKey);
  }
}

function checkRateLimit(ip: string, limitPerMin = 20): boolean {
  const now = Date.now();
  pruneExpiredBuckets(now);
  const entry = rateBuckets.get(ip);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (entry.count >= limitPerMin) return false;
  entry.count += 1;
  return true;
}

// Server-authoritative Toman pricing calculation schema (never trusts client-supplied price overrides)
const pricingCalcSchema = z.object({
  projectType: z.string().min(1).max(64),
  devMethod: z.string().min(1).max(64),
  designLevel: z.string().min(1).max(64),
  pageCount: z.number().finite().min(1).max(500),
  languagesCount: z.number().finite().min(1).max(20),
  selectedFeatureIds: z.array(z.string().max(64)).max(80),
  discountCode: z.string().max(40).optional(),
});

const advisorSchema = z.object({
  message: z.string().min(2).max(1500),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        text: z.string().max(1500),
      })
    )
    .max(10)
    .optional(),
});

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '128kb' }));

  // Hardened security headers (omit X-Frame-Options because AI Studio preview runs in an iframe)
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
    next();
  });

  // Service availability status (never returns secret values)
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      services: {
        aiAdvisorConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
        emailConfigured: Boolean(process.env.RESEND_API_KEY?.trim()),
      },
    });
  });

  // Server-authoritative Toman pricing calculation endpoint
  app.post('/api/pricing/calculate', (req: Request, res: Response) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(`calc:${ip}`, 60)) {
      res.status(429).json({
        error: 'تعداد درخواست‌های محاسبه زیاد است. لطفاً چند لحظه دیگر دوباره تلاش کنید.',
      });
      return;
    }

    const parsed = pricingCalcSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'اطلاعات ورودی محاسبه‌گر معتبر نیست.' });
      return;
    }

    const result = calculateProjectEstimate(
      { ...parsed.data, currency: 'TOMAN' },
      DEFAULT_PRICING_CONFIG
    );
    res.json({
      ...result,
      serverBaseline: true,
    });
  });

  // Server-side EDX AI Advisor powered by Gemini Interactions API (Persian-only)
  app.post('/api/ai-advisor', async (req: Request, res: Response) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(`ai:${ip}`, 15)) {
      res.status(429).json({
        error: 'تعداد پیام‌های ارسالی زیاد است. لطفاً کمی بعد دوباره پیام دهید.',
      });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({
        configured: false,
        error: 'سرویس مشاور هوشمند در این محیط به کلید API متصل نیست. می‌توانید از فرم مشاوره تماس استفاده کنید.',
      });
      return;
    }

    const parsed = advisorSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'لطفاً پیامی بین ۲ تا ۱۵۰۰ کاراکتر بنویسید.',
      });
      return;
    }

    const { message, history = [] } = parsed.data;

    const systemInstruction = `شما مشاور اولیه تیم EDX هستید (Engineering. Development. Experience.).
همیشه به فارسی ساده، حرفه‌ای، صادقانه و محترمانه پاسخ دهید.
اصول مهم:
- خدمات EDX را دقیق معرفی کنید: طراحی سایت اختصاصی و شرکتی، فروشگاه اینترنتی، وب‌اپلیکیشن، CRM و CMS اختصاصی، PWA، هوش مصنوعی و اتوماسیون امن سمت سرور (ربات تلگرام و n8n)، سئو فنی/GEO/SXO، زیرساخت ابری و هویت بصری.
- هرگز قیمت قطعی یا الزام‌آور اعلام نکنید؛ توضیح دهید محاسبه‌گر هزینه (/pricing) فقط بازه برآورد اولیه به تومان می‌دهد و پیشنهاد نهایی پس از بررسی فنی انسانی ارائه می‌شود.
- هیچ‌گاه ادعای تضمینی (مثل رتبه یک گوگل یا امنیت صددرصد) مطرح نکنید.
- محصولات نرم‌افزاری EDX (سایت‌ساز، ایجنت‌ساز، سوییت کسب‌وکار) همگی «به‌زودی» هستند و هنوز قابل خرید نیستند.
- راه‌های ارتباطی رسمی عمومی: ایمیل edxwebteam@gmail.com، اینستاگرام @edx_web، تلگرام @edx_web و واتساپ @edx_webdev.
- پاسخ‌ها کوتاه، کاربردی و حداکثر در حدود ۱۵۰ کلمه باشد و در پایان کاربر را به محاسبه‌گر هزینه یا فرم مشاوره راهنمایی کنید.`;

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

      const conversationContext = history
        .slice(-6)
        .map((turn) => `${turn.role === 'user' ? 'کاربر' : 'مشاور'}: ${turn.text}`)
        .join('\n');

      const promptInput = conversationContext
        ? `${conversationContext}\nکاربر: ${message}`
        : message;

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: promptInput,
        system_instruction: systemInstruction,
        generation_config: { thinking_level: 'low' },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({ error: 'پاسخی از سرویس هوشمند دریافت نشد.' });
        return;
      }

      res.json({ configured: true, reply });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'AI Advisor request failed.';
      console.error('AI Advisor error:', msg);
      res.status(502).json({
        configured: true,
        error: 'ارتباط با مشاور هوشمند در حال حاضر برقرار نشد. لطفاً از فرم مشاوره تماس استفاده کنید.',
      });
    }
  });

  // Frontend middleware / static serving
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { dotfiles: 'ignore' }));
    app.use((req, res, next) => {
      if (req.path.startsWith('/api/')) return next();
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`EDX V2 server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
