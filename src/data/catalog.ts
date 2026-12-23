import { EDX_ASSETS } from '../lib/assets';
import type { LocalizedText } from '../i18n/translations';

export interface ServiceFaqItem {
  q: LocalizedText;
  a: LocalizedText;
}

export interface ServiceItem {
  slug: string;
  title: LocalizedText;
  shortDesc: LocalizedText;
  longDesc: LocalizedText;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  primaryKeyword: LocalizedText;
  secondaryKeywords: LocalizedText[];
  category: 'web' | 'platform' | 'ai' | 'growth';
  whoNeedsIt: LocalizedText;
  problemSolved: LocalizedText;
  exampleScenario: LocalizedText;
  neededToStart: LocalizedText[];
  pricingFactors: LocalizedText[];
  afterDelivery: LocalizedText;
  features: LocalizedText[];
  deliverables: LocalizedText[];
  faqs: ServiceFaqItem[];
  iconName: string;
  image?: string;
}

export const EDX_SERVICES: ServiceItem[] = [
  {
    slug: 'custom-websites',
    title: {
      fa: 'طراحی سایت اختصاصی',
      en: 'Custom Website Development',
      de: 'Individuelle Webentwicklung',
    },
    shortDesc: {
      fa: 'وقتی قالب‌های آماده پاسخ‌گوی فرآیند فروش، هویت بصری یا سرعت رشد کسب‌وکار شما نیستند، سایت از پایه و دقیقاً بر اساس نیاز شما ساخته می‌شود.',
      en: 'Built from scratch around your exact workflow, brand identity, and long-term growth when off-the-shelf templates fall short.',
      de: 'Von Grund auf passend zu Ihren Abläufen, Ihrer Marke und Ihrem Wachstum entwickelt, wenn Standard-Templates nicht ausreichen.',
    },
    longDesc: {
      fa: 'در طراحی سایت اختصاصی هیچ افزونه اضافی یا ساختار تحمیلی وجود ندارد. صفحه اصلی، مسیرهای تبدیل، فرم‌ها، پنل مدیریت و زبان‌های سایت (فارسی، انگلیسی، آلمانی) طوری طراحی می‌شوند که بازدیدکننده غیرفنی هم به‌سرعت بفهمد چه خدمتی ارائه می‌دهید و چطور باید با شما تماس بگیرد.',
      en: 'No bloated plugins or rigid template compromises. Navigation, pages, lead forms, content editing, and multilingual layouts (FA/EN/DE) are engineered so visitors understand your offer quickly and take action easily.',
      de: 'Ohne überladene Plugins oder starre Template-Grenzen. Struktur, Formulare, Redaktions-Panel und Mehrsprachigkeit (FA/EN/DE) entstehen gezielt für klare Nutzerführung.',
    },
    seoTitle: {
      fa: 'طراحی سایت اختصاصی بدون قالب آماده',
      en: 'Custom Website Development Without Templates',
      de: 'Individuelle Webentwicklung ohne Templates',
    },
    seoDescription: {
      fa: 'طراحی و کدنویسی سایت اختصاصی با تمرکز بر سرعت، سئو فنی، تجربه موبایل و قابلیت توسعه آینده. مناسب برندهایی که فراتر از قالب آماده نیاز دارند.',
      en: 'Custom-coded websites focused on clean UX, mobile speed, technical SEO, and room to expand later without template limits.',
      de: 'Maßgeschneiderte Websites mit Fokus auf UX, mobile Geschwindigkeit, technisches SEO und saubere Erweiterbarkeit.',
    },
    primaryKeyword: {
      fa: 'طراحی سایت اختصاصی',
      en: 'custom website development',
      de: 'individuelle Webentwicklung',
    },
    secondaryKeywords: [
      { fa: 'ساخت سایت کدنویسی شده', en: 'custom coded website', de: 'Website programmieren lassen' },
      { fa: 'تفاوت سایت اختصاصی و وردپرس', en: 'custom website vs template', de: 'Individualentwicklung vs Template' },
    ],
    category: 'web',
    iconName: 'Code2',
    image: EDX_ASSETS.studioTeam,
    whoNeedsIt: {
      fa: 'کسب‌وکارهایی که ظاهر متمایز، سرعت بالا در موبایل، ساختار سئوی تمیز یا اتصال به نرم‌افزارهای داخلی می‌خواهند و نمی‌خواهند هر چند ماه درگیر خطاهای افزونه‌های آماده شوند.',
      en: 'Brands that need distinct presentation, fast mobile load times, clean technical SEO, or connections to internal tools without fighting plugin conflicts.',
      de: 'Unternehmen, die ein eigenständiges Erscheinungsbild, hohe mobile Ladezeiten, sauberes SEO oder Anbindungen an interne Systeme benötigen.',
    },
    problemSolved: {
      fa: 'جلوگیری از کندی سایت‌های قالب‌محور، وابستگی به افزونه‌های نامطمئن و طراحی‌های تکراری که اعتماد مشتری را کم می‌کنند.',
      en: 'Eliminates slow template bloat, fragile third-party plugin stacks, and generic layouts that weaken buyer trust.',
      de: 'Vermeidet langsame Templates, anfällige Plugin-Abhängigkeiten und austauschbare Layouts.',
    },
    exampleScenario: {
      fa: 'مثلاً یک شرکت صادراتی یا مجموعه خدماتی که همزمان کاتالوگ سه‌زبانه، فرم دریافت استعلام قیمت و پنل ساده برای به‌روزرسانی پروژه‌های خود نیاز دارد.',
      en: 'For example, a B2B exporter needing a trilingual catalog, structured quote intake form, and a simple panel to update service pages.',
      de: 'Beispiel: Ein B2B-Unternehmen mit dreisprachigem Katalog, Angebotsformular und einfachem Pflege-Panel.',
    },
    neededToStart: [
      { fa: 'توضیح کوتاه درباره کسب‌وکار و مشتری هدف', en: 'Short overview of your business and audience', de: 'Kurzer Überblick zu Angebot und Zielgruppe' },
      { fa: 'فهرست تقریبی صفحات یا خدمات اصلی', en: 'Rough list of key pages or services', de: 'Ungefähre Seiten- und Leistungsliste' },
      { fa: 'دو یا سه نمونه سایتی که حس‌وحال آن‌ها را می‌پسندید', en: '2–3 reference sites whose feel you like', de: '2–3 Referenzwebsites als Orientierung' },
    ],
    pricingFactors: [
      { fa: 'تعداد صفحات و عمق طراحی بصری هر بخش', en: 'Page count and visual design depth', de: 'Seitenanzahl und Designtiefe' },
      { fa: 'تعداد زبان‌ها (تک‌زبانه یا چندزبانه RTL/LTR)', en: 'Number of languages (RTL/LTR support)', de: 'Sprachenanzahl (RTL/LTR)' },
      { fa: 'نیاز به پنل مدیریت محتوا یا اتصال به CRM و API', en: 'Need for CMS editing or CRM/API links', de: 'Bedarf an CMS oder CRM/API-Anbindung' },
    ],
    afterDelivery: {
      fa: 'آموزش کار با پنل، انتقال روی دامنه اصلی با SSL، تحویل مستندات کد و در صورت تمایل بسته نگهداری و توسعه تدریجی در فازهای بعدی.',
      en: 'Admin handover walkthrough, domain/SSL launch, clean code documentation, and optional maintenance for future upgrades.',
      de: 'Einweisung ins Panel, Livegang mit SSL, saubere Dokumentation und optionaler Wartungsvertrag für Erweiterungen.',
    },
    features: [
      { fa: 'طراحی اختصاصی UI/UX بر اساس مسیر تصمیم مشتری', en: 'Custom UI/UX built around buyer flow', de: 'Individuelles UI/UX für klare Conversion' },
      { fa: 'ساختار کاملاً واکنش‌گرا برای موبایل، تبلت و دسکتاپ', en: 'Responsive layout across phone, tablet, and desktop', de: 'Optimiert für Mobil, Tablet und Desktop' },
      { fa: 'سئو فنی، متادیتا، نقشه سایت و داده‌های ساختاریافته', en: 'Technical SEO, metadata, sitemap, and Schema markup', de: 'Technisches SEO, Sitemap und Schema' },
      { fa: 'قابلیت افزودن ماژول جدید بدون بازنویسی کامل سایت', en: 'Modular codebase ready for later phases', de: 'Modularer Aufbau für spätere Erweiterungen' },
    ],
    deliverables: [
      { fa: 'ساختار صفحات و سیستم طراحی یکپارچه', en: 'Information architecture & design system', de: 'Seitenstruktur & Designsystem' },
      { fa: 'کد منبع تمیز و قابل نگهداری', en: 'Clean, maintainable source code', de: 'Wartbarer Quellcode' },
      { fa: 'استقرار نهایی و اتصال دامنه و گواهی SSL', en: 'Production deployment with domain & SSL', de: 'Livegang mit Domain & SSL' },
    ],
    faqs: [
      {
        q: { fa: 'آیا برای کارهای ساده هم حتماً سایت اختصاصی لازم است؟', en: 'Do small sites always need custom engineering?', de: 'Braucht jede kleine Seite Individualentwicklung?' },
        a: { fa: 'خیر؛ اگر نیاز شما یک صفحه معرفی بسیار ساده باشد، صادقانه راهکار سبک‌تر و اقتصادی‌تر را پیشنهاد می‌کنیم تا بودجه بی‌دلیل خرج نشود.', en: 'No. If a simple informational site covers your real need, we honestly recommend a leaner, lower-cost scope.', de: 'Nein. Wenn eine schlanke Präsentation ausreicht, empfehlen wir ehrlich einen günstigeren Umfang.' },
      },
      {
        q: { fa: 'بعد از تحویل می‌توانم متن‌ها و تصاویر را خودم تغییر دهم؟', en: 'Can I edit text and images after launch?', de: 'Kann ich Texte und Bilder später selbst ändern?' },
        a: { fa: 'بله؛ اگر در محدوده پروژه پنل مدیریت محتوا تعریف شود، بدون دانش فنی و مستقیماً از پنل می‌توانید بخش‌های مشخص‌شده را ویرایش کنید.', en: 'Yes. When CMS editing is included in scope, you can update defined sections directly with no coding needed.', de: 'Ja. Ist ein CMS im Umfang enthalten, pflegen Sie definierte Inhalte ganz ohne Programmierkenntnisse.' },
      },
    ],
  },
  {
    slug: 'corporate-websites',
    title: {
      fa: 'طراحی سایت شرکتی',
      en: 'Corporate Websites',
      de: 'Unternehmenswebsites',
    },
    shortDesc: {
      fa: 'وب‌سایت رسمی شرکت برای معرفی شفاف خدمات، جلب اعتماد مشتریان سازمانی و دریافت درخواست مشاوره یا همکاری.',
      en: 'A credible company website that presents your services clearly, builds B2B trust, and captures structured inquiries.',
      de: 'Eine seriöse Firmenwebsite, die Leistungen verständlich erklärt, Vertrauen aufbaut und gezielte Anfragen sammelt.',
    },
    longDesc: {
      fa: 'بیشتر مشتریان شرکتی قبل از تماس تلفنی یا امضای قرارداد، وب‌سایت شما را بررسی می‌کنند. ما ساختار صفحات خدمات، درباره ما، پروژه‌ها و تماس را طوری می‌چینیم که مشتری به‌جای شعارهای مبهم، دقیقاً بداند چه کاری انجام می‌دهید، با چه روشی کار می‌کنید و چطور می‌تواند پیشنهاد قیمت بگیرد.',
      en: 'Most buyers inspect your website before making a call. We organize your service pages, company profile, case records, and contact flows so prospects see clear capabilities, working process, and an easy path to request a quote.',
      de: 'Viele Interessenten prüfen erst die Website, bevor sie anrufen. Wir strukturieren Leistungen, Profil, Referenzen und Kontakt so, dass Besucher schnell Vertrauen fassen und anfragen können.',
    },
    seoTitle: {
      fa: 'طراحی سایت شرکتی حرفه‌ای و چندزبانه',
      en: 'Professional Multilingual Corporate Websites',
      de: 'Professionelle mehrsprachige Unternehmenswebsites',
    },
    seoDescription: {
      fa: 'طراحی سایت شرکتی با تمرکز بر معرفی واضح خدمات، فرم درخواست مشاوره، پنل مدیریت محتوا و پشتیبانی فارسی، انگلیسی و آلمانی.',
      en: 'Corporate websites designed around clear service positioning, lead capture forms, simple CMS editing, and FA/EN/DE support.',
      de: 'Firmenwebsites mit klarer Leistungsdarstellung, Anfrageformularen, einfachem CMS und Unterstützung für FA/EN/DE.',
    },
    primaryKeyword: {
      fa: 'طراحی سایت شرکتی',
      en: 'corporate website design',
      de: 'Unternehmenswebsite erstellen',
    },
    secondaryKeywords: [
      { fa: 'سایت شرکتی چندزبانه', en: 'multilingual company website', de: 'mehrsprachige Firmenwebsite' },
      { fa: 'طراحی سایت رسمی شرکت', en: 'B2B website development', de: 'B2B Website Agentur' },
    ],
    category: 'web',
    iconName: 'Building2',
    image: EDX_ASSETS.corporateWeb,
    whoNeedsIt: {
      fa: 'شرکت‌های خدماتی، بازرگانی، مهندسی، مشاوره‌ای و مجموعه‌هایی که مخاطب آن‌ها پیش از خرید نیازمند اطمینان از اعتبار و شفافیت خدمات است.',
      en: 'Service providers, industrial firms, consultancies, and exporters whose buyers need clarity and credibility before reaching out.',
      de: 'Dienstleister, Handels- und Industrieunternehmen, deren Kunden vor der Anfrage Verlässlichkeit prüfen.',
    },
    problemSolved: {
      fa: 'جلوگیری از گم‌شدن اطلاعات مهم شرکت، پیچیدگی ارتباط با بخش فروش و ظاهر قدیمی که اعتبار واقعی برند را نشان نمی‌دهد.',
      en: 'Fixes buried service details, clumsy inquiry channels, and dated design that undersells your real organization.',
      de: 'Beseitigt unübersichtliche Leistungsseiten, umständliche Kontaktwege und veraltetes Design.',
    },
    exampleScenario: {
      fa: 'یک شرکت فنی که می‌خواهد هر خدمت خود را در یک صفحه جداگانه برای جست‌وجوی گوگل معرفی کند و درخواست‌های مشاوره را مستقیم در CRM ذخیره کند.',
      en: 'An engineering company needing dedicated SEO pages per service line with inquiries routed directly into a CRM inbox.',
      de: 'Ein technisches Unternehmen mit eigenen SEO-Seiten pro Leistung und direkter Übergabe aller Anfragen ins CRM.',
    },
    neededToStart: [
      { fa: 'لوگو و اطلاعات رسمی تماس شرکت', en: 'Logo and verified contact details', de: 'Logo und offizielle Kontaktdaten' },
      { fa: 'فهرست خدمات یا محصولات قابل معرفی', en: 'List of services or product lines', de: 'Liste der Leistungen oder Produkte' },
      { fa: 'زبان‌های مورد نیاز برای نمایش سایت', en: 'Target languages for the site', de: 'Gewünschte Sprachen der Website' },
    ],
    pricingFactors: [
      { fa: 'تعداد صفحات خدمات و مقالات یا کاتالوگ‌ها', en: 'Number of service pages and resource sections', de: 'Anzahl der Leistungs- und Inhaltsseiten' },
      { fa: 'نیاز به نسخه انگلیسی یا آلمانی با محتوای اختصاصی', en: 'Multilingual RTL/LTR scope', de: 'Umfang der Mehrsprachigkeit' },
      { fa: 'اتصال فرم‌ها به CRM، ایمیل یا ربات اعلان', en: 'CRM, email, or bot lead notifications', de: 'CRM-, E-Mail- oder Bot-Benachrichtigungen' },
    ],
    afterDelivery: {
      fa: 'راه‌اندازی روی دامنه شرکت، تنظیم Search Console و ساختار سئو پایه، آموزش به‌روزرسانی اخبار و خدمات و امکان پشتیبانی فنی.',
      en: 'Launch on your corporate domain, Search Console and baseline SEO setup, editor onboarding, and optional support plans.',
      de: 'Livegang auf Ihrer Domain, Basis-SEO und Search Console, Einweisung für Redakteure sowie optionaler Support.',
    },
    features: [
      { fa: 'صفحات اختصاصی برای هر خدمت همراه با سؤالات متداول', en: 'Dedicated SEO-ready page per service', de: 'Eigene SEO-Seite pro Leistungsbereich' },
      { fa: 'پشتیبانی کامل از فارسی (RTL)، انگلیسی و آلمانی (LTR)', en: 'Native Persian (RTL), English & German (LTR)', de: 'Echte RTL- und LTR-Mehrsprachigkeit' },
      { fa: 'فرم‌های هدفمند مشاوره و دریافت پیشنهاد قیمت', en: 'Focused consultation and quote intake forms', de: 'Gezielte Beratungs- und Angebotsformulare' },
    ],
    deliverables: [
      { fa: 'پکیج کامل صفحات سازمانی و خدمات', en: 'Complete corporate & service page set', de: 'Vollständige Unternehmens- und Leistungsseiten' },
      { fa: 'پنل ساده ویرایش محتوا و اتصال فرم‌ها', en: 'Simple content panel & form routing', de: 'Redaktions-Panel & Formularanbindung' },
    ],
    faqs: [
      {
        q: { fa: 'اگر هنوز متن‌های شرکت را آماده نکرده باشیم چه؟', en: 'What if our company copy is not ready yet?', de: 'Was, wenn unsere Texte noch nicht fertig sind?' },
        a: { fa: 'در جلسه اولیه یک ساختار ساده از اطلاعات مورد نیاز می‌دهیم تا بر اساس پاسخ‌های واقعی شما متن‌ها را تمیز، انسانی و بدون اغراق تنظیم کنیم.', en: 'We send a short discovery checklist so we can structure clear, honest copy around your actual answers.', de: 'Wir stellen eine kurze Checkliste bereit, auf deren Basis wir klare, ehrliche Texte strukturieren.' },
      },
      {
        q: { fa: 'آیا این سایت روی گوگل هم درست نمایش داده می‌شود؟', en: 'Will the site be structured properly for Google?', de: 'Ist die Website sauber für Google vorbereitet?' },
        a: { fa: 'ساختار فنی سئو شامل تگ‌های عنوان، توضیحات، هدینگ‌ها، نقشه سایت و سرعت مناسب به‌صورت پایه پیاده‌سازی می‌شود؛ رتبه‌گیری بلندمدت به تولید محتوای واقعی و رقابت بازار هم وابسته است.', en: 'Technical SEO (titles, descriptions, headings, sitemap, speed) is built in; long-term rankings also depend on ongoing real content and market competition.', de: 'Technisches SEO wird sauber umgesetzt; langfristige Rankings hängen zusätzlich von Inhalten und Wettbewerb ab.' },
      },
    ],
  },
  {
    slug: 'ecommerce',
    title: {
      fa: 'طراحی فروشگاه اینترنتی',
      en: 'E-Commerce Development',
      de: 'E-Commerce-Entwicklung',
    },
    shortDesc: {
      fa: 'فروشگاه آنلاین با مدیریت ساده محصول و موجودی، سبد خرید روان در موبایل و اتصال به درگاه پرداخت و اعلان سفارش.',
      en: 'Fast online stores with practical catalog and stock management, smooth mobile checkout, payment gateways, and order alerts.',
      de: 'Schnelle Online-Shops mit einfacher Produkt- und Lagerpflege, schlankem Mobile-Checkout und Zahlungsanbindung.',
    },
    longDesc: {
      fa: 'فروش اینترنتی فقط گذاشتن عکس محصول نیست؛ باید مشتری در چند ثانیه محصول مناسب را با فیلتر درست پیدا کند، هزینه ارسال را شفاف ببیند و بدون سردرگمی پرداخت را کامل کند. برای تیم شما هم پنلی ساخته می‌شود که ثبت محصول، تغییر قیمت، کنترل موجودی، کد تخفیف و پیگیری وضعیت سفارش‌ها را ساده کند.',
      en: 'Selling online depends on clarity: buyers should filter variants effortlessly, see transparent shipping rules, and complete checkout without friction. Behind the scenes, your team gets practical control over products, stock, coupons, and order tracking.',
      de: 'Erfolgreicher Online-Handel braucht Klarheit: Käufer finden Varianten sofort, sehen transparente Versandkosten und zahlen ohne Hürden. Ihr Team steuert Produkte, Bestand, Rabatte und Bestellungen zentral.',
    },
    seoTitle: {
      fa: 'طراحی فروشگاه اینترنتی سریع و اختصاصی',
      en: 'Custom E-Commerce Store Development',
      de: 'Individuelle Online-Shop-Entwicklung',
    },
    seoDescription: {
      fa: 'ساخت فروشگاه اینترنتی با مدیریت محصولات متغیر، سبد خرید بهینه موبایل، کد تخفیف، درگاه پرداخت و اتصال به CRM و گزارش فروش.',
      en: 'Online stores with variable products, mobile-optimized checkout, coupons, payment gateways, inventory control, and CRM order sync.',
      de: 'Online-Shops mit Produktvarianten, Mobile-Checkout, Rabatten, Zahlungs-Gateways, Lagerverwaltung und CRM-Anbindung.',
    },
    primaryKeyword: {
      fa: 'طراحی فروشگاه اینترنتی',
      en: 'ecommerce website development',
      de: 'Online-Shop erstellen lassen',
    },
    secondaryKeywords: [
      { fa: 'ساخت فروشگاه آنلاین اختصاصی', en: 'custom online store', de: 'individueller Online-Shop' },
      { fa: 'هزینه طراحی سایت فروشگاهی', en: 'ecommerce development cost', de: 'Online-Shop Kosten' },
    ],
    category: 'web',
    iconName: 'ShoppingBag',
    image: EDX_ASSETS.irEcommerceWeb,
    whoNeedsIt: {
      fa: 'فروشگاه‌هایی که کالاهای متنوع یا متغیر (رنگ، سایز، مدل) دارند، محصولات دیجیتال می‌فروشند یا می‌خواهند فروش آنلاین را با انبار و CRM خود هماهنگ کنند.',
      en: 'Merchants selling physical variants (size, color, model), digital goods, or multi-currency catalogs tied to inventory and CRM.',
      de: 'Händler mit Produktvarianten, digitalen Produkten oder Mehrwährungskatalogen mit Bedarf an Lager- und CRM-Anbindung.',
    },
    problemSolved: {
      fa: 'کاهش رها شدن سبد خرید در موبایل، حذف خطاهای ثبت دستی سفارش و جلوگیری از فروش کالای ناموجود.',
      en: 'Reduces mobile cart drop-off, eliminates manual order entry errors, and prevents overselling out-of-stock SKUs.',
      de: 'Reduziert Kaufabbrüche auf Mobilgeräten, verhindert Überverkäufe und spart manuelle Auftragsarbeit.',
    },
    exampleScenario: {
      fa: 'یک فروشگاه لوازم دیجیتال یا پوشاک که نیاز به فیلتر سریع بر اساس قیمت و مشخصات، ارسال کد تخفیف، اعلان سفارش جدید و گزارش فروش ماهانه دارد.',
      en: 'A retail brand needing fast attribute filters, discount campaigns, instant order notifications, and monthly revenue summaries.',
      de: 'Ein Handelsunternehmen mit schnellen Produktfiltern, Gutscheincodes, Bestellbenachrichtigungen und Umsatzübersicht.',
    },
    neededToStart: [
      { fa: 'نوع محصولات (فیزیکی، متغیر یا دیجیتال) و تعداد تقریبی', en: 'Product types (physical, variant, digital) and rough count', de: 'Produktarten und ungefähre Artikelanzahl' },
      { fa: 'درگاه پرداخت و روش‌های ارسال مد نظر', en: 'Preferred payment gateways and shipping methods', de: 'Gewünschte Zahlungs- und Versandarten' },
      { fa: 'واحد قیمت‌گذاری و نحوه تسویه (پیش‌فرض: تومان)', en: 'Pricing unit and settlement preferences', de: 'Währungs- und Zahlungsvorgaben' },
    ],
    pricingFactors: [
      { fa: 'تعداد امکانات فروش (فیلتر پیشرفته، چندارزی، خرید عمده)', en: 'Commerce complexity (variants, wholesale, multi-currency)', de: 'Funktionsumfang (Varianten, B2B, Währungen)' },
      { fa: 'اتصال به درگاه پرداخت، انبارداری یا نرم‌افزار حسابداری', en: 'Gateway, ERP, or inventory integrations', de: 'Zahlungs-, Warenwirtschafts- oder ERP-Anbindung' },
      { fa: 'عمق پنل گزارش‌گیری و تخفیف‌ها', en: 'Reporting depth and promo rule engine', de: 'Umfang von Rabatten und Berichten' },
    ],
    afterDelivery: {
      fa: 'تست کامل چرخه ثبت سفارش تا پرداخت و بازگشت وجه، آموزش افزودن محصول و پیگیری سفارش به تیم شما، و پشتیبانی فنی برای به‌روزرسانی‌های فروش.',
      en: 'End-to-end checkout and webhook testing, store-owner training on products and orders, and ongoing technical care.',
      de: 'Vollständiger Checkout-Test, Schulung Ihres Teams für Produkte und Bestellungen sowie laufender technischer Support.',
    },
    features: [
      { fa: 'مدیریت محصولات ساده، متغیر و دانلودی با دسته‌بندی شفاف', en: 'Simple, variable, and digital product management', de: 'Einfache, Varianten- und digitale Produkte' },
      { fa: 'جست‌وجو و فیلتر سریع مخصوص استفاده در موبایل', en: 'Fast search and mobile-friendly filtering', de: 'Schnelle Suche und mobile Filter' },
      { fa: 'سبد خرید، کد تخفیف، مدیریت موجودی و وضعیت سفارش', en: 'Checkout, promo codes, stock, and order tracking', de: 'Checkout, Rabatte, Lagerbestand und Bestellstatus' },
      { fa: 'گزارش‌های واقعی فروش و اتصال مستقیم اطلاعات مشتری به CRM', en: 'Real sales reporting and CRM customer sync', de: 'Umsatzberichte und CRM-Kundensynchronisation' },
    ],
    deliverables: [
      { fa: 'فروشگاه واکنش‌گرا + پنل مدیریت سفارش و محصول', en: 'Responsive storefront & store admin console', de: 'Responsiver Shop & Admin-Konsole' },
      { fa: 'اتصال درگاه پرداخت و تنظیم اعلان سفارش‌ها', en: 'Payment gateway setup & order notifications', de: 'Zahlungsanbindung & Bestellbenachrichtigungen' },
    ],
    faqs: [
      {
        q: { fa: 'آیا مدیریت موجودی و تغییر قیمت برای تیم غیرفنی ساده است؟', en: 'Can non-technical staff update prices and stock?', de: 'Können Mitarbeiter ohne IT-Wissen Preise ändern?' },
        a: { fa: 'بله؛ پنل مدیریت فروشگاه دقیقاً با زبان ساده طراحی می‌شود تا تغییر قیمت، موجودی و وضعیت ارسال در چند کلیک انجام شود.', en: 'Yes. The admin console keeps pricing, stock, and shipping status edits straightforward in a few clicks.', de: 'Ja. Preise, Lagerbestand und Versandstatus lassen sich mit wenigen Klicks pflegen.' },
      },
      {
        q: { fa: 'آیا امکان اتصال درگاه پرداخت و نماد اعتماد وجود دارد؟', en: 'Do you handle payment gateways and compliance badges?', de: 'Werden Zahlungs-Gateways und Pflichtangaben unterstützt?' },
        a: { fa: 'بله؛ پیاده‌سازی فنی اتصال درگاه پرداخت، قوانین فروشگاه و بخش نمایش نمادها انجام می‌شود؛ اخذ مجوزها و قرارداد درگاه بر عهده صاحب کسب‌وکار است.', en: 'Yes. We wire the technical gateway integration and legal/badge slots; merchant approval and contracts are held by your business.', de: 'Ja. Wir integrieren die Technik und Pflichtbereiche; Händlerverträge und Zulassungen erfolgen durch Ihr Unternehmen.' },
      },
    ],
  },
  {
    slug: 'web-applications',
    title: {
      fa: 'طراحی وب‌اپلیکیشن',
      en: 'Web Applications',
      de: 'Webanwendungen',
    },
    shortDesc: {
      fa: 'سامانه‌های اختصاصی تحت وب، پورتال مشتری، داشبورد مدیریتی و پلتفرم‌های SaaS بدون نیاز به نصب نرم‌افزار.',
      en: 'Custom browser-based platforms, client portals, operational dashboards, and SaaS products accessible from any device.',
      de: 'Individuelle Browser-Anwendungen, Kundenportale, Dashboards und SaaS-Plattformen ohne lokale Installation.',
    },
    longDesc: {
      fa: 'هر جا کارهای شرکت با اکسل‌های متعدد، پیام‌های پراکنده یا نرم‌افزارهای قدیمی کند شده باشد، یک وب‌اپلیکیشن اختصاصی می‌تواند تمام نقش‌ها و داده‌ها را در یک سیستم منظم جمع کند. کاربر با مرورگر وارد می‌شود و دقیقاً فقط بخش‌هایی را می‌بیند که به نقش او مربوط است.',
      en: 'When spreadsheets, scattered chats, and aging tools slow your team down, a custom web app unifies workflows under role-based access. Every user logs in via browser and sees only the actions and records meant for their role.',
      de: 'Wenn Tabellen und verstreute Chats Ihr Team ausbremsen, bündelt eine Webanwendung alle Abläufe mit klarer Rollenverteilung direkt im Browser.',
    },
    seoTitle: {
      fa: 'طراحی وب‌اپلیکیشن و سامانه اختصاصی تحت وب',
      en: 'Custom Web Application & SaaS Development',
      de: 'Individuelle Webanwendungen & SaaS entwickeln',
    },
    seoDescription: {
      fa: 'پیاده‌سازی وب‌اپلیکیشن‌های سازمانی، داشبوردهای مدیریتی، پورتال مشتری و SaaS با احراز هویت امن، سطح دسترسی (RBAC) و API مقیاس‌پذیر.',
      en: 'Build browser-based SaaS platforms, client portals, and internal dashboards with secure authentication, RBAC roles, and clean APIs.',
      de: 'Entwicklung von SaaS-Plattformen, Kundenportalen und Dashboards mit sicherer Anmeldung, Rollenrechten und stabilen APIs.',
    },
    primaryKeyword: {
      fa: 'طراحی وب اپلیکیشن',
      en: 'web application development',
      de: 'Webanwendung entwickeln lassen',
    },
    secondaryKeywords: [
      { fa: 'ساخت سامانه اختصاصی تحت وب', en: 'custom SaaS platform', de: 'SaaS Entwicklung' },
      { fa: 'طراحی پورتال مشتری', en: 'client portal development', de: 'Kundenportal erstellen' },
    ],
    category: 'platform',
    iconName: 'Layers',
    image: EDX_ASSETS.webappCrm,
    whoNeedsIt: {
      fa: 'استارتاپ‌ها، شرکت‌های در حال رشد و تیم‌هایی که فرآیند داخلی خاص خود را دارند (مثل ثبت درخواست، پیگیری پروژه، تأیید مراحل یا پورتال مشترکین).',
      en: 'Startups and growing teams running specialized workflows such as approvals, bookings, client portals, or multi-tenant SaaS products.',
      de: 'Startups und wachsende Unternehmen mit eigenen Abläufen wie Freigaben, Buchungen, Portalen oder SaaS-Produkten.',
    },
    problemSolved: {
      fa: 'حذف دوباره‌کاری در فایل‌های اکسل، شفاف‌شدن مسئولیت هر عضو تیم و جلوگیری از دسترسی غیرمجاز به اطلاعات حساس.',
      en: 'Replaces fragile spreadsheets, clarifies task ownership, and protects sensitive records through proper access isolation.',
      de: 'Ersetzt fehleranfällige Tabellen, klärt Zuständigkeiten und schützt sensible Daten durch echte Zugriffskontrolle.',
    },
    exampleScenario: {
      fa: 'پورتالی که مشتریان شرکت شما در آن وضعیت پروژه، فایل‌های طراحی، فاکتورها و تیکت‌های پشتیبانی خود را بدون تماس‌های تکراری پیگیری می‌کنند.',
      en: 'A client portal where customers check project milestones, approve deliverables, view invoices, and open support tickets.',
      de: 'Ein Kundenportal für Projektstatus, Freigaben, Rechnungen und Support-Tickets ohne ständige Rückfragen.',
    },
    neededToStart: [
      { fa: 'شرح ساده فرآیند فعلی (الان کارها چطور انجام می‌شوند؟)', en: 'Plain summary of your current workflow', de: 'Kurze Beschreibung des heutigen Ablaufs' },
      { fa: 'لیست نقش‌های کاربری (مثلاً مدیر، کارشناس، مشتری)', en: 'User roles (admin, staff, customer, etc.)', de: 'Benutzerrollen (Admin, Team, Kunde)' },
      { fa: 'مشخص‌کردن اولین نسخه ضروری (MVP) قبل از امکانات اضافه', en: 'Core MVP features needed for phase one', de: 'Kernfunktionen für Phase 1 (MVP)' },
    ],
    pricingFactors: [
      { fa: 'تعداد نقش‌های کاربری و قوانین سطح دسترسی', en: 'Number of user roles and permission rules', de: 'Anzahl der Rollen und Rechte-Regeln' },
      { fa: 'پیچیدگی گزارش‌ها، گردش‌کارها و ارتباط بین بخش‌ها', en: 'Workflow complexity and cross-module logic', de: 'Komplexität der Abläufe und Auswertungen' },
      { fa: 'اتصال به سرویس‌های بیرونی و APIهای اختصاصی', en: 'External APIs, webhooks, or legacy systems', de: 'Anbindung externer APIs oder Altsysteme' },
    ],
    afterDelivery: {
      fa: 'تحویل مستندات API و ساختار دیتابیس، بررسی امنیتی دسترسی‌ها، آموزش مدیر سیستم و امکان توسعه ماژول‌های فاز دوم در آینده.',
      en: 'API and database documentation, permission audit, admin walkthrough, and structured roadmap for phase-two modules.',
      de: 'API- und Datenbankdokumentation, Sicherheitsprüfung der Rollen, Admin-Einweisung und geplante Ausbaufähigkeit.',
    },
    features: [
      { fa: 'داشبوردهای خوانا با فیلتر و گزارش واقعی', en: 'Readable dashboards with live filtering', de: 'Übersichtliche Dashboards mit Echtzeitfiltern' },
      { fa: 'احراز هویت امن و تفکیک دسترسی بر اساس نقش (RBAC)', en: 'Secure auth and role-based access control', de: 'Sichere Anmeldung und Rollenrechte (RBAC)' },
      { fa: 'معماری API تمیز و دیتابیس مقیاس‌پذیر', en: 'Clean API layer and scalable database schema', de: 'Saubere API-Schicht und skalierbare Datenbank' },
    ],
    deliverables: [
      { fa: 'نسخه کامل وب‌اپلیکیشن و پنل مدیریت', en: 'Full web app & admin console', de: 'Fertige Web-App & Admin-Bereich' },
      { fa: 'مستندات فنی معماری، API و دسترسی‌ها', en: 'Architecture, API & security docs', de: 'Architektur-, API- & Sicherheitsdoku' },
    ],
    faqs: [
      {
        q: { fa: 'می‌توانیم اول با نسخه کوچک‌تر شروع کنیم و بعداً امکانات اضافه کنیم؟', en: 'Can we launch an MVP first and expand later?', de: 'Können wir mit einem MVP starten und ausbauen?' },
        a: { fa: 'بله؛ در پروژه‌های وب‌اپلیکیشن بهترین و کم‌ریسک‌ترین روش، پیاده‌سازی هسته اصلی در فاز اول و افزودن قابلیت‌های پیشرفته پس از استفاده واقعی کاربران است.', en: 'Yes. Starting with a focused core release and expanding from real user feedback is safer and controls cost.', de: 'Ja. Ein schlanker Start mit späterem Ausbau anhand echter Nutzung senkt Risiko und Budget.' },
      },
    ],
  },
  {
    slug: 'crm-development',
    title: {
      fa: 'طراحی و توسعه CRM اختصاصی',
      en: 'Custom CRM Systems',
      de: 'Individuelle CRM-Systeme',
    },
    shortDesc: {
      fa: 'CRM برای مدیریت ارتباط با مشتری، پیگیری سرنخ‌ها و فروش است — نه فقط نگهداری متن و صفحات سایت.',
      en: 'A system built to track leads, sales stages, follow-ups, and client history — distinct from a website CMS.',
      de: 'Ein System für Leads, Verkaufsphasen, Aufgaben und Kundenhistorie — klar abgegrenzt vom Website-CMS.',
    },
    longDesc: {
      fa: 'تفاوت ساده است: CMS محتوای سایت را مدیریت می‌کند، اما CRM فرآیند فروش و مشتریان شما را منظم می‌کند. در CRM اختصاصی، هر فرمی که از سایت، ربات تلگرام یا اینستاگرام می‌آید مستقیم به‌عنوان سرنخ ثبت می‌شود، روی مراحل فروش (Pipeline) جابه‌جا می‌شود و تاریخچه پیام‌ها، پیش‌فاکتورها و قراردادها هیچ‌وقت گم نمی‌شود.',
      en: 'In plain terms: a CMS edits website content, while a CRM manages your leads and customers. Every inquiry from your site, Telegram bot, or sales inbox becomes a trackable deal moving through your pipeline with full history, quotes, and contract status.',
      de: 'Einfach erklärt: Ein CMS verwaltet Website-Inhalte, ein CRM organisiert Ihre Leads und Kunden. Jede Anfrage wird nachverfolgbar durch Pipeline, Angebote und Verträge geführt.',
    },
    seoTitle: {
      fa: 'طراحی CRM اختصاصی برای مدیریت فروش و مشتری',
      en: 'Custom CRM Development for Sales & Leads',
      de: 'Individuelles CRM-System entwickeln lassen',
    },
    seoDescription: {
      fa: 'ساخت سیستم CRM اختصاصی متناسب با قیف فروش شما؛ مدیریت سرنخ، پیگیری مشتری، پیش‌فاکتور، قرارداد و اتصال مستقیم به فرم‌های سایت.',
      en: 'Custom CRM software built around your real sales pipeline: lead capture, Kanban stages, proposals, client history, and team metrics.',
      de: 'Maßgeschneiderte CRM-Software für Ihren Vertrieb: Leads, Kanban-Pipeline, Angebote, Kundenhistorie und Team-Berichte.',
    },
    primaryKeyword: {
      fa: 'طراحی CRM اختصاصی',
      en: 'custom CRM development',
      de: 'individuelles CRM entwickeln',
    },
    secondaryKeywords: [
      { fa: 'تفاوت CRM و CMS', en: 'CRM vs CMS difference', de: 'Unterschied CRM und CMS' },
      { fa: 'سیستم مدیریت ارتباط با مشتری', en: 'sales pipeline software', de: 'Vertriebs-CRM Software' },
    ],
    category: 'platform',
    iconName: 'Users',
    image: EDX_ASSETS.portfolioCrm,
    whoNeedsIt: {
      fa: 'تیم‌های فروش و خدماتی که سرنخ‌ها را بین واتس‌اپ، تلگرام، ایمیل و اکسل جابه‌جا می‌کنند و می‌خواهند دقیقاً بدانند هر مشتری در چه مرحله‌ای است.',
      en: 'Sales and service teams currently juggling leads across WhatsApp, Telegram, email, and spreadsheets who need one reliable source of truth.',
      de: 'Vertriebs- und Serviceteams, die Anfragen heute über E-Mail, Chats und Tabellen verteilen und klare Übersicht brauchen.',
    },
    problemSolved: {
      fa: 'جلوگیری از فراموش‌شدن پیگیری مشتری، از بین رفتن تاریخچه مکالمات هنگام تغییر کارمند و نبود تصویر واقعی از درآمد و فرصت‌های فروش.',
      en: 'Prevents forgotten follow-ups, lost client context when staff change, and blind spots around real revenue.',
      de: 'Verhindert vergessene Nachfassaktionen, Datenverlust bei Mitarbeiterwechsel und fehlende Umsatztransparenz.',
    },
    exampleScenario: {
      fa: 'مشتری روی سایت برآورد هزینه می‌زند؛ اطلاعات او خودکار در CRM با وضعیت «جدید» ثبت می‌شود، به کارشناس فروش ارجاع می‌شود و تا صدور پیش‌فاکتور و تبدیل به پروژه دنبال می‌شود.',
      en: 'A visitor completes the cost estimator; the lead appears automatically in CRM, gets assigned, and moves smoothly from proposal to active project.',
      de: 'Eine Preisanfrage auf der Website landet direkt als Lead im CRM, wird zugewiesen und bis zum Projektabschluss verfolgt.',
    },
    neededToStart: [
      { fa: 'مراحل واقعی فروش شما (از اولین پیام تا عقد قرارداد)', en: 'Your real sales stages from first inquiry to close', de: 'Ihre realen Vertriebsstufen von Anfrage bis Abschluss' },
      { fa: 'تعداد کاربران و نقش‌های تیم فروش یا مدیریت', en: 'Team size and user roles', de: 'Teamgröße und gewünschte Rollen' },
      { fa: 'کانال‌هایی که مشتری از آن‌ها پیام می‌دهد (سایت، تلگرام، واتس‌اپ)', en: 'Lead channels (website, Telegram, WhatsApp, email)', de: 'Anfragekanäle (Website, Telegram, WhatsApp, E-Mail)' },
    ],
    pricingFactors: [
      { fa: 'تعداد ماژول‌ها (فروش، پیش‌فاکتور، تیکت، مدیریت پروژه، مالی)', en: 'Modules included (pipeline, quotes, tickets, finance)', de: 'Enthaltene Module (Pipeline, Angebote, Tickets, Finanzen)' },
      { fa: 'اتصال به وب‌سایت، ربات تلگرام یا ایمیل', en: 'Website, bot, and email integrations', de: 'Website-, Bot- und E-Mail-Anbindungen' },
      { fa: 'گزارش‌های تحلیلی و سطوح دسترسی تیم', en: 'Analytics depth and role permissions', de: 'Berichtstiefe und Rollenrechte' },
    ],
    afterDelivery: {
      fa: 'انتقال ساختار اولیه سرنخ‌ها، آموزش کار روزانه برای تیم فروش، تنظیم سطح دسترسی و امکان افزودن اتوماسیون‌های پیام‌رسانی در فاز بعد.',
      en: 'Initial pipeline setup, hands-on sales team onboarding, permission verification, and optional automation add-ons later.',
      de: 'Einrichtung Ihrer Pipeline, Team-Schulung, Rechteprüfung und optionale Erweiterung um Automatisierungen.',
    },
    features: [
      { fa: 'مدیریت سرنخ و مراحل فروش به‌شکل Kanban و لیستی', en: 'Kanban and list sales pipelines', de: 'Kanban- und Listen-Pipeline' },
      { fa: 'ثبت کامل تاریخچه تعامل، یادداشت، پیشنهاد قیمت و قرارداد', en: 'Unified notes, proposals, and contract records', de: 'Historie, Angebote und Vertragsdaten' },
      { fa: 'گزارش واقعی از فروش، نرخ تبدیل و عملکرد تیم', en: 'Honest revenue and conversion reporting', de: 'Echte Umsatz- und Abschlussberichte' },
    ],
    deliverables: [
      { fa: 'سامانه CRM اختصاصی آماده استفاده تیم', en: 'Configured custom CRM workspace', de: 'Einsatzbereites individuelles CRM' },
      { fa: 'مستندات و آموزش کار با مراحل فروش', en: 'Documentation & team onboarding guide', de: 'Dokumentation & Schulungsleitfaden' },
    ],
    faqs: [
      {
        q: { fa: 'آیا من به CMS نیاز دارم یا CRM؟', en: 'Do I need a CMS or a CRM?', de: 'Brauche ich ein CMS oder ein CRM?' },
        a: { fa: 'اگر می‌خواهید متن‌ها، خدمات، مقالات و تصاویر سایت را ویرایش کنید، CMS لازم دارید. اگر می‌خواهید سرنخ‌ها، تماس‌ها، پیشنهادهای قیمت و مشتریان را مدیریت کنید، CRM لازم دارید. هر دو می‌توانند به هم متصل شوند.', en: 'Choose a CMS to edit website pages and media. Choose a CRM to manage leads, follow-ups, quotes, and clients. Both can connect together.', de: 'Ein CMS pflegt Website-Inhalte, ein CRM steuert Leads, Kunden und Angebote. Beide Systeme lassen sich sauber verbinden.' },
      },
    ],
  },
  {
    slug: 'cms-development',
    title: {
      fa: 'توسعه CMS و پنل مدیریت محتوای اختصاصی',
      en: 'Custom CMS & Admin Panels',
      de: 'Individuelles CMS & Admin-Panel',
    },
    shortDesc: {
      fa: 'پنل مدیریتی ساده و امن برای ویرایش صفحات، خدمات، قیمت‌ها، مقالات و سئوی سایت بدون نیاز به برنامه‌نویسی.',
      en: 'A clean, secure admin panel to update pages, pricing, articles, languages, and SEO fields with zero coding required.',
      de: 'Ein sicheres Admin-Panel zur einfachen Pflege von Seiten, Preisen, Artikeln, Sprachen und SEO ohne Programmierwissen.',
    },
    longDesc: {
      fa: 'خیلی از صاحبان کسب‌وکار از پنل‌های شلوغ و گیج‌کننده خسته می‌شوند. در CMS اختصاصی فقط همان فیلدهایی را می‌بینید که واقعاً استفاده می‌کنید؛ تغییر قیمت یک خدمت، انتشار مقاله جدید، ویرایش پرسش‌های متداول یا به‌روزرسانی متاتگ‌های سئو به‌سادگی پر کردن یک فرم منظم انجام می‌شود.',
      en: 'Standard admin panels overwhelm editors with dozens of unused toggles. A custom CMS shows only the fields your team actually uses—updating service copy, pricing rules, FAQs, translations, or SEO metadata is as simple as filling out a clean form.',
      de: 'Statt überladener Menüs zeigt ein maßgeschneidertes CMS nur die Felder, die Ihr Team wirklich braucht — für Texte, Preise, FAQs, Sprachen und SEO.',
    },
    seoTitle: {
      fa: 'توسعه CMS اختصاصی و پنل مدیریت محتوا',
      en: 'Custom CMS Development & Easy Content Panels',
      de: 'Individuelles CMS entwickeln lassen',
    },
    seoDescription: {
      fa: 'ساخت پنل مدیریت محتوا (CMS) اختصاصی و ساده برای کنترل صفحات چندزبانه، تعرفه‌ها، مقالات، سئو و نقش‌های کاربری بدون درگیری با افزونه‌ها.',
      en: 'Custom CMS consoles built for effortless multilingual editing, pricing updates, media, SEO fields, and role-safe publishing.',
      de: 'Einfach bedienbare CMS-Systeme für mehrsprachige Inhalte, Preise, Medien, SEO-Felder und sichere Rollenrechte.',
    },
    primaryKeyword: {
      fa: 'توسعه CMS اختصاصی',
      en: 'custom CMS development',
      de: 'individuelles CMS',
    },
    secondaryKeywords: [
      { fa: 'پنل مدیریت محتوای ساده', en: 'custom admin panel', de: 'einfaches Redaktionssystem' },
      { fa: 'ویرایش محتوای سایت بدون کدنویسی', en: 'no-code content management', de: 'Website selbst verwalten' },
    ],
    category: 'platform',
    iconName: 'FileText',
    image: EDX_ASSETS.corporateBrand,
    whoNeedsIt: {
      fa: 'کسب‌وکارهایی که محتوا، خدمات، قیمت یا مقالات خود را مرتب به‌روز می‌کنند و یک پنل فارسی مرتب، سریع و بدون خطر به‌هم‌ریختن طراحی می‌خواهند.',
      en: 'Teams updating services, pricing, articles, or translations regularly who want a tidy admin panel that cannot accidentally break layout.',
      de: 'Teams, die Inhalte, Preise oder Übersetzungen regelmäßig pflegen und das Layout dabei nicht gefährden wollen.',
    },
    problemSolved: {
      fa: 'حذف وابستگی به برنامه‌نویس برای تغییرات کوچک روزمره و جلوگیری از خراب‌شدن طراحی سایت هنگام ویرایش محتوا.',
      en: 'Removes developer bottlenecks for everyday text changes while locking design quality against accidental edits.',
      de: 'Macht Ihr Team unabhängig bei Textänderungen und schützt gleichzeitig das Design vor versehentlichen Fehlern.',
    },
    exampleScenario: {
      fa: 'مدیر فروش بدون تماس با تیم فنی، نرخ یک خدمت را در ماشین‌حساب قیمت ویرایش می‌کند، کد تخفیف فصلی می‌سازد و یک سؤال متداول جدید روی سایت منتشر می‌کند.',
      en: 'A manager adjusts pricing items, activates a seasonal discount code, and publishes a new FAQ without waiting for a code deploy.',
      de: 'Die Teamleitung passt Preise an, erstellt einen Rabattcode und veröffentlicht eine neue FAQ ganz ohne Entwickler.',
    },
    neededToStart: [
      { fa: 'مشخص‌کردن بخش‌هایی که باید توسط تیم شما قابل ویرایش باشند', en: 'Which sections your team needs to edit', de: 'Welche Bereiche selbst pflegbar sein sollen' },
      { fa: 'تعداد زبان‌های سایت و نقش‌های ویرایشگر', en: 'Languages and editor permission levels', de: 'Sprachen und Redaktionsrollen' },
    ],
    pricingFactors: [
      { fa: 'تعداد بخش‌ها و نوع محتوای قابل مدیریت', en: 'Number of editable content collections', de: 'Anzahl der verwaltbaren Inhaltstypen' },
      { fa: 'نیاز به چندزبانه‌سازی و نقش‌های کاربری متفاوت', en: 'Multilingual editing & approval roles', de: 'Mehrsprachigkeit und Freigaberollen' },
    ],
    afterDelivery: {
      fa: 'راهنمای کوتاه و عملی کار با پنل، تست نقش‌های دسترسی و اطمینان از اینکه تغییرات مستقیم و ایمن در سایت نمایش داده می‌شوند.',
      en: 'Concise editor guide, permission verification, and safe live-publishing checks.',
      de: 'Kurzanleitung für Redakteure, Rechteprüfung und Test der Live-Veröffentlichung.',
    },
    features: [
      { fa: 'ویرایشگر چندزبانه منظم (فارسی، انگلیسی، آلمانی)', en: 'Clean multilingual content editor', de: 'Übersichtlicher Mehrsprachen-Editor' },
      { fa: 'مدیریت متادیتای سئو، عنوان صفحات و پرسش‌های متداول', en: 'Built-in SEO metadata and FAQ control', de: 'Steuerung für SEO-Daten und FAQs' },
      { fa: 'کنترل دسترسی تا فقط افراد مجاز محتوا را تغییر دهند', en: 'Role-protected publishing and history', de: 'Rollengeschützte Bearbeitung & Historie' },
    ],
    deliverables: [
      { fa: 'پنل مدیریت محتوا متصل به بخش‌های زنده سایت', en: 'Live CMS admin console', de: 'Einsatzbereite CMS-Konsole' },
    ],
    faqs: [
      {
        q: { fa: 'آیا با ویرایش متن در CMS ممکن است ظاهر سایت به‌هم بریزد؟', en: 'Can editing text in the CMS break the page layout?', de: 'Kann das Bearbeiten von Texten das Design zerstören?' },
        a: { fa: 'خیر؛ در CMS اختصاصی ساختار بصری ثابت می‌ماند و ویرایشگر فقط متن، تصویر یا تنظیمات مجاز هر بخش را تغییر می‌دهد.', en: 'No. Layout rules stay locked while editors update only approved text, media, and settings.', de: 'Nein. Das Layout bleibt geschützt; Redakteure ändern nur freigegebene Inhalte und Medien.' },
      },
    ],
  },
  {
    slug: 'pwa-development',
    title: {
      fa: 'طراحی وب‌اپلیکیشن پیش‌رونده (PWA)',
      en: 'PWA Development',
      de: 'PWA-Entwicklung',
    },
    shortDesc: {
      fa: 'وب‌سایتی که مستقیماً روی صفحه اصلی موبایل نصب می‌شود و تجربه سریع و شبیه اپلیکیشن می‌دهد، بدون نیاز به اپ‌استور.',
      en: 'Installable web experiences that sit on your customer’s home screen and load quickly without app store friction.',
      de: 'Installierbare Web-Apps für den Startbildschirm mit schneller App-Bedienung ohne App-Store-Hürden.',
    },
    longDesc: {
      fa: 'بسیاری از کسب‌وکارها بودجه و زمان ساخت دو اپلیکیشن جداگانه برای اندروید و iOS را ندارند. با PWA کاربر از طریق یک لینک ساده وارد سایت می‌شود، آن را روی گوشی نصب می‌کند و در بازدیدهای بعدی سریع‌تر به خدمات، سفارش‌ها یا پنل کاربری دسترسی دارد.',
      en: 'Maintaining separate iOS and Android apps is expensive. A PWA lets users install your web experience straight from a link, launch it like an app, and benefit from smart caching on repeat visits.',
      de: 'Zwei getrennte native Apps sind oft zu teuer. Eine PWA lässt sich per Link installieren, startet schnell wie eine App und nutzt sinnvolles Caching.',
    },
    seoTitle: {
      fa: 'طراحی PWA و نسخه قابل نصب روی موبایل',
      en: 'Progressive Web App (PWA) Development',
      de: 'Progressive Web App (PWA) entwickeln',
    },
    seoDescription: {
      fa: 'تبدیل وب‌سایت یا وب‌اپلیکیشن به PWA قابل نصب روی موبایل و دسکتاپ با مدیریت کش هوشمند، سرعت بالا و قابلیت‌های آفلاین پایه.',
      en: 'Turn your website or web app into an installable PWA with Web Manifest, service worker caching, and smoother mobile access.',
      de: 'Machen Sie Ihre Website zur installierbaren PWA mit Web-Manifest, Service Worker und schnellerer mobiler Nutzung.',
    },
    primaryKeyword: {
      fa: 'طراحی PWA',
      en: 'PWA development',
      de: 'PWA Entwicklung',
    },
    secondaryKeywords: [
      { fa: 'وب اپلیکیشن قابل نصب', en: 'installable web app', de: 'installierbare Web-App' },
    ],
    category: 'platform',
    iconName: 'Smartphone',
    image: EDX_ASSETS.ecommerceUx,
    whoNeedsIt: {
      fa: 'فروشگاه‌ها، پلتفرم‌های خدماتی و پنل‌های مشتری که کاربران آن‌ها مرتب با موبایل برمی‌گردند اما فعلاً هزینه اپلیکیشن نیتیو توجیه‌پذیر نیست.',
      en: 'Stores, service portals, and internal tools with frequent mobile visitors where native app store builds are unnecessary.',
      de: 'Shops und Portale mit häufiger mobiler Nutzung, für die native App-Store-Builds (noch) nicht wirtschaftlich sind.',
    },
    problemSolved: {
      fa: 'کاهش هزینه بالای توسعه و به‌روزرسانی همزمان اپلیکیشن اندروید و iOS و حذف مرحله سنگین دانلود از مارکت‌ها.',
      en: 'Avoids separate iOS/Android maintenance costs and removes app-store download friction.',
      de: 'Spart doppelte App-Entwicklung und senkt die Einstiegshürde für Kunden.',
    },
    exampleScenario: {
      fa: 'یک سامانه رزرو یا پورتال مشتریان که کاربر با یک لمس آیکون آن را کنار اپلیکیشن‌های گوشی قرار می‌دهد و بدون مرورگر تکراری وارد می‌شود.',
      en: 'A booking portal or customer dashboard pinned to the user’s home screen for one-tap repeat access.',
      de: 'Ein Kunden- oder Buchungsportal als Direkt-Icon auf dem Smartphone für schnellen Wiederaufruf.',
    },
    neededToStart: [
      { fa: 'آدرس وب‌سایت فعلی یا طرح وب‌اپلیکیشن جدید', en: 'Existing site URL or new web app scope', de: 'Bestehende URL oder geplanter App-Umfang' },
      { fa: 'آیکون و نام کوتاه برند برای نمایش روی گوشی', en: 'Brand icon and short home-screen title', de: 'Icon und kurzer App-Name' },
    ],
    pricingFactors: [
      { fa: 'میزان نیاز به کش آفلاین و اعلان‌های مرورگر', en: 'Offline caching depth and push notification needs', de: 'Umfang von Offline-Caching und Push-Meldungen' },
      { fa: 'سازگاری با زیرساخت فعلی سایت یا ساخت از صفر', en: 'Retrofitting an existing site vs new build', de: 'Nachrüstung bestehender Seite vs. Neubau' },
    ],
    afterDelivery: {
      fa: 'تست نصب در مرورگرهای سازگار اندروید و iOS، بررسی کش و سرعت بارگذاری و راهنمای به‌روزرسانی نسخه جدید.',
      en: 'Install testing across supported mobile browsers, cache audit, and safe update guidance.',
      de: 'Installationstests auf gängigen Geräten, Cache-Prüfung und Hinweise zu Updates.',
    },
    features: [
      { fa: 'مانیفست و آیکون قابل نصب روی موبایل و دسکتاپ', en: 'Home-screen install manifest and icons', de: 'Web-Manifest und App-Icons' },
      { fa: 'مدیریت کش و آمادگی آفلاین برای صفحات کلیدی', en: 'Service worker caching for faster repeat loads', de: 'Service-Worker-Caching für schnelle Aufrufe' },
    ],
    deliverables: [
      { fa: 'پیکربندی کامل Web Manifest و Service Worker', en: 'Configured Manifest & Service Worker', de: 'Manifest & Service-Worker-Setup' },
    ],
    faqs: [
      {
        q: { fa: 'آیا PWA دقیقاً جای اپلیکیشن نیتیو را می‌گیرد؟', en: 'Does a PWA replace every native app?', de: 'Ersetzt eine PWA jede native App?' },
        a: { fa: 'برای اکثر سایت‌های خدماتی، فروشگاهی و پنل‌ها بله؛ اما اگر دسترسی عمیق به سخت‌افزار گوشی یا حضور در اپ‌استور الزامی باشد، اپلیکیشن نیتیو گزینه دقیق‌تری است.', en: 'For most service, commerce, and portal uses, yes. If deep device hardware APIs or mandatory app-store listings are required, native is better.', de: 'Für die meisten Portale und Shops ja. Bei tiefen Hardware-Zugriffen oder Pflicht im App Store ist native Entwicklung sinnvoller.' },
      },
    ],
  },
  {
    slug: 'ai-automation',
    title: {
      fa: 'هوش مصنوعی، ربات‌های اتوماسیون و گردش‌کار هوشمند',
      en: 'AI Integration, Bots & Workflow Automation',
      de: 'KI-Integration, Bots & Prozessautomatisierung',
    },
    shortDesc: {
      fa: 'خودکارسازی کارهای تکراری با ربات تلگرام و اینستاگرام، گردش‌کارهای n8n و اتصال امن هوش مصنوعی به فروش و پشتیبانی.',
      en: 'Automate repetitive tasks with Telegram and Instagram bots, n8n workflows, and secure server-side AI assistants.',
      de: 'Wiederkehrende Aufgaben automatisieren: Telegram- und Instagram-Bots, n8n-Workflows und sichere KI-Assistenten.',
    },
    longDesc: {
      fa: 'هوش مصنوعی فقط زمانی ارزش واقعی دارد که کار تکراری واقعی را کم کند. ما به‌جای ابزارهای نمایشی، جریان‌های کاربردی می‌سازیم: مثل پاسخ‌گویی اولیه و جمع‌آوری اطلاعات مشتری در تلگرام یا دایرکت اینستاگرام، ثبت خودکار درخواست در CRM، دسته‌بندی تیکت‌ها و مشاور هوشمند سمت سرور با محدودیت‌های امن و کنترل هزینه.',
      en: 'AI only helps when it removes real repetitive work. We build practical automations: Telegram and Instagram bots that capture leads, n8n workflows syncing orders and CRM updates, and server-side AI advisors guarded with rate limits and honest rules.',
      de: 'KI bringt nur echten Nutzen, wenn sie manuelle Arbeit spart: Telegram- und Instagram-Bots zur Lead-Erfassung, n8n-Workflows für CRM/Bestellungen sowie serverseitige KI-Berater mit Sicherheitsgrenzen.',
    },
    seoTitle: {
      fa: 'اتوماسیون n8n، ربات تلگرام و اینستاگرام و هوش مصنوعی',
      en: 'AI Automation, Telegram & Instagram Bots, n8n',
      de: 'KI-Automatisierung, Telegram- & Instagram-Bots, n8n',
    },
    seoDescription: {
      fa: 'پیاده‌سازی اتوماسیون کسب‌وکار با n8n، ربات تلگرام و اینستاگرام، و اتصال امن API هوش مصنوعی سمت سرور به سایت و CRM.',
      en: 'Practical business automation with n8n, Telegram and Instagram bots, and secure server-side AI integration tied to your website and CRM.',
      de: 'Praxisnahe Automatisierung mit n8n, Telegram- und Instagram-Bots sowie sicherer serverseitiger KI-Anbindung an Website und CRM.',
    },
    primaryKeyword: {
      fa: 'اتوماسیون هوش مصنوعی کسب و کار',
      en: 'AI workflow automation',
      de: 'KI Prozessautomatisierung',
    },
    secondaryKeywords: [
      { fa: 'ساخت ربات تلگرام و اینستاگرام', en: 'Telegram and Instagram bot development', de: 'Telegram und Instagram Bot erstellen' },
      { fa: 'اتوماسیون فرآیند با n8n', en: 'n8n workflow automation', de: 'n8n Automatisierung' },
    ],
    category: 'ai',
    iconName: 'Cpu',
    image: EDX_ASSETS.aiWorkflow,
    whoNeedsIt: {
      fa: 'کسب‌وکارهایی که حجم بالای پیام تکراری در تلگرام، اینستاگرام یا سایت دارند، یا اطلاعات را دستی بین فرم‌ها، اکسل و CRM جابه‌جا می‌کنند.',
      en: 'Businesses handling repetitive inquiries across Telegram, Instagram, or web chat, or copying records manually between forms, sheets, and CRM.',
      de: 'Unternehmen mit vielen wiederkehrenden Anfragen auf Telegram, Instagram oder Website sowie manueller Datenübertragung.',
    },
    problemSolved: {
      fa: 'کاهش زمان پاسخ‌گویی اولیه، جلوگیری از از دست رفتن پیام مشتریان خارج از ساعات کاری و حذف کپی‌کردن دستی اطلاعات.',
      en: 'Speeds up first responses, captures after-hours inquiries safely, and eliminates manual copy-paste tasks.',
      de: 'Beschleunigt Erstantworten, sichert Anfragen außerhalb der Geschäftszeiten und spart manuelle Übertragung.',
    },
    exampleScenario: {
      fa: 'کاربر در تلگرام یا اینستاگرام پیام می‌دهد؛ ربات سؤالات اولیه را می‌پرسد، پاسخ‌های استاندارد را می‌دهد و اطلاعات مشتری جدی را خودکار با برچسب موضوع وارد CRM می‌کند.',
      en: 'A customer messages on Telegram or Instagram; the bot answers approved FAQs, collects key requirements, and creates a tagged CRM lead automatically.',
      de: 'Ein Interessent schreibt über Telegram oder Instagram; der Bot klärt Basisfragen und legt qualifizierte Leads direkt im CRM an.',
    },
    neededToStart: [
      { fa: 'مشخص‌کردن کار تکراری که بیشترین وقت تیم را می‌گیرد', en: 'The repetitive task consuming the most team time', de: 'Der manuelle Ablauf mit dem höchsten Zeitaufwand' },
      { fa: 'ابزارهایی که باید به هم متصل شوند (سایت، تلگرام، اینستاگرام، CRM)', en: 'Tools to connect (site, Telegram, Instagram, CRM)', de: 'Zu verbindende Tools (Website, Telegram, Instagram, CRM)' },
      { fa: 'قوانین و محدودیت‌های پاسخ‌گویی (مثلاً چه زمانی نباید قیمت قطعی داد)', en: 'Guardrails (e.g., never issue binding quotes automatically)', de: 'Klare Regeln (z. B. keine verbindlichen Preise per Bot)' },
    ],
    pricingFactors: [
      { fa: 'تعداد کانال‌ها و مراحل گردش‌کار (n8n / API)', en: 'Number of channels and workflow steps', de: 'Anzahl der Kanäle und Workflow-Schritte' },
      { fa: 'اتصال به مدل‌های هوش مصنوعی و نیاز به کنترل هزینه مصرف API', en: 'AI model integration and usage rate-limits', de: 'KI-Anbindung und Kosten-/Rate-Limits' },
    ],
    afterDelivery: {
      fa: 'تست سناریوهای خطا و محدودیت نرخ درخواست، مستندات ایمنی کلیدهای API (همیشه سمت سرور)، و آموزش نظارت بر گفتگوها.',
      en: 'Failure-case testing, server-side key safety audit, rate-limit verification, and team monitoring guide.',
      de: 'Fehlertests, serverseitiger API-Key-Schutz, Rate-Limits und Anleitung zur laufenden Überwachung.',
    },
    features: [
      { fa: 'ربات تلگرام و اتوماسیون پاسخ‌گویی و ثبت سرنخ اینستاگرام', en: 'Telegram bots and Instagram lead-intake workflows', de: 'Telegram-Bots und Instagram-Anfrageautomatisierung' },
      { fa: 'گردش‌کارهای خودکار با n8n و اتصال امن Webhook/API', en: 'n8n workflow automation with safe webhooks', de: 'n8n-Workflows mit sicheren Webhooks' },
      { fa: 'اتصال امن هوش مصنوعی در سمت سرور با محدودیت مصرف', en: 'Server-side AI proxy with rate & cost guardrails', de: 'Serverseitiger KI-Proxy mit Kostenbegrenzung' },
    ],
    deliverables: [
      { fa: 'جریان اتوماسیون یا ربات فعال + مستندات قواعد ایمنی', en: 'Live automation/bot & safety rules documentation', de: 'Aktiver Bot/Workflow & Sicherheitsdoku' },
    ],
    faqs: [
      {
        q: { fa: 'آیا هوش مصنوعی به‌جای تیم من قول قیمت قطعی می‌دهد؟', en: 'Will the AI bot promise binding prices on its own?', de: 'Gibt der KI-Bot eigenmächtig verbindliche Preise aus?' },
        a: { fa: 'خیر؛ ما پاسخ‌گویی را با قوانین دقیق محدود می‌کنیم تا موارد حساس و قیمت نهایی همیشه به بررسی تیم شما یا فرم برآورد ارجاع داده شود.', en: 'No. We enforce strict guardrails so sensitive commitments and final quotes always route to human review.', de: 'Nein. Klare Leitplanken sorgen dafür, dass verbindliche Angebote stets durch Ihr Team geprüft werden.' },
      },
      {
        q: { fa: 'آیا کلیدهای API در مرورگر کاربر قرار می‌گیرند؟', en: 'Are API keys exposed in the browser?', de: 'Liegen API-Schlüssel im Browser offen?' },
        a: { fa: 'خیر؛ تمام ارتباطات هوش مصنوعی و ربات‌ها فقط از طریق سرور امن انجام می‌شوند تا کلیدها محافظت شوند.', en: 'Never. All AI and bot calls run through server-side proxy routes so credentials stay protected.', de: 'Nein. Alle KI- und Bot-Aufrufe laufen ausschließlich über geschützte Server-Routen.' },
      },
    ],
  },
  {
    slug: 'seo-visibility',
    title: {
      fa: 'سئو فنی، GEO و بهینه‌سازی دیده‌شدن در جست‌وجو',
      en: 'Technical SEO, GEO & Search Visibility',
      de: 'Technisches SEO, GEO & Sichtbarkeit',
    },
    shortDesc: {
      fa: 'آماده‌سازی فنی سایت، ساختار محتوا و داده‌های ساختاریافته تا هم گوگل و هم ابزارهای پاسخ‌گوی AI کسب‌وکار شما را درست بفهمند.',
      en: 'Technical SEO, clear content architecture, and structured data so search engines and AI answer systems understand your business.',
      de: 'Technisches SEO, klare Inhaltsstruktur und strukturierte Daten für Suchmaschinen und KI-Antwortsysteme.',
    },
    longDesc: {
      fa: 'هیچ تیم حرفه‌ای رتبه یک قطعی تضمین نمی‌کند. کاری که ما دقیق و اصولی انجام می‌دهیم رفع خطاهای فنی خزش، تدوین متادیتا و هدینگ‌های معنادار، پیاده‌سازی Schema، بهینه‌سازی سرعت موبایل (Core Web Vitals) و ساخت صفحات خدمت متمرکز بر جست‌وجوی واقعی مشتری است.',
      en: 'No honest team promises guaranteed #1 rankings. What we engineer properly is clean crawlability, intent-matched titles and headings, valid Schema markup, Core Web Vitals speed, and clear service pages built around how real buyers search.',
      de: 'Kein seriöses Team garantiert Platz 1. Wir schaffen eine saubere technische Basis: Crawlability, klare Überschriften, gültiges Schema, schnelle Ladezeiten und Suchintention-gerechte Leistungsseiten.',
    },
    seoTitle: {
      fa: 'سئو فنی، بهینه‌سازی ساختار سایت و GEO',
      en: 'Technical SEO, Schema & GEO Optimization',
      de: 'Technisches SEO, Schema & GEO-Optimierung',
    },
    seoDescription: {
      fa: 'بهبود سئو فنی، تگ‌های متا، نقشه سایت، داده‌های ساختاریافته Schema و سرعت موبایل بدون وعده‌های غیرواقعی رتبه یک.',
      en: 'Improve crawlability, metadata, sitemaps, Schema markup, and mobile speed — honest SEO foundations without fake ranking guarantees.',
      de: 'Verbesserung von Crawling, Metadaten, Sitemaps, Schema-Daten und Ladezeit ohne unrealistische Ranking-Versprechen.',
    },
    primaryKeyword: {
      fa: 'سئو فنی سایت',
      en: 'technical SEO services',
      de: 'technisches SEO',
    },
    secondaryKeywords: [
      { fa: 'بهینه سازی GEO و AEO', en: 'GEO and AEO optimization', de: 'GEO und AEO Optimierung' },
      { fa: 'پیاده سازی Schema Markup', en: 'structured data schema setup', de: 'Schema Markup Einrichtung' },
    ],
    category: 'growth',
    iconName: 'TrendingUp',
    image: EDX_ASSETS.growthSeo,
    whoNeedsIt: {
      fa: 'سایت‌هایی که ظاهر خوبی دارند اما در گوگل دیده نمی‌شوند، صفحات تکراری یا خطاهای فنی دارند یا در زمان راه‌اندازی به سئوی پایه فکر نکرده‌اند.',
      en: 'Sites that look good yet struggle to appear in search due to missing metadata, crawl errors, thin service pages, or slow mobile views.',
      de: 'Websites, die gut aussehen, aber wegen fehlender Metadaten, Crawling-Fehlern oder schwacher Struktur kaum gefunden werden.',
    },
    problemSolved: {
      fa: 'برطرف‌کردن موانع فنی که اجازه نمی‌دهند موتورهای جست‌وجو محتوای واقعی و خدمات شما را دقیق ایندکس و درک کنند.',
      en: 'Removes technical blockers preventing search engines and AI systems from indexing and summarizing your real services.',
      de: 'Beseitigt technische Hürden, die Suchmaschinen beim Indexieren und Verstehen Ihrer Inhalte behindern.',
    },
    exampleScenario: {
      fa: 'تفکیک خدمات شرکت از یک صفحه کلی به ۱۲ صفحه تخصصی با عنوان، توضیحات، سؤالات متداول و Schema اختصاصی به همراه sitemap و robots.txt تمیز.',
      en: 'Splitting a vague services overview into dedicated pages, each with unique metadata, internal links, FAQs, and clean Schema.',
      de: 'Aufteilung einer allgemeinen Leistungsseite in gezielte Unterseiten mit eigenen Metadaten, FAQs und Schema-Daten.',
    },
    neededToStart: [
      { fa: 'آدرس سایت فعلی و لیست خدمات اصلی برای هدف‌گذاری', en: 'Site URL and priority services to target', de: 'Website-URL und wichtigste Leistungsbereiche' },
      { fa: 'دسترسی به Search Console در صورت وجود', en: 'Optional Search Console access', de: 'Optionaler Zugriff auf die Search Console' },
    ],
    pricingFactors: [
      { fa: 'تعداد صفحات و زبان‌های سایت', en: 'Number of pages and languages audited', de: 'Anzahl der Seiten und Sprachen' },
      { fa: 'عمق بازنویسی ساختار محتوا و لینک‌سازی داخلی', en: 'Depth of content structure and internal linking', de: 'Tiefe von Struktur- und Linkoptimierung' },
    ],
    afterDelivery: {
      fa: 'تحویل چک‌لیست فنی قبل و بعد، نقشه لینک‌سازی داخلی، فایل‌های sitemap و robots.txt و پیشنهاد واقعی برای ادامه تولید محتوا.',
      en: 'Technical before/after checklist, internal linking map, verified sitemap/robots setup, and realistic content guidance.',
      de: 'Technische Vorher/Nachher-Übersicht, Linkstruktur, Sitemap/Robots-Check und praxisnahe Content-Hinweise.',
    },
    features: [
      { fa: 'بازبینی فنی title، meta description، canonical و هدینگ‌ها', en: 'Technical audit of titles, descriptions, canonicals & headings', de: 'Prüfung von Titeln, Beschreibungen, Canonicals & Überschriften' },
      { fa: 'پیاده‌سازی Schema (Service, FAQPage, BreadcrumbList)', en: 'Honest Schema markup without fake ratings', de: 'Ehrliches Schema-Markup ohne erfundene Bewertungen' },
      { fa: 'بهینه‌سازی سرعت موبایل و آماده‌سازی ساختار برای GEO / AEO', en: 'Mobile speed tuning and GEO/AEO readability', de: 'Mobile Ladezeit und GEO/AEO-Struktur' },
    ],
    deliverables: [
      { fa: 'گزارش فنی دقیق و پیاده‌سازی اصلاحات داخل سایت', en: 'Technical report & on-site implementation', de: 'Technischer Bericht & Umsetzung im Code' },
    ],
    faqs: [
      {
        q: { fa: 'آیا رتبه یک گوگل را تضمین می‌کنید؟', en: 'Do you guarantee #1 Google rankings?', de: 'Garantieren Sie Platz 1 bei Google?' },
        a: { fa: 'خیر؛ هیچ شخص یا تیمی کنترل الگوریتم گوگل را ندارد. ما زیرساخت فنی، ساختار محتوا و سرعت را درست می‌سازیم تا سایت شانس واقعی و پایدار برای دیده‌شدن داشته باشد.', en: 'No. Nobody controls Google’s algorithm. We build the honest technical foundation and clear structure needed for sustainable visibility.', de: 'Nein. Niemand kontrolliert Googles Algorithmus. Wir legen die saubere technische Basis für nachhaltige Sichtbarkeit.' },
      },
    ],
  },
  {
    slug: 'cloud-devops',
    title: {
      fa: 'زیرساخت ابری، استقرار و DevOps',
      en: 'Cloud Deployment & DevOps',
      de: 'Cloud-Deployment & DevOps',
    },
    shortDesc: {
      fa: 'راه‌اندازی امن پروژه روی سرور یا کلود، تنظیم دامنه و SSL، استقرار خودکار و پشتیبان‌گیری منظم.',
      en: 'Reliable production deployment, domains, SSL, automated build pipelines, monitoring, and backup routines.',
      de: 'Zuverlässiges Produktiv-Hosting, Domain, SSL, automatisierte Deployments, Monitoring und Backups.',
    },
    longDesc: {
      fa: 'ساختن یک سایت خوب فقط نیمی از کار است؛ نیم دیگر، آنلاین ماندن امن و بدون دردسر آن است. ما محیط Production، گواهی امنیت HTTPS، متغیرهای حساس سرور، نسخه‌های پشتیبان و مسیر به‌روزرسانی خودکار (CI/CD) را طوری می‌چینیم که هر آپدیت با حداقل ریسک منتشر شود.',
      en: 'Building the app is half the work; keeping it online safely is the other half. We configure production environments, SSL, server-side secrets, backups, and CI/CD pipelines so updates deploy cleanly with minimal risk.',
      de: 'Die Entwicklung ist nur die halbe Arbeit — der stabile Betrieb ist entscheidend. Wir richten Server, SSL, geschützte Secrets, Backups und CI/CD-Pipelines sauber ein.',
    },
    seoTitle: {
      fa: 'استقرار ابری، تنظیم سرور، SSL و DevOps',
      en: 'Cloud Hosting, CI/CD & DevOps Setup',
      de: 'Cloud-Deployment, CI/CD & DevOps Einrichtung',
    },
    seoDescription: {
      fa: 'راه‌اندازی امن وب‌سایت و اپلیکیشن در محیط کلود، پیکربندی Docker و CI/CD، اتصال دامنه، SSL و برنامه پشتیبان‌گیری.',
      en: 'Production deployment with Docker, CI/CD, domain/SSL setup, environment secret protection, monitoring, and backup planning.',
      de: 'Sicheres Deployment mit Docker, CI/CD, Domain/SSL, Secret-Schutz, Monitoring und Backup-Strategie.',
    },
    primaryKeyword: {
      fa: 'زیرساخت ابری و DevOps',
      en: 'cloud devops setup',
      de: 'Cloud DevOps Einrichtung',
    },
    secondaryKeywords: [
      { fa: 'استقرار سایت روی سرور ابری', en: 'production deployment service', de: 'Website Deployment Service' },
    ],
    category: 'platform',
    iconName: 'Cloud',
    image: EDX_ASSETS.academyCloud,
    whoNeedsIt: {
      fa: 'تیم‌ها و کسب‌وکارهایی که وب‌اپلیکیشن یا فروشگاه در حال رشد دارند و نمی‌خواهند با هر به‌روزرسانی سایت از دسترس خارج شود.',
      en: 'Teams launching growing web apps or stores who need predictable, safe releases and clear backup recovery.',
      de: 'Teams mit wachsenden Web-Apps oder Shops, die sichere Releases und klare Backups brauchen.',
    },
    problemSolved: {
      fa: 'جلوگیری از قطعی‌های ناگهانی هنگام آپدیت، گم‌شدن فایل‌های پشتیبان و نگهداری غیرایمن رمزها و کلیدها.',
      en: 'Prevents downtime during manual uploads, missing backups, and insecure credential handling.',
      de: 'Verhindert Ausfälle bei manuellen Uploads, fehlende Backups und unsichere Zugangsdaten.',
    },
    exampleScenario: {
      fa: 'پیکربندی محیط استقرار ابری برای یک وب‌اپلیکیشن تا با هر تغییر تأییدشده، پروژه خودکار تست، ساخته و روی دامنه امن منتشر شود.',
      en: 'Setting up a cloud pipeline where approved code builds cleanly and deploys over HTTPS with zero manual file copying.',
      de: 'Aufbau einer Cloud-Pipeline, die geprüften Code automatisch baut und sicher über HTTPS veröffentlicht.',
    },
    neededToStart: [
      { fa: 'ساختار فنی پروژه و سرویس میزبانی فعلی یا مد نظر', en: 'Tech stack and target hosting provider', de: 'Tech-Stack und gewünschter Hosting-Anbieter' },
      { fa: 'نام دامنه و دسترسی لازم برای تنظیم DNS', en: 'Domain name and DNS access', de: 'Domain und DNS-Zugriff' },
    ],
    pricingFactors: [
      { fa: 'تعداد سرویس‌ها (فرانت‌اند، بک‌اند، دیتابیس، ربات)', en: 'Number of services (web, API, DB, workers)', de: 'Anzahl der Dienste (Web, API, DB, Worker)' },
      { fa: 'نیاز به مانیتورینگ و پشتیبان‌گیری خودکار', en: 'Monitoring and automated backup requirements', de: 'Anforderungen an Monitoring und Backups' },
    ],
    afterDelivery: {
      fa: 'تحویل مستندات دسترسی و معماری سرور به مالک پروژه و بررسی نحوه بازگردانی نسخه پشتیبان.',
      en: 'Clear infrastructure documentation, ownership handover, and backup-restore check.',
      de: 'Klare Infrastrukturdoku, vollständige Übergabe und Test der Wiederherstellung.',
    },
    features: [
      { fa: 'اتوماسیون ساخت و استقرار (CI/CD و Docker)', en: 'Automated CI/CD and Docker setups', de: 'Automatisierte CI/CD- und Docker-Setups' },
      { fa: 'تنظیم دامنه، گواهی SSL و برنامه پشتیبان‌گیری', en: 'Domains, HTTPS/SSL, and backup routines', de: 'Domains, SSL und Backup-Routinen' },
    ],
    deliverables: [
      { fa: 'محیط Production مستند و امن', en: 'Documented production environment', de: 'Dokumentierte Produktivumgebung' },
    ],
    faqs: [
      {
        q: { fa: 'مالکیت دامنه و سرور بعد از تحویل در اختیار چه کسی است؟', en: 'Who owns the domain and hosting account?', de: 'Wem gehören Domain und Hosting-Konto?' },
        a: { fa: 'همه دامنه، حساب کلود و دسترسی‌های اصلی با مالکیت کامل در اختیار کسب‌وکار شما قرار می‌گیرد.', en: 'Your business keeps full ownership of domains, cloud accounts, and primary credentials.', de: 'Domain, Cloud-Konto und Hauptzugänge bleiben vollständig im Eigentum Ihres Unternehmens.' },
      },
    ],
  },
  {
    slug: 'branding-design',
    title: {
      fa: 'طراحی گرافیک، هویت بصری و UI',
      en: 'Branding, Visual Identity & UI Design',
      de: 'Branding, visuelle Identität & UI-Design',
    },
    shortDesc: {
      fa: 'طراحی لوگو، پالت رنگ، تایپوگرافی، رابط کاربری و دارایی‌های گرافیکی منسجم برای وب و شبکه‌های اجتماعی.',
      en: 'Cohesive logos, color systems, typography, UI kits, and visual assets tailored for web, products, and social channels.',
      de: 'Stimmige Logos, Farb- und Schriftsysteme, UI-Kits und Grafiken für Website, Produkt und Social Media.',
    },
    longDesc: {
      fa: 'وقتی سایت، لوگو، کاتالوگ و شبکه‌های اجتماعی هرکدام زبان بصری متفاوتی دارند، مشتری نمی‌تواند برند را به خاطر بسپارد. ما هویت بصری ساده، مدرن و کاربردی می‌سازیم که هم در آیکون کوچک موبایل و هم در صفحه اصلی وب‌سایت خوانا و حرفه‌ای بماند.',
      en: 'When your site, logo, and social pages look unrelated, buyers forget the brand. We build practical visual systems that stay crisp from tiny mobile icons to full desktop hero sections.',
      de: 'Wenn Website, Logo und Social Media uneinheitlich wirken, sinkt der Wiedererkennungswert. Wir gestalten klare Designsysteme, die vom App-Icon bis zur Desktop-Seite funktionieren.',
    },
    seoTitle: {
      fa: 'طراحی هویت بصری، لوگو و رابط کاربری (UI)',
      en: 'Brand Identity, Logo & UI Design Services',
      de: 'Branding, Logo- & UI-Design für Unternehmen',
    },
    seoDescription: {
      fa: 'طراحی هویت بصری منسجم شامل لوگو، رنگ‌بندی، تایپوگرافی، کتابچه برند و کیت رابط کاربری قابل استفاده در وب‌سایت و اپلیکیشن.',
      en: 'Practical brand identities covering logo systems, color palettes, typography, UI kits, and brand guidelines for web and digital use.',
      de: 'Praxisnahe Markenidentität mit Logo, Farbpalette, Typografie, UI-Kit und kompaktem Brandbook für Web und Digital.',
    },
    primaryKeyword: {
      fa: 'طراحی هویت بصری و برندینگ',
      en: 'brand identity design',
      de: 'Corporate Design erstellen',
    },
    secondaryKeywords: [
      { fa: 'طراحی رابط کاربری سایت', en: 'UI design system', de: 'UI Design System' },
    ],
    category: 'growth',
    iconName: 'Palette',
    image: EDX_ASSETS.heroColoredStudio,
    whoNeedsIt: {
      fa: 'کسب‌وکارهای تازه‌تأسیس یا برندهایی که پیش از طراحی سایت جدید می‌خواهند ظاهر پراکنده خود را منسجم و حرفه‌ای کنند.',
      en: 'New ventures or established teams unifying scattered visuals ahead of a website redesign.',
      de: 'Neue Marken oder Unternehmen, die ihren visuellen Auftritt vor dem Website-Relaunch vereinheitlichen möchten.',
    },
    problemSolved: {
      fa: 'حذف ناهماهنگی بصری بین لوگو، سایت و تبلیغات و ایجاد ظاهری قابل تشخیص و منظم.',
      en: 'Fixes mismatched colors, fonts, and visuals across channels so the brand feels intentional.',
      de: 'Beseitigt uneinheitliche Farben, Schriften und Grafiken über alle Kanäle hinweg.',
    },
    exampleScenario: {
      fa: 'تهیه یک کتابچه کوتاه برند شامل رنگ‌های اصلی، فونت فارسی و انگلیسی، قواعد استفاده از لوگو و کیت کامپوننت‌های سایت.',
      en: 'Delivering a compact brandbook defining primary colors, RTL/LTR typography, logo spacing, and reusable web UI components.',
      de: 'Ein kompaktes Brandbook mit Markenfarben, Schriften, Logo-Regeln und wiederverwendbaren UI-Komponenten.',
    },
    neededToStart: [
      { fa: 'شناخت مختصر از شخصیت برند و مشتریان شما', en: 'Brief description of brand tone and audience', de: 'Kurze Beschreibung von Markencharakter und Zielgruppe' },
      { fa: 'هر دارایی بصری قبلی که می‌خواهید حفظ یا اصلاح شود', en: 'Existing logos or assets to keep or refresh', de: 'Vorhandene Logos oder Dateien' },
    ],
    pricingFactors: [
      { fa: 'محدوده کار (فقط لوگو، هویت کامل یا کیت UI وب‌سایت)', en: 'Scope (logo only, full identity, or web UI kit)', de: 'Umfang (Logo, komplettes Branding oder UI-Kit)' },
      { fa: 'تعداد قالب‌های گرافیکی یا موشن مورد نیاز', en: 'Extra templates or motion asset count', de: 'Anzahl zusätzlicher Vorlagen oder Motion-Assets' },
    ],
    afterDelivery: {
      fa: 'تحویل فایل‌های استاندارد و لایه‌باز قابل استفاده در وب و چاپ به همراه راهنمای کاربردی رنگ و فونت.',
      en: 'Web- and print-ready vector files plus a straightforward usage guide.',
      de: 'Web- und druckfähige Vektordateien inklusive kompaktem Leitfaden.',
    },
    features: [
      { fa: 'طراحی لوگو و سیستم هویت بصری منسجم', en: 'Logo and visual identity systems', de: 'Logo- und Corporate-Design-Systeme' },
      { fa: 'تدوین کیت UI آماده پیاده‌سازی در وب‌سایت', en: 'Developer-ready UI kits and style rules', de: 'Entwicklungsfertige UI-Kits' },
    ],
    deliverables: [
      { fa: 'فایل‌های نهایی برند + کتابچه هویت بصری (Brandbook)', en: 'Final assets & brand guidelines book', de: 'Finale Dateien & Brandbook' },
    ],
    faqs: [
      {
        q: { fa: 'آیا لوگو و رنگ‌بندی طوری طراحی می‌شوند که در حالت تیره و روشن خوب دیده شوند؟', en: 'Do visual assets work on both light and dark backgrounds?', de: 'Funktionieren Logo und Farben auf hellen und dunklen Flächen?' },
        a: { fa: 'بله؛ کنتراست و نسخه‌های روشن و تیره از ابتدا برای خوانایی در وب، موبایل و پروفایل شبکه‌های اجتماعی بررسی می‌شوند.', en: 'Yes. Contrast plus light/dark variants are planned from day one for web, mobile, and social avatars.', de: 'Ja. Kontraste sowie helle und dunkle Varianten werden von Beginn an mitgedacht.' },
      },
    ],
  },
  {
    slug: 'academy-training',
    title: {
      fa: 'آموزش و بوت‌کمپ‌های پروژه‌محور فناوری',
      en: 'Practical Academy & Tech Bootcamps',
      de: 'Praxisnahe Akademie & Bootcamps',
    },
    shortDesc: {
      fa: 'کارگاه‌ها و دوره‌های عملی برنامه‌نویسی وب، توسعه با کمک هوش مصنوعی و اتوماسیون n8n بر مبنای تجربه اجرای پروژه واقعی.',
      en: 'Hands-on tracks in web engineering, AI-assisted development, and n8n automation built around real project workflows.',
      de: 'Praxisnahe Tracks für Webentwicklung, KI-gestützte Produktarbeit und n8n-Automatisierung mit echten Projekten.',
    },
    longDesc: {
      fa: 'آکادمی EDX فعلاً در مرحله ثبت‌نام لیست انتظار است. هدف ما برگزاری کارگاه‌هایی بدون حاشیه تئوری طولانی است تا یادگیرنده بداند چطور از ایده تا کدنویسی، تست و راه‌اندازی یک پروژه واقعی با ابزارهای مدرن پیش برود.',
      en: 'EDX Academy is currently open for waitlist registration. The focus is on hands-on engineering workflows — taking an idea from specification through code, testing, and deployment using modern tools.',
      de: 'Die EDX Akademie sammelt aktuell Wartelisten-Anmeldungen. Der Fokus liegt auf praktischer Umsetzung von der Idee über Code und Tests bis zum Deployment.',
    },
    seoTitle: {
      fa: 'آکادمی و دوره‌های عملی طراحی سایت، AI و n8n',
      en: 'Practical Web, AI & n8n Bootcamps | EDX Academy',
      de: 'Praxisnahe Web-, KI- & n8n-Kurse | EDX Akademie',
    },
    seoDescription: {
      fa: 'آشنایی با سرفصل‌های آینده آکادمی EDX در حوزه React، TypeScript، توسعه با AI و اتوماسیون n8n و ثبت‌نام در لیست انتظار دوره‌ها.',
      en: 'Preview upcoming EDX Academy tracks covering React, TypeScript, AI-assisted workflows, and n8n automation. Join the waitlist for launch dates.',
      de: 'Vorschau auf kommende Tracks der EDX Akademie zu React, TypeScript, KI-Workflows und n8n. Warteliste offen.',
    },
    primaryKeyword: {
      fa: 'آموزش طراحی سایت و هوش مصنوعی',
      en: 'web and AI bootcamp',
      de: 'Webentwicklung und KI Kurs',
    },
    secondaryKeywords: [
      { fa: 'آموزش اتوماسیون n8n', en: 'n8n automation course', de: 'n8n Kurs' },
    ],
    category: 'growth',
    iconName: 'GraduationCap',
    image: EDX_ASSETS.heroAcademyTopic,
    whoNeedsIt: {
      fa: 'علاقه‌مندان یادگیری عملی برنامه‌نویسی وب، فریلنسرها و تیم‌هایی که می‌خواهند از ابزارهای AI و اتوماسیون درست و مسئولانه استفاده کنند.',
      en: 'Aspiring developers, freelancers, and product teams wanting structured, responsible workflows with modern AI and automation tools.',
      de: 'Einsteiger, Freelancer und Teams, die moderne KI- und Automatisierungswerkzeuge verantwortungsvoll einsetzen wollen.',
    },
    problemSolved: {
      fa: 'پرکردن فاصله میان آموزش‌های تئوری پراکنده و مهارت واقعی ساخت و تحویل یک محصول قابل استفاده.',
      en: 'Bridges the gap between scattered tutorials and shipping a tested, maintainable project.',
      de: 'Schließt die Lücke zwischen einzelnen Tutorials und einem fertig getesteten Projekt.',
    },
    exampleScenario: {
      fa: 'شرکت در مسیر عملی React + TypeScript یا کارگاه اتصال امن AI و ساخت جریان اتوماسیون n8n روی یک مسئله واقعی.',
      en: 'Completing a guided React + TypeScript track or building a safe n8n + AI workflow around a real business case.',
      de: 'Ein praxisnaher Track zu React + TypeScript oder ein sicherer n8n-KI-Workflow für einen realen Anwendungsfall.',
    },
    neededToStart: [
      { fa: 'انتخاب دوره مورد علاقه و ثبت‌نام در لیست انتظار', en: 'Picking your track and joining the waitlist', de: 'Kurs wählen und in die Warteliste eintragen' },
    ],
    pricingFactors: [
      { fa: 'نوع دوره (خودآموز، کارگاه زنده یا آموزش اختصاصی تیم)', en: 'Format (self-paced, live cohort, or team workshop)', de: 'Format (Selbststudium, Live-Gruppe oder Team-Workshop)' },
    ],
    afterDelivery: {
      fa: 'اطلاع‌رسانی زمان دقیق شروع هر دوره فقط از طریق ایمیل ثبت‌شده در لیست انتظار انجام می‌شود؛ هیچ سامانه LMS فعالی در این مرحله ادعا نمی‌شود.',
      en: 'Start dates and final schedules are shared honestly via the waitlist email. A full LMS platform is planned for a later phase.',
      de: 'Starttermine werden ehrlich per Wartelisten-E-Mail mitgeteilt; ein vollständiges LMS folgt in einer späteren Phase.',
    },
    features: [
      { fa: 'یادگیری مبتنی بر پروژه و بررسی واقعی کد', en: 'Project-based learning with code review', de: 'Projektbasiertes Lernen mit Code-Review' },
      { fa: 'آموزش کاربردی توسعه با AI و رعایت نکات امنیتی', en: 'Practical AI-assisted engineering with safety basics', de: 'Praxisnahe KI-Nutzung mit Sicherheitsgrundlagen' },
    ],
    deliverables: [
      { fa: 'سرفصل کامل و تمرین‌های عملی هر مسیر', en: 'Track syllabus & hands-on exercises', de: 'Lehrplan & praktische Übungen' },
    ],
    faqs: [
      {
        q: { fa: 'آیا دوره‌ها الان در حال برگزاری هستند؟', en: 'Are cohorts currently running?', de: 'Laufen die Kurse aktuell schon?' },
        a: { fa: 'خیر؛ در حال حاضر ثبت‌نام در لیست انتظار فعال است تا زمان‌بندی و سرفصل نهایی پس از تکمیل ظرفیت به علاقه‌مندان اعلام شود.', en: 'Not yet. The waitlist is open so we can share confirmed schedules as cohorts are finalized.', de: 'Noch nicht. Über die Warteliste informieren wir, sobald feste Termine stehen.' },
      },
    ],
  },
  {
    slug: 'personal-websites',
    title: {
      fa: 'طراحی سایت شخصی و برند فردی',
      en: 'Personal & Portfolio Websites',
      de: 'Persönliche Websites & Portfolios',
    },
    shortDesc: {
      fa: 'سایت معرفی حرفه‌ای، رزومه آنلاین، گالری نمونه کار و وبلاگ تخصصی برای مدیران، مدرسان، پزشکان، وکلا و مشاوران.',
      en: 'Clean personal branding site, online resume, showcase gallery, and article hub for founders, consultants, and specialists.',
      de: 'Persönliche Markenwebsite mit Portfolio, Lebenslauf, Fachartikeln und direkter Termin- oder Beratungsanfrage.',
    },
    longDesc: {
      fa: 'حضور حرفه‌ای شما در جست‌وجوی نام برند شخصی، نخستین برداشت مخاطب و کارفرما را شکل می‌دهد. سایت شخصی EDX با سرعت بارگذاری بالا، سئو فنی روی نام و تخصص شما، بخش معرفی پروژه‌ها و فرم رزرو وقت مشاوره بدون شلوغی قالب‌های تکراری طراحی می‌شود.',
      en: 'Your personal search presence creates the very first impression. We build lightweight, fast personal websites centered around your expertise, curated case highlights, publications, and direct consultation booking.',
      de: 'Ihr Online-Auftritt prägt den ersten Eindruck. Wir gestalten schnelle, klare Personal Websites mit Fokus auf Expertise, Referenzen und direkte Kontaktaufnahme.',
    },
    seoTitle: {
      fa: 'طراحی سایت شخصی، رزومه و برند فردی',
      en: 'Personal Brand & Portfolio Website Design',
      de: 'Personal Brand & Portfolio Website erstellen',
    },
    seoDescription: {
      fa: 'طراحی سایت شخصی و رزومه با سرعت بالا، ساختار سئو و فرم رزرو مشاوره مناسب متخصصان، مدرسان و مدیران.',
      en: 'Fast, responsive personal websites for specialists, executives, and creators with clean SEO and booking intake.',
      de: 'Schnelle, responsive Personal Websites für Spezialisten und Berater mit sauberem SEO.',
    },
    primaryKeyword: { fa: 'طراحی سایت شخصی', en: 'personal website design', de: 'persönliche Website' },
    secondaryKeywords: [{ fa: 'سایت رزومه آنلاین', en: 'online portfolio site', de: 'Portfolio Website' }],
    category: 'web',
    iconName: 'UserCheck',
    image: EDX_ASSETS.studioTeam,
    whoNeedsIt: {
      fa: 'مشاوران کسب‌وکار، مدرسان، پزشکان، معماران، برنامه‌نویسان و مدیرانی که می‌خواهند اعتبار تخصصی خود را متمرکز و قابل جست‌وجو ارائه دهند.',
      en: 'Consultants, instructors, architects, engineers, and executives building an authoritative online home.',
      de: 'Berater, Dozenten, Architekten und Führungskräfte mit Bedarf an einem klaren Experten-Auftritt.',
    },
    problemSolved: {
      fa: 'جلوگیری از پراکندگی رزومه و نمونه کارها در شبکه‌های اجتماعی و ایجاد مرجع رسمی با دامنه اختصاصی.',
      en: 'Centralizes scattered social links and bios onto an owned, searchable personal domain.',
      de: 'Bündelt verstreute Profile und Referenzen auf einer eigenen, auffindbaren Domain.',
    },
    exampleScenario: {
      fa: 'صفحه معرفی کوتاه، فهرست دستاوردهای واقعی، مقالات تخصصی و فرم دریافت وقت مشاوره متصل به ایمیل و تلگرام.',
      en: 'Concise bio, selected work highlights, long-form articles, and a structured consultation request flow.',
      de: 'Kompaktes Profil, ausgewählte Arbeiten, Fachbeiträge und klares Beratungsformular.',
    },
    neededToStart: [
      { fa: 'بیوگرافی کوتاه، سوابق و حوزه‌های تخصصی', en: 'Short bio and key areas of focus', de: 'Kurzbiografie und Schwerpunkte' },
      { fa: 'تصویر باکیفیت و راه‌های ارتباط رسمی', en: 'Portrait photo and official channels', de: 'Porträtfoto und Kontaktkanäle' },
    ],
    pricingFactors: [
      { fa: 'تعداد صفحات، بخش وبلاگ و دو‌زبانه‌بودن', en: 'Page count, blog section, and language options', de: 'Seitenanzahl, Blog und Sprachen' },
    ],
    afterDelivery: {
      fa: 'تحویل دامنه و پنل ساده برای افزودن مقالات، رزومه یا نمونه پروژه‌های جدید.',
      en: 'Domain handover and a simple console for publishing updates and articles.',
      de: 'Domain-Übergabe und einfaches Panel für neue Artikel und Projekte.',
    },
    features: [
      { fa: 'ساختار معرفی، رزومه، مقالات و فرم مشاوره اختصاصی', en: 'Bio, portfolio, blog & direct inquiry flow', de: 'Profil, Portfolio, Blog & Anfrageformular' },
      { fa: 'طراحی واکنش‌گرا با سرعت بارگذاری بالا در موبایل', en: 'Mobile-first layout with crisp speed', de: 'Mobiles Design mit schnellen Ladezeiten' },
    ],
    deliverables: [
      { fa: 'وب‌سایت شخصی کامل روی دامنه شما + پنل انتشار مقاله', en: 'Live personal site & article editor', de: 'Fertige Personal Website & Artikel-Editor' },
    ],
    faqs: [
      {
        q: { fa: 'آیا برای سایت شخصی هم امکان چندزبانه‌شدن وجود دارد؟', en: 'Can a personal site be bilingual?', de: 'Ist eine Zweisprachigkeit möglich?' },
        a: { fa: 'بله؛ بسیاری از متخصصان نسخه فارسی و انگلیسی را همزمان برای معرفی بین‌المللی سفارش می‌دهند.', en: 'Yes, Persian and English/German layouts can be built together cleanly.', de: 'Ja, Persisch, Englisch und Deutsch lassen sich sauber kombinieren.' },
      },
    ],
  },
  {
    slug: 'medical-websites',
    title: {
      fa: 'طراحی سایت پزشکی، کلینیک و نوبت‌دهی',
      en: 'Medical & Clinic Appointment Websites',
      de: 'Arztpraxis- & Klinik-Websites',
    },
    shortDesc: {
      fa: 'وب‌سایت تخصصی پزشکان، کلینیک‌ها و مراکز درمانی با سیستم نوبت‌دهی آنلاین، معرفی خدمات درمانی و سئو محلی.',
      en: 'Clean websites for doctors, clinics, and medical centers with online booking, service guides, and patient-friendly mobile UX.',
      de: 'Vertrauensvolle Websites für Ärzte und Kliniken mit Online-Terminbuchung und verständlichen Leistungsseiten.',
    },
    longDesc: {
      fa: 'بیماران هنگام جست‌وجوی پزشک یا کلینیک به دنبال آرامش بصری، دسترسی سریع به آدرس و ساعات حضور، معرفی شفاف خدمات درمانی و رزرو نوبت بدون تماس‌های طولانی هستند. طراحی سایت پزشکی EDX بر خوانایی بالا، نوبت‌دهی دقیق و ساختار علمی محتوا تمرکز دارد.',
      en: 'Patients look for clarity, clinic hours, transparent treatments, and straightforward appointment scheduling without phone hold times.',
      de: 'Patienten erwarten klare Informationen, Sprechzeiten, verständliche Behandlungen und unkomplizierte Terminvereinbarung.',
    },
    seoTitle: {
      fa: 'طراحی سایت پزشکی و نوبت‌دهی آنلاین کلینیک',
      en: 'Medical & Doctor Appointment Website Design',
      de: 'Website für Arztpraxis mit Online-Termin',
    },
    seoDescription: {
      fa: 'ساخت وب‌سایت پزشکی، دندانپزشکی و کلینیک تخصصی با پنل نوبت‌دهی، معرفی پزشکان، مقالات علمی و سئو.',
      en: 'Medical clinic websites featuring online appointment scheduling, physician directories, and medical SEO architecture.',
      de: 'Praxis-Websites mit Terminbuchung, Ärzteteam-Profilen und sauberer lokaler Sichtbarkeit.',
    },
    primaryKeyword: { fa: 'طراحی سایت پزشکی', en: 'medical website design', de: 'Arztpraxis Website' },
    secondaryKeywords: [{ fa: 'سایت نوبت دهی پزشکان', en: 'doctor booking website', de: 'Online Terminbuchung Arzt' }],
    category: 'web',
    iconName: 'Stethoscope',
    image: EDX_ASSETS.irMedicalWeb,
    whoNeedsIt: {
      fa: 'پزشکان متخصص، دندانپزشکان، کلینیک‌های زیبایی و مراکز درمانی که نوبت‌دهی منظم و معرفی خدمات دقیق می‌خواهند.',
      en: 'Physicians, dental studios, aesthetic clinics, and outpatient centers.',
      de: 'Fachärzte, Zahnarztpraxen und medizinische Zentren.',
    },
    problemSolved: {
      fa: 'کاهش تماس‌های تکراری منشی برای ساعت ویزیت و افزایش اعتماد بیماران پیش از مراجعه حضوری.',
      en: 'Reduces repetitive scheduling calls while making clinic details effortless to verify.',
      de: 'Entlastet die Praxisannahme und schafft Vertrauen vor dem ersten Besuch.',
    },
    exampleScenario: {
      fa: 'پورتال کلینیک چندتخصصی با لیست پزشکان، تقویم زمان‌های آزاد، پیامک یا اعلان یادآور نوبت و صفحات توضیح روش‌های درمان.',
      en: 'Multi-specialist portal with doctor profiles, open slot selection, and educational treatment pages.',
      de: 'Klinikportal mit Arztprofilen, freien Zeitfenstern und verständlichen Behandlungsinfos.',
    },
    neededToStart: [
      { fa: 'لیست پزشکان، تخصص‌ها، ساعات کاری و نشانی مطب', en: 'Specialist list, clinic hours, and address', de: 'Ärzteteam, Sprechzeiten und Standort' },
      { fa: 'قواعد نوبت‌دهی (مدت هر ویزیت، روزهای فعال)', en: 'Booking slot intervals and availability rules', de: 'Terminregeln und Zeitfenster' },
    ],
    pricingFactors: [
      { fa: 'ساده بودن فرم رزرو یا پیاده‌سازی تقویم کامل چند پزشک', en: 'Simple intake form vs multi-doctor calendar sync', de: 'Einfaches Formular vs. Mehr-Arzt-Kalender' },
    ],
    afterDelivery: {
      fa: 'آموزش پذیرش و منشی برای مدیریت نوبت‌ها، بستن روزهای تعطیل و انتشار مقاله‌های سلامت.',
      en: 'Reception staff onboarding for slot updates and publishing patient guides.',
      de: 'Schulung des Praxisteams für Terminverwaltung und Patientenhinweise.',
    },
    features: [
      { fa: 'نوبت‌دهی آنلاین و فیلتر بر اساس تخصص و روز حضور', en: 'Online slot selection by specialty & schedule', de: 'Online-Terminwahl nach Fachbereich' },
      { fa: 'معرفی پزشکان، مجوزها و دسترسی سریع به نقشه و ساعات کار', en: 'Doctor bios, credentials & clear directions', de: 'Arztprofile & klare Anfahrtshinweise' },
      { fa: 'رعایت اصول سئو پزشکی برای جست‌وجوهای محلی', en: 'Clean medical & local search structure', de: 'Saubere Struktur für lokale Suche' },
    ],
    deliverables: [
      { fa: 'وب‌سایت کلینیک + پنل مدیریت نوبت و محتوا', en: 'Clinic website & appointment admin panel', de: 'Praxis-Website & Terminverwaltung' },
    ],
    faqs: [
      {
        q: { fa: 'آیا بیمار می‌تواند قبل از مراجعه نوع خدمت را انتخاب کند؟', en: 'Can patients select service type when booking?', de: 'Können Patienten die Leistungsart vorab wählen?' },
        a: { fa: 'بله؛ فرم رزرو بر اساس پزشک و نوع خدمت درمانی قابل تنظیم است.', en: 'Yes, booking steps adapt to both practitioner and consultation type.', de: 'Ja, Buchungsformulare lassen sich nach Arzt und Leistung gliedern.' },
      },
    ],
  },
  {
    slug: 'legal-websites',
    title: {
      fa: 'طراحی سایت وکالت و مؤسسه حقوقی',
      en: 'Law Firm & Legal Advisory Websites',
      de: 'Websites für Kanzleien & Rechtsberatung',
    },
    shortDesc: {
      fa: 'طراحی رسمی و باوقار برای وکلای دادگستری و مؤسسات حقوقی با رزرو وقت مشاوره و دسته‌بندی حوزه‌های حقوقی.',
      en: 'Dignified, structured websites for lawyers and legal firms featuring practice areas, articles, and consultation scheduling.',
      de: 'Seriöse Kanzlei-Websites mit Rechtsgebieten, Fachbeiträgen und sicherer Beratungsanfrage.',
    },
    longDesc: {
      fa: 'در حوزه حقوقی، اعتبار و نظم ظاهر سایت مستقیماً روی اطمینان موکل اثر می‌گذارد. ما وب‌سایت وکالت را با طراحی متین، دسته‌بندی روشن دعاوی (حقوقی، کیفری، خانواده، قراردادهای تجاری، مهاجرت) و سیستم ثبت درخواست مشاوره طراحی می‌کنیم.',
      en: 'Credibility and calm visual hierarchy matter most in legal practice. We organize practice areas, legal insights, and confidential consultation intake clearly.',
      de: 'Seriosität und klare Struktur entscheiden bei Kanzleien. Wir gliedern Rechtsgebiete, Publikationen und vertrauliche Kontaktaufnahme.',
    },
    seoTitle: {
      fa: 'طراحی سایت وکالت و دفاتر حقوقی',
      en: 'Law Firm Website Design',
      de: 'Kanzlei Website erstellen',
    },
    seoDescription: {
      fa: 'طراحی سایت اختصاصی وکیل و مؤسسه حقوقی با رزرو وقت مشاوره آنلاین، بخش مقالات حقوقی و سئو تخصصی.',
      en: 'Authoritative legal websites with practice guides, appointment requests, and structured SEO.',
      de: 'Professionelle Websites für Rechtsanwälte und Kanzleien mit Terminanfrage und SEO.',
    },
    primaryKeyword: { fa: 'طراحی سایت وکالت', en: 'law firm website design', de: 'Rechtsanwalt Website' },
    secondaryKeywords: [{ fa: 'سایت موسسه حقوقی', en: 'legal advisory portal', de: 'Kanzlei Portal' }],
    category: 'web',
    iconName: 'Scale',
    image: EDX_ASSETS.irLegalTourismWeb,
    whoNeedsIt: {
      fa: 'وکلای پایه یک، دفاتر داوری، مؤسسات حقوقی شرکتی و مشاوران امور ثبتی و مهاجرتی.',
      en: 'Attorneys, corporate law firms, arbitration offices, and legal consultants.',
      de: 'Rechtsanwälte, Wirtschaftskanzleien und Rechtsberater.',
    },
    problemSolved: {
      fa: 'حذف ظاهر شلوغ یا غیرحرفه‌ای و فراهم‌کردن مسیر منظم برای دریافت شرح مختصر پرونده قبل از جلسه مشاوره.',
      en: 'Provides structured case-intake prior to consultation calls while conveying institutional poise.',
      de: 'Ermöglicht eine strukturierte Ersteinschätzung vor dem Erstgespräch.',
    },
    exampleScenario: {
      fa: 'سایت مؤسسه حقوقی با صفحات جداگانه برای دعاوی ملکی، قراردادها، ثبت شرکت و فرم محرمانه وقت مشاوره.',
      en: 'Dedicated landing pages for corporate, real estate, and contract law paired with an encrypted intake form.',
      de: 'Eigene Seiten für Vertragsrecht, Immobilienrecht und Gesellschaftsrecht mit vertraulicher Anfrage.',
    },
    neededToStart: [
      { fa: 'حوزه‌های تخصصی و سوابق علمی و حرفه‌ای', en: 'Practice areas and team credentials', de: 'Rechtsgebiete und Qualifikationen' },
      { fa: 'ساختار وقت مشاوره (حضوری یا آنلاین)', en: 'Consultation format (in-person or online)', de: 'Beratungsart (vor Ort oder online)' },
    ],
    pricingFactors: [
      { fa: 'تعداد صفحات حوزه‌های حقوقی و نیاز به درگاه رزرو مشاوره', en: 'Practice area pages and paid booking gateway needs', de: 'Anzahl der Rechtsgebiete und Buchungsfunktionen' },
    ],
    afterDelivery: {
      fa: 'پنل انتشار مقالات حقوقی و مدیریت درخواست‌های مشاوره به‌شکل امن.',
      en: 'Editorial panel for legal publications and secure intake routing.',
      de: 'Redaktionsbereich für Fachartikel und sichere Anfragenverwaltung.',
    },
    features: [
      { fa: 'معرفی تخصص‌ها، سوابق و مقالات تحلیلی حقوقی', en: 'Structured practice areas & legal publications', de: 'Klare Rechtsgebiete & Fachartikel' },
      { fa: 'فرم درخواست مشاوره و رزرو وقت آنلاین', en: 'Online consultation request & scheduling', de: 'Online-Beratungsanfrage & Terminwahl' },
      { fa: 'سئو هدفمند برای جذب موکل بر اساس نوع پرونده', en: 'Focused SEO architecture per practice area', de: 'Gezielte SEO-Struktur je Rechtsgebiet' },
    ],
    deliverables: [
      { fa: 'سایت مؤسسه حقوقی + فرم‌های دریافت پرونده', en: 'Law firm website & intake workflow', de: 'Kanzlei-Website & Mandatsanfrage' },
    ],
    faqs: [
      {
        q: { fa: 'آیا امکان پرداخت آنلاین هزینه مشاوره حقوقی وجود دارد؟', en: 'Can consultation fees be paid online?', de: 'Können Beratungshonorare online gezahlt werden?' },
        a: { fa: 'بله؛ در صورت نیاز، اتصال به درگاه پرداخت برای ثبت قطعی وقت مشاوره تلفنی یا آنلاین پیاده‌سازی می‌شود.', en: 'Yes, optional payment gateway checkout can confirm booked sessions.', de: 'Ja, eine optionale Zahlungsanbindung zur Terminbestätigung ist möglich.' },
      },
    ],
  },
  {
    slug: 'tourism-websites',
    title: {
      fa: 'طراحی سایت گردشگری، آژانس مسافرتی و رزرو تور',
      en: 'Tourism, Travel Agency & Tour Booking Sites',
      de: 'Tourismus- & Reisebüro-Websites',
    },
    shortDesc: {
      fa: 'وب‌سایت آژانس‌های گردشگری و رزرواسیون تور با فیلتر مقصد، تاریخ حرکت، گالری سفر و درخواست آنلاین رزرو.',
      en: 'Travel and tour booking websites with destination filters, itinerary breakdowns, hotel galleries, and reservation forms.',
      de: 'Reise- und Tourismusportale mit Zielfiltern, Reiseverläufen, Galerien und Online-Reservierung.',
    },
    longDesc: {
      fa: 'مسافر پیش از رزرو تور می‌خواهد برنامه روزانه سفر، خدمات هتل، شرایط کنسلی و قیمت شفاف را در موبایل ببیند و مقایسه کند. سایت‌های گردشگری EDX با فیلتر سریع مقاصد داخلی و خارجی، نمایش گالری باکیفیت و پنل مدیریت پکیج‌های سفر ساخته می‌شوند.',
      en: 'Travelers want fast mobile itineraries, clear inclusions, visual previews, and easy inquiry/booking before committing.',
      de: 'Reisende wünschen sich übersichtliche Tagesprogramme, klare Leistungen, hochwertige Bilder und einfache Buchungsanfragen.',
    },
    seoTitle: {
      fa: 'طراحی سایت گردشگری و رزرواسیون تور',
      en: 'Tourism & Tour Booking Website Design',
      de: 'Tourismus- & Buchungswebsite erstellen',
    },
    seoDescription: {
      fa: 'طراحی وب‌سایت آژانس مسافرتی، معرفی تورها و هتل‌ها، فیلتر تاریخ و مقصد و دریافت آنلاین درخواست سفر.',
      en: 'Travel agency and tour showcase websites with responsive itineraries, hotel listings, and online reservation requests.',
      de: 'Websites für Reiseveranstalter mit Tour-Filtern, Hotelinfos und Online-Reservierung.',
    },
    primaryKeyword: { fa: 'طراحی سایت گردشگری', en: 'tourism website design', de: 'Tourismus Website' },
    secondaryKeywords: [{ fa: 'سایت آژانس مسافرتی', en: 'travel agency portal', de: 'Reisebüro Portal' }],
    category: 'web',
    iconName: 'Plane',
    image: EDX_ASSETS.irLegalTourismWeb,
    whoNeedsIt: {
      fa: 'آژانس‌های مسافرتی، برگزارکنندگان تورهای طبیعت‌گردی و فرهنگی، اقامتگاه‌های بوم‌گردی و خدمات ویزا.',
      en: 'Travel agencies, eco-tour operators, boutique hotels, and visa consultancies.',
      de: 'Reisebüros, Touranbieter, Boutique-Hotels und Visa-Agenturen.',
    },
    problemSolved: {
      fa: 'جایگزینی ارسال PDFهای سنگین برنامه سفر در واتس‌اپ با صفحات زنده، قابل جست‌وجو و همیشه به‌روز.',
      en: 'Replaces cluttered chat PDFs with clean, filterable live tour pages.',
      de: 'Ersetzt umständliche Chat-PDFs durch filterbare, stets aktuelle Reiseangebote.',
    },
    exampleScenario: {
      fa: 'فهرست تورهای فصلی با فیلتر کشور/شهر، جدول برنامه سفر روزبه‌روز، گالری اقامتگاه و دکمه رزرو مستقیم.',
      en: 'Seasonal tour catalog with destination filters, day-by-day tabs, and direct reservation intake.',
      de: 'Saisonaler Reisekatalog mit Zielfiltern, Tagesablauf und direkter Reservierung.',
    },
    neededToStart: [
      { fa: 'دسته‌بندی تورها یا خدمات سفر و تصاویر باکیفیت', en: 'Tour categories and high-resolution travel imagery', de: 'Reisekategorien und hochwertige Bilder' },
    ],
    pricingFactors: [
      { fa: 'فرم رزرو یا اتصال به درگاه و وب‌سرویس پرواز/هتل', en: 'Booking request flow vs external GDS/hotel API links', de: 'Anfrageformular vs. externe Buchungs-APIs' },
    ],
    afterDelivery: {
      fa: 'پنل مدیریت برای تعریف تور جدید، تغییر ظرفیت و به‌روزرسانی قیمت فصلی.',
      en: 'Easy admin console for adding seasonal packages and updating capacity.',
      de: 'Einfache Pflege neuer Reisepakete und saisonaler Preise.',
    },
    features: [
      { fa: 'معرفی پکیج تورها، هتل‌ها و برنامه سفر روزانه', en: 'Detailed itineraries, hotels & inclusions', de: 'Übersichtliche Touren, Hotels & Leistungen' },
      { fa: 'فیلتر بر اساس مقصد، بودجه و تاریخ حرکت', en: 'Filter by destination, dates & budget', de: 'Filter nach Ziel, Zeitraum & Budget' },
      { fa: 'طراحی سریع موبایل برای مسافرانی که در حرکت هستند', en: 'Mobile-first booking & inquiry experience', de: 'Schnelle mobile Buchungserfahrung' },
    ],
    deliverables: [
      { fa: 'پورتال گردشگری + پنل تعریف و ویرایش تورها', en: 'Tourism site & package management panel', de: 'Tourismusportal & Paketverwaltung' },
    ],
    faqs: [
      {
        q: { fa: 'آیا امکان تعریف تورهای چندزبانه برای گردشگران ورودی وجود دارد؟', en: 'Can we build multilingual tour sites for inbound travelers?', de: 'Sind mehrsprachige Seiten für internationale Gäste möglich?' },
        a: { fa: 'بله؛ ساختار دوزبانه یا سه‌زبانه (فارسی/انگلیسی/آلمانی) برای جذب گردشگران ورودی قابل پیاده‌سازی است.', en: 'Yes, multilingual FA/EN/DE structures work out of the box.', de: 'Ja, mehrsprachige Auftritte in Persisch, Englisch und Deutsch sind problemlos möglich.' },
      },
    ],
  },
  {
    slug: 'real-estate-websites',
    title: {
      fa: 'طراحی سایت املاک و نمایشگاه فایل ملک',
      en: 'Real Estate & Property Portal Design',
      de: 'Immobilien-Website & Objektportal',
    },
    shortDesc: {
      fa: 'سامانه مشاوره املاک با جست‌وجوی پیشرفته بر اساس محله، متراژ و قیمت، ثبت آسان فایل و بهینه‌سازی سئو محلی.',
      en: 'Modern real estate portals featuring neighborhood, area, and budget filters, easy agent listings, and local search architecture.',
      de: 'Moderne Immobilienportale mit Filtern nach Lage, Fläche und Budget sowie einfacher Objektverwaltung.',
    },
    longDesc: {
      fa: 'مشتری خرید یا اجاره ملک می‌خواهد در لحظه بین مناطق شهر، متراژ، تعداد خواب و محدوده بودجه فیلتر بزند و بدون سردرگمی عکس‌ها و موقعیت ملک را ببیند. در سایت املاک EDX، پنل کارشناسان برای ثبت سریع فایل و سئو صفحه هر محله به‌شکل اصولی پیاده‌سازی می‌شود.',
      en: 'Buyers expect instant filtering by neighborhood, square meters, bedrooms, and budget alongside high-resolution galleries and clear agent contact.',
      de: 'Interessenten erwarten schnelle Filter nach Bezirk, Wohnfläche und Preis sowie klare Objektgalerien.',
    },
    seoTitle: {
      fa: 'طراحی سایت املاک و ثبت آگهی تخصصی',
      en: 'Real Estate Website & Property Search Portal',
      de: 'Immobilienportal entwickeln lassen',
    },
    seoDescription: {
      fa: 'ساخت وب‌سایت املاک و دپارتمان مسکن با فیلتر پیشرفته، گالری ملک، پنل ثبت فایل برای مشاوران و سئو محلی.',
      en: 'Real estate websites with advanced filtering, agent dashboards, and neighborhood SEO.',
      de: 'Immobilien-Websites mit Suchfiltern, Makler-Panel und lokalem SEO.',
    },
    primaryKeyword: { fa: 'طراحی سایت املاک', en: 'real estate website design', de: 'Immobilien Website' },
    secondaryKeywords: [{ fa: 'سایت مشاور املاک', en: 'property listing portal', de: 'Maklerportal' }],
    category: 'web',
    iconName: 'Home',
    image: EDX_ASSETS.irRealestateWeb,
    whoNeedsIt: {
      fa: 'دپارتمان‌های تخصصی املاک، آژانس‌های معاملات مسکن، هلدینگ‌های سرمایه گذاری ملکی و فروشندگان پروژه‌های لوکس.',
      en: 'Real estate brokerages, residential property departments, and luxury development marketers.',
      de: 'Immobilienmakler, Bauträger und Projektvermarkter.',
    },
    problemSolved: {
      fa: 'جلوگیری از وابستگی کامل به آگهی‌های عمومی و ایجاد پایگاه داده اختصاصی فایل‌ها زیر نام برند خودتان.',
      en: 'Builds an independent branded property database rather than relying solely on third-party classifieds.',
      de: 'Schafft ein eigenes, unabhängiges Immobilienportal unter Ihrer Marke.',
    },
    exampleScenario: {
      fa: 'جست‌وجوی ملک در مناطق تهران یا شهرهای بزرگ با فیلتر متراژ/بودجه/تعداد خواب و دکمه هماهنگی بازدید.',
      en: 'Property search across Tehran/major districts by area, price, and rooms with direct tour scheduling.',
      de: 'Objektsuche nach Stadtteil, Fläche und Budget mit direkter Besichtigungsanfrage.',
    },
    neededToStart: [
      { fa: 'نوع فایل‌ها (فروش، رهن و اجاره، پیش‌فروش، تجاری) و فیلترهای کلیدی', en: 'Listing categories and priority filter attributes', de: 'Objektarten und gewünschte Suchfilter' },
    ],
    pricingFactors: [
      { fa: 'تعداد سطوح کاربری مشاوران و امکانات نقشه یا مقایسه ملک', en: 'Agent permission tiers and map/comparison features', de: 'Maklerrollen sowie Karten- oder Vergleichsfunktionen' },
    ],
    afterDelivery: {
      fa: 'آموزش سریع کارشناسان املاک برای ثبت عکس، مشخصات و برچسب وضعیت فایل (موجود/واگذار شد).',
      en: 'Quick agent onboarding for adding photos, specs, and availability status.',
      de: 'Kurze Einweisung für Makler zur Pflege von Fotos, Daten und Status.',
    },
    features: [
      { fa: 'جست‌وجوی پیشرفته ملک بر اساس محله، متراژ و قیمت', en: 'Fast property filters by location, area & budget', de: 'Suchfilter nach Lage, Fläche & Budget' },
      { fa: 'پنل ثبت و مدیریت آسان فایل‌های املاک برای مشاوران', en: 'Clean agent listing & status console', de: 'Einfaches Objekt-Management für Makler' },
      { fa: 'ساختار فنی سئو محلی برای جذب خریداران و فروشندگان واقعی', en: 'Local SEO structure per neighborhood & property type', de: 'Lokale SEO-Struktur je Stadtteil' },
    ],
    deliverables: [
      { fa: 'پورتال املاک + پنل مدیریت فایل و سرنخ', en: 'Property portal & lead/listing admin', de: 'Immobilienportal & Objektverwaltung' },
    ],
    faqs: [
      {
        q: { fa: 'آیا چند مشاور املاک می‌توانند همزمان فایل ثبت کنند؟', en: 'Can multiple agents upload listings?', de: 'Können mehrere Makler gleichzeitig Objekte pflegen?' },
        a: { fa: 'بله؛ با تفکیک دسترسی کارشناسان، هر مشاور فایل‌های خود را ثبت می‌کند و مدیر مجموعه کنترل نهایی را دارد.', en: 'Yes, role permissions allow multiple agents to manage listings under admin approval.', de: 'Ja, rollenbasierte Zugänge erlauben getrennte Pflege mit Admin-Freigabe.' },
      },
    ],
  },
  {
    slug: 'construction-websites',
    title: {
      fa: 'طراحی سایت ساختمانی، عمرانی و معماری',
      en: 'Construction, Engineering & Architecture Sites',
      de: 'Bau- & Architektur-Websites',
    },
    shortDesc: {
      fa: 'وب‌سایت شرکت‌های ساختمانی، انبوه‌سازی و دفاتر معماری برای نمایش پروژه، پیشرفت ساخت و رزومه مهندسی.',
      en: 'Visual showcase portals for construction companies, developers, and architecture studios with project timelines and specs.',
      de: 'Repräsentative Websites für Bauunternehmen, Projektentwickler und Architekturbüros.',
    },
    longDesc: {
      fa: 'در پروژه‌های ساختمانی و عمرانی، سرمایه‌گذاران و خریداران واحدها پیش از تصمیم‌گیری می‌خواهند سوابق اجرا، مشخصات سازه، موقعیت جغرافیایی پروژه‌های در حال ساخت و گالری مراحل اجرا را با کیفیت بالا ببینند.',
      en: 'Investors and property buyers examine past builds, structural specifications, and visual construction progress before engaging.',
      de: 'Investoren und Käufer prüfen Referenzen, Bauqualität und Projektfortschritt vor jeder Entscheidung.',
    },
    seoTitle: {
      fa: 'طراحی سایت شرکت ساختمانی و معماری',
      en: 'Construction & Architecture Corporate Website',
      de: 'Bauunternehmen & Architektur Website',
    },
    seoDescription: {
      fa: 'ساخت وب‌سایت پروژه‌های ساختمانی، انبوه‌سازی و استودیوهای معماری با نمایش گالری، فازبندی پروژه و فرم ارتباط.',
      en: 'Architectural and construction websites highlighting finished builds, in-progress milestones, and inquiry channels.',
      de: 'Websites für Bauprojekte und Architekturbüros mit Galerien, Projektphasen und direktem Kontakt.',
    },
    primaryKeyword: { fa: 'طراحی سایت ساختمانی', en: 'construction website design', de: 'Bauunternehmen Website' },
    secondaryKeywords: [{ fa: 'سایت دفتر معماری', en: 'architecture portfolio website', de: 'Architekturbüro Website' }],
    category: 'web',
    iconName: 'HardHat',
    image: EDX_ASSETS.irRealestateWeb,
    whoNeedsIt: {
      fa: 'شرکت‌های عمرانی و پیمانکاری، سازندگان پروژه‌های مسکونی و تجاری و دفاتر طراحی معماری.',
      en: 'Civil contractors, residential/commercial developers, and architectural studios.',
      de: 'Bauunternehmen, Projektentwickler und Architekturbüros.',
    },
    problemSolved: {
      fa: 'ارائه منظم سوابق مهندسی و مشخصات فنی پروژه‌ها در قالبی متناسب با ارزش واقعی پروژه‌ها.',
      en: 'Presents structural credentials and multi-phase builds with crisp visual authority.',
      de: 'Präsentiert technische Kompetenz und laufende Bauvorhaben hochwertig und geordnet.',
    },
    exampleScenario: {
      fa: 'صفحه اختصاصی هر پروژه با متراژ کل، طبقات، درصد پیشرفت و فرم ثبت درخواست پیش‌خرید یا همکاری پیمانکاری.',
      en: 'Dedicated project detail pages showing specifications, floor plans, progress photos, and sales inquiries.',
      de: 'Eigene Projektseiten mit Kennzahlen, Grundrissen, Baufortschritt und Vertriebskontakt.',
    },
    neededToStart: [
      { fa: 'عکس‌های پروژه‌های اجراشده یا در حال ساخت و مشخصات کلی', en: 'Project photography and technical briefs', de: 'Projektfotos und technische Eckdaten' },
    ],
    pricingFactors: [
      { fa: 'تعداد صفحات پروژه و نیاز به کاتالوگ دانلودی یا چندزبانه‌سازی', en: 'Project showcase count and bilingual/trilingual scope', de: 'Anzahl der Projektseiten und Sprachfassungen' },
    ],
    afterDelivery: {
      fa: 'پنل ساده برای به‌روزرسانی تصاویر پیشرفت پروژه و اضافه کردن پروژه‌های جدید.',
      en: 'Simple panel for posting construction progress updates and new builds.',
      de: 'Einfaches Panel für Baufortschritts-Updates und neue Referenzen.',
    },
    features: [
      { fa: 'معرفی پروژه‌های اجراشده و در حال ساخت با تفکیک مشخصات', en: 'Completed & ongoing project directories', de: 'Referenz- und laufende Bauprojekte' },
      { fa: 'گالری معماری باکیفیت و نمایش واکنش‌گرا در موبایل', en: 'High-resolution architectural galleries', de: 'Hochauflösende Architekturgalerien' },
    ],
    deliverables: [
      { fa: 'وب‌سایت شرکت ساختمانی + بخش مدیریت پروژه‌ها', en: 'Construction website & project showcase CMS', de: 'Bau-Website & Projektverwaltung' },
    ],
    faqs: [
      {
        q: { fa: 'آیا فایل کاتالوگ یا نقشه پلان هم قابل دانلود روی سایت خواهد بود؟', en: 'Can visitors download PDF brochures or floor plans?', de: 'Können Besucher Exposés oder Grundrisse herunterladen?' },
        a: { fa: 'بله؛ امکان قرار دادن فایل PDF کاتالوگ و نقشه‌ها با کنترل دسترسی یا فرم دریافت اطلاعات وجود دارد.', en: 'Yes, downloadable project brochures and floor-plan PDFs can be included cleanly.', de: 'Ja, PDF-Exposés und Grundrisse lassen sich sauber integrieren.' },
      },
    ],
  },
  {
    slug: 'wordpress-websites',
    title: {
      fa: 'طراحی سایت وردپرس حرفه‌ای',
      en: 'Custom WordPress & WooCommerce Builds',
      de: 'Individuelle WordPress-Websites',
    },
    shortDesc: {
      fa: 'طراحی تم اختصاصی و بهینه وردپرس با سرعت بارگذاری بالا، ساختار سئو و مدیریت آسان برای تیم‌هایی که وردپرس می‌خواهند.',
      en: 'Clean, fast WordPress and WooCommerce sites engineered without bloated page builders and secured for long-term editing.',
      de: 'Schnelle, saubere WordPress-Websites ohne überladene Baukästen und mit klarer Redaktionspflege.',
    },
    longDesc: {
      fa: 'وقتی کسب‌وکاری به دنبال راه‌اندازی اقتصادی‌تر یا استفاده از اکوسیستم افزونه‌های وردپرس و ووکامرس است، مهم‌ترین چالش جلوگیری از کندی و آسیب‌پذیری‌های امنیتی است. ما به‌جای نصب قالب‌های سنگین آماده، ساختار تمیز، سبک و امن وردپرسی تحویل می‌دهیم.',
      en: 'When WordPress or WooCommerce fits your budget and workflow best, we avoid sluggish all-in-one themes and build a lean, well-hardened setup.',
      de: 'Wenn WordPress wirtschaftlich die beste Wahl ist, setzen wir auf schlanke, schnelle und gehärtete Systeme statt schwerer Fertig-Themes.',
    },
    seoTitle: {
      fa: 'طراحی سایت وردپرس سبک، سریع و سئو شده',
      en: 'Fast & Secure Custom WordPress Website Design',
      de: 'Schnelle & sichere WordPress-Entwicklung',
    },
    seoDescription: {
      fa: 'طراحی تم اختصاصی وردپرس بدون سنگینی قالب‌های آماده، بهینه‌سازی سرعت، امنیت و آموزش مدیریت کامل سایت.',
      en: 'Lean WordPress websites built for editorial control, SEO readiness, and stable performance.',
      de: 'Schlanke WordPress-Websites mit Fokus auf Geschwindigkeit, SEO und Sicherheit.',
    },
    primaryKeyword: { fa: 'طراحی سایت وردپرس', en: 'WordPress website design', de: 'WordPress Website erstellen' },
    secondaryKeywords: [{ fa: 'ساخت فروشگاه ووکامرس', en: 'WooCommerce store design', de: 'WooCommerce Shop' }],
    category: 'web',
    iconName: 'Globe',
    image: EDX_ASSETS.corporateWeb,
    whoNeedsIt: {
      fa: 'کسب‌وکارها، وبلاگ‌های تخصصی و فروشگاه‌هایی که آشنایی قبلی با پیشخوان وردپرس دارند و سرعت تحویل برایشان مهم است.',
      en: 'Teams familiar with the WordPress dashboard seeking rapid, cost-effective launch and flexible plugins.',
      de: 'Teams, die WordPress bereits kennen und ein wirtschaftliches, redaktionell flexibles System suchen.',
    },
    problemSolved: {
      fa: 'جلوگیری از شلوغی و کندی قالب‌های بازاری و نصب کنترل‌شده فقط افزونه‌های ضروری و معتبر.',
      en: 'Eliminates page-builder bloat and unmaintained plugins that break updates.',
      de: 'Vermeidet langsame Theme-Baukästen und riskante Plugin-Ansammlungen.',
    },
    exampleScenario: {
      fa: 'سایت شرکتی یا فروشگاهی ووکامرس با قالب سبک، کش بهینه، درگاه پرداخت و امنیت سخت‌گیرانه ورود.',
      en: 'Clean WooCommerce shop with tuned caching, secure checkout, and hardened login protection.',
      de: 'Schlanker WooCommerce-Shop mit sauberem Caching, Checkout und abgesichertem Admin-Zugang.',
    },
    neededToStart: [
      { fa: 'هاست یا سرور مد نظر و فهرست امکانات ضروری', en: 'Hosting target and core plugin/feature requirements', de: 'Hosting-Ziel und benötigte Funktionen' },
    ],
    pricingFactors: [
      { fa: 'طراحی قالب اختصاصی یا سفارشی‌سازی سبک، و تعداد امکانات فروشگاه', en: 'Custom theme depth and WooCommerce module complexity', de: 'Theme-Individualisierung und Shop-Umfang' },
    ],
    afterDelivery: {
      fa: 'تحویل کامل پیشخوان وردپرس، تنظیم بکاپ خودکار و راهنمای به‌روزرسانی امن.',
      en: 'Full wp-admin handover, automated backup setup, and safe update checklist.',
      de: 'Vollständige Übergabe mit automatischem Backup und Update-Leitfaden.',
    },
    features: [
      { fa: 'طراحی سبک و ساختار مناسب برای بهینه‌سازی سئو', en: 'Lean structure ready for technical SEO', de: 'Schlanke Struktur für starkes SEO' },
      { fa: 'پیکربندی ایمن، بکاپ خودکار و بهینه‌سازی سرعت', en: 'Hardened configuration, backups & speed tuning', de: 'Abgesicherte Konfiguration & Backups' },
    ],
    deliverables: [
      { fa: 'سایت وردپرس کامل + تنظیمات امنیتی و کش', en: 'Complete WordPress site + security/cache tuning', de: 'Fertige WordPress-Seite + Sicherheit & Cache' },
    ],
    faqs: [
      {
        q: { fa: 'چه زمانی وردپرس را پیشنهاد می‌کنید و چه زمانی کدنویسی اختصاصی را؟', en: 'When do you recommend WordPress vs custom React/Node?', de: 'Wann empfehlen Sie WordPress und wann Individualentwicklung?' },
        a: { fa: 'اگر نیاز به داشبورد پیچیده، CRM اختصاصی یا سرعت اپلیکیشنی دارید، کدنویسی اختصاصی بهتر است؛ اگر سایت محتوایی یا فروشگاه استاندارد می‌خواهید وردپرس گزینه‌ای اقتصادی و سریع است.', en: 'Choose custom code for complex apps/CRM and scale; choose WordPress for standard editorial or WooCommerce sites on leaner budgets.', de: 'Für komplexe Plattformen empfehlen wir Individualcode, für klassische Redaktions- oder WooCommerce-Seiten wirtschaftlich WordPress.' },
      },
    ],
  },
  {
    slug: 'wordpress-support',
    title: {
      fa: 'پشتیبانی، امنیت و بهینه‌سازی سایت وردپرس',
      en: 'WordPress Care, Speed & Security Support',
      de: 'WordPress-Wartung, Sicherheit & Speed',
    },
    shortDesc: {
      fa: 'پایش مداوم، بکاپ‌گیری منظم، رفع خطاهای قالب و افزونه، افزایش سرعت و ایمن‌سازی سایت‌های وردپرسی فعلی.',
      en: 'Ongoing backups, core/plugin updates, error troubleshooting, malware hardening, and Core Web Vitals optimization for existing WordPress sites.',
      de: 'Laufende Backups, sichere Updates, Fehlerbehebung, Absicherung und Ladezeit-Optimierung bestehender WordPress-Seiten.',
    },
    longDesc: {
      fa: 'بسیاری از سایت‌های وردپرسی به‌دلیل به‌روزرسانی‌نشدن افزونه‌ها، خطای دیتابیس یا کندی شدید به مرور بازدید و فروش خود را از دست می‌دهند. تیم فنی ما نگهداری منظم، تست قبل از آپدیت و ایمن‌سازی فایل‌ها را بدون اختلال در سرویس زنده انجام می‌دهد.',
      en: 'Neglected plugins and unmonitored updates often take WordPress sites offline or degrade speed. We handle staged updates, backups, and technical troubleshooting reliably.',
      de: 'Veraltete Plugins führen häufig zu Ausfällen und Sicherheitslücken. Wir kümmern uns um Backups, geprüfte Updates und laufende Fehlerbehebung.',
    },
    seoTitle: {
      fa: 'پشتیبانی سایت وردپرس و افزایش سرعت و امنیت',
      en: 'WordPress Maintenance & Security Support',
      de: 'WordPress Support & Wartung',
    },
    seoDescription: {
      fa: 'خدمات پشتیبانی فنی سایت‌های وردپرس شامل بکاپ منظم، رفع خطا، پاکسازی و افزایش سرعت بارگذاری.',
      en: 'Reliable WordPress support plans covering backups, conflict debugging, security hardening, and speed improvements.',
      de: 'Verlässlicher WordPress-Support mit Backups, Fehleranalyse, Sicherheit und Performance-Tuning.',
    },
    primaryKeyword: { fa: 'پشتیبانی سایت وردپرس', en: 'WordPress support', de: 'WordPress Wartung' },
    secondaryKeywords: [{ fa: 'افزایش سرعت وردپرس', en: 'WordPress speed optimization', de: 'WordPress schneller machen' }],
    category: 'platform',
    iconName: 'LifeBuoy',
    image: EDX_ASSETS.academyCloud,
    whoNeedsIt: {
      fa: 'مالکان سایت‌ها و فروشگاه‌های وردپرسی که وقت یا تیم فنی برای آپدیت‌های حساس و رفع خطاهای ناگهانی ندارند.',
      en: 'WordPress and WooCommerce site owners lacking an in-house technician for sensitive updates and emergencies.',
      de: 'Website-Betreiber ohne eigenes Technikteam für Updates und schnelle Fehlerhilfe.',
    },
    problemSolved: {
      fa: 'جلوگیری از خطای بحرانی (صفحه سفید)، افت ناگهانی سرعت در موبایل و خطر هک یا باج‌افزار.',
      en: 'Prevents update crashes, sluggish mobile loading, and common vulnerability exploits.',
      de: 'Verhindert Update-Abstürze, langsame Mobilseiten und bekannte Sicherheitslücken.',
    },
    exampleScenario: {
      fa: 'رفع تداخل ووکامرس با درگاه پرداخت، کاهش حجم تصاویر و تنظیم کش تا سایت بدون خطا کار کند.',
      en: 'Resolving WooCommerce gateway conflicts, image compression, and reliable page caching.',
      de: 'Behebung von WooCommerce-Konflikten, Bildoptimierung und sauberem Caching.',
    },
    neededToStart: [
      { fa: 'آدرس سایت و دسترسی کنترل‌شده پیشخوان یا هاست جهت عیب‌یابی اولیه', en: 'Site URL and controlled staging/admin access', de: 'Website-URL und kontrollierter Admin-Zugang' },
    ],
    pricingFactors: [
      { fa: 'نوع بسته (رفع مشکل موردی یا پشتیبانی ماهانه/سالانه) و پیچیدگی سایت', en: 'One-off repair vs ongoing monthly/annual care tier', de: 'Einmalige Behebung vs. laufender Wartungsvertrag' },
    ],
    afterDelivery: {
      fa: 'گزارش شفاف موارد رفع‌شده، نسخه پشتیبان تمیز و وضعیت سلامت افزونه‌ها.',
      en: 'Clear changelog of fixes, verified backup point, and plugin health summary.',
      de: 'Übersichtlicher Maßnahmenbericht, sauberes Backup und Plugin-Status.',
    },
    features: [
      { fa: 'بکاپ‌گیری منظم و ایمن قبل از هر تغییر یا آپدیت', en: 'Scheduled backups prior to every update', de: 'Geplante Backups vor jedem Update' },
      { fa: 'بهینه‌سازی سرعت موبایل، کش و پاکسازی خطاهای فنی', en: 'Core Web Vitals speed & error resolution', de: 'Ladezeit-Tuning & technische Fehlerbehebung' },
    ],
    deliverables: [
      { fa: 'پایش سلامت، اصلاحات سرعت و برنامه نگهداری مداوم', en: 'Health audit, speed fixes & ongoing care log', de: 'Systemcheck, Speed-Fixes & Wartungsprotokoll' },
    ],
    faqs: [
      {
        q: { fa: 'اگر سایت وردپرسی فعلی خطا دارد، اول آن را بررسی می‌کنید؟', en: 'Can you fix an existing broken WordPress site first?', de: 'Beheben Sie zuerst bestehende Fehler auf unserer Seite?' },
        a: { fa: 'بله؛ ابتدا مشکل فعلی بررسی و گزارش شفاف داده می‌شود و پس از تایید شما اصلاح می‌گردد.', en: 'Yes, we inspect the root cause first and share a clear fix scope before proceeding.', de: 'Ja, wir analysieren zuerst die Ursache und klären den genauen Umfang vorab.' },
      },
    ],
  },
  {
    slug: 'seo-consulting',
    title: {
      fa: 'مشاوره تخصصی سئو و استراتژی محتوا',
      en: 'SEO Strategy & Content Consulting',
      de: 'SEO-Beratung & Content-Strategie',
    },
    shortDesc: {
      fa: 'تحلیل کلمات کلیدی هدف، نقشه راه تولید محتوای واقعی و راهنمای عملی تیم شما برای رشد پایدار ورودی گوگل.',
      en: 'Keyword research, competitor gap audits, internal linking blueprints, and honest guidance for your in-house team.',
      de: 'Keyword-Analyse, Wettbewerbsprüfung, interne Linkstruktur und praxisnahe Begleitung Ihres Teams.',
    },
    longDesc: {
      fa: 'اگر خودتان تیم تولید محتوا دارید اما نمی‌دانید دقیقاً روی چه موضوعاتی تمرکز کنید و چرا صفحات فعلی جایگاه نمی‌گیرند، مشاوره سئو نقشه راه شفاف ماهانه و چک‌لیست عملی در اختیارتان می‌گذارد — بدون ادعاهای پوچ درباره الگوریتم.',
      en: 'For teams producing their own content who need sharp keyword prioritization, technical guidance, and monthly review calls without agency lock-in.',
      de: 'Für Teams mit eigener Redaktion, die klare Prioritäten, technische Hinweise und regelmäßige Überprüfung suchen.',
    },
    seoTitle: {
      fa: 'مشاوره تخصصی سئو و تدوین نقشه راه محتوا',
      en: 'Technical & Strategic SEO Consulting',
      de: 'Professionelle SEO-Beratung',
    },
    seoDescription: {
      fa: 'جلسات مشاوره سئو، انتخاب کلمات کلیدی سودآور، اصلاح ساختار لینک‌سازی داخلی و راهنمای عملی تیم محتوا.',
      en: 'Actionable SEO consulting covering keyword maps, on-page structure, and content planning.',
      de: 'Praxisnahe SEO-Beratung zu Keywords, Seitenstruktur und Content-Planung.',
    },
    primaryKeyword: { fa: 'مشاوره سئو', en: 'SEO consulting', de: 'SEO Beratung' },
    secondaryKeywords: [{ fa: 'استراتژی محتوای سئو', en: 'SEO content roadmap', de: 'SEO Content Strategie' }],
    category: 'growth',
    iconName: 'SearchCheck',
    image: EDX_ASSETS.growthSeo,
    whoNeedsIt: {
      fa: 'کسب‌وکارهایی که تیم محتوا یا ادمین سایت دارند و یک نقشه راه دقیق فنی و محتوایی برای تصمیم‌گیری می‌خواهند.',
      en: 'Businesses with an internal editor or marketing team wanting expert direction.',
      de: 'Unternehmen mit eigenem Redaktionsteam auf der Suche nach klarer SEO-Leitung.',
    },
    problemSolved: {
      fa: 'جلوگیری از صرف بودجه روی مقاله‌ها یا کلمات کلیدی بدون تقاضای واقعی مشتری.',
      en: 'Stops wasted effort on topics that never attract qualified buyers.',
      de: 'Verhindert Streuverluste bei Themen ohne echte Kaufabsicht.',
    },
    exampleScenario: {
      fa: 'تهیه سند کلمات کلیدی خدمات و فروشگاه به همراه ساختار هدینگ‌ها و برنامه سه‌ماهه مقالات.',
      en: 'Delivering a commercial keyword matrix alongside page templates and a quarterly editorial plan.',
      de: 'Kommerzielle Keyword-Matrix inklusive Seitenstruktur und Redaktionsplan.',
    },
    neededToStart: [
      { fa: 'دسترسی خواندنی Search Console و لیست خدمات یا کالاهای سودآور', en: 'Read-only Search Console access and priority offer list', de: 'Lesezugriff auf Search Console und wichtigste Angebote' },
    ],
    pricingFactors: [
      { fa: 'تعداد جلسات مشاوره (موردی یا ماهانه) و عمق تحقیق کلمات کلیدی', en: 'Session cadence and keyword research breadth', de: 'Beratungsfrequenz und Umfang der Keyword-Analyse' },
    ],
    afterDelivery: {
      fa: 'سند کامل کلمات کلیدی، خلاصه جلسه و پیگیری اصلاحات انجام‌شده.',
      en: 'Actionable keyword doc, session notes, and follow-up review.',
      de: 'Strukturiertes Keyword-Dokument, Gesprächsnotizen und Nachbesprechung.',
    },
    features: [
      { fa: 'تحقیق کلمات کلیدی با نیت خرید (Commercial Intent)', en: 'Buyer-intent keyword mapping', de: 'Keyword-Mapping nach Kaufabsicht' },
      { fa: 'بازبینی فنی معماری صفحات و راهنمای نوشتن متا و هدینگ', en: 'Architecture audit & on-page templates', de: 'Strukturprüfung & On-Page-Vorlagen' },
    ],
    deliverables: [
      { fa: 'گزارش تحلیل فنی + تقویم پیشنهادی کلمات کلیدی', en: 'Audit report + prioritized keyword blueprint', de: 'Analysebericht + Keyword-Fahrplan' },
    ],
    faqs: [
      {
        q: { fa: 'تفاوت مشاوره سئو با انجام کامل سئو چیست؟', en: 'What is the difference between SEO consulting and full SEO execution?', de: 'Was unterscheidet SEO-Beratung von laufender Betreuung?' },
        a: { fa: 'در مشاوره سئو ما نقشه راه، بررسی فنی و اولویت‌ها را به تیم خودتان می‌دهیم تا هزینه اجرا را خودتان مدیریت کنید.', en: 'Consulting equips your internal team with the blueprint and QA reviews, keeping monthly costs lean.', de: 'Bei der Beratung erhält Ihr Team den Fahrplan und Qualitätsprüfungen zur eigenen Umsetzung.' },
      },
    ],
  },
  {
    slug: 'google-ads',
    title: {
      fa: 'راه‌اندازی و مدیریت گوگل ادز (Google Ads)',
      en: 'Google Ads Setup & Campaign Management',
      de: 'Google Ads Einrichtung & Betreuung',
    },
    shortDesc: {
      fa: 'جذب سریع ورودی هدفمند گوگل، تست کلمات کلیدی پرسود، ساختار صفحه فرود استاندارد و کنترل دقیق بودجه تبلیغاتی.',
      en: 'Targeted Google Search campaigns paired with focused landing pages and strict negative-keyword budgeting for measurable inquiries.',
      de: 'Zielgerichtete Google-Search-Kampagnen mit klaren Landingpages und sauberer Budgetkontrolle.',
    },
    longDesc: {
      fa: 'گوگل ادز سریع‌ترین مسیر برای حضور در صفحه اول جست‌وجو همزمان با رشد تدریجی سئو است؛ به‌شرطی که بودجه روی کلیک‌های نامرتبط نسوزد. ما ساختار کمپین، کلمات منفی (Negative Keywords)، متن آگهی و صفحه فرود را طوری تنظیم می‌کنیم که هر کلیک شانس واقعی تماس یا خرید داشته باشد.',
      en: 'Google Ads complements long-term SEO by delivering immediate search visibility. Success depends on matching search intent to dedicated landing pages and filtering wasted clicks with negative keywords.',
      de: 'Google Ads ergänzt SEO durch sofortige Sichtbarkeit — entscheidend sind passende Landingpages und konsequente Ausschluss-Keywords zur Budgetschonung.',
    },
    seoTitle: {
      fa: 'مدیریت تبلیغات گوگل ادز (Google Ads) با کنترل بودجه',
      en: 'Google Ads Campaign Setup & Landing Pages',
      de: 'Google Ads Kampagnen Betreuung',
    },
    seoDescription: {
      fa: 'طراحی صفحه فرود و مدیریت هدفمند تبلیغات کلیکی گوگل ادز برای دریافت سریع سرنخ و افزایش فروش همگام با سئو.',
      en: 'Launch targeted Google Ads search campaigns backed by conversion-focused landing pages and transparent reporting.',
      de: 'Zielgerichtete Google Ads Kampagnen inklusive passender Landingpages und klarem Reporting.',
    },
    primaryKeyword: { fa: 'گوگل ادز', en: 'Google Ads management', de: 'Google Ads Agentur' },
    secondaryKeywords: [{ fa: 'تبلیغات در گوگل', en: 'search ads campaigns', de: 'Suchmaschinenwerbung' }],
    category: 'growth',
    iconName: 'Megaphone',
    image: EDX_ASSETS.growthSeo,
    whoNeedsIt: {
      fa: 'کسب‌وکارهایی که به فروش یا سرنخ سریع نیاز دارند و می‌خواهند پیش از سرمایه‌گذاری بلندمدت سئو، بازدهی کلمات کلیدی را بسنجند.',
      en: 'Businesses seeking immediate search leads or testing high-value keywords ahead of organic SEO scale.',
      de: 'Unternehmen mit Bedarf an schnellen Suchanfragen oder Keyword-Tests vor dem SEO-Ausbau.',
    },
    problemSolved: {
      fa: 'جلوگیری از هدررفت بودجه تبلیغات به‌دلیل تنظیمات عمومی پیش‌فرض یا ارسال کاربر به صفحه اصلی شلوغ.',
      en: 'Stops budget burn caused by broad defaults and mismatched landing pages.',
      de: 'Verhindert Budgetverluste durch zu breite Keywords und unpassende Zielseiten.',
    },
    exampleScenario: {
      fa: 'راه‌اندازی کمپین خدمات تخصصی همراه با صفحه فرود اختصاصی دارای برآورد هزینه یا فرم مشاوره سریع.',
      en: 'Dedicated search ad group pointing directly to a tailored service landing page with instant quote intake.',
      de: 'Suchkampagne direkt verknüpft mit einer maßgeschneiderten Angebots-Landingpage.',
    },
    neededToStart: [
      { fa: 'حوزه خدمات یا محصولات اولویت‌دار و محدوده بودجه پیشنهادی تبلیغات', en: 'Priority offers and monthly ad spend budget', de: 'Wichtigste Angebote und geplantes Monatsbudget' },
    ],
    pricingFactors: [
      { fa: 'تعداد کمپین‌ها، زبان‌ها و نیاز به طراحی صفحه فرود اختصاصی', en: 'Campaign count, languages, and dedicated landing page scope', de: 'Anzahl der Kampagnen, Sprachen und Landingpages' },
    ],
    afterDelivery: {
      fa: 'گزارش شفاف کلیک‌ها، کلمات کلیدی مؤثر، نرخ تبدیل فرم‌ها و بهینه‌سازی مداوم بودجه.',
      en: 'Transparent click/conversion reports and continuous negative-keyword pruning.',
      de: 'Transparente Klick- und Conversion-Berichte sowie laufende Optimierung.',
    },
    features: [
      { fa: 'محک سریع کلمات کلیدی هدف و سنجش تقاضای واقعی', en: 'Fast validation of high-intent search keywords', de: 'Schneller Test kaufstarker Keywords' },
      { fa: 'طراحی ساختار صفحه فرود هماهنگ با نیت جست‌وجو', en: 'Message-matched landing pages for higher conversion', de: 'Passende Landingpages für höhere Abschlussraten' },
      { fa: 'فیلتر کلمات منفی و پایش شفاف هزینه هر تماس یا سفارش', en: 'Strict negative keyword filtering & transparent CPA tracking', de: 'Ausschluss-Keywords & transparente Kostenkontrolle' },
    ],
    deliverables: [
      { fa: 'کمپین ساختاریافته گوگل ادز + ردیابی تبدیل (Conversion Tracking)', en: 'Structured Search Campaigns & conversion tracking', de: 'Strukturierte Kampagnen & Conversion-Tracking' },
    ],
    faqs: [
      {
        q: { fa: 'آیا هزینه کلیک‌های گوگل جدا از هزینه مدیریت است؟', en: 'Is ad spend billed separately from campaign management?', de: 'Ist das Google-Werbebudget separat?' },
        a: { fa: 'بله؛ بودجه تبلیغات مستقیم در اکانت گوگل ادز شما شارژ و مصرف می‌شود تا کنترل مالی کاملاً شفاف باشد.', en: 'Yes, ad spend goes directly to your Google Ads billing account for complete transparency.', de: 'Ja, das Werbebudget fließt direkt über Ihr Google-Ads-Konto für volle Transparenz.' },
      },
    ],
  },
];

