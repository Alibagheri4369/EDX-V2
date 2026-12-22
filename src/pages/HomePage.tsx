import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Calculator,
  Check,
  ChevronDown,
  Cloud,
  Code2,
  Cpu,
  FileText,
  Globe,
  GraduationCap,
  HardHat,
  Home,
  Layers,
  LifeBuoy,
  Megaphone,
  Palette,
  Plane,
  Scale,
  SearchCheck,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Stethoscope,
  TrendingUp,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import {
  DEMO_PORTFOLIO,
  DIGITAL_MARKETING_DUAL,
  EDX_FAQS,
  EDX_SERVICES,
  SPECIALIZED_WEB_CARDS,
  WHY_EDX_ITEMS,
  type PortfolioDemoItem,
  type ServiceItem,
} from '../data/catalog';
import { EDX_ASSETS } from '../lib/assets';
import { EdxGlassButton, EdxPrimaryButton, EdxTextLink } from '../components/ui/EdxButtons';
import { KineticMarquee, ScrollReveal } from '../components/ui/ModernMotion';
import { SectionBackdrop } from '../components/ui/SectionBackdrop';
import { NumberTicker } from '../components/ui/NumberTicker';
import {
  IndustryAccordionDeck,
  InteractiveSpotlightTile,
  type TileTint,
} from '../components/ui/InteractiveShowcaseBlocks';
import {
  AnimatedCategoryDock,
  type AnimatedDockTabOption,
} from '../components/ui/AnimatedCategoryDock';
import { InteractiveProcessShowcase } from '../components/ui/InteractiveProcessShowcase';
import { BrandPromiseShowcase } from '../components/ui/BrandPromiseShowcase';
import { IranianPortfolioShowcase } from '../components/ui/IranianPortfolioShowcase';
import {
  RiArrowLeftLine,
  RiCalculatorLine,
  RiPlayFill,
} from 'react-icons/ri';
import { pickText } from '../i18n/translations';

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Code2,
  Building2,
  ShoppingBag,
  Layers,
  Users,
  FileText,
  Smartphone,
  Cpu,
  TrendingUp,
  Cloud,
  Palette,
  GraduationCap,
  UserCheck,
  Stethoscope,
  Scale,
  Plane,
  HardHat,
  Home,
  Globe,
  LifeBuoy,
  SearchCheck,
  Megaphone,
};

const CATEGORY_TABS: Array<AnimatedDockTabOption<'all' | ServiceItem['category']>> = [
  {
    id: 'all',
    label: 'برگزیده‌ها و همه خدمات',
    subtitle: 'نمای کامل سرویس‌ها',
    count: EDX_SERVICES.length,
    iconKey: 'all',
  },
  {
    id: 'web',
    label: 'طراحی سایت تخصصی و فروش',
    subtitle: 'شرکتی، فروشگاهی و صنفی',
    count: EDX_SERVICES.filter((s) => s.category === 'web').length,
    iconKey: 'web',
  },
  {
    id: 'platform',
    label: 'سامانه، CRM و پشتیبانی',
    subtitle: 'پورتال، کلود و نگهداری',
    count: EDX_SERVICES.filter((s) => s.category === 'platform').length,
    iconKey: 'platform',
  },
  {
    id: 'ai',
    label: 'هوش مصنوعی و ربات',
    subtitle: 'اتوماسیون هوشمند و پیام‌رسان',
    count: EDX_SERVICES.filter((s) => s.category === 'ai').length,
    iconKey: 'ai',
  },
  {
    id: 'growth',
    label: 'سئو، گوگل ادز و آموزش',
    subtitle: 'رشد جست‌وجو و برندینگ',
    count: EDX_SERVICES.filter((s) => s.category === 'growth').length,
    iconKey: 'growth',
  },
];

const CATEGORY_NAME: Record<ServiceItem['category'], string> = {
  web: 'طراحی سایت و فروش',
  platform: 'سامانه و پشتیبانی',
  ai: 'هوش مصنوعی و اتوماسیون',
  growth: 'رشد، سئو و برند',
};

const CATEGORY_TINT: Record<ServiceItem['category'], TileTint> = {
  web: 'amber',
  platform: 'sky',
  ai: 'violet',
  growth: 'emerald',
};

const PRICING_SERVICE_LINK: Record<string, string> = {
  'custom-websites': 'pt-custom',
  'corporate-websites': 'pt-corporate',
  'personal-websites': 'pt-personal',
  'medical-websites': 'pt-medical',
  'legal-websites': 'pt-legal',
  'tourism-websites': 'pt-tourism',
  'real-estate-websites': 'pt-realestate',
  'construction-websites': 'pt-construction',
  'wordpress-websites': 'pt-wordpress',
  'wordpress-support': 'pt-wordpress',
  ecommerce: 'pt-ecommerce',
  'web-applications': 'pt-webapp',
  'crm-development': 'pt-crm',
  'cms-development': 'pt-cms',
  'pwa-development': 'pt-pwa',
  'ai-automation': 'pt-ai',
  'seo-visibility': 'pt-seo',
  'seo-consulting': 'pt-seo',
  'google-ads': 'pt-google-ads',
  'cloud-devops': 'pt-devops',
  'branding-design': 'pt-branding',
  'academy-training': 'pt-service',
};

const HERO_SHOWCASE_SLIDES = [
  {
    id: 'editorial',
    label: 'معماری دیجیتال EDX',
    caption: 'طراحی اختصاصی و پنل‌های کسب‌وکار با تایپوگرافی دقیق فارسی و انگلیسی',
    image: EDX_ASSETS.heroEditorial,
  },
  {
    id: 'ecommerce',
    label: 'فروشگاه اینترنتی ایرانی',
    caption: 'نمونه نمایشی فروشگاه مدرن زارون با فیلترهای سریع موبایل و پرداخت ریالی',
    image: EDX_ASSETS.irEcommerceWeb,
  },
  {
    id: 'medical',
    label: 'پورتال کلینیک و نوبت‌دهی',
    caption: 'نمونه نمایشی سیستم رزرو نوبت آنلاین پزشکان و معرفی خدمات درمانی',
    image: EDX_ASSETS.irMedicalWeb,
  },
  {
    id: 'realestate',
    label: 'سامانه املاک و ساختمان',
    caption: 'نمونه نمایشی جست‌وجوی پیشرفته املاک و پروژه‌های معماری تهران',
    image: EDX_ASSETS.irRealestateWeb,
  },
];

