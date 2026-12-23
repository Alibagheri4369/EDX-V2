import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { EDX_ASSETS } from '../../lib/assets';

interface SubDiscipline {
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
  ctaLabel: string;
  to: string;
  image: string;
  imageAlt: string;
}

interface DisciplineGroup {
  id: string;
  tabLabel: string;
  headline: string;
  items: SubDiscipline[];
}

const DISCIPLINES: DisciplineGroup[] = [
  {
    id: 'web-brand',
    tabLabel: 'طراحی وب و هویت دیجیتال',
    headline: 'وب‌سایت‌هایی که اعتبار برند شما را در نگاه اول تثبیت می‌کنند',
    items: [
      {
        id: 'custom-web',
        title: 'طراحی وب‌سایت اختصاصی و شرکتی',
        summary:
          'به‌جای قالب‌های آماده و سنگین، سایت دقیقاً بر اساس شخصیت برند شما و مسیری که مشتری تا تماس طی می‌کند ساخته می‌شود.',
        deliverables: [
          'نمایش روان و دقیق در موبایل، تبلت و دسکتاپ',
          'چیدمان هدفمند صفحات برای جذب مشاوره و سرنخ واقعی',
          'ساختار سبک و تمیز بدون وابستگی به افزونه‌های کندکننده',
        ],
        ctaLabel: 'بررسی طراحی سایت اختصاصی',
        to: '/services/custom-websites',
        image: EDX_ASSETS.corporateWeb,
        imageAlt: 'نمونه محیط طراحی وب‌سایت اختصاصی و شرکتی EDX',
      },
      {
        id: 'ux-architecture',
        title: 'طراحی تجربه کاربری (UI/UX)',
        summary:
          'مسیر حرکت کاربر از لحظه ورود تا ثبت سفارش یا درخواست طوری طراحی می‌شود که بدون سردرگمی به جواب برسد.',
        deliverables: [
          'چیدمان استاندارد فارسی (راست‌به‌چپ) با خوانایی بالا',
          'انتخاب رنگ، فاصله‌گذاری و تایپوگرافی متناسب با حوزه کاری شما',
          'پیش‌نمایش طراحی صفحات پیش از شروع برنامه‌نویسی',
        ],
        ctaLabel: 'مشاهده خدمات طراحی و برندینگ',
        to: '/services/branding-design',
        image: EDX_ASSETS.heroEditorial,
        imageAlt: 'معماری رابط و تجربه کاربری در استودیو EDX',
      },
      {
        id: 'brand-identity',
        title: 'هویت بصری و یکپارچگی برند',
        summary:
          'هماهنگی رنگ، فونت، لحن نوشته و تصویرسازی میان وب‌سایت، پنل کاربری و شبکه‌های اجتماعی تا برندتان متمایز بماند.',
        deliverables: [
          'پالت رنگی و لحن محتوای اختصاصی و ماندگار',
          'کیت طراحی یکدست برای گسترش صفحات در آینده',
          'هماهنگی کامل از صفحه معرفی تا فرم سفارش و فاکتور',
        ],
        ctaLabel: 'آشنایی با سیستم هویت بصری',
        to: '/services/branding-design',
        image: EDX_ASSETS.corporateBrand,
        imageAlt: 'طراحی هویت بصری و سیستم طراحی یکپارچه',
      },
    ],
  },
  {
    id: 'commerce-systems',
    tabLabel: 'فروشگاه و سامانه‌های اختصاصی',
    headline: 'فروش آنلاین راحت‌تر و پنل‌هایی که کار تیم شما را سبک می‌کنند',
    items: [
      {
        id: 'ecommerce',
        title: 'فروشگاه آنلاین و پرداخت امن',
        summary:
          'خرید سریع در گوشی موبایل با جست‌وجو و فیلتر دقیق، مدیریت موجودی و اتصال مطمئن به درگاه‌های پرداخت بانکی.',
        deliverables: [
          'سبد خرید روان و کوتاه بدون مراحل اضافی و آزاردهنده',
          'مدیریت ساده رنگ، سایز، کد تخفیف و وضعیت ارسال کالا',
          'ساختار استاندارد صفحات محصول برای دیده‌شدن در گوگل',
        ],
        ctaLabel: 'بررسی طراحی فروشگاه آنلاین',
        to: '/services/ecommerce',
        image: EDX_ASSETS.ecommerceUx,
        imageAlt: 'فروشگاه آنلاین مدرن و تجربه خرید موبایل',
      },
      {
        id: 'crm-cms',
        title: 'پنل مدیریت فارسی و CRM فروش',
        summary:
          'محیطی خلوت و ساده برای ویرایش متن و قیمت‌های سایت یا پیگیری مشتری‌ها، پیش‌فاکتورها و تماس‌های تیم فروش.',
        deliverables: [
          'جدول و برد مراحل فروش برای پیگیری تک‌تک مشتری‌ها',
          'ویرایش آسان مطالب، تعرفه‌ها و عکس‌ها بدون نیاز به برنامه‌نویس',
          'تعیین دسترسی جداگانه برای مدیر، کارشناس فروش و نویسنده',
        ],
        ctaLabel: 'مشاهده سامانه‌های CRM اختصاصی',
        to: '/services/crm-development',
        image: EDX_ASSETS.webappCrm,
        imageAlt: 'پنل مدیریت مشتریان و داشبورد اختصاصی',
      },
      {
        id: 'pwa-webapp',
        title: 'پورتال مشتریان و وب‌اپلیکیشن (PWA)',
        summary:
          'سامانه‌ای تحت وب که روی گوشی هم مثل اپلیکیشن نصب و باز می‌شود، بدون آنکه هزینه سنگین نگهداری دو اپلیکیشن جداگانه داشته باشید.',
        deliverables: [
          'قابل نصب روی صفحه اصلی گوشی موبایل با آیکون برند شما',
          'کارکرد سریع و روان در موبایل و دسکتاپ',
          'متصل به حساب کاربری و پنل مدیریت یکپارچه',
        ],
        ctaLabel: 'مشاهده وب‌اپلیکیشن و PWA',
        to: '/services/pwa-development',
        image: EDX_ASSETS.mobilePwa,
        imageAlt: 'وب‌اپلیکیشن واکنش‌گرا و پورتال مشتریان',
      },
    ],
  },
  {
    id: 'ai-automation',
    tabLabel: 'هوش مصنوعی و اتوماسیون',
    headline: 'حذف کارهای تکراری با جریان‌های خودکار متصل به پیام‌رسان و فروش',
    items: [
      {
        id: 'ai-server',
        title: 'پاسخ‌گوی هوشمند مبتنی بر اطلاعات واقعی شما',
        summary:
          'دستیار هوش مصنوعی که سوالات تکراری مشتریان را فقط بر پایه کاتالوگ و قوانین واقعی شما پاسخ می‌دهد و موارد حساس را به تیم انسانی می‌سپارد.',
        deliverables: [
          'پاسخ‌گویی دقیق بر اساس تعرفه‌ها و راهنمای رسمی کسب‌وکار',
          'کنترل کامل مصرف و امنیت اطلاعات در سرور اختصاصی',
          'انتقال فوری گفتگو به کارشناس انسانی در زمان نیاز',
        ],
        ctaLabel: 'جزئیات اتوماسیون و هوش مصنوعی',
        to: '/services/ai-automation',
        image: EDX_ASSETS.aiWorkflow,
        imageAlt: 'هوش مصنوعی و اتوماسیون فرآیندهای کسب‌وکار',
      },
      {
        id: 'n8n-bots',
        title: 'اتصال تلگرام، اینستاگرام و فرم‌های سایت',
        summary:
          'هر مشتری که در سایت فرم پر کند یا در تلگرام پیام بدهد، به‌صورت خودکار وارد فهرست فروش می‌شود و اعلان فوری برای مدیر ارسال می‌گردد.',
        deliverables: [
          'جمع‌آوری متمرکز درخواست‌های سایت و پیام‌رسان‌ها در یک جا',
          'اطلاع‌رسانی آنی سفارش یا مشاوره جدید روی تلگرام یا ایمیل',
          'پاسخ اولیه سریع به مشتری برای جلوگیری از از دست رفتن سرنخ',
        ],
        ctaLabel: 'بررسی گردش‌کارهای هوشمند',
        to: '/services/ai-automation',
        image: EDX_ASSETS.portfolioAi,
        imageAlt: 'اتصال هوشمند سایت به پیام‌رسان‌ها و n8n',
      },
      {
        id: 'custom-api',
        title: 'ارتباط مستقیم سایت با نرم‌افزارهای داخلی',
        summary:
          'اتصال فروشگاه یا سامانه شما به نرم‌افزار حسابداری، انبار یا سامانه پیامکی تا دیگر نیازی به ثبت دستی دوباره اطلاعات نباشد.',
        deliverables: [
          'به‌روزرسانی خودکار قیمت، موجودی و وضعیت سفارش‌ها',
          'ارسال پیامک یا اطلاع‌رسانی خودکار در هر مرحله سفارش',
          'تبادل امن و ثبت‌شده اطلاعات بین نرم‌افزارها',
        ],
        ctaLabel: 'مشاهده توسعه وب‌اپلیکیشن و API',
        to: '/services/web-applications',
        image: EDX_ASSETS.academyCloud,
        imageAlt: 'یکپارچه‌سازی سرویس‌های فروش و حسابداری',
      },
    ],
  },
  {
    id: 'growth-infra',
    tabLabel: 'رشد، سئو و زیرساخت',
    headline: 'سرعت بالا، جایگاه بهتر در گوگل و آرامش خاطر پس از انتشار',
    items: [
      {
        id: 'seo-cwv',
        title: 'سئو فنی و بهینه‌سازی سرعت موبایل',
        summary:
          'از ساختار صحیح صفحات و متادیتا تا بهینه‌سازی تصاویر، همه‌چیز طوری تنظیم می‌شود که گوگل محتوای شما را درست بخواند و کاربر منتظر نماند.',
        deliverables: [
          'چیدمان استاندارد آدرس‌ها، تیترها و اطلاعات ساختاریافته',
          'سرعت باز شدن بالا روی اینترنت موبایل',
          'ساختار مناسب صفحات خدمات برای جذب جست‌وجوی هدفمند',
        ],
        ctaLabel: 'مشاهده خدمات سئو و دیده‌شدن',
        to: '/services/seo-visibility',
        image: EDX_ASSETS.growthSeo,
        imageAlt: 'سئو فنی و بهبود سرعت وب‌سایت در گوگل',
      },
      {
        id: 'cloud-devops',
        title: 'زیرساخت ابری، امنیت و بکاپ منظم',
        summary:
          'انتشار استاندارد سایت با گواهی امنیتی SSL، نسخه‌های پشتیبان خودکار و زیرساختی که در زمان کمپین‌های شلوغ هم پایدار بماند.',
        deliverables: [
          'استقرار مطمئن و بدون قطعی در زمان به‌روزرسانی',
          'حفاظت لایه‌های فرم و ورود در برابر ترافیک مزاحم',
          'پشتیبان‌گیری منظم از اطلاعات مشتریان و محتوای سایت',
        ],
        ctaLabel: 'بررسی خدمات کلود و زیرساخت',
        to: '/services/cloud-devops',
        image: EDX_ASSETS.academyCloud,
        imageAlt: 'زیرساخت ابری پایدار و امن',
      },
      {
        id: 'wordpress-rebuild',
        title: 'نوسازی سایت‌های قدیمی و وردپرس کند',
        summary:
          'اگر سایت فعلی شما کند است یا ظاهرش با سطح برند امروزی‌تان هماهنگ نیست، بدون از دست رفتن لینک‌ها و جایگاه گوگل نوسازی می‌شود.',
        deliverables: [
          'انتقال امن لینک‌ها برای حفظ اعتبار فعلی در گوگل',
          'افزایش محسوس سرعت و راحتی خرید یا ثبت درخواست در موبایل',
          'انتقال مرتب مطالب، محصولات و فرم‌های قبلی به ساختار جدید',
        ],
        ctaLabel: 'مشاهده بازطراحی و ارتقای سایت',
        to: '/services/custom-websites',
        image: EDX_ASSETS.mobilePwa,
        imageAlt: 'نوسازی و ارتقای وب‌سایت‌های تجاری',
      },
    ],
  },
];