export interface SpecializedWebCardItem {
  slug: string;
  title: string;
  subtitle: string;
  bullets: string[];
  iconName: string;
  image: string;
  accentLabel: string;
}

export const SPECIALIZED_WEB_CARDS: SpecializedWebCardItem[] = [
  {
    slug: 'corporate-websites',
    title: 'طراحی سایت شرکتی',
    subtitle: 'برندسازی رسمی و جذب سرنخ B2B',
    bullets: [
      'ظاهر مدرن و متناسب با هویت سازمان',
      'معرفی شفاف خدمات و ساختار استعلام قیمت',
      'چندزبانه (فارسی، انگلیسی، آلمانی)',
      'سئو فنی پایه و اتصال به CRM',
    ],
    iconName: 'Building2',
    image: EDX_ASSETS.corporateWeb,
    accentLabel: 'سازمانی و B2B',
  },
  {
    slug: 'ecommerce',
    title: 'طراحی سایت فروشگاهی',
    subtitle: 'فروش آنلاین سریع و بهینه موبایل',
    bullets: [
      'فروشگاه کاملاً ریسپانسیو و سبد خرید روان',
      'مدیریت محصولات متغیر، موجودی و تخفیف',
      'اتصال درگاه پرداخت و اعلان فوری سفارش',
      'گزارش‌های واقعی فروش و آمار مشتریان',
    ],
    iconName: 'ShoppingBag',
    image: EDX_ASSETS.irEcommerceWeb,
    accentLabel: 'فروش آنلاین',
  },
  {
    slug: 'personal-websites',
    title: 'طراحی سایت شخصی',
    subtitle: 'برند فردی، رزومه و نمایش دستاوردها',
    bullets: [
      'صفحه معرفی، رزومه و گالری نمونه کار',
      'بخش انتشار مقالات و یادداشت‌های تخصصی',
      'رعایت اصول سئو برای جست‌وجوی نام برند',
      'فرم مستقیم رزرو مشاوره آنلاین',
    ],
    iconName: 'UserCheck',
    image: EDX_ASSETS.studioTeam,
    accentLabel: 'برند فردی',
  },
  {
    slug: 'wordpress-websites',
    title: 'طراحی سایت با وردپرس',
    subtitle: 'قالب تمیز و مدیریت ساده محتوا',
    bullets: [
      'طراحی سبک بدون افزونه‌های اضافه و کند',
      'ساختار استاندارد برای بهینه‌سازی سئو',
      'امکان راه‌اندازی فروشگاه با ووکامرس',
      'بکاپ خودکار و پشتیبانی فنی مطمئن',
    ],
    iconName: 'Globe',
    image: EDX_ASSETS.mobilePwa,
    accentLabel: 'وردپرس بهینه',
  },
  {
    slug: 'medical-websites',
    title: 'طراحی سایت پزشکی',
    subtitle: 'کلینیک، مطب و نوبت‌دهی آنلاین',
    bullets: [
      'نوبت‌دهی آنلاین و فیلتر تخصص پزشکان',
      'معرفی روش‌های درمان و ساعات حضور',
      'طراحی ریسپانسیو با خوانایی بالا در موبایل',
      'سئو محلی و پنل مدیریت ساده منشی',
    ],
    iconName: 'Stethoscope',
    image: EDX_ASSETS.irMedicalWeb,
    accentLabel: 'درمان و کلینیک',
  },
  {
    slug: 'real-estate-websites',
    title: 'طراحی سایت املاک',
    subtitle: 'نمایشگاه فایل، متراژ و موقعیت ملک',
    bullets: [
      'جست‌وجوی پیشرفته بر اساس محله، متراژ و بودجه',
      'ثبت و مدیریت سریع فایل‌ها برای مشاوران',
      'گالری باکیفیت و هماهنگی بازدید ملک',
      'سئو محلی برای جذب خریداران و مالکان',
    ],
    iconName: 'Home',
    image: EDX_ASSETS.irRealestateWeb,
    accentLabel: 'مسکن و ساختمان',
  },
  {
    slug: 'tourism-websites',
    title: 'طراحی سایت گردشگری',
    subtitle: 'آژانس سفر، تورها و رزرواسیون',
    bullets: [
      'معرفی تورها، هتل‌ها و برنامه سفر روزانه',
      'فیلتر مقصد، تاریخ حرکت و محدوده بودجه',
      'فرم آنلاین رزرو و دریافت درخواست سفر',
      'سرعت بالا در موبایل برای مسافران',
    ],
    iconName: 'Plane',
    image: EDX_ASSETS.irLegalTourismWeb,
    accentLabel: 'سفر و رزرواسیون',
  },
  {
    slug: 'legal-websites',
    title: 'طراحی سایت وکالت',
    subtitle: 'دفاتر حقوقی، داوری و مشاوره پرونده',
    bullets: [
      'معرفی تخصص‌ها، سوابق و مقالات حقوقی',
      'فرم محرمانه درخواست مشاوره و رزرو وقت',
      'ساختار متین و باوقار متناسب با شان حقوقی',
      'سئو تخصصی برای جذب موکلان هدفمند',
    ],
    iconName: 'Scale',
    image: EDX_ASSETS.irLegalTourismWeb,
    accentLabel: 'حقوقی و وکالت',
  },
];

