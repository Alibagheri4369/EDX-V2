import type { LocalizedText } from '../i18n/translations';

export interface PageSeoMeta {
  title: LocalizedText;
  description: LocalizedText;
  primaryKeyword: LocalizedText;
  secondaryKeywords: LocalizedText[];
  noindex?: boolean;
}

export const STATIC_PAGE_SEO: Record<string, PageSeoMeta> = {
  '/': {
    title: {
      fa: 'EDX | طراحی سایت اختصاصی، وب‌اپلیکیشن و سیستم‌های کسب‌وکار',
      en: 'EDX | Custom Websites, Web Apps & Business Systems',
      de: 'EDX | Individuelle Websites, Web-Apps & Geschäftssysteme',
    },
    description: {
      fa: 'طراحی سایت شرکتی و فروشگاهی، وب‌اپلیکیشن، پنل مدیریت و CRM اختصاصی، و اتصال امن هوش مصنوعی به فرآیندهای واقعی کسب‌وکار در EDX.',
      en: 'EDX designs and builds custom websites, e-commerce stores, web apps, CRM/CMS panels, and server-side AI workflows for real operations.',
      de: 'EDX entwickelt maßgeschneiderte Websites, Online-Shops, Web-Apps, CRM/CMS-Systeme und sichere KI-Workflows für reale Geschäftsabläufe.',
    },
    primaryKeyword: {
      fa: 'طراحی سایت اختصاصی',
      en: 'custom website development',
      de: 'individuelle Webentwicklung',
    },
    secondaryKeywords: [
      { fa: 'طراحی وب اپلیکیشن', en: 'custom web applications', de: 'Webanwendungen entwickeln' },
      { fa: 'ساخت سیستم کسب‌وکار', en: 'business software studio', de: 'digitale Geschäftssysteme' },
    ],
  },
  '/about': {
    title: {
      fa: 'درباره تیم مهندسی EDX | روش کار و استانداردهای تحویل',
      en: 'About EDX | Engineering Team, Process & Standards',
      de: 'Über EDX | Arbeitsweise & Qualitätsstandards',
    },
    description: {
      fa: 'با نحوه کار تیم EDX، اصول طراحی اختصاصی، شفافیت در برآورد هزینه و مراحل تحویل پروژه‌های وب و نرم‌افزار آشنا شوید.',
      en: 'Learn how EDX approaches custom web engineering, honest scoping, security controls, and staged project delivery across FA, EN, and DE.',
      de: 'Erfahren Sie, wie EDX Webprojekte plant, transparent kalkuliert und mit klaren Sicherheits- und Qualitätsstandards umsetzt.',
    },
    primaryKeyword: {
      fa: 'تیم طراحی سایت EDX',
      en: 'EDX engineering studio',
      de: 'EDX Webstudio',
    },
    secondaryKeywords: [
      { fa: 'فرآیند اجرای پروژه وب', en: 'web development process', de: 'Webprojekt Ablauf' },
    ],
  },
  '/services': {
    title: {
      fa: 'خدمات طراحی سایت، فروشگاه، CRM و اتوماسیون | EDX',
      en: 'Services: Websites, E-Commerce, CRM & AI | EDX',
      de: 'Leistungen: Websites, Shops, CRM & KI | EDX',
    },
    description: {
      fa: 'مقایسه ۱۲ خدمت تخصصی EDX از سایت شرکتی و فروشگاهی تا وب‌اپلیکیشن، CMS/CRM اختصاصی، PWA و ربات‌های اتوماسیون.',
      en: 'Explore EDX services: corporate websites, e-commerce, custom web apps, CRM/CMS, PWA, technical SEO, and workflow automation.',
      de: 'Entdecken Sie alle 12 EDX-Leistungen von Unternehmenswebsites und Shops bis zu Web-Apps, CRM/CMS, PWA und Automatisierung.',
    },
    primaryKeyword: {
      fa: 'خدمات طراحی سایت و نرم‌افزار',
      en: 'web development services',
      de: 'Webentwicklungs-Leistungen',
    },
    secondaryKeywords: [
      { fa: 'طراحی سایت شرکتی و فروشگاهی', en: 'corporate and ecommerce sites', de: 'Firmenwebsite und Online-Shop' },
    ],
  },
  '/pricing': {
    title: {
      fa: 'محاسبه هزینه طراحی سایت و زمان پروژه | برآورد آنلاین EDX',
      en: 'Website Cost & Scope Calculator | EDX Pricing',
      de: 'Website-Kosten & Zeit kalkulieren | EDX Kalkulator',
    },
    description: {
      fa: 'بازه اولیه هزینه طراحی سایت، فروشگاه اینترنتی، CRM یا وب‌اپلیکیشن را بر اساس صفحات، زبان‌ها و امکانات مورد نیاز محاسبه کنید.',
      en: 'Estimate initial cost and timeline for websites, stores, web apps, or CRM systems by pages, languages, and selected modules.',
      de: 'Berechnen Sie eine Erstschätzung für Websites, Online-Shops, Web-Apps oder CRM-Systeme nach Seiten, Sprachen und Modulen.',
    },
    primaryKeyword: {
      fa: 'هزینه طراحی سایت',
      en: 'website cost calculator',
      de: 'Website Kosten berechnen',
    },
    secondaryKeywords: [
      { fa: 'برآورد قیمت طراحی فروشگاه', en: 'ecommerce project estimate', de: 'Online-Shop Preis kalkulieren' },
      { fa: 'تعرفه طراحی سایت اختصاصی', en: 'custom website pricing', de: 'individuelle Website Preise' },
    ],
  },
  '/portfolio': {
    title: {
      fa: 'نمونه‌های طراحی و معماری مرجع (Demo) | EDX',
      en: 'Reference Builds & Demo Concepts | EDX Work',
      de: 'Referenzarchitekturen & Demo-Konzepte | EDX',
    },
    description: {
      fa: 'نمونه‌های نمایشی (Demo) فروشگاه آنلاین، داشبورد CRM و معماری اتصال هوش مصنوعی برای بررسی استاندارد طراحی و اجرا در EDX.',
      en: 'Inspect honestly labeled Demo concepts for multi-currency commerce, CRM pipelines, and server-side AI advisor workflows.',
      de: 'Ehrlich gekennzeichnete Demo-Konzepte für Online-Shops, CRM-Dashboards und serverseitige KI-Workflows von EDX.',
    },
    primaryKeyword: {
      fa: 'نمونه کار طراحی سایت',
      en: 'web design portfolio concepts',
      de: 'Webdesign Referenzkonzepte',
    },
    secondaryKeywords: [
      { fa: 'نمونه داشبورد CRM', en: 'CRM dashboard demo', de: 'CRM Dashboard Demo' },
    ],
  },
  '/products': {
    title: {
      fa: 'محصولات در حال توسعه (به‌زودی) | اکوسیستم EDX',
      en: 'Upcoming Software Products (Coming Soon) | EDX',
      de: 'Geplante Softwareprodukte (Demnächst) | EDX',
    },
    description: {
      fa: 'ابزارهای نرم‌افزاری EDX شامل سایت‌ساز و ایجنت‌ساز در حال توسعه‌اند و هنوز عرضه نشده‌اند. برای اطلاع از انتشار واقعی ثبت‌نام کنید.',
      en: 'EDX Website Builder, Agent Builder, and Business Suite are in active development (Coming Soon). Join the waitlist for real launch alerts.',
      de: 'EDX Website Builder, Agent Builder und Business Suite befinden sich in Entwicklung. Melden Sie sich für den echten Start an.',
    },
    primaryKeyword: {
      fa: 'محصولات نرم‌افزاری EDX',
      en: 'EDX software roadmap',
      de: 'EDX Produkt-Roadmap',
    },
    secondaryKeywords: [
      { fa: 'سایت‌ساز اختصاصی', en: 'website builder waitlist', de: 'Website Builder Warteliste' },
    ],
  },
  '/academy': {
    title: {
      fa: 'آکادمی EDX | آموزش پروژه‌محور وب، AI و اتوماسیون',
      en: 'EDX Academy | Practical Web, AI & Automation Tracks',
      de: 'EDX Akademie | Praxisnahe Web-, KI- & Automation-Kurse',
    },
    description: {
      fa: 'سرفصل‌های آموزشی برنامه‌نویسی وب، توسعه با کمک هوش مصنوعی، ساخت ایجنت و n8n در آکادمی EDX با ثبت‌نام در لیست انتظار.',
      en: 'Join the waitlist for hands-on tracks in React/TypeScript, AI-assisted development, n8n workflows, and visual design at EDX Academy.',
      de: 'Tragen Sie sich auf die Warteliste für praxisnahe Tracks in React/TypeScript, KI-gestützter Entwicklung und n8n ein.',
    },
    primaryKeyword: {
      fa: 'آموزش طراحی سایت و هوش مصنوعی',
      en: 'web engineering bootcamp',
      de: 'Webentwicklung Kurs',
    },
    secondaryKeywords: [
      { fa: 'آموزش اتوماسیون n8n', en: 'n8n automation training', de: 'n8n Automation Training' },
    ],
  },
  '/contact': {
    title: {
      fa: 'تماس با تیم فنی و درخواست بررسی پروژه | EDX',
      en: 'Contact & Project Review Request | EDX',
      de: 'Kontakt & Projektprüfung anfragen | EDX',
    },
    description: {
      fa: 'نیازهای وب‌سایت، فروشگاه یا سامانه اختصاصی خود را مستقیم با تیم EDX در میان بگذارید یا یک زمان مشاوره فنی رزرو کنید.',
      en: 'Send your website or software requirements directly to the EDX team or book an available technical discovery slot.',
      de: 'Senden Sie Ihre Projektanforderungen direkt an das EDX-Team oder reservieren Sie einen freien Beratungstermin.',
    },
    primaryKeyword: {
      fa: 'مشاوره طراحی سایت',
      en: 'web project consultation',
      de: 'Website Beratung anfragen',
    },
    secondaryKeywords: [
      { fa: 'تماس با EDX', en: 'contact EDX team', de: 'EDX Kontakt' },
    ],
  },
  '/login': {
    title: {
      fa: 'ورود به پورتال مشتری | EDX',
      en: 'Client Portal Sign In | EDX',
      de: 'Kundenportal Anmeldung | EDX',
    },
    description: {
      fa: 'ورود امن مشتریان و اعضای تیم EDX برای مشاهده وضعیت پروژه‌ها، تأیید طراحی‌ها، فاکتورها و تیکت‌های پشتیبانی.',
      en: 'Secure sign-in for EDX clients and staff to manage project milestones, approvals, invoices, and support tickets.',
      de: 'Sicherer Login für EDX-Kunden und Teammitglieder zur Einsicht in Projekte, Freigaben, Rechnungen und Support.',
    },
    primaryKeyword: { fa: 'پورتال مشتری EDX', en: 'EDX portal', de: 'EDX Portal' },
    secondaryKeywords: [],
    noindex: true,
  },
};

export function isPrivatePath(pathname: string): boolean {
  return (
    pathname === '/login' ||
    pathname.startsWith('/portal') ||
    pathname.startsWith('/app/') ||
    pathname.startsWith('/admin')
  );
}
