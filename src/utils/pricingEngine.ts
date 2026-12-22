export type CurrencyCode = 'TOMAN' | 'USD' | 'EUR';
export type LocaleCode = 'fa' | 'en' | 'de';

export interface CurrencyRates {
  /** Base unit is 1,000,000 TOMAN (1M Toman). These are admin-configurable estimates, never hardcoded live FX guarantees. */
  usdPerMillionToman: number;
  eurPerMillionToman: number;
}

export interface PricingOption {
  id: string;
  step:
    | 'project_type'
    | 'dev_method'
    | 'design_level'
    | 'ui_ux'
    | 'cms'
    | 'functional'
    | 'ecommerce'
    | 'crm_erp'
    | 'ai_automation'
    | 'seo_perf'
    | 'infrastructure'
    | 'pwa_mobile'
    | 'maintenance';
  labelFa: string;
  labelEn: string;
  labelDe: string;
  /** Price in TOMAN (base currency). */
  priceToman: number;
  weeksDelta: number;
  multiplier?: number;
  active: boolean;
  requiresExpertReview?: boolean;
  descriptionFa?: string;
  descriptionEn?: string;
  descriptionDe?: string;
}

export interface DiscountRule {
  code: string;
  percent: number;
  active: boolean;
}

export interface PricingConfigData {
  currencyRates: CurrencyRates;
  pricePerExtraPageToman: number;
  includedBasePages: number;
  pricePerExtraLanguagePercent: number;
  options: PricingOption[];
  discountCodes: DiscountRule[];
}

export interface PricingCalculationInput {
  projectType: string;
  devMethod: string;
  designLevel: string;
  pageCount: number;
  languagesCount: number;
  selectedFeatureIds: string[];
  currency: CurrencyCode;
  discountCode?: string;
}

export interface PricingBreakdownItem {
  id: string;
  labelFa: string;
  labelEn: string;
  labelDe: string;
  amount: number;
}

export interface PricingCalculationResult {
  currency: CurrencyCode;
  baseAmount: number;
  pagesCost: number;
  languagesCost: number;
  featuresTotal: number;
  discountAmount: number;
  subtotal: number;
  estimatedMin: number;
  estimatedMax: number;
  estimatedWeeksMin: number;
  estimatedWeeksMax: number;
  discountApplied: string | null;
  requiresExpertReview: boolean;
  breakdown: PricingBreakdownItem[];
}