export interface DigitalMarketingDualBlock {
  slug: string;
  tag: string;
  title: string;
  ctaHint: string;
  ctaLabel: string;
  accentTone: 'emerald' | 'blue';
  iconName: string;
  features: Array<{ title: string; desc: string }>;
}

export const DIGITAL_MARKETING_DUAL: DigitalMarketingDualBlock[] = [
  {
    slug: 'seo-visibility',
    tag: 'SEO',
    title: 'سئو و بهینه‌سازی سایت',
    ctaHint: 'ساختار فنی سایت و جایگاه رقبای خود را با یک برنامه سئوی اصولی ارزیابی کنید',
    ctaLabel: 'مشاهده و سفارش سئو',
    accentTone: 'emerald',
    iconName: 'TrendingUp',
    features: [
      {
        title: 'هنر جذب مشتری از جست‌وجو',
        desc: 'با ساختار فنی درست و محتوای پاسخ‌گو، مشتریانی که دقیقاً به دنبال خدمات شما هستند وارد سایت می‌شوند.',
      },
      {
        title: 'محدودیت جغرافیایی ندارد',
        desc: 'هر مخاطبی از سراسر کشور با یک جست‌وجوی ساده در گوگل به خدمات و صفحات شما دسترسی پیدا می‌کند.',
      },
      {
        title: 'نتیجه‌ای پایدار و دارایی بلندمدت',
        desc: 'برخلاف تبلیغات کلیکی که با اتمام بودجه قطع می‌شوند، زیرساخت سئوی اصولی ارزش ماندگار می‌سازد.',
      },
      {
        title: 'رشد مبتنی بر کیفیت واقعی',
        desc: 'سئو بدون کیفیت محتوا و سرعت مناسب دوام ندارد؛ ما تجربه کاربر و سرعت موبایل را همزمان بهبود می‌دهیم.',
      },
      {
        title: 'سرمایه‌گذاری مدیریت‌شده روی آینده',
        desc: 'بدون وعده رتبه یک تضمینی و بدون اتلاف بودجه، هزینه جذب هر مشتری را در طول زمان کاهش می‌دهید.',
      },
    ],
  },
  {
    slug: 'google-ads',
    tag: 'Google Ads',
    title: 'گوگل ادز و تبلیغات کلیکی',
    ctaHint: 'با کمپین هدفمند گوگل ادز و صفحه فرود بهینه، سریع‌تر به تماس و فروش برسید',
    ctaLabel: 'مشاهده و سفارش گوگل ادز',
    accentTone: 'blue',
    iconName: 'Megaphone',
    features: [
      {
        title: 'محک سریع کلمات کلیدی هدف',
        desc: 'پیش از سرمایه‌گذاری سنگین روی تولید محتوا، بازدهی واقعی کلمات کلیدی پرسود خود را سریع آزمایش کنید.',
      },
      {
        title: 'حفظ جایگاه در بازار رقابتی',
        desc: 'وقتی رقبای شما در نتایج بالای تبلیغات گوگل حضور دارند، با صفحه فرود دقیق سهم خود را حفظ کنید.',
      },
      {
        title: 'قدرت جذب تماس و فروش فوری',
        desc: 'با هدایت کاربر به صفحه فرود متناسب با نیت جست‌وجو، نرخ تماس و ثبت سفارش بلافاصله افزایش می‌یابد.',
      },
      {
        title: 'تقویت و هم‌افزایی برای شروع سئو',
        desc: 'در ماه‌های اول راه‌اندازی سایت، گوگل ادز خلأ ترافیک را پر می‌کند تا نتایج سئو به بلوغ برسند.',
      },
      {
        title: 'راه‌اندازی سریع با کنترل بودجه',
        desc: 'با تعریف کلمات منفی و زمان‌بندی نمایش، بودجه مستقیم روی کلیک‌های مرتبط مصرف می‌شود.',
      },
    ],
  },
];

