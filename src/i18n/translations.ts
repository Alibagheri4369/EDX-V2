import type { LocaleCode } from '../utils/pricingEngine';

export interface LocalizedText {
  fa: string;
  en: string;
  de: string;
}

export function pickText(text: LocalizedText, locale: LocaleCode): string {
  return text[locale] || text.fa;
}

export const UI_COPY = {
  nav: {
    home: { fa: 'خانه', en: 'Home', de: 'Start' },
    about: { fa: 'درباره ما', en: 'About', de: 'Über uns' },
    services: { fa: 'خدمات', en: 'Services', de: 'Leistungen' },
    pricing: { fa: 'هزینه و برآورد', en: 'Cost Estimator', de: 'Kostenrechner' },
    portfolio: { fa: 'نمونه‌ها', en: 'Work', de: 'Beispiele' },
    products: { fa: 'محصولات', en: 'Products', de: 'Produkte' },
    academy: { fa: 'آکادمی', en: 'Academy', de: 'Akademie' },
    contact: { fa: 'تماس و مشاوره', en: 'Contact', de: 'Kontakt' },
    login: { fa: 'ورود مشتری', en: 'Client Portal', de: 'Kundenportal' },
    workspace: { fa: 'پنل تیم', en: 'Workspace', de: 'Workspace' },
    startProject: { fa: 'شروع برآورد هزینه', en: 'Estimate Project', de: 'Projekt planen' },
  },
  hero: {
    eyebrow: {
      fa: 'تیم طراحی و مهندسی وب · فارسی، انگلیسی، آلمانی',
      en: 'Web & Software Engineering Team · FA / EN / DE',
      de: 'Web- & Software-Entwicklungsteam · FA / EN / DE',
    },
    title: {
      fa: 'وب‌سایت و سیستم‌هایی که دقیقاً مطابق روش کار شما ساخته می‌شوند',
      en: 'Websites and business software built around how you actually work',
      de: 'Websites und Systeme gebaut für Ihre echten Arbeitsabläufe',
    },
    subtitle: {
      fa: 'از سایت شرکتی و فروشگاه اینترنتی تا پنل مدیریت، CRM اختصاصی و اتوماسیون پیام‌رسان‌ها.',
      en: 'From corporate sites and online stores to custom admin panels, CRM systems, and workflow automation.',
      de: 'Von der Firmenwebsite und dem Online-Shop bis zu Admin-Panels, eigenem CRM und Automatisierung.',
    },
    description: {
      fa: 'اگر نمی‌خواهید کسب‌وکارتان را به محدودیت‌های یک قالب آماده گره بزنید، اول نیازهای واقعی شما را می‌شنویم و بعد می‌سازیم؛ با قابلیت ویرایش ساده محتوا، پشتیبانی درست در موبایل، کد قابل توسعه و امکان اتصال به ابزارهایی که همین امروز با آن‌ها کار می‌کنید.',
      en: 'We listen to your day-to-day workflow before writing code. Whether you need a straightforward company site or a multi-user system, you get clear navigation, mobile-ready screens, editable content, and room to add features later.',
      de: 'Bevor wir Code schreiben, klären wir Ihren tatsächlichen Ablauf. Ob klare Unternehmenswebsite oder internes Verwaltungssystem: Sie erhalten eine verständliche Bedienung, mobile Optimierung und eine Basis, die später mitwachsen kann.',
    },
    ctaPrimary: { fa: 'برآورد اولیه هزینه و زمان', en: 'Estimate Cost & Timeline', de: 'Kosten & Dauer schätzen' },
    ctaServices: { fa: 'بررسی خدمات و امکانات', en: 'Explore Services', de: 'Leistungen prüfen' },
    ctaPortfolio: { fa: 'دیدن نمونه‌های طراحی', en: 'Inspect Demo Work', de: 'Demo-Konzepte ansehen' },
  },
  pillars: {
    heading: {
      fa: 'EDX روی سه بخش اصلی هر پروژه تمرکز می‌کند',
      en: 'Three practical layers in every EDX build',
      de: 'Drei feste Bausteine in jedem EDX-Projekt',
    },
    engineering: {
      title: { fa: 'Engineering — زیرساخت فنی مطمئن', en: 'Engineering — Reliable Structure', de: 'Engineering — Saubere Struktur' },
      desc: {
        fa: 'ساختار دیتابیس، سطوح دسترسی کاربران و APIها طوری طراحی می‌شوند که اطلاعات شما امن بماند و موقع اضافه کردن امکانات جدید مجبور به بازنویسی کل سایت نشوید.',
        en: 'Data structures, user permissions, and server validation are planned up front so your records stay protected and future features plug in cleanly.',
        de: 'Datenmodelle, Benutzerrechte und serverseitige Prüfungen planen wir von Anfang an, damit Daten geschützt bleiben und Erweiterungen sauber greifen.',
      },
    },
    development: {
      title: { fa: 'Development — کدنویسی قابل نگهداری', en: 'Development — Maintainable Code', de: 'Development — Wartbarer Code' },
      desc: {
        fa: 'با ابزارهای استاندارد روز (React و TypeScript) کار می‌کنیم تا سایت سریع بارگذاری شود و هر تیم فنی دیگری هم بتواند در آینده آن را به‌سادگی توسعه دهد.',
        en: 'We build modular interfaces with React and TypeScript so pages load cleanly and another developer can always understand and extend the project.',
        de: 'Mit React und TypeScript entsteht modularer Code, der schnell lädt und auch in Zukunft von jedem Entwicklerteam weitergeführt werden kann.',
      },
    },
    experience: {
      title: { fa: 'Experience — کاربری ساده برای مخاطب', en: 'Experience — Clear Everyday Use', de: 'Experience — Einfache Bedienung' },
      desc: {
        fa: 'مخاطب شما نباید برای پیدا کردن اطلاعات یا ثبت سفارش گیج شود. ظاهر و ساختار صفحات در موبایل، فارسی (RTL) و زبان‌های چپ‌به‌راست به‌یک اندازه واضح طراحی می‌شود.',
        en: 'Visitors should find answers or place orders without guessing. Typography, spacing, and controls work naturally across mobile, RTL Persian, and LTR English or German.',
        de: 'Besucher sollen ohne Suchen verstehen, was Sie anbieten. Layout und Lesbarkeit sind für Mobilgeräte sowie RTL und LTR gleichermaßen durchdacht.',
      },
    },
  },
  sections: {
    servicesTitle: {
      fa: 'چه چیزهایی در EDX طراحی و پیاده‌سازی می‌شود؟',
      en: 'What we actually design and build',
      de: 'Was wir konkret planen und umsetzen',
    },
    showcaseTitle: {
      fa: 'نمونه‌های نمایشی (Demo) برای دیدن سبک کار',
      en: 'Reference Demo Concepts',
      de: 'Demo-Konzepte als Arbeitsprobe',
    },
    whyTitle: {
      fa: 'قبل از شروع کار، چه چیزهایی را شفاف می‌کنیم؟',
      en: 'What makes working with EDX straightforward',
      de: 'Worauf Sie bei der Zusammenarbeit zählen können',
    },
    processTitle: {
      fa: 'پروژه شما از اولین گفت‌وگو تا تحویل چطور پیش می‌رود؟',
      en: 'How a project moves from brief to launch',
      de: 'Wie ein Projekt vom Gespräch bis zum Launch abläuft',
    },
    techTitle: {
      fa: 'ابزارها و فناوری‌هایی که استفاده می‌کنیم',
      en: 'Tools and technologies we build with',
      de: 'Werkzeuge und Technologien im Einsatz',
    },
    pricingPreviewTitle: {
      fa: 'قبل از تماس هم می‌توانید حدود هزینه و زمان را ببینید',
      en: 'See a realistic cost range before booking a call',
      de: 'Erstschätzung vor dem ersten Gespräch einsehen',
    },
    pricingPreviewDesc: {
      fa: 'هزینه دو سایت هیچ‌وقت صرفاً به‌خاطر شباهت ظاهرشان یکی نیست. نوع پروژه، تعداد صفحات، زبان‌ها و نیاز به پنل مدیریت یا اتصال به درگاه پرداخت روی قیمت اثر می‌گذارند. در ماشین‌حساب تعرفه می‌توانید این موارد را تغییر دهید و بازه اولیه را ببینید.',
      en: 'Two websites rarely cost the same. Page count, languages, design depth, and integrations like payments or CRM all change the effort. Adjust those choices in the estimator to inspect a preliminary range across Toman, USD, and EUR.',
      de: 'Zwei Websites kosten selten gleich viel. Seitenanzahl, Sprachen, Designaufwand und Schnittstellen beeinflussen den Preis. Testen Sie diese Faktoren direkt im Kalkulator für eine unverbindliche Erstschätzung.',
    },
    pricingCta: { fa: 'برآورد هزینه طراحی سایت', en: 'Open Cost Estimator', de: 'Kostenrechner öffnen' },
    aiTitle: {
      fa: 'هوش مصنوعی و اتوماسیون در کارهای واقعی روزمره',
      en: 'Practical AI and automation inside real workflows',
      de: 'Praxisnahe KI und Automatisierung im Arbeitsalltag',
    },
    aiDesc: {
      fa: 'به‌جای وعده‌های کلی، هوش مصنوعی را به کار مشخص وصل می‌کنیم: پاسخ به سؤال‌های تکراری بر اساس اطلاعات شما، دسته‌بندی درخواست‌های جدید، ربات تلگرام و اینستاگرام یا اتصال فرم‌ها به CRM. کلیدهای API همیشه در سرور محافظت می‌شوند.',
      en: 'Instead of vague hype, we connect AI to clear tasks: answering repeat questions from your docs, sorting incoming leads, running Telegram or Instagram bots, or syncing forms with a CRM — always behind secured server proxies.',
      de: 'Statt leerer Versprechen verbinden wir KI mit konkreten Aufgaben: häufige Fragen beantworten, Anfragen sortieren, Telegram- oder Instagram-Bots betreiben und Formulare ins CRM leiten — sicher über den Server.',
    },
    testimonialsTitle: {
      fa: 'چرا اینجا نظر و امتیاز ساختگی نمی‌بینید؟',
      en: 'Why there are no fabricated reviews here',
      de: 'Warum hier keine erfundenen Bewertungen stehen',
    },
    testimonialsEmpty: {
      fa: 'در EDX هیچ آمار فروش، تعداد پروژه یا نظر مشتری جعلی منتشر نمی‌شود. بازخوردهای واقعی تنها پس از تحویل کار و اجازه رسمی کارفرما در پنل مدیریت محتوا ثبت و نمایش داده می‌شوند.',
      en: 'EDX does not publish invented client quotes, star ratings, or project counts. Verified feedback appears here only after project sign-off and explicit client permission via the CMS.',
      de: 'EDX veröffentlicht keine erfundenen Zitate, Bewertungen oder Projektzahlen. Verifiziertes Feedback erscheint erst nach Projektabschluss und Freigabe im CMS.',
    },
    faqTitle: {
      fa: 'پرسش‌هایی که مشتریان قبل از شروع می‌پرسند',
      en: 'Questions clients ask before starting',
      de: 'Fragen, die Kunden vor dem Start stellen',
    },
    finalCtaTitle: {
      fa: 'برای شروع لازم نیست همه‌چیز را فنی بدانید؛ کافی است بگویید چه می‌خواهید.',
      en: 'Tell us what your business needs — no technical spec required.',
      de: 'Schildern Sie kurz Ihr Vorhaben — auch ohne fertiges Lastenheft.',
    },
    finalCtaDesc: {
      fa: 'اگر هنوز مطمئن نیستید سایت اختصاصی می‌خواهید یا فروشگاهی، یا کدام ماژول برای شما لازم است، می‌توانید از برآورد اولیه شروع کنید یا نیاز خود را مستقیم برای تیم فنی بفرستید.',
      en: 'Not sure whether you need a corporate site, online store, or custom admin panel? Run a quick estimate or send a short note describing your goals.',
      de: 'Unsicher, ob eine Firmenwebsite, ein Shop oder ein eigenes Panel sinnvoll ist? Starten Sie mit dem Kalkulator oder schreiben Sie uns kurz Ihre Ziele.',
    },
    submitRequest: { fa: 'شروع برآورد و ثبت پروژه', en: 'Start Estimate & Brief', de: 'Schätzung & Anfrage starten' },
    contactUs: { fa: 'مطرح کردن نیازهای پروژه', en: 'Discuss Your Project', de: 'Projekt besprechen' },
    footerDesc: {
      fa: 'تیم طراحی وب، توسعه نرم‌افزار تحت وب و اتوماسیون. کمک به کسب‌وکارها برای ساخت سایت و ابزارهایی که ساده مدیریت می‌شوند و در عمل به کار می‌آیند — به فارسی، انگلیسی و آلمانی.',
      en: 'Web design, custom software, and workflow automation team helping businesses build websites and internal tools that stay clear to manage across FA, EN, and DE.',
      de: 'Team für Webdesign, Individualsoftware und Automatisierung. Wir bauen Websites und interne Werkzeuge, die verständlich bleiben — auf Persisch, Englisch und Deutsch.',
    },
  },
  common: {
    loading: { fa: 'در حال بارگذاری...', en: 'Loading...', de: 'Wird geladen...' },
    save: { fa: 'ذخیره', en: 'Save', de: 'Speichern' },
    cancel: { fa: 'انصراف', en: 'Cancel', de: 'Abbrechen' },
    delete: { fa: 'حذف', en: 'Delete', de: 'Löschen' },
    edit: { fa: 'ویرایش', en: 'Edit', de: 'Bearbeiten' },
    search: { fa: 'جست‌وجو...', en: 'Search...', de: 'Suchen...' },
    all: { fa: 'همه', en: 'All', de: 'Alle' },
    details: { fa: 'مشاهده جزئیات خدمت', en: 'Service Details', de: 'Details ansehen' },
    back: { fa: 'بازگشت', en: 'Back', de: 'Zurück' },
    next: { fa: 'مرحله بعد', en: 'Next Step', de: 'Weiter' },
    submit: { fa: 'ثبت درخواست', en: 'Submit', de: 'Absenden' },
    comingSoon: { fa: 'در حال توسعه · به‌زودی', en: 'In Development · Coming Soon', de: 'In Entwicklung · Demnächst' },
    demoLabel: { fa: 'نمونه نمایشی (Demo)', en: 'Demo Concept', de: 'Demo-Konzept' },
    notifyMe: { fa: 'اطلاع از زمان عرضه', en: 'Notify Me at Launch', de: 'Beim Start informieren' },
    estimateDisclaimer: {
      fa: 'این مبلغ فقط برآورد اولیه بر اساس گزینه‌های انتخاب‌شده است و پیش‌فاکتور قطعی نیست. قیمت و زمان نهایی پس از بررسی دقیق نیازمندی‌ها تأیید می‌شود.',
      en: 'This range is a preliminary estimate based on your selections — not a binding quote. Final pricing and timeline are confirmed after reviewing your exact requirements.',
      de: 'Dieser Bereich ist eine unverbindliche Erstschätzung und kein verbindliches Angebot. Der finale Preis wird nach Prüfung Ihrer Anforderungen bestätigt.',
    },
  },
} as const;