export const DEFAULT_PRICING_CONFIG: PricingConfigData = {
  currencyRates: {
    // Admin-configurable default reference rates (update in Admin -> Pricing CMS).
    usdPerMillionToman: 12,
    eurPerMillionToman: 11,
  },
  pricePerExtraPageToman: 2_500_000,
  includedBasePages: 5,
  pricePerExtraLanguagePercent: 22,
  discountCodes: [
    { code: 'EDXWELCOME', percent: 5, active: true },
  ],
  options: [
    // Step 1: Project Type (Covering All EDX Core & Specialized Services)
    { id: 'pt-corporate', step: 'project_type', labelFa: 'وب‌سایت شرکتی و رسمی', labelEn: 'Corporate Website', labelDe: 'Unternehmenswebsite', priceToman: 28_000_000, weeksDelta: 3, active: true },
    { id: 'pt-ecommerce', step: 'project_type', labelFa: 'فروشگاه اینترنتی اختصاصی', labelEn: 'E-Commerce Store', labelDe: 'E-Commerce-Shop', priceToman: 48_000_000, weeksDelta: 5, active: true },
    { id: 'pt-medical', step: 'project_type', labelFa: 'طراحی سایت پزشکی و کلینیک', labelEn: 'Medical & Clinic Website', labelDe: 'Arzt- & Klinikwebsite', priceToman: 31_000_000, weeksDelta: 3.5, active: true },
    { id: 'pt-realestate', step: 'project_type', labelFa: 'طراحی سایت املاک و مسکن', labelEn: 'Real Estate Portal', labelDe: 'Immobilienportal', priceToman: 34_000_000, weeksDelta: 4, active: true },
    { id: 'pt-legal', step: 'project_type', labelFa: 'طراحی سایت وکالت و حقوقی', labelEn: 'Legal & Law Firm Website', labelDe: 'Kanzlei-Website', priceToman: 25_000_000, weeksDelta: 3, active: true },
    { id: 'pt-tourism', step: 'project_type', labelFa: 'طراحی سایت گردشگری و تور', labelEn: 'Tourism & Travel Website', labelDe: 'Tourismus- & Reisewebsite', priceToman: 36_000_000, weeksDelta: 4, active: true },
    { id: 'pt-construction', step: 'project_type', labelFa: 'طراحی سایت ساختمانی و معماری', labelEn: 'Construction & Architecture', labelDe: 'Bau- & Architekturwebsite', priceToman: 29_000_000, weeksDelta: 3, active: true },
    { id: 'pt-personal', step: 'project_type', labelFa: 'طراحی سایت شخصی و رزومه', labelEn: 'Personal Brand Website', labelDe: 'Persönliche Website', priceToman: 18_000_000, weeksDelta: 2, active: true },
    { id: 'pt-wordpress', step: 'project_type', labelFa: 'سایت وردپرس و پشتیبانی', labelEn: 'WordPress & Maintenance', labelDe: 'WordPress & Pflege', priceToman: 20_000_000, weeksDelta: 2, active: true },
    { id: 'pt-service', step: 'project_type', labelFa: 'وب‌سایت خدماتی', labelEn: 'Service Website', labelDe: 'Dienstleistungswebsite', priceToman: 24_000_000, weeksDelta: 3, active: true },
    { id: 'pt-landing', step: 'project_type', labelFa: 'لندینگ پیج اختصاصی', labelEn: 'Landing Page', labelDe: 'Landingpage', priceToman: 14_000_000, weeksDelta: 1, active: true },
    { id: 'pt-portfolio', step: 'project_type', labelFa: 'وب‌سایت نمونه‌کار', labelEn: 'Portfolio Website', labelDe: 'Portfolio-Website', priceToman: 20_000_000, weeksDelta: 2, active: true },
    { id: 'pt-webapp', step: 'project_type', labelFa: 'وب‌اپلیکیشن اختصاصی', labelEn: 'Web Application', labelDe: 'Webanwendung', priceToman: 85_000_000, weeksDelta: 8, active: true, requiresExpertReview: true },
    { id: 'pt-crm', step: 'project_type', labelFa: 'سیستم CRM اختصاصی', labelEn: 'Custom CRM', labelDe: 'Individuelles CRM', priceToman: 95_000_000, weeksDelta: 9, active: true, requiresExpertReview: true },
    { id: 'pt-cms', step: 'project_type', labelFa: 'پلتفرم CMS اختصاصی', labelEn: 'Custom CMS', labelDe: 'Individuelles CMS', priceToman: 65_000_000, weeksDelta: 6, active: true },
    { id: 'pt-booking', step: 'project_type', labelFa: 'سامانه رزرواسیون', labelEn: 'Booking System', labelDe: 'Buchungssystem', priceToman: 55_000_000, weeksDelta: 5, active: true },
    { id: 'pt-pwa', step: 'project_type', labelFa: 'اپلیکیشن وب پیشرونده (PWA)', labelEn: 'Progressive Web App', labelDe: 'Progressive Web App', priceToman: 45_000_000, weeksDelta: 4, active: true },
    { id: 'pt-ai', step: 'project_type', labelFa: 'هوش مصنوعی و اتوماسیون n8n', labelEn: 'AI & Workflow Automation', labelDe: 'KI & Automatisierung', priceToman: 35_000_000, weeksDelta: 3, active: true },
    { id: 'pt-seo', step: 'project_type', labelFa: 'سئو فنی، محتوا و مشاوره سئو', labelEn: 'SEO & Growth Strategy', labelDe: 'SEO & Wachstum', priceToman: 19_000_000, weeksDelta: 2, active: true },
    { id: 'pt-google-ads', step: 'project_type', labelFa: 'کمپین تبلیغاتی گوگل ادز', labelEn: 'Google Ads Campaign', labelDe: 'Google Ads Kampagne', priceToman: 14_000_000, weeksDelta: 1, active: true },
    { id: 'pt-devops', step: 'project_type', labelFa: 'زیرساخت ابری، سرور و DevOps', labelEn: 'Cloud & DevOps Infrastructure', labelDe: 'Cloud & DevOps', priceToman: 28_000_000, weeksDelta: 2, active: true },
    { id: 'pt-branding', step: 'project_type', labelFa: 'هویت بصری و طراحی UI/UX', labelEn: 'Visual Branding & UI/UX', labelDe: 'Branding & UI/UX', priceToman: 22_000_000, weeksDelta: 2, active: true },
    { id: 'pt-custom', step: 'project_type', labelFa: 'پلتفرم سازمانی سفارشی', labelEn: 'Custom Platform', labelDe: 'Individuelle Plattform', priceToman: 120_000_000, weeksDelta: 12, active: true, requiresExpertReview: true },

    // Step 2: Development Method
    { id: 'dm-template', step: 'dev_method', labelFa: 'قالب آماده بهینه‌شده', labelEn: 'Optimized Template', labelDe: 'Optimiertes Template', priceToman: 0, multiplier: 0.75, weeksDelta: 0, active: true },
    { id: 'dm-customized', step: 'dev_method', labelFa: 'قالب شخصی‌سازی‌شده', labelEn: 'Customized Template', labelDe: 'Angepasstes Template', priceToman: 0, multiplier: 1.0, weeksDelta: 1, active: true },
    { id: 'dm-semi', step: 'dev_method', labelFa: 'طراحی نیمه‌اختصاصی', labelEn: 'Semi-Custom Architecture', labelDe: 'Teil-Individuell', priceToman: 0, multiplier: 1.3, weeksDelta: 2, active: true },
    { id: 'dm-full', step: 'dev_method', labelFa: 'توسعه کاملاً اختصاصی', labelEn: 'Fully Custom Engineering', labelDe: 'Vollständig Individuell', priceToman: 0, multiplier: 1.65, weeksDelta: 4, active: true },

    // Step 3: Design Level
    { id: 'dl-basic', step: 'design_level', labelFa: 'پایه و استاندارد', labelEn: 'Basic', labelDe: 'Basis', priceToman: 0, multiplier: 1.0, weeksDelta: 0, active: true },
    { id: 'dl-pro', step: 'design_level', labelFa: 'حرفه‌ای و مدرن', labelEn: 'Professional', labelDe: 'Professionell', priceToman: 10_000_000, multiplier: 1.15, weeksDelta: 1, active: true },
    { id: 'dl-premium', step: 'design_level', labelFa: 'پریمیوم و تعاملی', labelEn: 'Premium Interactive', labelDe: 'Premium Interaktiv', priceToman: 22_000_000, multiplier: 1.3, weeksDelta: 2, active: true },
    { id: 'dl-custom', step: 'design_level', labelFa: 'کاملاً اختصاصی / سه‌بعدی', labelEn: 'Fully Custom / 3D', labelDe: 'Vollständig / 3D', priceToman: 42_000_000, multiplier: 1.45, weeksDelta: 3, active: true, requiresExpertReview: true },

    // Step 6: UI/UX
    { id: 'ux-ui', step: 'ui_ux', labelFa: 'طراحی UI اختصاصی', labelEn: 'Custom UI Design', labelDe: 'Individuelles UI-Design', priceToman: 10_000_000, weeksDelta: 1, active: true },
    { id: 'ux-research', step: 'ui_ux', labelFa: 'تحقیق و طراحی UX', labelEn: 'UX Architecture', labelDe: 'UX-Architektur', priceToman: 8_000_000, weeksDelta: 1, active: true },
    { id: 'ux-wireframe', step: 'ui_ux', labelFa: 'وایرفریم و نقشه کاربر', labelEn: 'Wireframes & Flows', labelDe: 'Wireframes', priceToman: 5_000_000, weeksDelta: 0.5, active: true },
    { id: 'ux-prototype', step: 'ui_ux', labelFa: 'پروتوتایپ تعاملی', labelEn: 'Interactive Prototype', labelDe: 'Interaktiver Prototyp', priceToman: 7_500_000, weeksDelta: 0.5, active: true },
    { id: 'ux-designsystem', step: 'ui_ux', labelFa: 'دیزاین سیستم جامع', labelEn: 'Design System', labelDe: 'Design-System', priceToman: 14_000_000, weeksDelta: 1.5, active: true },

    // Step 7: CMS
    { id: 'cms-none', step: 'cms', labelFa: 'بدون CMS', labelEn: 'No CMS', labelDe: 'Kein CMS', priceToman: 0, weeksDelta: 0, active: true },
    { id: 'cms-basic', step: 'cms', labelFa: 'CMS پایه', labelEn: 'Basic CMS', labelDe: 'Basis-CMS', priceToman: 9_000_000, weeksDelta: 1, active: true },
    { id: 'cms-custom', step: 'cms', labelFa: 'CMS اختصاصی', labelEn: 'Custom CMS', labelDe: 'Individuelles CMS', priceToman: 22_000_000, weeksDelta: 2, active: true },
    { id: 'cms-rbac', step: 'cms', labelFa: 'CMS پیشرفته با نقش‌های کاربری', labelEn: 'Role-Based Enterprise CMS', labelDe: 'RBAC Enterprise-CMS', priceToman: 34_000_000, weeksDelta: 3, active: true },

    // Step 8: Functional Features
    { id: 'fn-contact', step: 'functional', labelFa: 'فرم تماس و درخواست پیشرفته', labelEn: 'Advanced Lead Forms', labelDe: 'Erweiterte Formulare', priceToman: 3_000_000, weeksDelta: 0.2, active: true },
    { id: 'fn-booking', step: 'functional', labelFa: 'رزرو آنلاین و تقویم', labelEn: 'Online Booking & Calendar', labelDe: 'Online-Buchung', priceToman: 12_000_000, weeksDelta: 1, active: true },
    { id: 'fn-auth', step: 'functional', labelFa: 'حساب کاربری و احراز هویت', labelEn: 'User Accounts & Auth', labelDe: 'Benutzerkonten & Auth', priceToman: 10_000_000, weeksDelta: 1, active: true },
    { id: 'fn-dashboard', step: 'functional', labelFa: 'پنل مدیریت و داشبورد تحلیلی', labelEn: 'Admin Dashboard & Analytics', labelDe: 'Admin-Dashboard', priceToman: 18_000_000, weeksDelta: 2, active: true },
    { id: 'fn-search', step: 'functional', labelFa: 'جست‌وجو و فیلتر پیشرفته', labelEn: 'Advanced Search & Filters', labelDe: 'Erweiterte Suche', priceToman: 6_500_000, weeksDelta: 0.5, active: true },
    { id: 'fn-messaging', step: 'functional', labelFa: 'سیستم پیام و اعلان‌ها', labelEn: 'Messaging & Notifications', labelDe: 'Nachrichten & Alerts', priceToman: 9_000_000, weeksDelta: 1, active: true },
    { id: 'fn-api', step: 'functional', labelFa: 'اتصال API خارجی', labelEn: 'External API Integration', labelDe: 'API-Integration', priceToman: 11_000_000, weeksDelta: 1, active: true },
    { id: 'fn-rbac', step: 'functional', labelFa: 'سیستم چندنقشی و مجوزها', labelEn: 'Multi-Role Permissions', labelDe: 'Rollen & Rechte', priceToman: 14_000_000, weeksDelta: 1.5, active: true },

    // Step 9: E-Commerce Features
    { id: 'ec-catalog', step: 'ecommerce', labelFa: 'مدیریت محصولات و تنوع', labelEn: 'Catalog & Variants', labelDe: 'Produktkatalog & Varianten', priceToman: 10_000_000, weeksDelta: 1, active: true },
    { id: 'ec-gateway', step: 'ecommerce', labelFa: 'درگاه پرداخت و فاکتور', labelEn: 'Payment Gateway & Invoices', labelDe: 'Zahlungs-Gateway', priceToman: 9_500_000, weeksDelta: 1, active: true },
    { id: 'ec-discounts', step: 'ecommerce', labelFa: 'کد تخفیف و کمپین', labelEn: 'Discounts & Coupons', labelDe: 'Rabatte & Gutscheine', priceToman: 5_000_000, weeksDelta: 0.5, active: true },
    { id: 'ec-shipping', step: 'ecommerce', labelFa: 'مدیریت ارسال و انبار', labelEn: 'Shipping & Inventory', labelDe: 'Versand & Lager', priceToman: 8_500_000, weeksDelta: 1, active: true },
    { id: 'ec-digital', step: 'ecommerce', labelFa: 'فروش محصولات دانلودی', labelEn: 'Digital Downloads', labelDe: 'Digitale Downloads', priceToman: 6_000_000, weeksDelta: 0.5, active: true },
    { id: 'ec-multicurrency', step: 'ecommerce', labelFa: 'فروش چندارزی بین‌المللی', labelEn: 'Multi-Currency Checkout', labelDe: 'Mehrwährungsfähigkeit', priceToman: 12_000_000, weeksDelta: 1, active: true },

    // Step 10: CRM & ERP
    { id: 'crm-basic', step: 'crm_erp', labelFa: 'CRM پایه (سرنخ و مشتری)', labelEn: 'Basic CRM', labelDe: 'Basis-CRM', priceToman: 22_000_000, weeksDelta: 2, active: true },
    { id: 'crm-custom', step: 'crm_erp', labelFa: 'CRM اختصاصی با Pipeline فروش', labelEn: 'Custom Sales Pipeline CRM', labelDe: 'Individuelles Pipeline-CRM', priceToman: 45_000_000, weeksDelta: 4, active: true, requiresExpertReview: true },
    { id: 'crm-finance', step: 'crm_erp', labelFa: 'ماژول مالی و سودآوری پروژه', labelEn: 'Finance & Profitability Module', labelDe: 'Finanzmodul', priceToman: 26_000_000, weeksDelta: 2, active: true },
    { id: 'crm-workflow', step: 'crm_erp', labelFa: 'گردش کار و گزارش‌های پیشرفته', labelEn: 'Workflows & Executive Reports', labelDe: 'Workflows & Berichte', priceToman: 18_000_000, weeksDelta: 1.5, active: true },

    // Step 11: AI & Automation
    { id: 'ai-chatbot', step: 'ai_automation', labelFa: 'چت‌بات و مشاور هوشمند (AI)', labelEn: 'AI Advisor / Chatbot', labelDe: 'KI-Berater / Chatbot', priceToman: 18_000_000, weeksDelta: 1.5, active: true },
    { id: 'ai-agents', step: 'ai_automation', labelFa: 'اتصال ایجنت‌های هوشمند', labelEn: 'AI Agent Integration', labelDe: 'KI-Agenten-Integration', priceToman: 28_000_000, weeksDelta: 2.5, active: true, requiresExpertReview: true },
    { id: 'ai-n8n', step: 'ai_automation', labelFa: 'اتوماسیون فرآیندها (n8n)', labelEn: 'Workflow Automation (n8n)', labelDe: 'n8n-Automatisierung', priceToman: 16_000_000, weeksDelta: 1.5, active: true },
    { id: 'ai-telegram', step: 'ai_automation', labelFa: 'اتصال ربات تلگرام', labelEn: 'Telegram Bot Integration', labelDe: 'Telegram-Bot', priceToman: 12_000_000, weeksDelta: 1, active: true },

    // Step 12: SEO & Performance
    { id: 'seo-tech', step: 'seo_perf', labelFa: 'سئو فنی و Schema', labelEn: 'Technical SEO & Schema', labelDe: 'Technisches SEO & Schema', priceToman: 9_000_000, weeksDelta: 1, active: true },
    { id: 'seo-cwv', step: 'seo_perf', labelFa: 'بهینه‌سازی سرعت و Core Web Vitals', labelEn: 'Core Web Vitals Tuning', labelDe: 'Performance-Optimierung', priceToman: 7_500_000, weeksDelta: 0.5, active: true },
    { id: 'seo-geo', step: 'seo_perf', labelFa: 'بهینه‌سازی GEO / AEO / SXO', labelEn: 'GEO / AEO / SXO Strategy', labelDe: 'GEO / AEO / SXO', priceToman: 12_000_000, weeksDelta: 1, active: true },

    // Step 13: Infrastructure
    { id: 'inf-shared', step: 'infrastructure', labelFa: 'استقرار روی هاست اشتراکی', labelEn: 'Shared Hosting Setup', labelDe: 'Shared Hosting', priceToman: 2_500_000, weeksDelta: 0, active: true },
    { id: 'inf-vps', step: 'infrastructure', labelFa: 'سرور مجازی (VPS) و SSL', labelEn: 'VPS & SSL Setup', labelDe: 'VPS & SSL', priceToman: 6_500_000, weeksDelta: 0.5, active: true },
    { id: 'inf-cloud', step: 'infrastructure', labelFa: 'زیرساخت ابری، CI/CD و مانیتورینگ', labelEn: 'Cloud, CI/CD & Monitoring', labelDe: 'Cloud & CI/CD', priceToman: 18_000_000, weeksDelta: 1.5, active: true },

    // Step 14: PWA & Mobile
    { id: 'pwa-install', step: 'pwa_mobile', labelFa: 'تبدیل به PWA قابل نصب', labelEn: 'Installable PWA', labelDe: 'Installierbare PWA', priceToman: 11_000_000, weeksDelta: 1, active: true },
    { id: 'pwa-offline', step: 'pwa_mobile', labelFa: 'حالت آفلاین و Push Notification', labelEn: 'Offline & Push Support', labelDe: 'Offline & Push', priceToman: 9_000_000, weeksDelta: 1, active: true },

    // Step 15: Maintenance
    { id: 'mt-none', step: 'maintenance', labelFa: 'بدون پشتیبانی دوره‌ای', labelEn: 'No Retainer', labelDe: 'Ohne Wartungsvertrag', priceToman: 0, weeksDelta: 0, active: true },
    { id: 'mt-basic', step: 'maintenance', labelFa: 'پشتیبانی پایه (۳ ماهه)', labelEn: 'Basic Support (3 mo)', labelDe: 'Basis-Support (3 Mon.)', priceToman: 7_500_000, weeksDelta: 0, active: true },
    { id: 'mt-pro', step: 'maintenance', labelFa: 'پشتیبانی حرفه‌ای (۶ ماهه)', labelEn: 'Professional Support (6 mo)', labelDe: 'Profi-Support (6 Mon.)', priceToman: 14_000_000, weeksDelta: 0, active: true },
    { id: 'mt-growth', step: 'maintenance', labelFa: 'نگهداری و توسعه مستمر (سالیانه)', labelEn: 'Continuous Growth (12 mo)', labelDe: 'Jahresbetreuung', priceToman: 26_000_000, weeksDelta: 0, active: true },
  ],
};