export interface PortfolioGalleryView {
  label: string;
  image: string;
}

export interface PortfolioDemoItem {
  id: string;
  title: LocalizedText;
  category: string;
  industry: LocalizedText;
  originLabel?: string;
  clientCredit?: string;
  liveUrl?: string;
  summary: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  highlights?: string[];
  techStack: string[];
  image: string;
  videoUrl?: string;
  gallery?: PortfolioGalleryView[];
  isDemo: boolean;
}

export const DEMO_PORTFOLIO: PortfolioDemoItem[] = [
  {
    id: 'project-wavelo-tech',
    title: {
      fa: 'پلتفرم WaveloT.tech | سیستم پایش توجه و مربی هوشمند آفلاین (هلند)',
      en: 'WaveloT.tech — Multi-Screen Gaze & Offline AI Coach (Netherlands)',
      de: 'WaveloT.tech — Edge-AI Fokus-Architektur (Niederlande)',
    },
    category: 'ai',
    industry: { fa: 'هوش مصنوعی و فناوری · هلند', en: 'Edge-AI & Tech · NL', de: 'Edge-AI & Tech · NL' },
    originLabel: 'آیندهوون، هلند 🇳🇱',
    clientCredit: 'سفارش آقای نوید از کشور هلند',
    liveUrl: 'https://wavelov7-main.vercel.app/',
    summary: {
      fa: 'طراحی و توسعه اختصاصی پلتفرم wavelo.tech با معماری سه‌زبانه (انگلیسی، هلندی و فارسی) و معرفی سیستم پایش نگاه چندصفحه‌ای با پردازش ۱۰۰٪ آفلاین روی دستگاه.',
      en: 'Bespoke trilingual engineering showcase for WaveloT.tech in Eindhoven, Netherlands with precision dark UI architecture.',
      de: 'Maßgeschneiderte dreisprachige Webplattform für WaveloT.tech in Eindhoven, Niederlande.',
    },
    challenge: {
      fa: 'معرفی یک فناوری دقیق سخت‌افزاری و هوش مصنوعی لبه‌ای (Edge AI) به مخاطبان بین‌المللی بدون شلوغی و با انتقال فوری حس اعتماد فنی.',
      en: 'Communicating deep offline Edge-AI eye-tracking architecture with crisp visual authority and trilingual clarity.',
      de: 'Klare und vertrauenswürdige Präsentation von Edge-AI-Technologie für internationale Kunden.',
    },
    solution: {
      fa: 'طراحی رابط کاربری مدرن و پرکنتراست از صفر، پشتیبانی روان از سه زبان EN / NL / FA و نمایش سینمایی محصول برای جذب مشتریان سازمانی در اروپا.',
      en: 'Custom dark editorial hero, seamless EN/NL/FA localization switcher, and hardware-framed visual storytelling.',
      de: 'Kontrastreiches Editorial-Interface mit nahtloser EN/NL/FA-Umschaltung.',
    },
    highlights: [
      'سفارش اختصاصی از کشور هلند با پیش‌نمایش آنلاین فعال',
      'پشتیبانی کامل سه‌زبانه انگلیسی، هلندی و فارسی',
      'کدنویسی اختصاصی با سرعت بارگذاری بسیار بالا',
    ],
    techStack: ['Custom UI/UX', 'Trilingual EN/NL/FA', 'Vercel Production'],
    image: EDX_ASSETS.waveloTech,
    isDemo: false,
  },
  {
    id: 'project-klaproos-interieur',
    title: {
      fa: 'وب‌سایت طراحی داخلی منزل Klaproos Interieur (هلند)',
      en: 'Klaproos Interieur — Architectural Interior Studio (Netherlands)',
      de: 'Klaproos Interieur — Innenarchitektur-Studio (Niederlande)',
    },
    category: 'corporate',
    industry: { fa: 'معماری و طراحی داخلی · هلند', en: 'Interior Design · NL', de: 'Innenarchitektur · NL' },
    originLabel: 'هلند 🇳🇱',
    clientCredit: 'طراحی و استقرار ۰ تا ۱۰۰ اختصاصی EDX',
    liveUrl: 'https://klaproosinterieur.nl/',
    summary: {
      fa: 'طراحی ۰ تا ۱۰۰ اختصاصی برای استودیو معماری و طراحی داخلی در کشور هلند بدون هیچ قالب یا کامپوننت آماده؛ مجهز به سه زبان هلندی، فارسی و انگلیسی، بخش ثبت نظرات مشتریان و سیستم ضدربات کلودفلر.',
      en: '100% custom-coded luxury interior design platform in the Netherlands featuring Cloudflare bot protection, trilingual NL/FA/EN switching, client reviews, and consultation booking.',
      de: 'Von Grund auf individuell programmiertes Studio-Portal mit Cloudflare-Schutz, Kundenbewertungen und dreisprachiger Führung.',
    },
    challenge: {
      fa: 'انتقال آرامش و ظرافت معماری داخلی در نمایشگر موبایل، تبلت و دسکتاپ همراه با حفاظت کامل فرم‌های مشاوره و نظرات در برابر ربات‌های اسپم.',
      en: 'Delivering calm architectural warmth across all devices while locking down feedback and consultation forms with zero template bloat.',
      de: 'Architektonische Ästhetik auf allen Geräten bei gleichzeitigem Schutz vor Spam-Anfragen.',
    },
    solution: {
      fa: 'کدنویسی صفر تا صد از طراحی اولیه تا استقرار نهایی؛ پیاده‌سازی تشخیص ربات Cloudflare، بخش نظرات، درخواست مشاوره و ترجمه دقیق سه‌زبانه.',
      en: 'Zero-template bespoke engineering with Cloudflare Turnstile verification, review publishing workflow, and tailored mobile/tablet/desktop breakpoints.',
      de: 'Maßgeschneiderte Entwicklung ohne Fertigvorlagen inklusive Cloudflare-Verifizierung und Beratungsformular.',
    },
    highlights: [
      '۰ تا ۱۰۰ کدنویسی اختصاصی بدون هیچ قالب یا کامپوننت آماده',
      'مجهز به سیستم تشخیص ربات کلودفلر، ثبت نظرات و درخواست مشاوره',
      'سه‌زبانه کامل (هلندی، فارسی و انگلیسی) با ریسپانسیو موبایل، تبلت و دسکتاپ',
    ],
    techStack: ['0-to-100 Custom Code', 'Cloudflare Bot Shield', 'Trilingual NL/FA/EN'],
    image: EDX_ASSETS.klaproosInterieur,
    isDemo: false,
  },
  {
    id: 'project-bexstore-marketplace',
    title: {
      fa: 'فروشگاه جامع BexStore | طراحی اختصاصی با سرور Node.js',
      en: 'BexStore — Full-Scale Custom E-Commerce & Node.js Platform',
      de: 'BexStore — Individuelle E-Commerce-Plattform mit Node.js',
    },
    category: 'ecommerce',
    industry: { fa: 'فروشگاه اینترنتی بزرگ · ایران', en: 'Full-Scale Retail', de: 'Großhandel & Shop' },
    originLabel: 'ایران 🇮🇷',
    clientCredit: 'طراحی و توسعه ۰ تا ۱۰۰ مشابه دیجی‌کالا با سرور اختصاصی',
    summary: {
      fa: 'پلتفرم فروشگاه آنلاین بزرگ BexStore که طبق درخواست کارفرما با الهام از ساختار مارکت‌پلیس‌هایی مثل دیجی‌کالا کاملاً از صفر با معماری اختصاصی و سرور Node.js طراحی و کدنویسی شده است.',
      en: 'Enterprise-grade multi-category retail store built completely from scratch with bespoke Node.js backend systems, flash deals, and sleek mobile navigation.',
      de: 'Vollständig eigenentwickelte E-Commerce-Plattform mit Node.js-Server und mobiler Kategorieführung.',
    },
    challenge: {
      fa: 'مدیریت دسته‌بندی‌های متنوع کالای دیجیتال تا مد و لوازم خانگی با سرعت بالا، پیشنهادهای شگفت‌انگیز لحظه‌ای و تجربه راحت در گوشی موبایل.',
      en: 'Handling dozens of product verticals, flash timers, and deep category drawers at high speed on mobile connections.',
      de: 'Schnelle Navigation über zahlreiche Produktkategorien und zeitgesteuerte Aktionsangebote.',
    },
    solution: {
      fa: 'پیاده‌سازی اختصاصی بک‌اند Node.js، منوی کشویی حرفه‌ای موبایل، نوار پیشنهاد شگفت‌انگیز با شمارش معکوس و مدیریت آسان کالاها و تخفیف‌ها.',
      en: 'Dedicated Node.js server architecture paired with lightning-fast search, smart flash-sale carousels, and clean mobile drawer navigation.',
      de: 'Dedizierter Node.js-Server mit mobiler Schubladen-Navigation und Angebotsverwaltung.',
    },
    highlights: [
      'طراحی ۰ تا ۱۰۰ اختصاصی مشابه دیجی‌کالا بدون قالب آماده',
      'دارای سیستم‌های اختصاصی فروشگاه و سرور قدرتمند Node.js',
      'منوی کشویی حرفه‌ای موبایل و بخش پیشنهاد شگفت‌انگیز',
    ],
    techStack: ['Node.js Backend', 'Custom E-Commerce', 'Mobile Drawer UI'],
    image: EDX_ASSETS.bexstorePoster,
    gallery: [
      { label: 'معرفی جامع و امکانات پلتفرم', image: EDX_ASSETS.bexstorePoster },
      { label: 'نمای موبایل و منوی دسته‌بندی', image: EDX_ASSETS.bexstoreMobile },
    ],
    isDemo: false,
  },
  {
    id: 'project-shikan-boutique',
    title: {
      fa: 'فروشگاه پوشاک مینیمال شیکان (Shikan Boutique)',
      en: 'Shikan Boutique — Minimalist Fashion E-Commerce Store',
      de: 'Shikan Boutique — Minimalistischer Mode-Shop',
    },
    category: 'ecommerce',
    industry: { fa: 'مد و پوشاک مینیمال · ایران', en: 'Fashion & Apparel', de: 'Mode & Boutique' },
    originLabel: 'ایران 🇮🇷',
    clientCredit: 'طراحی و توسعه اختصاصی تیم مهندسی EDX',
    summary: {
      fa: 'طراحی سایت مینیمال و لوکس برای فروشگاه پوشاک و اکسسوری شیکان با تمرکز بر نمایش ظریف کالکشن‌ها، رنگ‌بندی آرامش‌بخش کرم‌صدفی و تجربه خرید سریع موبایل.',
      en: 'Minimalist luxury apparel storefront tailored for Shikan Boutique, engineered from scratch for crisp mobile and desktop lookbooks.',
      de: 'Minimalistischer Online-Shop für Mode mit Fokus auf ruhige Markenästhetik und mobile Nutzung.',
    },
    challenge: {
      fa: 'خلق فضایی خلوت و شیک شبیه بوتیک‌های بین‌المللی تا لباس‌ها و اکسسوری‌ها بدون شلوغی بنرهای اضافی بدرخشند.',
      en: 'Crafting an airy international fashion aesthetic that lets garment silhouettes stand out on every screen size.',
      de: 'Schaffung einer ruhigen, hochwertigen Einkaufsatmosphäre auf Mobilgeräten und Desktop.',
    },
    solution: {
      fa: 'طراحی اختصاصی UI/UX مینیمال از صفر، دسته‌بندی دقیق لباس‌های زنانه و اکسسوری‌ها، و یکپارچگی کامل میان نسخه مک‌بوک و موبایل.',
      en: 'Zero-template warm-stone lookbook layout with tactile size/category cards and seamless iPhone & desktop harmony.',
      de: 'Maßgeschneidertes Lookbook-Layout mit sauberer Produktgliederung.',
    },
    highlights: [
      'طراحی اختصاصی مینیمال متناسب با هویت برندهای مد و پوشاک',
      'تجربه خرید روان و سریع در آیفون، اندروید و دسکتاپ',
      'ساخته و کدنویسی‌شده توسط تیم اختصاصی مهندسی EDX',
    ],
    techStack: ['Minimalist UI', 'Custom Storefront', 'Mobile First'],
    image: EDX_ASSETS.shikanDesktop,
    gallery: [
      { label: 'نمای دسکتاپ (مک‌بوک)', image: EDX_ASSETS.shikanDesktop },
      { label: 'نمای موبایل (آیفون)', image: EDX_ASSETS.shikanMobile },
    ],
    isDemo: false,
  },
  {
    id: 'project-petshop-mehr',
    title: {
      fa: 'فروشگاه و خدمات حیوانات خانگی پتشاپ مهر',
      en: 'Petshop Mehr — Dedicated Pet Supplies & Vet Services Portal',
      de: 'Petshop Mehr — Online-Shop & Haustierservice',
    },
    category: 'ecommerce',
    industry: { fa: 'فروشگاه تخصصی و خدمات · ایران', en: 'Pet Retail & Care', de: 'Haustierbedarf & Service' },
    originLabel: 'ایران · اصفهان 🇮🇷',
    clientCredit: 'طراحی ۰ تا ۱۰۰ اختصاصی EDX بدون قالب آماده',
    summary: {
      fa: 'پلتفرم فروشگاه آنلاین پتشاپ مهر شامل دسته‌بندی اختصاصی غذا و لوازم حیوانات خانگی، بخش پیشنهادهای ویژه، خدمات دامپزشکی، آرایشگاه و مهدکودک با طراحی شاد و کدنویسی ۰ تا ۱۰۰.',
      en: 'Cheerful, zero-template online pet store and veterinary service showcase crafted completely from scratch by EDX.',
      de: 'Vollständig individuell programmierter Tierbedarf-Shop mit Tierarzt- und Pflegebuchung.',
    },
    challenge: {
      fa: 'جدا کردن راحت نیازهای صاحبان سگ، گربه، پرندگان و آبزیان در کنار معرفی خدمات حضوری کلینیک و آرایشگاه.',
      en: 'Separating supplies across four pet categories alongside in-person grooming and veterinary care without clutter.',
      de: 'Klare Strukturierung von Futter-, Zubehör- und Serviceangeboten für verschiedene Tierarten.',
    },
    solution: {
      fa: 'طراحی اختصاصی با آیکون‌سازی و تصویرسازی هماهنگ، کارت‌های محصول تومانی با دکمه افزودن سریع به سبد خرید و نمایش کامل در موبایل و لپ‌تاپ.',
      en: 'Bespoke cheerful visual language, one-tap shopping cart cards, and unified mobile/desktop layout.',
      de: 'Freundliches Custom-Design mit Direktkauf-Karten für Desktop und Mobil.',
    },
    highlights: [
      '۰ تا ۱۰۰ طراحی و کدنویسی اختصاصی بدون استفاده از قالب آماده',
      'معرفی یکپارچه کالاهای فروشگاهی و خدمات دامپزشکی و پانسیون',
      'واکنش‌گرا و تست‌شده در نمایشگرهای موبایل و لپ‌تاپ',
    ],
    techStack: ['0-to-100 Custom Code', 'Shopping Cart', 'Service Booking'],
    image: EDX_ASSETS.petshopLaptop,
    gallery: [
      { label: 'نمای لپ‌تاپ', image: EDX_ASSETS.petshopLaptop },
      { label: 'نمای موبایل', image: EDX_ASSETS.petshopMobile },
      { label: 'پیش‌نمایش کامل صفحه', image: EDX_ASSETS.petshopFull },
    ],
    isDemo: false,
  },
  {
    id: 'project-parseh-academy',
    title: {
      fa: 'پورتال و وب‌سایت آموزشگاه زبان پارسه',
      en: 'Parseh Language Academy — Interactive Courses & Placement Portal',
      de: 'Parseh Sprachakademie — Online-Kurse & Einstufungstest',
    },
    category: 'education',
    industry: { fa: 'آموزش و آکادمی · ایران', en: 'Education & Academy', de: 'Bildung & Akademie' },
    originLabel: 'ایران 🇮🇷',
    clientCredit: 'طراحی اختصاصی تیم وب‌اپلیکیشن EDX',
    summary: {
      fa: 'طراحی وب‌سایت و پرتال آموزشگاه زبان پارسه برای دوره‌های انگلیسی، آلمانی، فرانسوی و آیلتس؛ شامل معرفی اساتید مجرب، سیستم ۳ مرحله‌ای تعیین سطح آنلاین و نمایش تجارب زبان‌آموزان.',
      en: 'Interactive academy web platform for English, German, and French courses with a 3-step online placement flow and faculty directory.',
      de: 'Akademie-Portal für Englisch-, Deutsch- und Französischkurse mit Online-Einstufungstest.',
    },
    challenge: {
      fa: 'راهنمایی سریع زبان‌آموز برای انتخاب دوره درست میان زبان‌های مختلف و ثبت‌نام مستقیم در آزمون تعیین سطح رایگان.',
      en: 'Guiding students smoothly from language browsing straight into a free 3-step online placement assessment.',
      de: 'Klare Führung von der Kursauswahl bis zur direkten Anmeldung zum Einstufungstest.',
    },
    solution: {
      fa: 'چیدمان منظم کارت‌های زبان با پرچم و جزئیات دوره، بنر برجسته تعیین سطح هوشمند، معرفی متدولوژی آموزشی و فرم ثبت‌نام سریع.',
      en: 'Structured course cards, prominent placement CTA strip, faculty showcase, and clean mobile-first adaptation.',
      de: 'Übersichtliche Kurskarten, prominent platzierter Einstufungstest und Dozentenvorstellung.',
    },
    highlights: [
      'مسیر ۳ مرحله‌ای هوشمند ثبت‌نام تا دریافت کارنامه تعیین سطح',
      'معرفی دوره‌های انگلیسی، آلمانی Goethe و فرانسوی DELF',
      'نمایش یکپارچه در لپ‌تاپ و گوشی هوشمند',
    ],
    techStack: ['EdTech Portal', 'Placement Funnel', 'Responsive UI'],
    image: EDX_ASSETS.parsehPaired,
    gallery: [
      { label: 'نمایش هم‌زمان دسکتاپ و موبایل', image: EDX_ASSETS.parsehPaired },
      { label: 'نمای کامل ساختار صفحه', image: EDX_ASSETS.parsehFull },
    ],
    isDemo: false,
  },
  {
    id: 'project-auto-parts-tehran',
    title: {
      fa: 'فروشگاه سراسری لوازم یدکی خودرو (شرکت توزیع تهران)',
      en: 'Nationwide Auto Spare Parts Storefront (Tehran Distribution)',
      de: 'Landesweiter Kfz-Ersatzteil-Shop (Teheran)',
    },
    category: 'ecommerce',
    industry: { fa: 'لوازم یدکی و توزیع B2B/B2C · تهران', en: 'Automotive Parts · Tehran', de: 'Kfz-Teile · Teheran' },
    originLabel: 'ایران · تهران 🇮🇷',
    clientCredit: 'طراحی و تاییدشده توسط شرکت توزیع‌کننده قطعات خودرو به سراسر ایران',
    summary: {
      fa: 'طراحی اختصاصی فروشگاه و کاتالوگ قطعات خودرو برای شرکت توزیع‌کننده لوازم یدکی مستقر در تهران با قابلیت ارسال سراسری، فیلتر دقیق قطعات فنی و نمایش شفاف قیمت تومانی.',
      en: 'Approved nationwide automotive spare parts storefront built for a Tehran-based distributor with rapid catalog filtering and mobile checkout.',
      de: 'Zugelassener Ersatzteil-Shop für landesweiten Vertrieb aus Teheran mit präziser Teilefilterung.',
    },
    challenge: {
      fa: 'پیدا کردن سریع قطعات حساس فنی مثل دیسک ترمز، دینام و فیلتر توسط تعمیرکاران و خریداران در کنار نمایش موجودی و قیمت به‌روز.',
      en: 'Enabling mechanics and retail buyers to locate exact mechanical components quickly across desktop and mobile.',
      de: 'Schnelles Auffinden technischer Ersatzteile mit sofortiger Verfügbarkeits- und Preisanzeige.',
    },
    solution: {
      fa: 'ستون فیلتر پیشرفته دسته‌بندی فنی، شبکه تمیز کارت‌های محصول با دکمه افزودن به سبد خرید و رابط اختصاصی موبایل برای سفارش فوری.',
      en: 'Technical multi-filter sidebar, high-contrast catalog cards, and thumb-friendly mobile product browser.',
      de: 'Strukturierte Filterleiste, kontraststarke Produktkarten und optimierte Mobilansicht.',
    },
    highlights: [
      'تاییدشده توسط شرکت توزیع سراسری لوازم یدکی خودرو در تهران',
      'فیلتر پیشرفته قطعات و سبد خرید سریع موبایل و دسکتاپ',
      'طراحی پرکنتراست و مناسب سفارش‌های تکی و عمده',
    ],
    techStack: ['B2B/B2C Catalog', 'Advanced Filters', 'Custom UI'],
    image: EDX_ASSETS.autoPartsLaptop,
    gallery: [
      { label: 'نمای دسکتاپ استودیویی', image: EDX_ASSETS.autoPartsLaptop },
      { label: 'نمای موبایل در دست کاربر', image: EDX_ASSETS.autoPartsMobile },
      { label: 'نمای کامل کاتالوگ محصولات', image: EDX_ASSETS.autoPartsFull },
    ],
    isDemo: false,
  },
  {
    id: 'project-greece-beauty-salon',
    title: {
      fa: 'سالن زیبایی و اسپا JB LUXE | آتن (یونان 🇬🇷)',
      en: 'JB LUXE Beauty Salon & Nail Spa — Athens, Greece',
      de: 'JB LUXE Beauty Salon & Nail Spa — Athen, Griechenland',
    },
    category: 'medical',
    industry: { fa: 'زیبایی، ناخن و اسپا · آتن، یونان', en: 'Beauty & Nail Spa · Athens, Greece', de: 'Beauty & Spa · Athen' },
    originLabel: 'آتن، یونان 🇬🇷',
    clientCredit: 'طراحی و پیاده‌سازی ۰ تا ۱۰۰ کدنویسی بدون وردپرس',
    summary: {
      fa: 'طراحی و کدنویسی ۰ تا ۱۰۰ اختصاصی وب‌سایت سالن زیبایی و اسپا JB LUXE در قلب آتن (میدان سینتاگما، یونان)؛ بدون استفاده از وردپرس، دوزبانه (انگلیسی و یونانی) با منوی شفاف خدمات و رزرو اختصاصی.',
      en: '100% custom-coded luxury beauty salon and nail spa website for JB LUXE in Syntagma, Athens without WordPress, featuring EN/EL switching, treatment pricing, and private concierge booking.',
      de: 'Von Grund auf ohne WordPress entwickelte zweisprachige Website (EN/EL) für JB LUXE Beauty Salon in Athen.',
    },
    challenge: {
      fa: 'خلق فضایی لوکس، آرامش‌بخش و مدیترانه‌ای در محیط وب که حس کیفیت خدمات تخصصی ناخن، مژه و مراقبت زیبایی کلینیک را بدون استفاده از قالب‌های تکراری وردپرسی منتقل کند.',
      en: 'Translating serene architectural luxury in central Athens into a fast custom codebase free from bloated WordPress templates.',
      de: 'Vermittlung hochwertiger Studio-Ästhetik in Athen ohne schwere WordPress-Templates.',
    },
    solution: {
      fa: 'کدنویسی کاملاً اختصاصی از صفر با پالت صدفی، کرم مرمر و طلایی شامپاینی، منوی شفاف قیمت به یورو، گالری کارهای واقعی مشتریان، معرفی متخصصان و فرم رزرو اختصاصی.',
      en: 'Zero-template bespoke front-end with alabaster, travertine, and champagne gold styling, transparent Euro treatment menu, client nail artistry gallery, and instant concierge booking.',
      de: 'Maßgeschneiderte Eigenentwicklung mit transparenter Preisliste, Kunden-Portfolio und Buchungsformular.',
    },
    highlights: [
      'کدنویسی کامل ۰ تا ۱۰۰ از طراحی تا پیاده‌سازی بدون وردپرس',
      'دوزبانه انگلیسی و یونانی (EN / ΕΛ) ویژه بازار آتن و مشتریان بین‌المللی',
      'منوی خدمات، گالری کارهای واقعی و رزرو اختصاصی با ویدیوی کامل نمایشی',
    ],
    techStack: ['Zero-WordPress Code', 'Bilingual EN/EL', 'Concierge Booking'],
    image: EDX_ASSETS.greeceBeautySalon,
    videoUrl: EDX_ASSETS.greeceBeautySalonVideo,
    isDemo: false,
  },
];

