import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  RiArrowLeftUpLine,
  RiCalculatorLine,
  RiChatSmile3Fill,
  RiCloseLine,
  RiSendPlane2Fill,
  RiSparkling2Fill,
} from 'react-icons/ri';

interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

const STARTERS = [
  'برای کسب‌وکار من طراحی سایت شرکتی بهتر است یا سامانه CRM؟',
  'سایت کلینیک پزشکی و نوبت‌دهی آنلاین چطور کار می‌کند؟',
  'فروشگاه اینترنتی اختصاصی حدوداً چقدر هزینه و زمان می‌برد؟',
];

export const AiAdvisorWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<ChatTurn[]>([
    {
      role: 'assistant',
      text: 'سلام! خوش آمدید. من راهنمای اولیه استودیو EDX هستم؛ بفرمایید چه نوع وب‌سایت، فروشگاه یا سیستمی مدنظرتان است تا مسیر مناسب و حدود هزینه را بررسی کنیم.',
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history, open, loading]);

  const sendMessage = async (textOverride?: string) => {
    const clean = (textOverride ?? input).trim();
    if (clean.length < 2 || loading) return;

    const nextHistory: ChatTurn[] = [...history, { role: 'user', text: clean }];
    setHistory(nextHistory);
    if (!textOverride) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: clean,
          history: nextHistory.slice(-6),
        }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };
      const reply =
        data.reply ||
        data.error ||
        'در حال حاضر پاسخ‌گویی برخط آماده نیست. می‌توانید نیاز پروژه را از فرم مشاوره تماس ثبت کنید.';
      setHistory((prev) => [...prev, { role: 'assistant', text: reply }]);
    } catch {
      setHistory((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'ارتباط با سرور موقتاً برقرار نشد. می‌توانید از صفحه تخمین هزینه یا فرم مشاوره رایگان استفاده کنید.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 start-5 z-40 flex flex-col items-start">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.35, y: 28, rotate: -2, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.45, y: 22, rotate: -1, filter: 'blur(6px)' }}
            transition={{ type: 'spring', stiffness: 380, damping: 25, mass: 0.72 }}
            style={{ transformOrigin: 'bottom left' }}
            className="mb-3.5 w-[min(380px,calc(100vw-2.25rem))] rounded-3xl border border-[#18212A]/15 bg-white shadow-[0_28px_70px_-18px_rgba(16,32,46,0.32)] overflow-hidden flex flex-col"
            role="dialog"
            aria-label="گفت‌وگو با مشاور هوشمند EDX"
          >
            {/* Refined Deep Slate-Teal Header */}
            <div className="px-4 py-3.5 bg-gradient-to-l from-[#13222E] via-[#172A38] to-[#1D3546] text-[#F6F8FA] flex items-center justify-between gap-3 border-b border-[#2DD4BF]/25">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-[#5EEAD4] to-[#0F5E72] text-[#0E1821] shadow-xs shrink-0">
                  <RiSparkling2Fill className="h-4.5 w-4.5" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-extrabold truncate">مشاوره سریع پروژه · EDX</div>
                  <div className="text-[11px] text-[#CBD5E1]/85 truncate">
                    راهنمای انتخاب مسیر، امکانات و حدود هزینه
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="بستن مشاور هوشمند"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
              >
                <RiCloseLine className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Messages */}
            <div className="p-4 space-y-3 max-h-[330px] overflow-y-auto bg-[#F6F8FA]">
              {history.map((turn, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex ${turn.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-6 ${
                      turn.role === 'user'
                        ? 'bg-[#0F5E72] text-white rounded-es-sm shadow-xs'
                        : 'bg-white border border-[#18212A]/10 text-[#18212A] rounded-ee-sm shadow-2xs'
                    }`}
                  >
                    {turn.text}
                  </div>
                </motion.div>
              ))}
              {loading && (
                <div className="text-[11px] text-[#0F5E72] font-semibold px-1">
                  در حال آماده‌سازی پاسخ...
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Starter Prompts */}
            {history.length <= 2 && (
              <div className="px-4 py-2.5 bg-white border-t border-[#18212A]/[0.08] flex flex-wrap gap-1.5">
                {STARTERS.map((q, idx) => (
                  <motion.button
                    key={q}
                    type="button"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + idx * 0.05 }}
                    onClick={() => void sendMessage(q)}
                    className="text-start text-[11px] px-2.5 py-1.5 rounded-xl border border-[#18212A]/12 bg-[#F6F8FA] hover:border-[#0F5E72]/50 hover:bg-[#ECF5F8] text-[#18212A] transition-colors cursor-pointer"
                  >
                    {q}
                  </motion.button>
                ))}
              </div>
            )}

            {/* Quick Handoff Strip */}
            <div className="px-4 py-2 bg-[#ECF1F5] border-t border-[#18212A]/[0.08] flex items-center justify-between text-[11px]">
              <Link
                to="/pricing"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1 font-bold text-[#0F5E72] hover:text-[#18212A]"
              >
                <RiCalculatorLine className="h-3.5 w-3.5" />
                <span>هزینه تقریبی پروژه</span>
              </Link>
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1 font-bold text-[#18212A] hover:text-[#0F5E72]"
              >
                <span>گفت‌وگو با کارشناس</span>
                <RiArrowLeftUpLine className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage();
              }}
              className="p-3 bg-white border-t border-[#18212A]/10 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="نیاز پروژه را کوتاه بنویسید..."
                className="flex-1 min-w-0 min-h-[40px] px-3.5 rounded-xl border border-[#18212A]/14 bg-[#F6F8FA] text-xs text-[#18212A] placeholder:text-[#64717D] focus:outline-none focus:border-[#0F5E72]"
              />
              <button
                type="submit"
                disabled={loading || input.trim().length < 2}
                aria-label="ارسال سوال"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#FFD43B] to-[#E6A200] text-[#18212A] hover:brightness-105 disabled:opacity-45 cursor-pointer shrink-0 shadow-xs"
              >
                <RiSendPlane2Fill className="h-4 w-4 rotate-180" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pure Icon-Only Floating Trigger (No Hover Text, Refined Open Morph Animation) */}
      <div className="relative flex items-center">
        <motion.button
          type="button"
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.9 }}
          animate={{ rotate: open ? 90 : 0 }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'بستن راهنمای پروژه EDX' : 'مشاوره آنلاین پروژه EDX'}
          className={`relative inline-flex h-[54px] w-[54px] items-center justify-center rounded-2xl border transition-colors duration-300 cursor-pointer overflow-hidden ${
            open
              ? 'bg-gradient-to-br from-[#FFD43B] via-[#F2B200] to-[#E09B00] border-[#FFF3B0]/80 text-[#18212A] shadow-[0_18px_40px_-8px_rgba(225,165,0,0.48)]'
              : 'bg-gradient-to-br from-[#172834] via-[#111D26] to-[#0C161D] border-[#2DD4BF]/40 text-[#5EEAD4] shadow-[0_16px_38px_-10px_rgba(12,24,34,0.52)] hover:border-[#2DD4BF]/80'
          }`}
        >
          {/* Expanding Ring Burst on Open */}
          {open && (
            <motion.span
              key="open-burst"
              initial={{ scale: 0.4, opacity: 0.85 }}
              animate={{ scale: 1.65, opacity: 0 }}
              transition={{ duration: 0.48, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-[#18212A]/35"
              aria-hidden="true"
            />
          )}

          {/* Crisp Subtle Inner Rim */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-[3px] rounded-[13px] border transition-colors duration-300 ${
              open ? 'border-[#18212A]/15' : 'border-[#2DD4BF]/25'
            }`}
          />

          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.span
                key="close"
                initial={{ rotate: -135, opacity: 0, scale: 0.45 }}
                animate={{ rotate: -90, opacity: 1, scale: 1 }}
                exit={{ rotate: 45, opacity: 0, scale: 0.45 }}
                transition={{ type: 'spring', stiffness: 460, damping: 24 }}
                className="relative z-10 inline-flex items-center justify-center"
              >
                <RiCloseLine className="h-6 w-6" />
              </motion.span>
            ) : (
              <motion.span
                key="open"
                initial={{ rotate: 35, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: -45, opacity: 0, scale: 0.45 }}
                transition={{ type: 'spring', stiffness: 460, damping: 24 }}
                className="relative z-10 inline-flex items-center justify-center"
              >
                <RiChatSmile3Fill className="h-6 w-6" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  );
};