export function convertFromToman(
  amountToman: number,
  currency: CurrencyCode,
  rates: CurrencyRates
): number {
  if (currency === 'TOMAN') {
    return Math.round(amountToman / 100_000) * 100_000;
  }
  const millions = amountToman / 1_000_000;
  if (currency === 'USD') {
    return Math.round((millions * rates.usdPerMillionToman) / 10) * 10;
  }
  return Math.round((millions * rates.eurPerMillionToman) / 10) * 10;
}

export function calculateProjectEstimate(
  input: PricingCalculationInput,
  config: PricingConfigData = DEFAULT_PRICING_CONFIG
): PricingCalculationResult {
  const byId = new Map(config.options.filter((o) => o.active).map((o) => [o.id, o]));
  const projectOpt = byId.get(input.projectType);
  const methodOpt = byId.get(input.devMethod);
  const designOpt = byId.get(input.designLevel);

  const methodMultiplier = methodOpt?.multiplier ?? 1;
  const designMultiplier = designOpt?.multiplier ?? 1;
  const baseToman = projectOpt ? projectOpt.priceToman : 0;
  const designExtraToman = designOpt ? designOpt.priceToman : 0;

  const adjustedBaseToman = Math.round(baseToman * methodMultiplier * designMultiplier + designExtraToman);

  const clampedPages = Math.max(1, Math.min(500, Math.round(input.pageCount || 1)));
  const extraPages = Math.max(0, clampedPages - config.includedBasePages);
  const pagesCostToman = extraPages * config.pricePerExtraPageToman;

  let featuresToman = 0;
  let weeksSum = (projectOpt?.weeksDelta ?? 2) + (methodOpt?.weeksDelta ?? 0) + (designOpt?.weeksDelta ?? 0);
  let requiresExpertReview = Boolean(
    projectOpt?.requiresExpertReview || designOpt?.requiresExpertReview || clampedPages > 40
  );

  const breakdown: PricingBreakdownItem[] = [];
  if (projectOpt) {
    breakdown.push({
      id: projectOpt.id,
      labelFa: projectOpt.labelFa,
      labelEn: projectOpt.labelEn,
      labelDe: projectOpt.labelDe,
      amount: convertFromToman(adjustedBaseToman, input.currency, config.currencyRates),
    });
  }

  if (pagesCostToman > 0) {
    breakdown.push({
      id: 'extra-pages',
      labelFa: `صفحات اضافه (${extraPages} صفحه)`,
      labelEn: `Extra pages (${extraPages})`,
      labelDe: `Zusätzliche Seiten (${extraPages})`,
      amount: convertFromToman(pagesCostToman, input.currency, config.currencyRates),
    });
  }

  const seen = new Set<string>();
  for (const id of input.selectedFeatureIds) {
    if (seen.has(id)) continue;
    seen.add(id);
    const opt = byId.get(id);
    if (!opt || opt.step === 'project_type' || opt.step === 'dev_method' || opt.step === 'design_level') {
      continue;
    }
    featuresToman += opt.priceToman;
    weeksSum += opt.weeksDelta;
    if (opt.requiresExpertReview) requiresExpertReview = true;
    if (opt.priceToman > 0) {
      breakdown.push({
        id: opt.id,
        labelFa: opt.labelFa,
        labelEn: opt.labelEn,
        labelDe: opt.labelDe,
        amount: convertFromToman(opt.priceToman, input.currency, config.currencyRates),
      });
    }
  }

  const clampedLangs = Math.max(1, Math.min(20, Math.round(input.languagesCount || 1)));
  const extraLangs = Math.max(0, clampedLangs - 1);
  const preLangSubtotalToman = adjustedBaseToman + pagesCostToman + featuresToman;
  const languagesCostToman = Math.round(
    preLangSubtotalToman * (extraLangs * (config.pricePerExtraLanguagePercent / 100))
  );

  if (languagesCostToman > 0) {
    breakdown.push({
      id: 'extra-languages',
      labelFa: `چندزبانه (${extraLangs} زبان اضافه)`,
      labelEn: `Multi-language (+${extraLangs})`,
      labelDe: `Mehrsprachigkeit (+${extraLangs})`,
      amount: convertFromToman(languagesCostToman, input.currency, config.currencyRates),
    });
  }

  const subtotalToman = preLangSubtotalToman + languagesCostToman;

  let discountApplied: string | null = null;
  let discountToman = 0;
  if (input.discountCode && input.discountCode.trim()) {
    const normalized = input.discountCode.trim().toUpperCase();
    const rule = config.discountCodes.find((d) => d.active && d.code.toUpperCase() === normalized);
    if (rule && rule.percent > 0 && rule.percent <= 50) {
      discountApplied = rule.code;
      discountToman = Math.round(subtotalToman * (rule.percent / 100));
    }
  }

  const netToman = Math.max(0, subtotalToman - discountToman);
  const estimatedMin = convertFromToman(netToman * 0.9, input.currency, config.currencyRates);
  const estimatedMax = convertFromToman(netToman * 1.15, input.currency, config.currencyRates);

  const estimatedWeeksMin = Math.max(1, Math.floor(weeksSum));
  const estimatedWeeksMax = Math.max(estimatedWeeksMin + 1, Math.ceil(weeksSum * 1.35));

  return {
    currency: input.currency,
    baseAmount: convertFromToman(adjustedBaseToman, input.currency, config.currencyRates),
    pagesCost: convertFromToman(pagesCostToman, input.currency, config.currencyRates),
    languagesCost: convertFromToman(languagesCostToman, input.currency, config.currencyRates),
    featuresTotal: convertFromToman(featuresToman, input.currency, config.currencyRates),
    discountAmount: convertFromToman(discountToman, input.currency, config.currencyRates),
    subtotal: convertFromToman(netToman, input.currency, config.currencyRates),
    estimatedMin,
    estimatedMax,
    estimatedWeeksMin,
    estimatedWeeksMax,
    discountApplied,
    requiresExpertReview,
    breakdown,
  };
}