export interface ComingSoonProduct {
  slug: string;
  title: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  features: LocalizedText[];
  image: string;
}

export const EDX_PRODUCTS: ComingSoonProduct[] = [
  {
    slug: 'edx-website-builder',
    title: { fa: 'EDX Website Builder', en: 'EDX Website Builder', de: 'EDX Website Builder' },
    tagline: {
      fa: 'ساخت و مدیریت صفحات سایت با ماژول‌های آماده و کنترل کامل متن و سئو.',
      en: 'Visual page assembly built around clean reusable sections and SEO controls.',
      de: 'Seitenaufbau aus sauberen Modulen mit direkter Text- und SEO-Steuerung.',
    },
    description: {
      fa: 'این محصول هنوز منتشر نشده است. هدف آن کمک به تیم‌هایی است که می‌خواهند بدون درگیری با کدنویسی، صفحات معرفی و فرود استاندارد بسازند و آن‌ها را به دامنه و سئو متصل کنند.',
      en: 'Currently in development (not yet released). Designed for teams that want clean landing and company pages with domain, CMS, and SEO controls built in.',
      de: 'Noch in Entwicklung (noch nicht veröffentlicht). Gedacht für Teams, die saubere Landing- und Firmenpages ohne Code verwalten möchten.',
    },
    image: EDX_ASSETS.corporateWeb,
    features: [
      { fa: 'چیدمان صفحات با بلوک‌های آماده و واکنش‌گرا', en: 'Responsive section-based page composer', de: 'Responsiver Modul-Editor' },
      { fa: 'مجموعه کامپوننت‌های فارسی و انگلیسی', en: 'RTL & LTR component library', de: 'RTL- & LTR-Komponenten' },
      { fa: 'ویرایش ساده متادیتا، نقشه سایت و دامنه', en: 'Built-in metadata, sitemap & domain links', de: 'Metadaten-, Sitemap- & Domain-Steuerung' },
    ],
  },
  {
    slug: 'edx-agent-builder',
    title: { fa: 'EDX Agent Builder', en: 'EDX Agent Builder', de: 'EDX Agent Builder' },
    tagline: {
      fa: 'تنظیم دستیارهای پاسخ‌گویی بر اساس مستندات واقعی و محدودیت‌های کسب‌وکار شما.',
      en: 'Configure task-focused assistants grounded in your own docs and clear guardrails.',
      de: 'Aufgabenbezogene Assistenten auf Basis eigener Dokumente und klarer Leitplanken.',
    },
    description: {
      fa: 'در حال توسعه است. ایده اصلی این ابزار آن است که کسب‌وکارها بتوانند پاسخ‌گوی سوالات متداول یا ربات ثبت درخواست را با کنترل هزینه و نظارت انسانی راه‌اندازی کنند.',
      en: 'Planned product (Coming Soon). Built to let teams launch FAQ or intake assistants with transparent cost limits and human oversight.',
      de: 'Geplantes Produkt (Demnächst). Für FAQ- und Anfrage-Assistenten mit transparenter Kostenkontrolle und menschlicher Prüfung.',
    },
    image: EDX_ASSETS.aiWorkflow,
    features: [
      { fa: 'اتصال به پایگاه دانش و سؤالات متداول واقعی', en: 'Knowledge-base & FAQ grounding', de: 'Wissensdatenbank- & FAQ-Anbindung' },
      { fa: 'تعیین محدودیت پاسخ‌گویی و ارجاع به کارشناس', en: 'Guardrails & human escalation triggers', de: 'Antwortgrenzen & Übergabe ans Team' },
    ],
  },
  {
    slug: 'edx-business-suite',
    title: { fa: 'EDX Business Suite', en: 'EDX Business Suite', de: 'EDX Business Suite' },
    tagline: {
      fa: 'قراردادن فروش، مدیریت پروژه، پورتال مشتری و امور مالی در یک محیط مشترک.',
      en: 'Bringing sales leads, project milestones, client portals, and billing into one space.',
      de: 'Vertrieb, Projektstatus, Kundenportal und Finanzen in einer gemeinsamen Umgebung.',
    },
    description: {
      fa: 'نسخه عمومی آن هنوز عرضه نشده است. هم‌اکنون این معماری به‌شکل اختصاصی برای مشتریان پروژه‌ای و پورتال داخلی EDX استفاده می‌شود.',
      en: 'Public release is planned (Coming Soon). The same architecture powers custom client workspaces and internal EDX operations today.',
      de: 'Öffentliche Version geplant (Demnächst). Die Architektur wird heute bereits für individuelle Kundenprojekte eingesetzt.',
    },
    image: EDX_ASSETS.webappCrm,
    features: [
      { fa: 'مدیریت سرنخ، پیشنهاد قیمت و قرارداد', en: 'Leads, quotes & contracts', de: 'Leads, Angebote & Verträge' },
      { fa: 'پیگیری پروژه، تیکت و فاکتورها', en: 'Milestones, tickets & invoicing', de: 'Meilensteine, Tickets & Rechnungen' },
    ],
  },
  {
    slug: 'edx-ai-workspace',
    title: { fa: 'EDX AI Workspace', en: 'EDX AI Workspace', de: 'EDX AI Workspace' },
    tagline: {
      fa: 'دسترسی سازمان‌یافته تیم به ابزارهای هوش مصنوعی با کنترل دسترسی و سهمیه مصرف.',
      en: 'Organized team access to AI tools with clear role permissions and usage caps.',
      de: 'Strukturierter Team-Zugriff auf KI-Werkzeuge mit Rollenrechten und Budgetlimits.',
    },
    description: {
      fa: 'در مرحله برنامه‌ریزی و توسعه است. برای تیم‌هایی طراحی می‌شود که می‌خواهند استفاده از ابزارهای هوش مصنوعی را منظم و قابل کنترل کنند.',
      en: 'In planning and development (Coming Soon). Built for teams that want governed, predictable daily AI usage.',
      de: 'In Planung und Entwicklung (Demnächst). Für Teams, die den KI-Einsatz geordnet und kontrollierbar steuern möchten.',
    },
    image: EDX_ASSETS.teamStudio,
    features: [
      { fa: 'مدیریت نقش کاربران و سقف مصرف ماهانه', en: 'Team roles & monthly usage caps', de: 'Teamrollen & monatliche Limits' },
      { fa: 'تاریخچه منظم گفتگوها و خروجی‌ها', en: 'Organized workspace history', de: 'Übersichtlicher Verlauf' },
    ],
  },
];