const PRINCIPLES = [
  {
    title: 'اول شناخت کسب‌وکار، بعد طراحی و کد',
    desc: 'پیش از کشیدن حتی یک قاب طراحی، دقیق بررسی می‌کنیم مشتری شما کیست، چه سوالاتی دارد و چطور تصمیم به خرید یا تماس می‌گیرد.',
  },
  {
    title: 'قیمت و زمان روشن از همان روز نخست',
    desc: 'محدوده کار، بخش‌های قابل تحویل و هزینه‌ها پیش از شروع به‌صورت شفاف مشخص می‌شود تا در میانه راه غافلگیر نشوید.',
  },
  {
    title: 'ساختار بدون بن‌بست برای رشد آینده',
    desc: 'پروژه طوری ساخته می‌شود که هر زمان کسب‌وکارتان بزرگ‌تر شد، بتوانید فروشگاه، پنل مشتری یا اتوماسیون جدید را روی همان پایه اضافه کنید.',
  },
  {
    title: 'مالکیت کامل دامنه، هاست و کد برای شما',
    desc: 'هیچ چیز نزد ما قفل نمی‌ماند؛ پس از اتمام کار تمام دسترسی‌ها، دامنه و سورس پروژه به‌طور کامل به نام خودتان تحویل داده می‌شود.',
  },
  {
    title: 'آموزش واقعی و همراهی پس از انتشار',
    desc: 'کار را با تحویل فایل تمام‌شده رها نمی‌کنیم؛ مدیریت سایت را ساده به تیم شما آموزش می‌دهیم و در مسیر توسعه کنارتان می‌مانیم.',
  },
];