export function formatToman(amount: number): string {
  const formatted = new Intl.NumberFormat('fa-IR').format(Math.round(amount));
  return `${formatted} تومان`;
}

export function formatCurrency(
  amount: number,
  currency: CurrencyCode,
  _locale: LocaleCode = 'fa'
): string {
  if (currency === 'TOMAN') {
    return formatToman(amount);
  }
  const formatted = new Intl.NumberFormat('en-US').format(Math.round(amount));
  if (currency === 'USD') {
    return `${formatted} دلار آمریکا (ثبت تاریخی USD)`;
  }
  return `${formatted} یورو (ثبت تاریخی EUR)`;
}

export function formatCompactCurrency(amount: number, currency: CurrencyCode): string {
  if (currency === 'TOMAN') {
    return formatToman(amount);
  }
  const formatted = new Intl.NumberFormat('en-US').format(Math.round(amount));
  return currency === 'USD' ? `$${formatted} (USD)` : `€${formatted} (EUR)`;
}

export function generateTrackingCode(prefix = 'EDX'): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `${prefix}-${code}`;
}

export interface PricingAdvisory {
  id: string;
  severity: 'warn' | 'tip';
  messageFa: string;
  messageEn: string;
  messageDe: string;
  actionLabelFa?: string;
  actionLabelEn?: string;
  actionLabelDe?: string;
  removeIds?: string[];
  addIds?: string[];
}