export interface AcademyCourseItem {
  slug: string;
  category: LocalizedText;
  title: LocalizedText;
  level: LocalizedText;
  status: 'upcoming' | 'waitlist';
  summary: LocalizedText;
  topics: LocalizedText[];
}

export const ACADEMY_COURSES: AcademyCourseItem[] = [
  {
    slug: 'modern-web-bootcamp',
    category: { fa: 'بوت‌کمپ وب', en: 'Web Engineering Track', de: 'Web-Engineering-Track' },
    title: { fa: 'ساخت وب‌سایت و وب‌اپلیکیشن با React و TypeScript', en: 'Web Apps with React & TypeScript', de: 'Web-Apps mit React & TypeScript' },
    level: { fa: 'مقدماتی تا متوسط', en: 'Beginner to Intermediate', de: 'Einsteiger bis Mittel' },
    status: 'waitlist',
    summary: {
      fa: 'مسیر عملی برای یادگیری چیدمان رابط کاربری، کار با API، دیتابیس و رساندن پروژه به نسخه آنلاین واقعی.',
      en: 'Hands-on track covering UI architecture, API integration, databases, and shipping a live deployment.',
      de: 'Praxis-Track zu UI-Aufbau, APIs, Datenbanken und echtem Live-Deployment.',
    },
    topics: [
      { fa: 'ساختار کامپوننت‌ها در React و TypeScript', en: 'React & TypeScript fundamentals', de: 'React & TypeScript Grundlagen' },
      { fa: 'طراحی API، احراز هویت و دیتابیس', en: 'API design, auth & databases', de: 'API-Design, Auth & Datenbank' },
      { fa: 'آزمایش کیفیت و انتشار پروژه', en: 'Testing & production launch', de: 'Tests & Produktiv-Launch' },
    ],
  },
  {
    slug: 'vibe-coding-ai-dev',
    category: { fa: 'توسعه با کمک AI', en: 'AI-Assisted Dev', de: 'KI-gestützte Entwicklung' },
    title: { fa: 'تبدیل ایده به نمونه قابل استفاده با ابزارهای AI', en: 'Turning Specs into Software with AI', de: 'Von der Idee zur Software mit KI' },
    level: { fa: 'همه سطوح', en: 'All Levels', de: 'Alle Stufen' },
    status: 'upcoming',
    summary: {
      fa: 'نحوه نوشتن مشخصات روشن، بازبینی کد تولیدشده، شناسایی خطاهای امنیتی و پرهیز از خروجی‌های شکننده.',
      en: 'Writing clear specs, reviewing generated code critically, catching security pitfalls, and shipping cleanly.',
      de: 'Klare Anforderungen formulieren, generierten Code prüfen und Sicherheitsfehler früh erkennen.',
    },
    topics: [
      { fa: 'تعریف دقیق مسئله و ساختار قبل از کدنویسی', en: 'Clear scoping before prompting', de: 'Saubere Planung vor dem Prompting' },
      { fa: 'بازبینی کد و تست در مرورگر واقعی', en: 'Code review & real browser testing', de: 'Code-Review & Browser-Tests' },
    ],
  },
  {
    slug: 'ai-agents-automation',
    category: { fa: 'اتوماسیون و ربات‌ها', en: 'Bots & Automation', de: 'Bots & Automatisierung' },
    title: { fa: 'اتوماسیون فرآیند با n8n، ربات تلگرام و AI', en: 'n8n Workflows, Telegram Bots & AI', de: 'n8n-Workflows, Telegram-Bots & KI' },
    level: { fa: 'متوسط', en: 'Intermediate', de: 'Fortgeschritten' },
    status: 'waitlist',
    summary: {
      fa: 'ساخت جریان‌های کاری قابل اعتماد که پیام‌های مشتری را دسته‌بندی کنند، در CRM ثبت کنند و کلیدهای API را امن نگه دارند.',
      en: 'Building reliable workflows that sort inquiries, sync CRM records, and keep API credentials server-side.',
      de: 'Verlässliche Workflows zur Anfrage-Sortierung, CRM-Synchronisation und sicheren API-Nutzung.',
    },
    topics: [
      { fa: 'طراحی سناریو و مدیریت خطا در n8n', en: 'n8n flow design & error handling', de: 'n8n-Design & Fehlerbehandlung' },
      { fa: 'محدودیت نرخ درخواست و امنیت API', en: 'Rate limits & server-side security', de: 'Rate-Limits & Server-Sicherheit' },
    ],
  },
  {
    slug: 'ai-creative-motion',
    category: { fa: 'طراحی بصری و موشن', en: 'Visual Design & Motion', de: 'Design & Motion' },
    title: { fa: 'کارگردانی بصری و تولید دارایی گرافیکی منسجم', en: 'Cohesive Visual Assets & Motion Direction', de: 'Stimmige Markenvisuals & Motion' },
    level: { fa: 'مقدماتی تا متوسط', en: 'Beginner to Intermediate', de: 'Einsteiger bis Mittel' },
    status: 'waitlist',
    summary: {
      fa: 'چگونه از ابزارهای طراحی مدرن و AI بدون افت کیفیت یا ظاهر تکراری برای هویت برند استفاده کنیم.',
      en: 'Using modern design and AI tools thoughtfully to keep brand visuals consistent instead of generic.',
      de: 'Moderne Design- und KI-Tools gezielt für einen unverwechselbaren Markenauftritt einsetzen.',
    },
    topics: [
      { fa: 'رنگ‌بندی، تایپوگرافی و انسجام برند', en: 'Color, type & brand consistency', de: 'Farbe, Schrift & Markenkonsistenz' },
      { fa: 'آماده‌سازی دارایی‌های وب و معرفی محصول', en: 'Web & product presentation assets', de: 'Web- & Produktgrafiken' },
    ],
  },
];