/**
 * Editorial Discipline Stage + Clean Architectural Principles Grid
 * Replaces repetitive icon grids with an interactive tabbed visual showcase and editorial grid.
 */
export const AboutCapabilitiesShowcase: React.FC = () => {
  const [activeGroupId, setActiveGroupId] = useState<string>(DISCIPLINES[0].id);
  const [activeItemId, setActiveItemId] = useState<string>(DISCIPLINES[0].items[0].id);

  const currentGroup =
    DISCIPLINES.find((g) => g.id === activeGroupId) || DISCIPLINES[0];
  const currentItem =
    currentGroup.items.find((item) => item.id === activeItemId) ||
    currentGroup.items[0];

  const handleGroupSelect = (group: DisciplineGroup) => {
    setActiveGroupId(group.id);
    setActiveItemId(group.items[0].id);
  };

  return (
    <section className="space-y-12 sm:space-y-16">
      {/* Div 1 (Selected Focus Mode Root): Interactive Editorial Discipline Stage */}
      <div className="rounded-none rounded-ss-[40px] rounded-ee-[40px] border border-[#18212A]/10 bg-white p-5 sm:p-8 lg:p-10 shadow-[0_24px_70px_-34px_rgba(24,33,42,0.14)] space-y-8">
        {/* Top Row: Editorial Heading + Segmented Discipline Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#18212A]/[0.08] pb-7">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-extrabold text-[#0F5E72]">
              EDX در عمل چه می‌سازد؟
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-[#18212A] leading-tight">
              {currentGroup.headline}
            </h2>
          </div>

          {/* Segmented Tab Rail */}
          <div
            role="tablist"
            aria-label="حوزه‌های تخصصی استودیو EDX"
            className="flex flex-wrap gap-1.5 rounded-none bg-[#ECF1F5] p-1.5 border border-[#18212A]/[0.07]"
          >
            {DISCIPLINES.map((group) => {
              const isSelected = group.id === currentGroup.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleGroupSelect(group)}
                  className={`relative px-3.5 py-2.5 text-xs font-extrabold rounded-none transition-colors cursor-pointer ${
                    isSelected
                      ? 'text-[#0F5E72]'
                      : 'text-[#43505C] hover:text-[#18212A]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="about-discipline-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-none bg-white shadow-[0_2px_10px_-2px_rgba(15,94,114,0.16)] border border-[#0F5E72]/35 border-t-2 border-t-[#FFD43B]"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">
                    {group.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Interactive Split Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Right/Start (5 cols): Editorial Interactive Selector List */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            {currentGroup.items.map((item) => {
              const isItemActive = item.id === currentItem.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveItemId(item.id)}
                  onMouseEnter={() => setActiveItemId(item.id)}
                  className={`group relative flex-1 rounded-none border p-5 text-start transition-all duration-200 cursor-pointer flex flex-col justify-center ${
                    isItemActive
                      ? 'border-[#0F5E72]/45 bg-[#F2F7FA] shadow-[0_12px_30px_-20px_rgba(15,94,114,0.35)]'
                      : 'border-[#18212A]/[0.08] bg-white hover:bg-[#F7FAFC] hover:border-[#0F5E72]/25'
                  }`}
                >
                  {isItemActive && (
                    <motion.span
                      layoutId="about-sub-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="pointer-events-none absolute inset-x-8 top-0 h-[2px] rounded-full bg-gradient-to-l from-transparent via-[#0F5E72] to-transparent"
                    />
                  )}
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`h-2 w-2 rounded-full shrink-0 transition-colors ${
                          isItemActive ? 'bg-[#0F5E72]' : 'bg-[#18212A]/15 group-hover:bg-[#0F5E72]/60'
                        }`}
                        aria-hidden="true"
                      />
                      <h3
                        className={`text-base sm:text-[17px] font-black transition-colors truncate ${
                          isItemActive ? 'text-[#0F5E72]' : 'text-[#18212A]'
                        }`}
                      >
                        {item.title}
                      </h3>
                    </div>
                    <ArrowLeft
                      className={`h-4 w-4 shrink-0 transition-all duration-200 ${
                        isItemActive
                          ? 'text-[#0F5E72] -translate-x-1 opacity-100'
                          : 'text-[#64717D] opacity-0 group-hover:opacity-70'
                      }`}
                    />
                  </div>
                  <p className="text-xs sm:text-[13px] leading-6 text-[#43505C]">
                    {item.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Left/End (7 cols): Photographic Architectural Preview Canvas */}
          <div className="lg:col-span-7 relative min-h-[380px] sm:min-h-[440px] rounded-none rounded-se-[36px] overflow-hidden bg-[#131D26] border border-[#18212A]/12">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentItem.id}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="absolute inset-0"
              >
                <img
                  src={currentItem.image}
                  alt={currentItem.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1820]/85 via-[#131F29]/28 to-transparent" />
              </motion.div>
            </AnimatePresence>

            {/* Floating Translucent Editorial Deliverable Card */}
            <div className="relative z-10 flex h-full flex-col justify-end p-4 sm:p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentItem.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24 }}
                  className="rounded-none rounded-es-[24px] border border-white/75 bg-white/94 backdrop-blur-xl p-5 sm:p-6 shadow-[0_24px_60px_-18px_rgba(15,24,32,0.45)] flex flex-col sm:flex-row sm:items-end justify-between gap-5"
                >
                  <div className="space-y-3 min-w-0">
                    <div className="text-[11px] font-extrabold text-[#0F5E72]">
                      خروجی ملموس برای کسب‌وکار شما
                    </div>
                    <ul className="space-y-2">
                      {currentItem.deliverables.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-xs sm:text-[13px] font-semibold text-[#18212A]"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#0F5E72] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={currentItem.to}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#FFD43B] to-[#F2AE00] hover:brightness-105 px-5 text-xs font-extrabold text-[#18212A] shadow-sm transition-all whitespace-nowrap shrink-0"
                  >
                    <span>{currentItem.ctaLabel}</span>
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Div 2: Editorial Principles Bento Grid (Crisp Cool Slate & Precision Dual Accents) */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold text-[#0F5E72] mb-1.5">
              تعهد ما در همکاری
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-[#18212A]">
              پنج خط قرمز و تعهد ما در تمام پروژه‌ها
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#43505C] max-w-md">
            روش کاری ثابتی که از اولین جلسه گفت‌وگو تا تحویل نهایی و همراهی پس از انتشار به آن پایبندیم.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          {PRINCIPLES.map((item, idx) => {
            const colSpan = idx < 2 ? 'md:col-span-3' : 'md:col-span-2';
            return (
              <div
                key={item.title}
                className={`${colSpan} rounded-none border border-[#18212A]/10 border-t-2 border-t-[#0F5E72]/30 bg-white p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-t-[#F2B200] hover:border-[#0F5E72]/45 transition-colors`}
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-base sm:text-lg font-black text-[#18212A] leading-snug">
                    {item.title}
                  </h3>
                  <span className="text-2xl sm:text-3xl font-black text-[#0F5E72]/20 select-none leading-none tabular-nums shrink-0">
                    {idx + 1}
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] leading-7 text-[#43505C]">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