/**
 * Pure helper detecting overlapping selections or sensible missing modules
 * so estimates stay logically grounded without blocking user exploration.
 */
export function getPricingAdvisories(input: Pick<PricingCalculationInput, 'projectType' | 'selectedFeatureIds'>): PricingAdvisory[] {
  const selected = new Set(input.selectedFeatureIds);
  const advisories: PricingAdvisory[] = [];

  if (input.projectType === 'pt-crm' && (selected.has('crm-basic') || selected.has('crm-custom'))) {
    const dupes = ['crm-basic', 'crm-custom'].filter((id) => selected.has(id));
    advisories.push({
      id: 'dup-crm',
      severity: 'warn',
      messageFa: 'نوع پروژه شما «سیستم CRM اختصاصی» است؛ افزودن ماژول CRM جداگانه ممکن است باعث هم‌پوشانی هزینه شود.',
      messageEn: 'Your base project is already a Custom CRM; adding a separate CRM module may double-count scope.',
      messageDe: 'Ihr Projekttyp ist bereits ein individuelles CRM; ein zusätzliches CRM-Modul könnte doppelt gezählt werden.',
      actionLabelFa: 'حذف ماژول تکراری',
      actionLabelEn: 'Remove duplicate',
      actionLabelDe: 'Duplikat entfernen',
      removeIds: dupes,
    });
  }

  if (input.projectType === 'pt-cms' && selected.has('cms-none')) {
    advisories.push({
      id: 'conflict-cms',
      severity: 'warn',
      messageFa: 'نوع پروژه «پلتفرم CMS اختصاصی» انتخاب شده اما در گام CMS گزینه «بدون CMS» فعال است.',
      messageEn: 'You selected a Custom CMS project while the CMS option is set to "No CMS".',
      messageDe: 'Sie haben ein individuelles CMS gewählt, aber die Option steht auf "Kein CMS".',
      actionLabelFa: 'تنظیم روی CMS اختصاصی',
      actionLabelEn: 'Switch to Custom CMS',
      actionLabelDe: 'Auf Individuelles CMS setzen',
      removeIds: ['cms-none'],
      addIds: ['cms-custom'],
    });
  }

  if (input.projectType === 'pt-ecommerce' && !selected.has('ec-gateway')) {
    advisories.push({
      id: 'tip-ec-gateway',
      severity: 'tip',
      messageFa: 'برای فروشگاه اینترنتی معمولاً اتصال درگاه پرداخت و فاکتور خودکار پیشنهاد می‌شود.',
      messageEn: 'Most e-commerce builds require a payment gateway and invoice integration.',
      messageDe: 'Für Online-Shops wird üblicherweise ein Zahlungs-Gateway empfohlen.',
      actionLabelFa: 'افزودن درگاه پرداخت',
      actionLabelEn: 'Add Payment Gateway',
      actionLabelDe: 'Zahlungs-Gateway hinzufügen',
      addIds: ['ec-gateway'],
    });
  }

  if (input.projectType === 'pt-landing' && (selected.has('ec-shipping') || selected.has('crm-custom'))) {
    const heavy = ['ec-shipping', 'crm-custom'].filter((id) => selected.has(id));
    advisories.push({
      id: 'warn-landing-heavy',
      severity: 'warn',
      messageFa: 'ماژول‌های سنگین فروشگاهی یا CRM سازمانی معمولاً فراتر از محدوده یک لندینگ پیج هستند.',
      messageEn: 'Heavy shipping or enterprise CRM modules usually exceed a single landing page scope.',
      messageDe: 'Umfangreiche Versand- oder CRM-Module gehen meist über eine Landingpage hinaus.',
      actionLabelFa: 'حذف ماژول‌های اضافی',
      actionLabelEn: 'Trim extra modules',
      actionLabelDe: 'Module entfernen',
      removeIds: heavy,
    });
  }

  if (input.projectType === 'pt-medical' && !selected.has('fn-booking')) {
    advisories.push({
      id: 'tip-medical-booking',
      severity: 'tip',
      messageFa: 'برای سایت پزشکی و کلینیک، معمولاً سیستم نوبت‌دهی آنلاین و تقویم پزشک بیشترین صرفه‌جویی را ایجاد می‌کند.',
      messageEn: 'Clinic websites typically benefit most from online appointment booking.',
      messageDe: 'Für Arzt- und Klinikwebsites empfiehlt sich Online-Terminbuchung.',
      actionLabelFa: 'افزودن نوبت‌دهی آنلاین',
      actionLabelEn: 'Add Online Booking',
      actionLabelDe: 'Terminbuchung hinzufügen',
      addIds: ['fn-booking'],
    });
  }

  if (input.projectType === 'pt-realestate' && !selected.has('fn-search')) {
    advisories.push({
      id: 'tip-realestate-search',
      severity: 'tip',
      messageFa: 'در سایت‌های املاک، جست‌وجو و فیلتر سریع بر اساس محله، متراژ و قیمت تجربه کاربر را چند برابر بهتر می‌کند.',
      messageEn: 'Real estate portals work best with advanced district, area, and price filters.',
      messageDe: 'Immobilienportale profitieren stark von erweiterten Suchfiltern.',
      actionLabelFa: 'افزودن جست‌وجو و فیلتر',
      actionLabelEn: 'Add Search Filters',
      actionLabelDe: 'Suchfilter hinzufügen',
      addIds: ['fn-search'],
    });
  }

  return advisories;
}

export interface CostShareSegment {
  key: 'base' | 'pages' | 'features' | 'languages';
  amount: number;
  percent: number;
}

export function getCostShareBreakdown(result: PricingCalculationResult): CostShareSegment[] {
  const gross = result.baseAmount + result.pagesCost + result.featuresTotal + result.languagesCost;
  if (gross <= 0) {
    return [];
  }
  const raw: Array<Omit<CostShareSegment, 'percent'>> = [
    { key: 'base', amount: result.baseAmount },
    { key: 'pages', amount: result.pagesCost },
    { key: 'features', amount: result.featuresTotal },
    { key: 'languages', amount: result.languagesCost },
  ];
  return raw
    .filter((seg) => seg.amount > 0)
    .map((seg) => ({
      ...seg,
      percent: Math.max(2, Math.round((seg.amount / gross) * 100)),
    }));
}