export const EDX_FAQS: Array<{ q: LocalizedText; a: LocalizedText }> = [
  {
    q: {
      fa: 'نمی‌دانم دقیقاً چه نوع سایتی نیاز دارم؛ از کجا شروع کنم؟',
      en: 'I’m not sure what type of website I need. Where should I start?',
      de: 'Ich bin unsicher, welche Art Website ich brauche. Wo fange ich an?',
    },
    a: {
      fa: 'لازم نیست اصطلاحات فنی بدانید. کافی است در بخش تماس یا برآوردگر آنلاین بگویید کسب‌وکار شما چیست و دوست دارید بازدیدکننده بعد از ورود به سایت چه‌کار کند (تماس بگیرد، خرید کند یا قیمت بگیرد). بر همان اساس ساده‌ترین گزینه مناسب را پیشنهاد می‌کنیم.',
      en: 'You do not need technical terms. Simply tell us what your business does and what visitors should do (call, buy, or request a quote). We recommend the simplest scope that fits.',
      de: 'Sie brauchen kein Fachwissen. Beschreiben Sie kurz Ihr Angebot und was Besucher tun sollen — wir empfehlen ehrlich die einfachste passende Lösung.',
    },
  },
  {
    q: {
      fa: 'طراحی سایت اختصاصی چه تفاوتی با وردپرس یا قالب آماده دارد؟',
      en: 'How does custom development differ from WordPress or templates?',
      de: 'Worin liegt der Unterschied zu WordPress oder Templates?',
    },
    a: {
      fa: 'قالب آماده برای شروع سریع و بودجه محدود خوب است، اما با اضافه‌شدن امکانات، افزونه‌ها ممکن است سایت را کند یا ناپایدار کنند. در طراحی اختصاصی، دقیقاً همان چیزهایی که لازم دارید با سرعت و امنیت بهتر ساخته می‌شود و برای توسعه آینده دست‌تان بازتر است.',
      en: 'Templates work well for tight budgets and simple launches, yet adding plugins often slows or breaks them. Custom builds include only what you need, run faster, stay easier to secure, and scale cleanly later.',
      de: 'Templates helfen bei kleinem Budget für einfache Starts. Bei Individualentwicklung bekommen Sie genau das, was Sie brauchen — schneller, sicherer und sauber erweiterbar.',
    },
  },
  {
    q: {
      fa: 'هزینه طراحی سایت چطور مشخص می‌شود و آیا برآورد آنلاین قطعی است؟',
      en: 'How is project pricing calculated, and is the online estimate final?',
      de: 'Wie werden die Kosten berechnet und ist die Schätzung verbindlich?',
    },
    a: {
      fa: 'هزینه به نوع پروژه، تعداد صفحات، تعداد زبان‌ها، طراحی اختصاصی و امکانات جانبی (مثل درگاه پرداخت، CMS، CRM یا اتوماسیون) وابسته است. عدد محاسبه‌شده در بخش «برآورد هزینه» یک بازه اولیه غیرالزام‌آور است و قیمت نهایی پس از بررسی فنی نیازها اعلام می‌شود.',
      en: 'Cost depends on project type, pages, languages, design depth, and modules like checkout, CMS, CRM, or automation. The online calculator gives a non-binding starting range; final pricing follows human review.',
      de: 'Der Preis hängt von Projekttyp, Seiten, Sprachen und Modulen wie Shop, CMS, CRM oder Automation ab. Der Rechner liefert eine unverbindliche Erstschätzung vor der technischen Prüfung.',
    },
  },
  {
    q: {
      fa: 'زمان اجرای یک سایت شرکتی، فروشگاهی یا سامانه اختصاصی چقدر است؟',
      en: 'How long does it take to build a website or custom platform?',
      de: 'Wie lange dauert die Umsetzung einer Website oder Plattform?',
    },
    a: {
      fa: 'زمان اجرا کاملاً به آمادگی محتوا و پیچیدگی امکانات بستگی دارد. پس از بررسی اولیه در جلسه کشف نیاز، یک برنامه مرحله‌ای (طراحی، توسعه، تست و انتشار) با تاریخ تحویل واقعی در اختیار شما قرار می‌گیرد تا هیچ وعده غیرعملی داده نشود.',
      en: 'Timeline depends on content readiness and feature complexity. After discovery, we share a staged schedule (design, build, test, launch) based on real scope instead of arbitrary promises.',
      de: 'Die Dauer richtet sich nach fertigen Inhalten und Funktionsumfang. Nach dem Erstgespräch erhalten Sie einen realistischen Stufenplan statt pauschaler Versprechen.',
    },
  },
  {
    q: {
      fa: 'بعد از تحویل سایت می‌توانم متن‌ها، قیمت‌ها یا مقالات را خودم تغییر دهم؟',
      en: 'Can I edit text, prices, and articles myself after delivery?',
      de: 'Kann ich Texte, Preise und Artikel nach der Übergabe selbst ändern?',
    },
    a: {
      fa: 'بله؛ اگر در محدوده پروژه پنل مدیریت محتوا (CMS) قرار بگیرد، برای تغییر متن، تصویر، مقاله یا قیمت نیازی به دانش برنامه‌نویسی نخواهید داشت و نحوه کار با پنل هم به شما آموزش داده می‌شود.',
      en: 'Yes. Whenever a CMS panel is part of the scope, updating copy, media, articles, or prices takes no coding and includes a handover walkthrough.',
      de: 'Ja. Wenn ein CMS enthalten ist, pflegen Sie Texte, Bilder, Artikel und Preise selbst ohne Programmierwissen — inklusive Einweisung.',
    },
  },
  {
    q: {
      fa: 'تفاوت CMS و CRM دقیقاً چیست و من کدام را لازم دارم؟',
      en: 'What is the difference between a CMS and a CRM?',
      de: 'Was ist genau der Unterschied zwischen CMS und CRM?',
    },
    a: {
      fa: 'CMS برای مدیریت محتوای خود سایت است (صفحات، خدمات، مقالات، قیمت‌ها). CRM برای مدیریت مشتری‌ها و فروش است (ثبت سرنخ‌ها، پیگیری تماس، پیش‌فاکتور و وضعیت قرارداد). اگر فقط می‌خواهید محتوای سایت را به‌روز کنید CMS کافی است؛ اگر فروش و پیگیری مشتری برایتان مهم است CRM لازم دارید.',
      en: 'A CMS manages website content (pages, services, articles). A CRM manages sales and customers (leads, follow-ups, quotes, contracts). Many growing businesses eventually connect both.',
      de: 'Ein CMS verwaltet Website-Inhalte (Seiten, Artikel, Preise). Ein CRM steuert Kunden und Vertrieb (Leads, Nachfassaktionen, Angebote). Beides lässt sich verbinden.',
    },
  },
  {
    q: {
      fa: 'آیا می‌توانید پنل مدیریت اختصاصی و سطح دسترسی متفاوت برای کارمندان بسازید؟',
      en: 'Can you build a custom admin panel with staff role permissions?',
      de: 'Können Sie ein eigenes Admin-Panel mit Rollenrechten erstellen?',
    },
    a: {
      fa: 'بله؛ در پروژه‌های وب‌اپلیکیشن، فروشگاه و CRM می‌توان دسترسی مدیر، کارشناس فروش، تولیدکننده محتوا و مشتری را جدا کرد تا هر نفر فقط بخش مربوط به کار خودش را ببیند.',
      en: 'Yes. Web apps, stores, and CRMs can isolate admin, sales, editor, and client roles so everyone sees only what matches their responsibility.',
      de: 'Ja. Rollen für Admin, Vertrieb, Redaktion und Kunden lassen sich sauber trennen, sodass jeder nur seinen Bereich sieht.',
    },
  },
  {
    q: {
      fa: 'آیا امکان اتصال درگاه پرداخت، ربات تلگرام یا اینستاگرام به سایت وجود دارد؟',
      en: 'Can the website integrate with payment gateways, Telegram, or Instagram?',
      de: 'Lassen sich Zahlungs-Gateways, Telegram oder Instagram anbinden?',
    },
    a: {
      fa: 'بله؛ اتصال فنی به درگاه‌های پرداخت، سرویس اعلان سفارش، ربات تلگرام، جریان‌های ثبت درخواست اینستاگرام و اتوماسیون n8n قابل پیاده‌سازی است. قراردادها و مجوزهای رسمی هر سرویس مثل درگاه پرداخت بر عهده صاحب کسب‌وکار خواهد بود.',
      en: 'Yes. Payment gateways, order alerts, Telegram bots, Instagram intake flows, and n8n automations can be integrated technically. Official merchant contracts remain under your business.',
      de: 'Ja. Zahlungsanbindungen, Telegram-Bots, Instagram-Flows und n8n lassen sich technisch integrieren. Offizielle Händlerverträge liegen bei Ihrem Unternehmen.',
    },
  },
  {
    q: {
      fa: 'اگر کسب‌وکارم رشد کرد، می‌شود بعداً امکانات جدید به سایت اضافه کرد؟',
      en: 'Can we add new features later as our business grows?',
      de: 'Können wir später neue Funktionen ergänzen?',
    },
    a: {
      fa: 'بله؛ به همین دلیل ساختار پروژه‌ها ماژولار طراحی می‌شود. می‌توانید از یک سایت شرکتی شروع کنید و در ماه‌های بعد فروشگاه، پنل مشتری، زبان دوم یا اتوماسیون هوش مصنوعی را بدون بازنویسی کامل اضافه کنید.',
      en: 'Yes. Projects are architected modularly so you can start with a corporate site and later add commerce, portals, new languages, or AI workflows without starting over.',
      de: 'Ja. Durch den modularen Aufbau starten Sie schlank und ergänzen später Shop, Kundenportal, weitere Sprachen oder KI ohne Komplett-Neubau.',
    },
  },
  {
    q: {
      fa: 'آیا با مشتریان فارسی‌زبان و بین‌المللی هم کار می‌کنید؟',
      en: 'Do you work with both Iranian and international clients?',
      de: 'Arbeiten Sie auch mit internationalen Kunden?',
    },
    a: {
      fa: 'بله؛ سایت و فرآیند ارتباطی ما برای فارسی (RTL)، انگلیسی و آلمانی (LTR) آماده است و برآورد اولیه هزینه می‌تواند بر حسب تومان، دلار یا یورو محاسبه شود.',
      en: 'Yes. Both delivery and communication support Persian (RTL), English, and German (LTR), with estimates in Toman, USD, or EUR.',
      de: 'Ja. Kommunikation und Umsetzung erfolgen auf Persisch (RTL), Englisch oder Deutsch (LTR), Kalkulationen in EUR, USD oder Toman.',
    },
  },
  {
    q: {
      fa: 'بعد از تحویل پروژه، چه خدمات پشتیبانی یا نگهداری ارائه می‌دهید؟',
      en: 'What happens after launch in terms of support and maintenance?',
      de: 'Welchen Support gibt es nach dem Livegang?',
    },
    a: {
      fa: 'پس از انتشار، تحویل کامل فایل‌ها و آموزش تیم انجام می‌شود. در صورت تمایل می‌توانید بسته پشتیبانی فنی برای به‌روزرسانی‌های امنیتی، رفع خطاهای احتمالی، پایش پایداری و افزودن تغییرات جدید انتخاب کنید.',
      en: 'After launch you receive full handover and team onboarding. Optional maintenance covers security updates, bug fixes, stability checks, and iterative improvements.',
      de: 'Nach dem Start erhalten Sie Übergabe und Einweisung. Auf Wunsch betreuen wir Updates, Fehlerbehebung, Stabilität und laufende Anpassungen.',
    },
  },
  {
    q: {
      fa: 'نحوه پرداخت مرحله‌ای، مالکیت دامنه و تحویل دسترسی‌ها چگونه است؟',
      en: 'How do milestone payments, domain ownership, and access handover work?',
      de: 'Wie funktionieren Meilensteinzahlungen, Domain-Eigentum und die Übergabe?',
    },
    a: {
      fa: 'پرداخت پروژه‌ها به‌صورت مرحله‌ای و متناسب با پیشرفت واقعی کار انجام می‌شود. از روز نخست، دامنه و حساب‌های کلود به نام کارفرما ثبت شده و در پایان کار کد منبع، دسترسی‌های کامل و آموزش مدیریت به شما تحویل داده می‌شود.',
      en: 'Payments follow clear delivery milestones. Domains and cloud accounts stay under your own name from day one, and full source code, credentials, and team training are handed over at launch.',
      de: 'Zahlungen erfolgen nach klaren Projektmeilensteinen. Domain und Cloud-Konten laufen von Anfang an auf Ihren Namen, inklusive vollständiger Code-Übergabe.',
    },
  },
];