const QUICK_ESTIMATE_ITEMS = [
  {
    id: 'pt-corporate',
    title: 'سایت شرکتی و معرفی برند',
    minToman: 24_000_000,
    maxToman: 34_000_000,
    note: 'تا ۵ صفحه، طراحی واکنش‌گرا، فرم استعلام و سئو فنی پایه',
  },
  {
    id: 'pt-ecommerce',
    title: 'فروشگاه اینترنتی اختصاصی',
    minToman: 41_000_000,
    maxToman: 58_000_000,
    note: 'محصولات متغیر، سبد خرید موبایل، درگاه پرداخت و پنل سفارش',
  },
  {
    id: 'pt-medical',
    title: 'سایت پزشکی و نوبت‌دهی کلینیک',
    minToman: 26_500_000,
    maxToman: 36_000_000,
    note: 'رزرو نوبت آنلاین، معرفی پزشکان و بهینه‌سازی سئوی محلی',
  },
  {
    id: 'pt-crm',
    title: 'سامانه CRM و پیگیری فروش',
    minToman: 81_000_000,
    maxToman: 109_000_000,
    note: 'مدیریت سرنخ، قیف فروش Kanban، پیش‌فاکتور و سطح دسترسی',
  },
];

export const HomePage: React.FC = () => {
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [serviceCat, setServiceCat] = useState<'all' | ServiceItem['category']>('all');
  const [showAllServices, setShowAllServices] = useState(false);
  const [activeQuickType, setActiveQuickType] = useState<string>('pt-corporate');
  const [addMultilingual, setAddMultilingual] = useState(false);
  const [addAutomation, setAddAutomation] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [selectedDemo, setSelectedDemo] = useState<PortfolioDemoItem | null>(null);

  const filteredServices =
    serviceCat === 'all'
      ? EDX_SERVICES
      : EDX_SERVICES.filter((s) => s.category === serviceCat);

  const visibleServices =
    serviceCat === 'all' && !showAllServices ? filteredServices.slice(0, 6) : filteredServices;

  const selectedQuick =
    QUICK_ESTIMATE_ITEMS.find((q) => q.id === activeQuickType) || QUICK_ESTIMATE_ITEMS[0];

  const addonMin = (addMultilingual ? 6_500_000 : 0) + (addAutomation ? 8_500_000 : 0);
  const addonMax = (addMultilingual ? 10_000_000 : 0) + (addAutomation ? 14_000_000 : 0);
  const totalMinToman = selectedQuick.minToman + addonMin;
  const totalMaxToman = selectedQuick.maxToman + addonMax;

  const currentHeroSlide = HERO_SHOWCASE_SLIDES[heroSlideIdx] || HERO_SHOWCASE_SLIDES[0];

  return (
    <div className="bg-[#FAF8F4] text-[#2D2824] overflow-x-clip">
      {/* 1. Bright Luminous White & Yellow Architectural Hero Blending Under Transparent Header */}
      <section className="relative pt-24 pb-14 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 overflow-hidden bg-[#FFFDF7] text-[#2D2824] border-b border-[#2D2824]/10">
        {/* Full-bleed bright white & golden-yellow architectural backdrop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={EDX_ASSETS.heroLightWhiteYellow}
            alt=""
            className="h-full w-full object-cover object-center scale-[1.01]"
          />
          {/* Airy directional white-ivory to warm-yellow readability scrim */}
          <div className="absolute inset-0 bg-gradient-to-l from-[#FFFFFF]/88 via-[#FFFDF7]/70 to-[#FFF6D4]/45" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 60% 55% at 78% 18%, rgba(255, 255, 255, 0.55), transparent 72%), radial-gradient(ellipse 48% 50% at 15% 75%, rgba(255, 212, 60, 0.18), transparent 72%)',
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FAF8F4]/75 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
            {/* Copy Column */}
            <div className="lg:col-span-6 space-y-5 sm:space-y-6">
              <h1 className="text-[1.75rem] sm:text-5xl lg:text-[3.05rem] font-extrabold leading-[1.32] sm:leading-[1.28] text-[#2D2824]">
                وب‌سایت، فروشگاه و سامانه‌هایی که مشتری را از نخستین نگاه همراه می‌کنند...
              </h1>

              <p className="text-sm sm:text-[17px] leading-7 sm:leading-8 text-[#4A423B] max-w-xl">
                در EDX به‌جای تحویل قالب‌های تکراری و وعده‌های کلی، پلتفرمی سریع، خوش‌ساخت و دقیقاً
                هماهنگ با مدل فروش شما می‌سازیم؛ از سایت شرکتی، فروشگاهی، پزشکی، املاک و وکالت تا
                سئو، گوگل ادز، CRM اختصاصی و اتوماسیون هوشمند.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <EdxPrimaryButton to="/pricing" size="lg" pill className="w-full sm:w-auto">
                  <RiCalculatorLine className="h-4.5 w-4.5 text-[#2D2824]" />
                  <span>محاسبه هزینه تقریبی پروژه</span>
                  <RiArrowLeftLine className="h-4.5 w-4.5" />
                </EdxPrimaryButton>
                <EdxGlassButton to="/contact" size="lg" pill className="w-full sm:w-auto">
                  <span>گفت‌وگو و مشاوره رایگان</span>
                </EdxGlassButton>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-2.5 text-xs text-[#61584F]">
                <button
                  type="button"
                  onClick={() => setVideoModalOpen(true)}
                  className="inline-flex items-center gap-2.5 font-bold text-[#2D2824] hover:text-[#B57D00] transition-colors cursor-pointer"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#FFD633] to-[#F5B000] text-[#2D2824] shadow-xs">
                    <RiPlayFill className="h-4 w-4" />
                  </span>
                  <span>مشاهده معرفی ویدئویی استودیو</span>
                </button>
                <span className="text-[#2D2824]/25 hidden sm:inline" aria-hidden="true">|</span>
                <span className="text-[11.5px] sm:text-xs text-[#61584F]">
                  برآورد شفاف به تومان · بدون آمار و نظر ساختگی
                </span>
              </div>
            </div>

            {/* Interactive Iranian Showcase Visual Carrier */}
            <div className="lg:col-span-6 space-y-3">
              <div className="rounded-3xl border border-[#2D2824]/12 bg-white/88 backdrop-blur-xl p-2.5 sm:p-3 shadow-[0_26px_64px_-22px_rgba(45,40,36,0.20)]">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#F4EFE6]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentHeroSlide.id}
                      src={currentHeroSlide.image}
                      alt={currentHeroSlide.caption}
                      initial={{ opacity: 0.35, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.35 }}
                      transition={{ duration: 0.35 }}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                </div>

                {/* Slide caption + warm daylight selector strip */}
                <div className="mt-2.5 px-1.5 sm:px-2 pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div className="text-xs text-[#534B44] font-medium line-clamp-1">
                    {currentHeroSlide.caption}
                  </div>
                  <div className="flex items-center flex-wrap gap-1.5 shrink-0">
                    {HERO_SHOWCASE_SLIDES.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setHeroSlideIdx(idx)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                          heroSlideIdx === idx
                            ? 'bg-[#36302B] text-[#FAF8F4]'
                            : 'bg-[#F4EFE6] text-[#534B44] hover:bg-[#EAE3D5]'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Honest 4-column Architectural Commitment Strip */}
          <div className="mt-10 sm:mt-14 pt-7 sm:pt-8 border-t border-[#2D2824]/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {[
              {
                title: 'ساختار اختصاصی و ماژولار',
                desc: 'کدنویسی تمیز بدون وابستگی به افزونه‌های کند و پرخطا با قابلیت توسعه تدریجی.',
              },
              {
                title: 'برآورد هزینه شفاف به تومان',
                desc: 'قبل از شروع، صفحات، زبان‌ها و ماژول‌ها دقیق قیمت‌گذاری و زمان‌بندی می‌شوند.',
              },
              {
                title: 'مالکیت کامل دامنه و کد',
                desc: 'دسترسی‌های کلود، دامنه، مخزن کد و مستندات به‌طور کامل به کارفرما تحویل می‌شود.',
              },
              {
                title: 'مرز شفاف CRM و CMS',
                desc: 'ابزار مناسب برای مدیریت محتوا یا پیگیری مشتریان را دقیق متناسب با نیاز می‌سازیم.',
              },
            ].map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#2D2824]/10 bg-white/82 backdrop-blur-md p-4 space-y-1.5 shadow-xs"
              >
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B57D00] tabular-nums">
                  <span>{String(idx + 1).padStart(2, '0')}</span>
                  <span className="h-px flex-1 bg-[#2D2824]/10" aria-hidden="true" />
                </div>
                <h2 className="text-sm font-bold text-[#2D2824]">{item.title}</h2>
                <p className="text-xs leading-6 text-[#534B44]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kinetic Capability Marquee (100% Persian Capabilities Strip) */}
      <KineticMarquee
        items={[
          'طراحی سایت اختصاصی',
          'پورتال کلینیک و نوبت‌دهی پزشکی',
          'فروشگاه اینترنتی حرفه‌ای',
          'سامانه املاک و پروژه‌های ساختمانی',
          'وب‌سایت وکالت و گردشگری',
          'مدیریت مشتری (CRM) و قیف فروش',
          'سئو فنی و تبلیغات گوگل ادز',
          'اتوماسیون n8n و هوش مصنوعی',
        ]}
      />

      {/* 2. Algorithmic Expanding Industry Accordion + Curated Services Explorer */}
      <section className="relative py-20 sm:py-24 bg-white border-b border-[#2D2824]/[0.08] overflow-hidden">
        <SectionBackdrop
          src={EDX_ASSETS.sectionBackdropLight}
          tone="white"
          imageOpacityClass="opacity-[0.14]"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 space-y-20">
          {/* Part A: Algorithmic Horizontal Expanding Accordion Deck */}
          <div className="space-y-9">
            <ScrollReveal>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="max-w-2xl space-y-2.5">
                  <div className="text-xs font-bold text-[#B57D00]">طراحی سایت تخصصی مشاغل</div>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2D2824]">
                    انتخاب صنعت خود را لمس کنید؛ ساختار اختصاصی‌اش باز می‌شود
                  </h2>
                  <p className="text-sm sm:text-base leading-7 text-[#534B44]">
                    به‌جای شلوغ‌کردن صفحه با ده‌ها کارت تکراری، کل حوزه‌های تخصصی را در یک نوار
                    تعاملی آکاردئونی چیده‌ایم تا با یک کلیک تصویر واقعی و امکانات همان صنعت را
                    ببینید.
                  </p>
                </div>
                <EdxTextLink to="/services">
                  <span>مقایسه همه {EDX_SERVICES.length.toLocaleString('fa-IR')} خدمت EDX</span>
                  <ArrowLeft className="h-4 w-4" />
                </EdxTextLink>
              </div>
            </ScrollReveal>

            <IndustryAccordionDeck
              items={SPECIALIZED_WEB_CARDS}
              icons={ICONS}
              pricingLinkMap={PRICING_SERVICE_LINK}
              fallbackIcon={Code2}
            />
          </div>

          {/* Part B: Curated Services Explorer (6 Highlights by Default + Expand Option) */}
          <div className="pt-14 border-t border-[#2D2824]/[0.09] space-y-8">
            <div className="flex flex-col gap-6">
              <div className="space-y-1.5">
                <div className="text-xs font-bold text-[#B57D00]">فهرست یکپارچه خدمات فنی</div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#2D2824]">
                  مرور هوشمند خدمات مهندسی، CRM، پشتیبانی و اتوماسیون
                </h3>
              </div>

              <AnimatedCategoryDock
                options={CATEGORY_TABS}
                value={serviceCat}
                onChange={(val) => {
                  setServiceCat(val);
                  if (val !== 'all') setShowAllServices(true);
                }}
                layoutId="edx-home-service-dock"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {visibleServices.map((svc, idx) => {
                const Icon = ICONS[svc.iconName] || Code2;
                const pricingType = PRICING_SERVICE_LINK[svc.slug];
                return (
                  <InteractiveSpotlightTile
                    key={svc.slug}
                    backdropSrc={svc.image}
                    tint={CATEGORY_TINT[svc.category]}
                    className={`flex flex-col justify-between p-6 ${
                      idx === 0 && serviceCat === 'all' ? 'lg:col-span-2' : ''
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="inline-flex items-center gap-2.5">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 text-[#2D2824] border border-[#2D2824]/[0.09] shadow-2xs">
                            <Icon className="h-5 w-5 text-[#B57D00]" />
                          </span>
                          <span className="text-xs font-semibold text-[#766D64]">
                            {CATEGORY_NAME[svc.category]}
                          </span>
                        </div>
                        <span className="text-xs font-mono font-bold text-[#B57D00] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>

                      {idx === 0 && serviceCat === 'all' && svc.image ? (
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center pt-1">
                          <div className="sm:col-span-6 space-y-2.5">
                            <h4 className="text-xl font-extrabold text-[#2D2824]">{svc.title.fa}</h4>
                            <p className="text-sm leading-7 text-[#534B44]">{svc.shortDesc.fa}</p>
                            <p className="text-xs leading-6 text-[#766D64]">
                              <strong className="text-[#2D2824]">مناسب چه کسانی: </strong>
                              {svc.whoNeedsIt.fa}
                            </p>
                          </div>
                          <div className="sm:col-span-6 aspect-[16/10] overflow-hidden rounded-xl border border-[#2D2824]/10 bg-[#F4EFE6]">
                            <img
                              src={svc.image}
                              alt={svc.title.fa}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover"
                            />
                          </div>
                        </div>
                      ) : (
                        <>
                          <h4 className="text-lg font-bold text-[#2D2824]">{svc.title.fa}</h4>
                          <p className="text-sm leading-7 text-[#534B44] line-clamp-3">
                            {svc.shortDesc.fa}
                          </p>
                        </>
                      )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#2D2824]/[0.09] flex items-center justify-between gap-3 text-xs">
                      <Link
                        to={`/services/${svc.slug}`}
                        className="inline-flex items-center gap-1.5 font-bold text-[#2D2824] hover:text-[#B57D00] transition-colors"
                      >
                        <span>بررسی جزئیات و سفارش</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      {pricingType ? (
                        <Link
                          to={`/pricing?type=${pricingType}`}
                          className="font-semibold text-[#766D64] hover:text-[#B57D00] transition-colors"
                        >
                          هزینه تقریبی
                        </Link>
                      ) : (
                        <Link
                          to="/contact"
                          className="font-semibold text-[#766D64] hover:text-[#B57D00] transition-colors"
                        >
                          درخواست مشاوره
                        </Link>
                      )}
                    </div>
                  </InteractiveSpotlightTile>
                );
              })}
            </div>

            {serviceCat === 'all' && filteredServices.length > 6 && (
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAllServices((prev) => !prev)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#2D2824]/15 bg-[#FAF8F4] hover:border-[#B57D00]/50 px-6 py-2.5 text-xs font-bold text-[#2D2824] shadow-2xs transition-colors cursor-pointer"
                >
                  <span>
                    {showAllServices
                      ? 'نمایش فشرده‌تر (۶ خدمت برگزیده)'
                      : `مشاهده همه ${filteredServices.length.toLocaleString('fa-IR')} خدمت تخصصی در این صفحه`}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#B57D00] transition-transform duration-200 ${
                      showAllServices ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Dual Digital Marketing Showcase (SEO + Google Ads) & Alternating Visual Spreads */}
      <section className="relative py-20 sm:py-24 bg-[#FDF8EC] border-b border-[#2D2824]/[0.08] overflow-hidden">
        <SectionBackdrop
          src={EDX_ASSETS.heroLightStudio}
          tone="amber"
          imageOpacityClass="opacity-[0.17]"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 space-y-24">
          {/* Part A: Side-by-Side SEO & Google Ads Deep Breakdown */}
          <div className="space-y-10">
            <ScrollReveal>
              <div className="max-w-3xl space-y-2.5">
                <div className="text-xs font-bold text-[#B57D00]">
                  دیجیتال مارکتینگ و دیده‌شدن واقعی در گوگل
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2D2824]">
                  هم‌افزایی سئوی اصولی و گوگل ادز هدفمند برای جذب مشتری
                </h2>
                <p className="text-sm sm:text-base leading-7 text-[#534B44]">
                  بدون وعده‌های غیرواقعی رتبه یک؛ با زیرساخت فنی درست در سئو و کنترل دقیق کلمات
                  منفی در گوگل ادز، بودجه بازاریابی خود را به مشتری واقعی تبدیل کنید.
                </p>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {DIGITAL_MARKETING_DUAL.map((block) => {
                const Icon = ICONS[block.iconName] || TrendingUp;
                const isEmerald = block.accentTone === 'emerald';
                const pricingType = PRICING_SERVICE_LINK[block.slug] || 'pt-seo';
                return (
                  <InteractiveSpotlightTile
                    key={block.slug}
                    backdropSrc={isEmerald ? EDX_ASSETS.heroEditorial : EDX_ASSETS.ecommerceUx}
                    tint={isEmerald ? 'emerald' : 'sky'}
                    className="p-6 sm:p-8 flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-6">
                      {/* Card Top Row */}
                      <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#B57D00]/30">
                        <div className="flex items-center gap-3.5">
                          <span
                            className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${
                              isEmerald
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                                : 'bg-blue-50 border-blue-200 text-blue-700'
                            }`}
                          >
                            <Icon className="h-6 w-6" />
                          </span>
                          <div>
                            <div
                              dir="ltr"
                              className={`text-[11px] font-mono font-bold uppercase ${
                                isEmerald ? 'text-emerald-700' : 'text-blue-700'
                              }`}
                            >
                              {block.tag}
                            </div>
                            <h3 className="text-xl sm:text-2xl font-extrabold text-[#2D2824]">
                              {block.title}
                            </h3>
                          </div>
                        </div>
                      </div>

                      {/* 5 Nested Feature Tiles */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {block.features.map((feat, idx) => (
                          <div
                            key={feat.title}
                            className={`rounded-2xl border border-[#2D2824]/[0.08] bg-white/90 p-4 space-y-1.5 ${
                              idx === 4 ? 'sm:col-span-2' : ''
                            }`}
                          >
                            <div className="flex items-center gap-2 text-xs font-extrabold text-[#2D2824]">
                              <span
                                className={`h-2 w-2 rounded-full shrink-0 ${
                                  isEmerald ? 'bg-emerald-600' : 'bg-blue-600'
                                }`}
                              />
                              <span>{feat.title}</span>
                            </div>
                            <p className="text-xs leading-6 text-[#534B44]">{feat.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 space-y-3 text-center">
                      <p className="text-xs text-[#766D64]">{block.ctaHint}</p>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <Link
                          to={`/services/${block.slug}`}
                          className={`inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-2xl text-sm font-bold text-white transition-colors shadow-xs ${
                            isEmerald
                              ? 'bg-emerald-700 hover:bg-emerald-800'
                              : 'bg-blue-700 hover:bg-blue-800'
                          }`}
                        >
                          <span>{block.ctaLabel}</span>
                          <ArrowLeft className="h-4 w-4" />
                        </Link>
                        <Link
                          to={`/pricing?type=${pricingType}`}
                          className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-2xl border border-[#2D2824]/15 bg-white px-4 text-xs font-bold text-[#2D2824] hover:border-[#B57D00]/50 transition-colors"
                        >
                          <Calculator className="h-4 w-4 text-[#B57D00]" />
                          <span>هزینه تقریبی</span>
                        </Link>
                      </div>
                    </div>
                  </InteractiveSpotlightTile>
                );
              })}
            </div>
          </div>

          {/* Spread A: Corporate & E-Commerce */}
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="text-xs font-bold text-[#B57D00]">
                  طراحی سایت شرکتی و فروشگاه اینترنتی
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2824] leading-snug">
                  تجربه خرید و معرفی شفاف خدمات، بدون پیچیدگی برای مشتری
                </h2>
                <p className="text-sm sm:text-base leading-8 text-[#534B44]">
                  مشتری وقتی وارد سایت می‌شود باید در چند ثانیه بفهمد چه خدمتی می‌دهید، چطور اعتماد
                  کند و با کمترین مرحله تماس بگیرد یا سفارش را ثبت کند. در فروشگاه‌های اختصاصی،
                  فیلترهای سریع موبایل، مدیریت موجودی و اتصال درگاه پرداخت با پنل مدیریت ساده
                  در کنار هم پیاده‌سازی می‌شوند.
                </p>
                <ul className="space-y-2.5 text-sm text-[#2D2824]">
                  {[
                    'طراحی واکنش‌گرا با اولویت سرعت و راحتی استفاده در موبایل',
                    'امکان تعریف محصولات ساده، متغیر (رنگ/سایز) و دیجیتال',
                    'ساختار سئو فنی تمیز، متادیتا، نقشه سایت و داده‌های ساختاریافته',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#B57D00] shrink-0 mt-1" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <EdxPrimaryButton to="/services/ecommerce" size="md" pill>
                    <span>فروشگاه اینترنتی</span>
                  </EdxPrimaryButton>
                  <EdxGlassButton to="/services/corporate-websites" size="md" pill>
                    <span>طراحی سایت شرکتی</span>
                  </EdxGlassButton>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                <div className="col-span-2 aspect-[16/10] overflow-hidden rounded-2xl border border-[#2D2824]/10 bg-white shadow-sm">
                  <img
                    src={EDX_ASSETS.irEcommerceWeb}
                    alt="رابط کاربری فروشگاه آنلاین ایرانی در دسکتاپ و موبایل"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#2D2824]/10 bg-white shadow-sm">
                  <img
                    src={EDX_ASSETS.corporateWeb}
                    alt="طراحی سایت شرکتی مدرن در محیط روشن"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#2D2824]/10 bg-white shadow-sm">
                  <img
                    src={EDX_ASSETS.ecommerceUx}
                    alt="طراحی رابط کاربری واکنش‌گرا در تبلت و موبایل"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Spread B: Custom Systems, CRM & Safe AI Automation */}
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1 space-y-4">
                <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-[#2D2824]/10 bg-white shadow-sm">
                  <img
                    src={EDX_ASSETS.webappCrm}
                    alt="داشبورد مدیریت مشتریان و قیف فروش CRM"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[16/9] overflow-hidden rounded-2xl border border-[#2D2824]/10 bg-white shadow-sm">
                  <img
                    src={EDX_ASSETS.aiWorkflow}
                    alt="معماری جریان خودکار و اتصال امن API و ربات‌ها"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
                <div className="text-xs font-bold text-[#B57D00]">
                  سامانه اختصاصی، CRM و اتوماسیون هوشمند
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2824] leading-snug">
                  تفاوت روشن میان CMS و CRM و خودکارسازی کارهای تکراری
                </h2>
                <p className="text-sm sm:text-base leading-8 text-[#534B44]">
                  <strong>CMS</strong> برای ویرایش متن، خدمات، قیمت‌ها و مقالات سایت است؛ اما
                  <strong> CRM</strong> فرآیند فروش، پیگیری سرنخ‌ها، پیش‌فاکتور و وضعیت مشتریان را
                  منظم می‌کند. ما هر دو را متناسب با ساختار تیم شما می‌سازیم و با ربات تلگرام،
                  اینستاگرام، n8n و هوش مصنوعی سمت سرور به هم متصل می‌کنیم.
                </p>
                <ul className="space-y-2.5 text-sm text-[#2D2824]">
                  {[
                    'ثبت خودکار درخواست‌های سایت و شبکه‌های اجتماعی در قیف فروش CRM',
                    'تفکیک واقعی نقش‌های کاربری (مدیر، فروش، پشتیبانی، مشتری) با RBAC',
                    'اتصال امن هوش مصنوعی در سرور با کنترل مصرف و ارجاع انسانی موارد حساس',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#B57D00] shrink-0 mt-1" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <EdxPrimaryButton to="/services/crm-development" size="md" pill>
                    <span>CRM و پنل اختصاصی</span>
                  </EdxPrimaryButton>
                  <EdxGlassButton to="/services/ai-automation" size="md" pill>
                    <span>هوش مصنوعی و n8n</span>
                  </EdxGlassButton>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. Realistic Iranian Showcase Portfolio (Honest Demo Transparency) */}
      <section className="relative py-20 sm:py-24 bg-white border-b border-[#2D2824]/[0.08] overflow-hidden">
        <SectionBackdrop
          src={EDX_ASSETS.sectionBackdropLight}
          tone="white"
          imageOpacityClass="opacity-[0.14]"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl space-y-2">
                <div className="text-xs font-bold text-[#B57D00]">
                  نمونه‌های نمایشی وب‌سایت‌های ایرانی (Demo)
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2D2824]">
                  پیش‌نمایش طراحی برای کسب‌وکارهای ایرانی با شفافیت کامل
                </h2>
                <p className="text-sm leading-7 text-[#766D64]">
                  به‌جای نسبت‌دادن پروژه‌های ساختگی، نمونه‌های واقعی معماری و طراحی خود برای
                  فروشگاه ایرانی، کلینیک پزشکی، پورتال املاک و ساختمان، گردشگری و حقوقی را با
                  برچسب واضح Demo ببینید و جزئیات مهندسی هر یک را بررسی کنید.
                </p>
              </div>
              <EdxTextLink to="/portfolio">
                <span>گالری کامل و فیلتر دسته‌بندی‌ها</span>
                <ArrowLeft className="h-4 w-4" />
              </EdxTextLink>
            </div>
          </ScrollReveal>

          <IranianPortfolioShowcase items={DEMO_PORTFOLIO} onSelectDemo={setSelectedDemo} />
        </div>
      </section>

      {/* 5. Interactive Quick Cost Estimator Teaser («هزینه تقریبی پروژه») */}
      <section className="relative py-20 sm:py-24 bg-[#F4EFE6] border-b border-[#2D2824]/[0.08] overflow-hidden">
        <SectionBackdrop
          src={EDX_ASSETS.teamStudio}
          tone="stone"
          imageOpacityClass="opacity-[0.17]"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="text-xs font-bold text-[#B57D00]">شفافیت هزینه تقریبی به تومان</div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2D2824]">
                برآورد زنده هزینه تقریبی پروژه قبل از تماس
              </h2>
              <p className="text-sm sm:text-base leading-8 text-[#534B44]">
                بازه هزینه تقریبی به نوع پروژه، تعداد صفحات، چندزبانه‌سازی و ماژول‌هایی مثل پنل
                مدیریت، CRM و اتوماسیون بستگی دارد. نوع پروژه و امکانات زیر را انتخاب کنید تا تخمین
                پایه به‌صورت لحظه‌ای محاسبه شود.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {QUICK_ESTIMATE_ITEMS.map((item) => {
                  const selected = item.id === activeQuickType;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveQuickType(item.id)}
                      className={`text-start p-4 rounded-2xl border transition-all cursor-pointer ${
                        selected
                          ? 'bg-white border-[#B57D00] shadow-sm'
                          : 'bg-white/80 border-[#2D2824]/10 hover:bg-white'
                      }`}
                    >
                      <div className="text-sm font-bold text-[#2D2824]">{item.title}</div>
                      <div className="text-xs text-[#766D64] mt-1 line-clamp-1">{item.note}</div>
                    </button>
                  );
                })}
              </div>

              {/* Optional Instant Scope Modifiers */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setAddMultilingual((v) => !v)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                    addMultilingual
                      ? 'bg-[#36302B] border-[#36302B] text-[#FAF8F4]'
                      : 'bg-white/85 border-[#2D2824]/14 text-[#2D2824] hover:bg-white'
                  }`}
                >
                  <Check className={`h-3.5 w-3.5 ${addMultilingual ? 'text-[#FFD633]' : 'opacity-30'}`} />
                  <span>+ چندزبانه (انگلیسی / آلمانی)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAddAutomation((v) => !v)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                    addAutomation
                      ? 'bg-[#36302B] border-[#36302B] text-[#FAF8F4]'
                      : 'bg-white/85 border-[#2D2824]/14 text-[#2D2824] hover:bg-white'
                  }`}
                >
                  <Check className={`h-3.5 w-3.5 ${addAutomation ? 'text-[#FFD633]' : 'opacity-30'}`} />
                  <span>+ ربات تلگرام / اتوماسیون n8n</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-[#2D2824]/12 bg-white/95 backdrop-blur-md p-7 sm:p-8 shadow-md space-y-6">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#2D2824]/[0.08]">
                  <div>
                    <div className="text-xs text-[#766D64]">بازه هزینه تقریبی برای</div>
                    <h3 className="text-lg font-extrabold text-[#2D2824] mt-0.5">
                      {selectedQuick.title}
                    </h3>
                  </div>
                  <span className="text-xs font-bold text-[#B57D00]">واحد: تومان</span>
                </div>

                <div className="space-y-2">
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#2D2824] tabular-nums flex flex-wrap items-baseline gap-2">
                    <NumberTicker value={totalMinToman} />
                    <span className="text-base font-semibold text-[#766D64]">تا</span>
                    <NumberTicker value={totalMaxToman} />
                    <span className="text-sm font-bold text-[#B57D00]">تومان</span>
                  </div>
                  <p className="text-xs leading-6 text-[#766D64]">{selectedQuick.note}</p>
                </div>

                <div className="rounded-2xl bg-[#FAF8F4] border border-[#2D2824]/[0.08] p-4 text-xs leading-6 text-[#534B44]">
                  عدد نهایی بر اساس تعداد صفحات اضافی، زبان‌های دیگر، پنل CMS/CRM، درگاه پرداخت و
                  اتوماسیون در صفحه «هزینه تقریبی پروژه» محاسبه می‌شود. این عدد برآورد اولیه است و پس
                  از بررسی انسانی نهایی می‌شود.
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <EdxPrimaryButton to={`/pricing?type=${selectedQuick.id}`} size="md" pill>
                    <span>تنظیم جزئیات هزینه تقریبی</span>
                    <ArrowLeft className="h-4 w-4" />
                  </EdxPrimaryButton>
                  <EdxTextLink to="/contact">
                    <span>درخواست بررسی تخصصی</span>
                  </EdxTextLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. 7-Step Interactive Animated Delivery Pipeline & 8 Principles */}
      <section className="relative py-20 sm:py-24 bg-[#F3F7F4] border-b border-[#2D2824]/[0.08] overflow-hidden">
        <SectionBackdrop
          src={EDX_ASSETS.heroBgStudio}
          tone="sage"
          imageOpacityClass="opacity-[0.14]"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 space-y-10 sm:space-y-12">
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <div className="text-xs font-bold text-[#B57D00]">
                  روند اجرا و تحویل مهندسی (گام ۱ تا ۷)
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2D2824]">
                  از گفت‌وگوی اولیه تا استقرار و رشد چه می‌گذرد؟
                </h2>
                <p className="text-sm sm:text-base leading-8 text-[#534B44]">
                  هیچ پروژه‌ای بدون نقشه روشن وارد کدنویسی نمی‌شود. تمام ۷ مرحله اجرا با خروجی
                  شفاف و تأیید شما پیش می‌رود؛ هر مرحله را لمس کنید تا خروجی و جریان آن را
                  ببینید.
                </p>
              </div>
              <EdxTextLink to="/pricing">
                <span>شروع برآورد شفاف پروژه</span>
                <RiArrowLeftLine className="h-4 w-4" />
              </EdxTextLink>
            </div>
          </ScrollReveal>

          <InteractiveProcessShowcase />

          {/* Why EDX 8-item Matrix */}
          <div className="pt-8 border-t border-[#2D2824]/[0.08]">
            <h3 className="text-lg font-extrabold text-[#2D2824] mb-6">
              اصول کاری EDX در طراحی و توسعه پروژه‌ها
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {WHY_EDX_ITEMS.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl border border-[#2D2824]/[0.09] bg-white/92 backdrop-blur-xs flex items-start gap-3 shadow-2xs"
                >
                  <span className="font-mono text-xs font-bold text-[#B57D00] pt-0.5 tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-xs leading-6 text-[#534B44]">{item.fa}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Outcome-Driven Brand Promise Spotlight Bento Showcase */}
      <section className="relative py-20 sm:py-24 bg-[#1D1712] text-[#FAF8F4] border-b border-[#2D2824]/20 overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={EDX_ASSETS.heroColoredStudio}
            alt=""
            className="h-full w-full object-cover opacity-[0.22] scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1A1410]/90 via-[#1D1712]/82 to-[#1A1410]/95" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 65% 55% at 80% 15%, rgba(255, 196, 0, 0.14), transparent 72%), radial-gradient(ellipse 50% 50% at 15% 85%, rgba(255, 196, 0, 0.10), transparent 72%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <BrandPromiseShowcase />
        </div>
      </section>

      {/* 8. Honesty Policy + Interactive FAQ Accordion with Light Texture Backdrop */}
      <section className="relative py-20 sm:py-24 bg-white border-b border-[#2D2824]/[0.08] overflow-hidden">
        <SectionBackdrop
          src={EDX_ASSETS.heroLightStudio}
          tone="white"
          imageOpacityClass="opacity-[0.14]"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
              <div className="rounded-3xl border border-[#2D2824]/12 bg-[#F4EFE6]/92 backdrop-blur-xs p-6 sm:p-7 space-y-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#2D2824]/10 text-[#2D2824]">
                  <ShieldCheck className="h-5 w-5 text-[#B57D00]" />
                </div>
                <h2 className="text-xl font-extrabold text-[#2D2824]">
                  تعهد صداقت و شفافیت در EDX
                </h2>
                <p className="text-xs sm:text-sm leading-7 text-[#534B44]">
                  در وب‌سایت EDX هیچ‌گونه آمار ساختگی مشتریان، لوگوی برندهای متفرقه، ستاره رضایت جعلی
                  یا وعده رتبه یک گوگل وجود ندارد. نمونه‌های نمایشی با برچسب Demo و محصولات در دست
                  ساخت با برچسب «به‌زودی» مشخص شده‌اند.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2 text-xs">
                  <EdxTextLink to="/about">
                    <span>آشنایی با روش کار ما</span>
                    <ArrowLeft className="h-4 w-4" />
                  </EdxTextLink>
                  <Link to="/terms" className="font-semibold text-[#766D64] hover:text-[#2D2824]">
                    شرایط و ضوابط سرویس‌ها
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-bold text-[#B57D00]">پرسش‌های متداول</div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2824]">
                  پاسخ روشن به سؤالات پرتکرار قبل از شروع پروژه
                </h2>
              </div>

              <div className="divide-y divide-[#2D2824]/10 border-y border-[#2D2824]/10 bg-white/85 backdrop-blur-xs rounded-2xl px-4 sm:px-6">
                {EDX_FAQS.slice(0, 8).map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={idx} className="py-4">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between gap-4 text-start cursor-pointer py-1"
                      >
                        <span className="text-sm sm:text-[15px] font-bold text-[#2D2824]">
                          {item.q.fa}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 text-[#766D64] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#B57D00]' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <p className="pt-3 text-xs sm:text-sm leading-7 text-[#534B44]">
                              {item.a.fa}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Final High-Conversion Consultation CTA Band */}
      <section className="relative py-20 sm:py-24 bg-[#FDF8EC] overflow-hidden">
        <SectionBackdrop
          src={EDX_ASSETS.heroBgStudio}
          tone="amber"
          imageOpacityClass="opacity-[0.22]"
        />

        <div className="relative z-10 mx-auto max-w-[1060px] px-5 sm:px-8">
          <div className="rounded-3xl border border-[#B57D00]/25 bg-white/94 backdrop-blur-md p-8 sm:p-12 shadow-md text-center space-y-6">
            <div className="inline-block rounded-2xl border border-[#B57D00]/25 bg-[#FDF8EC] px-6 py-4 space-y-1.5">
              <div className="text-sm sm:text-lg font-extrabold text-[#2D2824]">
                اگر آماده‌اید ایده یا کسب‌وکار خود را به‌درستی به سطح آنلاین ببرید،
              </div>
              <h2 className="text-xl sm:text-3xl font-extrabold text-[#B57D00]">
                قدم نخست را با یک برآورد روشن و بی‌حاشیه بردارید...
              </h2>
            </div>

            <p className="text-sm sm:text-base leading-8 text-[#534B44] max-w-xl mx-auto">
              در یک گفت‌وگوی شفاف بررسی می‌کنیم چه ماژولی واقعاً برایتان سودآور است و کدام بخش‌ها
              ضرورتی ندارد. همین حالا هزینه تقریبی را بسنجید یا فرم مشاوره را ثبت کنید.
            </p>

            {/* Primary Consultation & Estimator Actions */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 pt-2">
              <EdxPrimaryButton to="/contact" size="lg" pill className="w-full sm:w-auto">
                <span>درخواست مشاوره رایگان</span>
                <RiArrowLeftLine className="h-4 w-4 text-[#2D2824]" />
              </EdxPrimaryButton>
              <EdxGlassButton to="/pricing" size="lg" pill className="w-full sm:w-auto">
                <RiCalculatorLine className="h-4 w-4 text-[#B57D00]" />
                <span>محاسبه هزینه تقریبی پروژه</span>
              </EdxGlassButton>
            </div>
          </div>
        </div>
      </section>

      {/* Iranian Portfolio Demo Quick Inspection Modal */}
      <AnimatePresence>
        {selectedDemo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDemo(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2D2824]/55 backdrop-blur-xs p-4"
            role="dialog"
            aria-modal="true"
            aria-label={pickText(selectedDemo.title, 'fa')}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white border border-[#2D2824]/12 shadow-2xl max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-8 space-y-6"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#2D2824]/10">
                <div>
                  <div className="text-xs font-bold text-[#B57D00]">
                    {pickText(selectedDemo.industry, 'fa')} · نمونه نمایشی (Demo)
                  </div>
                  <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-[#2D2824]">
                    {pickText(selectedDemo.title, 'fa')}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedDemo(null)}
                  aria-label="بستن جزئیات"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#2D2824]/14 text-[#2D2824] hover:bg-[#F4EFE6] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <img
                src={selectedDemo.image}
                alt={pickText(selectedDemo.title, 'fa')}
                referrerPolicy="no-referrer"
                className="aspect-[16/10] w-full rounded-2xl object-cover border border-[#2D2824]/10"
              />
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 text-sm border-t border-[#2D2824]/10 pt-5">
                <div>
                  <h3 className="text-xs font-bold text-[#B57D00] mb-1.5">مسئله و نیاز کسب‌وکار</h3>
                  <p className="leading-8 text-[#534B44]">{pickText(selectedDemo.challenge, 'fa')}</p>
                </div>
                <div>
                  <h3 className="text-xs font-bold text-[#B57D00] mb-1.5">راهکار مهندسی EDX</h3>
                  <p className="leading-8 text-[#534B44]">{pickText(selectedDemo.solution, 'fa')}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#2D2824]/10 pt-5">
                <span className="text-xs font-semibold text-[#766D64]">
                  ساختار نمایشی اختصاصی متناسب با نیاز کسب‌وکار
                </span>
                <div className="flex items-center gap-3">
                  <EdxGlassButton to="/portfolio" size="sm" pill onClick={() => setSelectedDemo(null)}>
                    <span>مشاهده گالری کامل</span>
                  </EdxGlassButton>
                  <EdxPrimaryButton to="/pricing" size="sm" pill onClick={() => setSelectedDemo(null)}>
                    <span>برآورد پروژه مشابه</span>
                  </EdxPrimaryButton>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Brand Video Modal */}
      <AnimatePresence>
        {videoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setVideoModalOpen(false)}
            className="fixed inset-0 z-50 bg-[#2D2824]/60 backdrop-blur-xs flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="معرفی ویدئویی EDX"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-3xl bg-white border border-[#2D2824]/15 p-4 sm:p-5 shadow-2xl space-y-3"
            >
              <div className="flex items-center justify-between px-1">
                <span className="text-sm font-bold text-[#2D2824]">معرفی رسمی استودیو EDX</span>
                <button
                  type="button"
                  onClick={() => setVideoModalOpen(false)}
                  aria-label="بستن ویدئو"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#2D2824]/15 text-[#2D2824] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="aspect-video overflow-hidden rounded-2xl bg-[#2D2824]">
                <video
                  src={EDX_ASSETS.brandVideo}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