export const PROCESS_STEPS: Array<{ step: string; title: string; desc: LocalizedText }> = [
  {
    step: '01',
    title: 'شناخت نیاز',
    desc: {
      fa: 'گفت‌وگوی ساده درباره کسب‌وکار، مشتری‌ها و هدفی که از سایت انتظار دارید.',
      en: 'A plain conversation about your business, audience, and what the site must accomplish.',
      de: 'Ein klares Gespräch über Ihr Angebot, Ihre Kunden und das konkrete Projektziel.',
    },
  },
  {
    step: '02',
    title: 'برنامه‌ریزی و برآورد',
    desc: {
      fa: 'مشخص‌کردن صفحات، امکانات ضروری، زمان‌بندی واقعی و هزینه شفاف هر بخش.',
      en: 'Defining required pages, core features, realistic milestones, and transparent scope.',
      de: 'Abstimmung von Seiten, Kernfunktionen, Zeitplan und transparentem Umfang.',
    },
  },
  {
    step: '03',
    title: 'طراحی تجربه کاربری',
    desc: {
      fa: 'ساخت طرح صفحات در دسکتاپ و موبایل برای تأیید ظاهر و راحتی استفاده قبل از کدنویسی.',
      en: 'Designing desktop and mobile layouts for clarity and approval before engineering starts.',
      de: 'Gestaltung für Desktop und Mobil zur Freigabe vor dem Programmierstart.',
    },
  },
  {
    step: '04',
    title: 'توسعه و پیاده‌سازی',
    desc: {
      fa: 'کدنویسی فرانت‌اند، بک‌اند، دیتابیس، پنل مدیریت و اتصال فرم‌ها یا درگاه‌ها.',
      en: 'Building frontend, APIs, database, admin panels, and required integrations.',
      de: 'Entwicklung von Frontend, APIs, Datenbank, Admin-Panel und Anbindungen.',
    },
  },
  {
    step: '05',
    title: 'بررسی کیفیت و امنیت',
    desc: {
      fa: 'تست نمایش در موبایل، بررسی دسترسی‌ها، سرعت، فرم‌ها و متادیتای سئو.',
      en: 'Testing mobile views, permissions, speed, forms, and technical SEO details.',
      de: 'Prüfung von Mobilansicht, Rechten, Ladezeit, Formularen und SEO-Grundlagen.',
    },
  },
  {
    step: '06',
    title: 'راه‌اندازی و تحویل',
    desc: {
      fa: 'اتصال دامنه، SSL، تحویل دسترسی‌ها و آموزش کار با پنل به تیم شما.',
      en: 'Domain & SSL launch, full account handover, and practical editor training.',
      de: 'Livegang mit Domain & SSL, vollständige Übergabe und Einweisung.',
    },
  },
  {
    step: '07',
    title: 'پشتیبانی و توسعه',
    desc: {
      fa: 'رفع خطا، نگهداری منظم و افزودن امکانات جدید متناسب با رشد کسب‌وکار.',
      en: 'Ongoing fixes, maintenance, and phase-two features as your business evolves.',
      de: 'Pflege, Fehlerbehebung und Ausbau neuer Funktionen bei Wachstum.',
    },
  },
];

export const TECH_STACK_GROUPS: Array<{ group: string; items: string[] }> = [
  { group: 'Frontend', items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Motion'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'Zod', 'Webhooks'] },
  { group: 'Database', items: ['Firebase Firestore', 'PostgreSQL', 'Supabase', 'SQL Schema Design'] },
  { group: 'Cloud & DevOps', items: ['Docker', 'CI/CD', 'Cloud Run', 'SSL / CDN', 'Monitoring'] },
  { group: 'AI & Automation', items: ['Gemini API', 'n8n', 'Telegram Bot API', 'Instagram Intake'] },
  { group: 'Design', items: ['Figma', 'Design Systems', 'Responsive UI/UX', 'Brand Identity'] },
];

export const WHY_EDX_ITEMS: LocalizedText[] = [
  {
    fa: 'قبل از کدنویسی، مشکل واقعی کسب‌وکار را به زبان ساده بررسی می‌کنیم',
    en: 'We clarify the real business problem in plain language before writing code',
    de: 'Vor dem Code klären wir das eigentliche Geschäftsproblem verständlich',
  },
  {
    fa: 'بدون تحمیل قالب آماده یا افزونه‌های اضافه که سایت را کند می‌کنند',
    en: 'No forced template bloat or fragile plugin stacks slowing your site down',
    de: 'Keine überladenen Templates oder instabilen Plugin-Stapel',
  },
  {
    fa: 'تحویل دسترسی‌ها، دامنه و کد منبع با مالکیت شفاف کارفرما',
    en: 'Clear client ownership over domain, cloud accounts, and source code',
    de: 'Klare Eigentumsrechte an Domain, Cloud-Konto und Quellcode',
  },
  {
    fa: 'توجه همزمان به تجربه موبایل، سئو فنی و خوانایی برای مشتری غیرفنی',
    en: 'Equal focus on mobile UX, technical SEO, and plain buyer readability',
    de: 'Gleicher Fokus auf Mobile-UX, technisches SEO und klare Sprache',
  },
  {
    fa: 'حفظ امنیت اطلاعات مشتریان، فرم‌ها و تفکیک دقیق سطح دسترسی مدیران',
    en: 'Strong protection for client data, forms, and role-based admin permissions',
    de: 'Sicherer Schutz für Kundendaten, Formulare und klare Zugriffsrechte',
  },
  {
    fa: 'برآورد شفاف هزینه و زمان‌بندی واقع‌بینانه پیش از شروع همکاری',
    en: 'Transparent scoping ranges and realistic timelines before kickoff',
    de: 'Transparente Erstschätzungen und realistische Zeitpläne vor Projektstart',
  },
  {
    fa: 'قابلیت توسعه مرحله‌ای از سایت معرفی تا فروشگاه، CRM و اتوماسیون',
    en: 'Modular growth from a company site to commerce, CRM, and automation',
    de: 'Modularer Ausbau von der Firmenwebsite bis zu Shop, CRM und Automation',
  },
  {
    fa: 'پشتیبانی واقعی فارسی (RTL)، انگلیسی و آلمانی (LTR) در کل ساختار',
    en: 'Native Persian (RTL), English, and German (LTR) across copy and layout',
    de: 'Echte Unterstützung für Persisch (RTL), Englisch und Deutsch (LTR)',
  },
];
