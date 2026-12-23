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
} from '../components/ui/InteractiveShowcaseBlocks';
import { AnimatedCategoryDock, type AnimatedDockTabOption } from '../components/ui/AnimatedCategoryDock';
import { ServiceShowcaseBentoCard } from '../components/ui/ServiceShowcaseBentoCard';
import { InteractiveProcessShowcase } from '../components/ui/InteractiveProcessShowcase';
import { BrandPromiseShowcase } from '../components/ui/BrandPromiseShowcase';
import { IranianPortfolioShowcase } from '../components/ui/IranianPortfolioShowcase';
import { EdxTeamManifestoSection } from '../components/ui/EdxTeamManifestoSection';
import { MobileStickyServices } from '../components/ui/MobileStickyServices';
import {
  EdxAccordion,
  EdxDialog,
  EdxSwitchCard,
  DemoInspectionDialog,
} from '../components/ui/EdxUiKit';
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
    id: 'edx-brand',
    label: 'کارت هویت رسمی EDX',
    caption: 'ایده شما، تخصص ما، نتیجه حرفه‌ای — طراحی و توسعه ۰ تا ۱۰۰ اختصاصی',
    image: EDX_ASSETS.edxBrandPostcard,
  },
  {
    id: 'wavelo',
    label: 'WaveloT.tech (هلند)',
    caption: 'پلتفرم Edge-AI پایش توجه با معماری سه‌زبانه؛ سفارش اختصاصی از کشور هلند',
    image: EDX_ASSETS.waveloTech,
  },
  {
    id: 'klaproos',
    label: 'Klaproos (هلند)',
    caption: 'سایت معماری و طراحی داخلی منزل؛ ۰ تا ۱۰۰ اختصاصی و سه‌زبانه بدون قالب آماده',
    image: EDX_ASSETS.klaproosInterieur,
  },
  {
    id: 'bexstore',
    label: 'فروشگاه BexStore',
    caption: 'مارکت‌پلیس جامع طراحی‌شده از صفر مشابه دیجی‌کالا با سرور اختصاصی Node.js',
    image: EDX_ASSETS.bexstorePoster,
  },
  {
    id: 'shikan',
    label: 'بوتیک شیکان',
    caption: 'فروشگاه مینیمال پوشاک شیکان طراحی و کدنویسی‌شده توسط تیم مهندسی EDX',
    image: EDX_ASSETS.shikanDesktop,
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
    <div className="bg-[#F6F8FA] text-[#18212A] overflow-x-clip">
      {/* 1. Full-Viewport Hero Showcasing Real EDX Studio Wall Logo Under Frosted Top Bar */}
      <section className="relative min-h-[94svh] lg:min-h-[100svh] flex flex-col justify-center pt-28 pb-14 sm:pt-32 sm:pb-16 overflow-hidden bg-[#ECEFF3] text-[#18212A] border-b border-[#18212A]/10">
        {/* Real EDX Concrete Wall & 3D Illuminated Logo Backdrop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={EDX_ASSETS.edxOfficeWallHero}
            alt="استودیو و لوگوی دیواری تیم طراحی سایت EDX"
            className="h-full w-full object-cover object-center scale-[1.01]"
          />
          {/* Top frosted daylight band ensures unscrolled SiteHeader links keep sharp contrast */}
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#FFFFFF]/92 via-[#F7FAFC]/62 to-transparent" />
          {/* Right-side luminous scrim keeps Persian headline high contrast while EDX concrete wall stays clear on the left */}
          <div className="absolute inset-0 bg-gradient-to-l from-[#FFFFFF]/95 via-[#F7FAFC]/82 to-[#18212A]/18" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F6F8FA] via-[#F6F8FA]/70 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
            {/* Copy Column */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <h1 className="text-[1.7rem] sm:text-[2.45rem] lg:text-[2.85rem] font-extrabold leading-[1.34] sm:leading-[1.28] text-[#18212A]">
                از ایده‌پردازی تا توسعه کسب‌وکار در دنیای دیجیتال...
              </h1>

              <h2 className="text-base sm:text-xl font-extrabold text-[#0F5E72] leading-8">
                EDX، همراه شما در مسیر ساخت و توسعه حضور آنلاین؛
              </h2>

              <p className="text-sm sm:text-[16.5px] leading-7 sm:leading-8 text-[#43505C] max-w-xl">
                ما در EDX با ارائه خدمات طراحی و توسعه وب‌سایت، فروشگاه اینترنتی و سامانه‌های
                اختصاصی، در کنار راهکارهای دیجیتال مارکتینگ و بهینه‌سازی، به کسب‌وکارها کمک می‌کنیم
                حضوری حرفه‌ای‌تر و مؤثرتر در فضای آنلاین داشته باشند.
              </p>

              <p className="text-sm sm:text-[15.5px] font-extrabold leading-7 text-[#18212A] max-w-xl">
                برای شروع مسیر دیجیتال کسب‌وکارتان، از مشاوره تخصصی تیم EDX استفاده کنید.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <EdxPrimaryButton to="/pricing" size="lg" pill className="w-full sm:w-auto">
                  <RiCalculatorLine className="h-4.5 w-4.5 text-[#18212A]" />
                  <span>محاسبه هزینه تقریبی پروژه</span>
                  <RiArrowLeftLine className="h-4.5 w-4.5" />
                </EdxPrimaryButton>
                <EdxGlassButton to="/contact" size="lg" pill className="w-full sm:w-auto">
                  <span>گفت‌وگو و مشاوره رایگان</span>
                </EdxGlassButton>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-2.5 text-xs text-[#64717D]">
                <button
                  type="button"
                  onClick={() => setVideoModalOpen(true)}
                  className="inline-flex items-center gap-2.5 font-bold text-[#18212A] hover:text-[#0F5E72] transition-colors cursor-pointer"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0F5E72] text-white shadow-xs">
                    <RiPlayFill className="h-4 w-4" />
                  </span>
                  <span>مشاهده معرفی ویدئویی استودیو</span>
                </button>
                <span className="text-[#18212A]/25 hidden sm:inline" aria-hidden="true">|</span>
                <span className="text-[11.5px] sm:text-xs text-[#64717D]">
                  برآورد آنلاین شفاف به تومان · گفت‌وگوی مستقیم با تیم فنی
                </span>
              </div>
            </div>

            {/* Interactive Iranian Showcase Visual Carrier — Ref-3 Offset Architectural Frame */}
            <div className="lg:col-span-6 space-y-3">
              <div className="relative pt-3 ps-3 sm:pt-4 sm:ps-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 start-0 h-[calc(100%-16px)] w-[calc(100%-16px)] bg-gradient-to-br from-[#FFD43B] via-[#F2B200] to-[#0F5E72]/45 border border-[#18212A]/15"
                />
                <div className="relative rounded-none rounded-se-[44px] border border-[#18212A]/15 bg-white/96 backdrop-blur-xl p-2.5 sm:p-3 shadow-[0_26px_64px_-22px_rgba(15,35,50,0.20)]">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-none rounded-se-[36px] bg-[#ECF1F5]">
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

                  {/* Slide caption + crisp architectural selector strip */}
                  <div className="mt-2.5 px-1.5 sm:px-2 pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div className="text-xs text-[#43505C] font-medium line-clamp-1">
                      {currentHeroSlide.caption}
                    </div>
                    <div className="flex items-center flex-wrap gap-1.5 shrink-0">
                      {HERO_SHOWCASE_SLIDES.map((s, idx) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setHeroSlideIdx(idx)}
                          className={`px-2.5 py-1 rounded-none text-[11px] font-bold transition-colors cursor-pointer ${
                            heroSlideIdx === idx
                              ? 'bg-[#0F5E72] text-white'
                              : 'bg-[#ECF1F5] text-[#43505C] hover:bg-[#FFF8DC] hover:text-[#18212A]'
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
          </div>

          {/* Honest 4-column Architectural Commitment Strip */}
          <div className="mt-10 sm:mt-14 pt-7 sm:pt-8 border-t border-[#18212A]/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {[
              {
                title: 'ساختار اختصاصی و ماژولار',
                desc: 'کدنویسی تمیز بدون وابستگی به افزونه‌های کند و پرخطا با قابلیت توسعه تدریجی.',
                Icon: Layers,
              },
              {
                title: 'برآورد هزینه شفاف به تومان',
                desc: 'قبل از شروع، صفحات، زبان‌ها و ماژول‌ها دقیق قیمت‌گذاری و زمان‌بندی می‌شوند.',
                Icon: Calculator,
              },
              {
                title: 'مالکیت کامل دامنه و کد',
                desc: 'دسترسی‌های کلود، دامنه، مخزن کد و مستندات به‌طور کامل به کارفرما تحویل می‌شود.',
                Icon: ShieldCheck,
              },
              {
                title: 'مرز شفاف CRM و CMS',
                desc: 'ابزار مناسب برای مدیریت محتوا یا پیگیری مشتریان را دقیق متناسب با نیاز می‌سازیم.',
                Icon: Cpu,
              },
            ].map((item, idx) => {
              const CardIcon = item.Icon;
              return (
                <div
                  key={item.title}
                  className={`group relative overflow-hidden rounded-none ${
                    idx === 0 ? 'rounded-se-[26px]' : idx === 3 ? 'rounded-es-[26px]' : ''
                  } border border-[#18212A]/12 border-t-2 border-t-[#18212A]/18 bg-white/92 hover:border-t-[#F2B200] hover:border-[#0F5E72]/45 hover:shadow-[0_14px_30px_-18px_rgba(15,94,114,0.22)] backdrop-blur-md p-4 sm:p-5 space-y-2.5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-none bg-[#ECF5F8] border border-[#0F5E72]/20 text-[#0F5E72] group-hover:bg-[#0F5E72] group-hover:text-white transition-colors">
                      <CardIcon className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-mono font-bold text-[#0F5E72] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h2 className="text-sm font-bold text-[#18212A]">{item.title}</h2>
                  <p className="text-xs leading-6 text-[#43505C]">{item.desc}</p>
                </div>
              );
            })}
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

      {/* 2. Algorithmic Expanding Industry Accordion (md+) + Mobile Sticky Scroll Reveal (<768px) */}
      <section className="relative py-20 sm:py-24 bg-white border-b border-[#18212A]/[0.08] overflow-x-clip">
        <SectionBackdrop
          src={EDX_ASSETS.sectionBackdropLight}
          tone="white"
          imageOpacityClass="opacity-[0.14]"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 space-y-20">
          {/* Part A: Algorithmic Horizontal Expanding Accordion Deck (md+) / Mobile Sticky Scroll Reveal (<768px) */}
          <div className="space-y-9">
            <ScrollReveal>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="max-w-2xl space-y-2.5">
                  <div className="text-xs font-bold text-[#0F5E72]">طراحی سایت تخصصی مشاغل</div>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18212A]">
                    طراحی اختصاصی متناسب با نیاز هر کسب‌وکار
                  </h2>
                  <p className="text-sm sm:text-base leading-7 text-[#43505C]">
                    مسیر مشتری در یک کلینیک پزشکی، دفتر وکالت، آژانس املاک یا فروشگاه اینترنتی یکسان
                    نیست. حوزه فعالیت خود را انتخاب کنید تا ساختار پیشنهادی، امکانات کلیدی و مسیر
                    شروع همان صنعت را ببینید.
                  </p>
                </div>
                <EdxTextLink to="/services">
                  <span>مقایسه همه {EDX_SERVICES.length.toLocaleString('fa-IR')} خدمت EDX</span>
                  <ArrowLeft className="h-4 w-4" />
                </EdxTextLink>
              </div>
            </ScrollReveal>

            {/* Desktop & Tablet Services Showcase (Original Full 8-Column Expanding Accordion) */}
            <div className="hidden md:block">
              <IndustryAccordionDeck
                items={SPECIALIZED_WEB_CARDS}
                icons={ICONS}
                pricingLinkMap={PRICING_SERVICE_LINK}
                fallbackIcon={Code2}
              />
            </div>

            {/* Mobile View (< 768px): Sticky Scroll Reveal */}
            <div className="block md:hidden">
              <MobileStickyServices />
            </div>
          </div>

          {/* Part B: Curated Services Explorer (6 Highlights by Default + Expand Option) */}
          <div className="pt-14 border-t border-[#18212A]/[0.09] space-y-8">
            <div className="flex flex-col gap-6">
              <div className="space-y-1.5">
                <div className="text-xs font-bold text-[#0F5E72]">فهرست یکپارچه خدمات فنی</div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#18212A]">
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

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {visibleServices.map((svc, idx) => {
                const Icon = ICONS[svc.iconName] || Code2;
                const pricingType = PRICING_SERVICE_LINK[svc.slug];
                return (
                  <ServiceShowcaseBentoCard
                    key={svc.slug}
                    service={svc}
                    index={idx}
                    categoryLabel={CATEGORY_NAME[svc.category]}
                    Icon={Icon}
                    pricingType={pricingType}
                    isFeatured={idx === 0 && serviceCat === 'all'}
                  />
                );
              })}
            </div>

            {serviceCat === 'all' && filteredServices.length > 6 && (
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAllServices((prev) => !prev)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#18212A]/15 bg-[#F6F8FA] hover:border-[#0F5E72]/45 px-6 py-2.5 text-xs font-bold text-[#18212A] shadow-2xs transition-colors cursor-pointer"
                >
                  <span>
                    {showAllServices
                      ? 'نمایش فشرده‌تر (۶ خدمت برگزیده)'
                      : `مشاهده همه ${filteredServices.length.toLocaleString('fa-IR')} خدمت تخصصی در این صفحه`}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#0F5E72] transition-transform duration-200 ${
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
      <section className="relative py-20 sm:py-24 bg-[#EFF5F8] border-b border-[#18212A]/[0.08] overflow-hidden">
        <SectionBackdrop
          src={EDX_ASSETS.heroLightStudio}
          tone="sky"
          imageOpacityClass="opacity-[0.16]"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 space-y-24">
          {/* Part A: Side-by-Side SEO & Google Ads Deep Breakdown */}
          <div className="space-y-10">
            <ScrollReveal>
              <div className="max-w-3xl space-y-2.5">
                <div className="text-xs font-bold text-[#0F5E72]">
                  دیجیتال مارکتینگ و دیده‌شدن واقعی در گوگل
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18212A]">
                  هم‌افزایی سئوی اصولی و گوگل ادز هدفمند برای جذب مشتری
                </h2>
                <p className="text-sm sm:text-base leading-7 text-[#43505C]">
                  با ترکیب زیرساخت فنی استاندارد در سئو و مدیریت دقیق کمپین‌های گوگل ادز، جست‌وجوی
                  هدفمند کاربران را مستقیم به تماس و فروش واقعی تبدیل می‌کنیم.
                </p>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {DIGITAL_MARKETING_DUAL.map((block, blockIdx) => {
                const Icon = ICONS[block.iconName] || TrendingUp;
                const isEmerald = block.accentTone === 'emerald';
                const pricingType = PRICING_SERVICE_LINK[block.slug] || 'pt-seo';
                return (
                  <InteractiveSpotlightTile
                    key={block.slug}
                    backdropSrc={isEmerald ? EDX_ASSETS.growthSeo : EDX_ASSETS.mobilePwa}
                    tint={isEmerald ? 'emerald' : 'sky'}
                    shapeClassName={
                      blockIdx === 0
                        ? 'rounded-none rounded-ss-[38px] rounded-ee-[38px]'
                        : 'rounded-none rounded-se-[38px] rounded-es-[38px]'
                    }
                    className="p-6 sm:p-8 flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-6">
                      {/* Card Top Row */}
                      <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#0F5E72]/20">
                        <div className="flex items-center gap-3.5">
                          <span
                            className={`inline-flex h-12 w-12 items-center justify-center rounded-none border ${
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
                            <h3 className="text-xl sm:text-2xl font-extrabold text-[#18212A]">
                              {block.title}
                            </h3>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {block.features.map((feat, idx) => (
                          <div
                            key={feat.title}
                            className={`rounded-none border border-[#18212A]/[0.09] bg-white/92 p-4 space-y-1.5 ${
                              idx === 4 ? 'sm:col-span-2' : ''
                            }`}
                          >
                            <div className="flex items-center gap-2 text-xs font-extrabold text-[#18212A]">
                              <span
                                className={`h-1.5 w-1.5 shrink-0 ${
                                  isEmerald ? 'bg-emerald-600' : 'bg-[#0F5E72]'
                                }`}
                              />
                              <span>{feat.title}</span>
                            </div>
                            <p className="text-xs leading-6 text-[#43505C]">{feat.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 space-y-3 text-center">
                      <p className="text-xs text-[#64717D]">{block.ctaHint}</p>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <Link
                          to={`/services/${block.slug}`}
                          className={`inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-none text-sm font-bold text-white transition-colors shadow-xs ${
                            isEmerald
                              ? 'bg-emerald-700 hover:bg-emerald-800'
                              : 'bg-[#0F5E72] hover:bg-[#147E96]'
                          }`}
                        >
                          <span>{block.ctaLabel}</span>
                          <ArrowLeft className="h-4 w-4" />
                        </Link>
                        <Link
                          to={`/pricing?type=${pricingType}`}
                          className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-none border border-[#18212A]/15 bg-white px-4 text-xs font-bold text-[#18212A] hover:border-[#F2B200] hover:bg-[#FFF9DB] transition-colors"
                        >
                          <Calculator className="h-4 w-4 text-[#0F5E72]" />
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
                <div className="text-xs font-bold text-[#0F5E72]">
                  طراحی سایت شرکتی و فروشگاه اینترنتی
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18212A] leading-snug">
                  تجربه خرید و معرفی شفاف خدمات، بدون پیچیدگی برای مشتری
                </h2>
                <p className="text-sm sm:text-base leading-8 text-[#43505C]">
                  مشتری وقتی وارد سایت می‌شود باید در چند ثانیه بفهمد چه خدمتی می‌دهید، چطور اعتماد
                  کند و با کمترین مرحله تماس بگیرد یا سفارش را ثبت کند. در فروشگاه‌های اختصاصی،
                  فیلترهای سریع موبایل، مدیریت موجودی و اتصال درگاه پرداخت با پنل مدیریت ساده
                  در کنار هم پیاده‌سازی می‌شوند.
                </p>
                <ul className="space-y-2.5 text-sm text-[#18212A]">
                  {[
                    'طراحی واکنش‌گرا با اولویت سرعت و راحتی استفاده در موبایل',
                    'امکان تعریف محصولات ساده، متغیر (رنگ/سایز) و دیجیتال',
                    'ساختار سئو فنی تمیز، متادیتا، نقشه سایت و داده‌های ساختاریافته',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#0F5E72] shrink-0 mt-1" />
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

              {/* Ref-1 Inspired Mirrored 2x2 Complementary Leaf Collage */}
              <div className="lg:col-span-6 p-4 sm:p-6 bg-[#13202A] border border-[#18212A]/15 shadow-[0_24px_54px_-24px_rgba(16,32,46,0.28)]">
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {/* Top-Right (RTL Start): Leaf A */}
                  <div className="group relative aspect-[4/3] overflow-hidden rounded-none rounded-ss-[34px] rounded-ee-[34px] border border-white/15 bg-[#1B2B36]">
                    <img
                      src={EDX_ASSETS.irEcommerceWeb}
                      alt="فروشگاه اختصاصی BexStore طراحی‌شده از صفر توسط تیم EDX"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D161D]/88 via-transparent to-transparent p-3">
                      <span className="text-[11px] font-extrabold text-white">مارکت‌پلیس BexStore</span>
                    </div>
                  </div>

                  {/* Top-Left (RTL End): Mirrored Leaf B */}
                  <div className="group relative aspect-[4/3] overflow-hidden rounded-none rounded-se-[34px] rounded-es-[34px] border border-white/15 bg-[#1B2B36]">
                    <img
                      src={EDX_ASSETS.corporateWeb}
                      alt="استودیو مهندسی طراحی وب EDX"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D161D]/88 via-transparent to-transparent p-3">
                      <span className="text-[11px] font-extrabold text-white">مهندسی اختصاصی ۰ تا ۱۰۰</span>
                    </div>
                  </div>

                  {/* Center Editorial Divider Caption */}
                  <div className="col-span-2 py-1.5 text-center text-[11.5px] font-extrabold text-[#FFD43B]">
                    هم‌نشینی زیبایی بصری، سرعت موبایل و تجربه خرید بدون پیچیدگی
                  </div>

                  {/* Bottom-Right (RTL Start): Mirrored Leaf B */}
                  <div className="group relative aspect-[4/3] overflow-hidden rounded-none rounded-se-[34px] rounded-es-[34px] border border-white/15 bg-[#1B2B36]">
                    <img
                      src={EDX_ASSETS.ecommerceUx}
                      alt="فروشگاه پوشاک مینیمال شیکان در دسکتاپ"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D161D]/88 via-transparent to-transparent p-3">
                      <span className="text-[11px] font-extrabold text-white">بوتیک مینیمال شیکان</span>
                    </div>
                  </div>

                  {/* Bottom-Left (RTL End): Leaf A */}
                  <div className="group relative aspect-[4/3] overflow-hidden rounded-none rounded-ss-[34px] rounded-ee-[34px] border border-white/15 bg-[#1B2B36]">
                    <img
                      src={EDX_ASSETS.heroEditorial}
                      alt="طراحی معماری صفحات و رابط کاربری مدرن EDX"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D161D]/88 via-transparent to-transparent p-3">
                      <span className="text-[11px] font-extrabold text-white">معماری UI/UX استاندارد</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Spread B: Custom Systems, CRM & Safe AI Automation — Ref-3 Offset Sharp Architectural Frame */}
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1 space-y-5">
                <div className="relative pt-3 pe-3">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 end-0 h-[calc(100%-12px)] w-[calc(100%-12px)] bg-[#0F5E72] border border-[#18212A]/10"
                  />
                  <div className="group relative overflow-hidden rounded-none rounded-ss-[34px] border border-[#18212A]/16 bg-white shadow-[0_18px_45px_-24px_rgba(16,32,46,0.22)]">
                    <div className="flex items-center justify-between px-4 py-2 bg-[#14222C] text-[#CBD5E1] border-b border-white/10">
                      <span className="text-[11px] font-bold text-[#5EEAD4]">
                        میزکار CRM و قیف فروش
                      </span>
                      <span dir="ltr" className="font-mono text-[10px] text-white/70">
                        RBAC · Leads · Invoices
                      </span>
                    </div>
                    <div className="aspect-[16/10] overflow-hidden bg-[#121E28]">
                      <img
                        src={EDX_ASSETS.webappCrm}
                        alt="داشبورد مدیریت مشتریان و قیف فروش CRM"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                </div>
                <div className="group relative aspect-[16/9] overflow-hidden edx-chamfer-corner border border-[#18212A]/14 bg-[#121E28] shadow-sm">
                  <img
                    src={EDX_ASSETS.aiWorkflow}
                    alt="معماری جریان خودکار و اتصال امن API و ربات‌ها"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101C26]/90 via-[#101C26]/40 to-transparent p-4 flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-white">
                      اتصال امن ربات‌ها، n8n و هوش مصنوعی سمت سرور
                    </span>
                    <span className="text-[11px] font-bold text-[#5EEAD4]">Server-Side API</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
                <div className="text-xs font-bold text-[#0F5E72]">
                  سامانه اختصاصی، CRM و اتوماسیون هوشمند
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18212A] leading-snug">
                  مدیریت یکپارچه محتوا، پیگیری فروش و کارهای روزمره تیم
                </h2>
                <p className="text-sm sm:text-base leading-8 text-[#43505C]">
                  بخش مدیریت محتوا (CMS) به شما امکان می‌دهد متن‌ها، خدمات و قیمت‌ها را به‌سادگی
                  به‌روز کنید؛ در حالی که سامانه مشتریان (CRM) مسیر آشنایی تا خرید را برای تیم فروش
                  منظم نگه می‌دارد. هر دو بخش را مطابق جریان کار شما می‌سازیم و با پیام‌رسان‌ها و
                  اتوماسیون هوشمند همگام می‌کنیم.
                </p>
                <ul className="space-y-2.5 text-sm text-[#18212A]">
                  {[
                    'ثبت خودکار درخواست‌های سایت و شبکه‌های اجتماعی در قیف فروش CRM',
                    'تفکیک دقیق سطح دسترسی برای مدیران، کارشناسان فروش، پشتیبانی و مشتریان',
                    'اتصال امن هوش مصنوعی سمت سرور با کنترل مصرف و ارجاع هوشمند به کارشناس',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#0F5E72] shrink-0 mt-1" />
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

      {/* 4. Real EDX Client Portfolio Showcase (Iran, Netherlands & Greece) */}
      <section className="relative py-20 sm:py-24 bg-white border-b border-[#18212A]/[0.08] overflow-hidden">
        <SectionBackdrop
          src={EDX_ASSETS.sectionBackdropLight}
          tone="white"
          imageOpacityClass="opacity-[0.10]"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl space-y-2">
                <div className="text-xs font-bold text-[#0F5E72]">
                  نمونه‌کارهای واقعی و پروژه‌های اجراشده EDX
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18212A]">
                  کیفیت طراحی و کدنویسی ۰ تا ۱۰۰ را در پروژه‌های واقعی ما ببینید
                </h2>
                <p className="text-sm leading-7 text-[#64717D]">
                  از پروژه‌های بین‌المللی در هلند و یونان تا فروشگاه‌های اختصاصی و آموزشگاه‌های ایران؛ روی هر پروژه کلیک کنید تا نمای دسکتاپ، موبایل و جزئیات فنی آن را ببینید.
                </p>
              </div>
              <EdxTextLink to="/portfolio">
                <span>گالری کامل و فیلتر پروژه‌ها</span>
                <ArrowLeft className="h-4 w-4" />
              </EdxTextLink>
            </div>
          </ScrollReveal>

          <IranianPortfolioShowcase items={DEMO_PORTFOLIO} onSelectDemo={setSelectedDemo} />
        </div>
      </section>

      {/* 4.5. Official EDX Team Differentiator Manifesto & Studio Identity Spread */}
      <EdxTeamManifestoSection />

      {/* 5. Interactive Quick Cost Estimator Teaser («هزینه تقریبی پروژه») */}
      <section className="relative py-20 sm:py-24 bg-[#ECF1F5] border-b border-[#18212A]/[0.08] overflow-hidden">
        <SectionBackdrop
          src={EDX_ASSETS.teamStudio}
          tone="stone"
          imageOpacityClass="opacity-[0.16]"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="text-xs font-bold text-[#0F5E72]">شفافیت هزینه تقریبی به تومان</div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18212A]">
                برآورد زنده هزینه تقریبی پروژه قبل از تماس
              </h2>
              <p className="text-sm sm:text-base leading-8 text-[#43505C]">
                بازه هزینه تقریبی به نوع پروژه، تعداد صفحات، چندزبانه‌سازی و ماژول‌هایی مثل پنل
                مدیریت، CRM و اتوماسیون بستگی دارد. نوع پروژه و امکانات زیر را انتخاب کنید تا تخمین
                پایه به‌صورت لحظه‌ای محاسبه شود.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {QUICK_ESTIMATE_ITEMS.map((item, qIdx) => {
                  const selected = item.id === activeQuickType;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveQuickType(item.id)}
                      aria-pressed={selected}
                      className={`text-start p-4 rounded-none ${
                        qIdx === 0 ? 'rounded-se-[18px]' : qIdx === 3 ? 'rounded-es-[18px]' : ''
                      } border transition-all cursor-pointer flex items-start gap-3 ${
                        selected
                          ? 'bg-white border-[#0F5E72] shadow-[0_10px_26px_-14px_rgba(15,94,114,0.28)]'
                          : 'bg-white/90 border-[#18212A]/12 hover:bg-white hover:border-[#F2B200]'
                      }`}
                    >
                      <span
                        className={`mt-1 h-4 w-4 rounded-none border flex items-center justify-center shrink-0 transition-colors ${
                          selected
                            ? 'border-[#0F5E72] bg-[#0F5E72] text-white'
                            : 'border-[#18212A]/25 bg-white'
                        }`}
                      >
                        {selected && <span className="h-1.5 w-1.5 bg-white" />}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[#18212A]">{item.title}</div>
                        <div className="text-xs text-[#64717D] mt-1 line-clamp-1">{item.note}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Optional Instant Scope Modifiers (Radix UI Switch Cards) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <EdxSwitchCard
                  checked={addMultilingual}
                  onCheckedChange={setAddMultilingual}
                  title="پشتیبانی چندزبانه"
                  description="انگلیسی یا آلمانی با چیدمان استاندارد LTR"
                  priceTag="+۶.۵ تا ۱۰ میلیون"
                />
                <EdxSwitchCard
                  checked={addAutomation}
                  onCheckedChange={setAddAutomation}
                  title="ربات تلگرام و اتوماسیون n8n"
                  description="ارسال خودکار فرم‌ها و پیام‌رسان به CRM"
                  priceTag="+۸.۵ تا ۱۴ میلیون"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-none rounded-ss-[38px] border border-[#18212A]/14 bg-white shadow-[0_24px_60px_-24px_rgba(16,32,46,0.18)]">
                {/* Dark Slate-Teal Header Bar with Studio Photography Backdrop */}
                <div className="relative overflow-hidden px-6 sm:px-8 py-5 bg-[#0B151F] text-white flex items-center justify-between gap-4 border-b border-[#FDCF35]/45">
                  <img
                    src={EDX_ASSETS.heroPricingEdxConsultation}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45 scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#0B151F]/92 via-[#10212E]/82 to-[#0F5E72]/74"
                  />
                  <div className="relative z-10">
                    <div className="text-[11px] font-bold text-[#FDCF35]">
                      بازه هزینه تقریبی برای
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold text-white mt-0.5">
                      {selectedQuick.title}
                    </h3>
                  </div>
                  <span className="relative z-10 rounded-none border border-[#FDCF35]/45 bg-[#0B151F]/75 backdrop-blur-xs px-3 py-1.5 text-xs font-extrabold text-[#FDCF35] shrink-0">
                    واحد: تومان
                  </span>
                </div>

                <div className="relative p-6 sm:p-8 space-y-6 overflow-hidden">
                  <img
                    src={EDX_ASSETS.edxOfficeWallHero}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.11]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/94 via-white/90 to-[#F6F8FA]/88"
                  />
                  <div className="relative z-10 space-y-2">
                    <div className="text-2xl sm:text-3xl font-extrabold text-[#18212A] tabular-nums flex flex-wrap items-baseline gap-2">
                      <NumberTicker value={totalMinToman} />
                      <span className="text-base font-semibold text-[#64717D]">تا</span>
                      <NumberTicker value={totalMaxToman} />
                      <span className="text-sm font-bold text-[#0F5E72]">تومان</span>
                    </div>
                    <p className="text-xs leading-6 text-[#64717D]">{selectedQuick.note}</p>
                  </div>

                  {/* Base vs Addon Visual Ratio Bar */}
                  <div className="relative z-10 space-y-2">
                    <div className="flex h-2 w-full overflow-hidden bg-[#ECF1F5] border border-[#18212A]/[0.08]">
                      <div
                        className="h-full bg-[#0F5E72] transition-all duration-300"
                        style={{
                          width: `${Math.round((selectedQuick.minToman / Math.max(totalMinToman, 1)) * 100)}%`,
                        }}
                      />
                      {addonMin > 0 && (
                        <div
                          className="h-full bg-[#FDCF35] transition-all duration-300"
                          style={{
                            width: `${Math.round((addonMin / Math.max(totalMinToman, 1)) * 100)}%`,
                          }}
                        />
                      )}
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[#43505C] tabular-nums">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2 w-2 bg-[#0F5E72]" />
                        <span>پایه پروژه: {selectedQuick.minToman.toLocaleString('fa-IR')} تومان</span>
                      </span>
                      {addonMin > 0 && (
                        <span className="inline-flex items-center gap-1.5 text-[#A66E00]">
                          <span className="h-2 w-2 bg-[#FDCF35]" />
                          <span>ماژول‌های افزوده: +{addonMin.toLocaleString('fa-IR')} تومان</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="relative z-10 rounded-none bg-[#F6F8FA]/95 border border-[#18212A]/[0.09] p-4 text-xs leading-6 text-[#43505C]">
                    مبلغ دقیق بر اساس تعداد صفحات، چندزبانه‌سازی، امکانات مدیریتی و اتصال‌های اختصاصی
                    در صفحه برآورد هزینه محاسبه می‌شود. این عدد تخمین اولیه است و پس از جلسه مشاوره
                    قطعی خواهد شد.
                  </div>

                  <div className="relative z-10 flex flex-wrap items-center gap-3">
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
        </div>
      </section>

      {/* 6. 7-Step Interactive Animated Delivery Pipeline & 8 Principles */}
      <section className="relative py-20 sm:py-24 bg-[#F2F7FA] border-b border-[#18212A]/[0.08] overflow-hidden">
        <SectionBackdrop
          src={EDX_ASSETS.heroBgStudio}
          tone="sage"
          imageOpacityClass="opacity-[0.14]"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 space-y-10 sm:space-y-12">
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <div className="text-xs font-bold text-[#0F5E72]">
                  روند اجرا و تحویل مهندسی (گام ۱ تا ۷)
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18212A]">
                  از گفت‌وگوی اولیه تا استقرار و رشد چه می‌گذرد؟
                </h2>
                <p className="text-sm sm:text-base leading-8 text-[#43505C]">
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
          <div className="pt-8 border-t border-[#18212A]/[0.08]">
            <h3 className="text-lg font-extrabold text-[#18212A] mb-6">
              اصول کاری EDX در طراحی و توسعه پروژه‌ها
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {WHY_EDX_ITEMS.map((item, idx) => {
                const bgPool = [
                  EDX_ASSETS.edxOfficeWallHero,
                  EDX_ASSETS.edxLoungeStudio,
                  EDX_ASSETS.heroServicesEdxStudio,
                  EDX_ASSETS.heroPortfolioEdxGallery,
                  EDX_ASSETS.heroProductsEdxSystem,
                  EDX_ASSETS.heroPricingEdxConsultation,
                  EDX_ASSETS.heroAcademyEdxMentorship,
                  EDX_ASSETS.edxBrandPostcard,
                ];
                const bgSrc = bgPool[idx % bgPool.length];
                const cutShape = idx % 2 === 0 ? 'rounded-ss-[14px]' : 'rounded-ee-[14px]';
                return (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -3 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className={`group relative overflow-hidden p-4 rounded-none ${cutShape} border border-[#18212A]/[0.14] border-t-2 border-t-[#0F5E72]/45 bg-white hover:border-t-[#FDCF35] hover:border-[#0F5E72]/60 hover:shadow-[0_14px_32px_-16px_rgba(15,94,114,0.22)] flex items-start gap-3 shadow-2xs transition-all`}
                  >
                    <img
                      src={bgSrc}
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.17] group-hover:opacity-[0.23] group-hover:scale-105 transition-all duration-500"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-l from-white/93 via-white/88 to-[#F4F8FA]/82"
                    />
                    <span className="relative z-10 inline-flex h-7 w-7 items-center justify-center rounded-none bg-[#12202B] text-[#FDCF35] font-mono text-[11px] font-bold tabular-nums shrink-0 group-hover:bg-[#FDCF35] group-hover:text-[#12202B] transition-colors">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="relative z-10 text-xs leading-6 font-semibold text-[#18212A]">
                      {item.fa}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Outcome-Driven Brand Promise Spotlight Bento Showcase (Deep Slate-Teal Complementary Surface) */}
      <section className="relative py-20 sm:py-24 bg-[#101A22] text-[#F6F8FA] border-b border-[#18212A]/25 overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={EDX_ASSETS.heroColoredStudio}
            alt=""
            className="h-full w-full object-cover opacity-[0.20] scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0E1820]/92 via-[#111E28]/86 to-[#0E1820]/96" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 65% 55% at 80% 15%, rgba(15, 138, 168, 0.18), transparent 72%), radial-gradient(ellipse 50% 50% at 15% 85%, rgba(242, 178, 0, 0.09), transparent 72%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <BrandPromiseShowcase />
        </div>
      </section>

      {/* 8. Honesty Policy + Interactive FAQ Accordion with Light Texture Backdrop */}
      <section className="relative py-20 sm:py-24 bg-white border-b border-[#18212A]/[0.08] overflow-hidden">
        <SectionBackdrop
          src={EDX_ASSETS.heroLightStudio}
          tone="white"
          imageOpacityClass="opacity-[0.14]"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
              <div className="relative overflow-hidden edx-chamfer-corner border border-[#0F5E72]/35 bg-[#12202B] text-[#F6F8FA] p-6 sm:p-7 space-y-4 shadow-[0_24px_60px_-28px_rgba(12,28,40,0.45)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-l from-[#FFD43B] via-[#2DD4BF] to-transparent"
                />
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-none bg-[#0F5E72]/45 border border-[#2DD4BF]/40 text-[#5EEAD4]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-extrabold text-white">
                  اصول حرفه‌ای و شفافیت در EDX
                </h2>
                <p className="text-xs sm:text-sm leading-7 text-[#CBD5E1]">
                  در EDX کیفیت کار را با پروژه‌های واقعی اجراشده در ایران و اروپا، استاندارد کدنویسی ۰ تا ۱۰۰ و شفافیت قیمت نشان می‌دهیم؛ نه با اعداد اغراق‌آمیز. محصولات در دست انتشار تیم نیز به‌طور شفاف با نشان «به‌زودی» معرفی شده‌اند.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2 text-xs border-t border-white/10">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-1.5 font-bold text-[#5EEAD4] hover:text-white transition-colors"
                  >
                    <span>آشنایی با روش کار ما</span>
                    <ArrowLeft className="h-4 w-4" />
                  </Link>
                  <Link to="/terms" className="font-semibold text-[#94A3B8] hover:text-white transition-colors">
                    شرایط و ضوابط سرویس‌ها
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-bold text-[#0F5E72]">پرسش‌های متداول</div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18212A]">
                  پاسخ روشن به سؤالات پرتکرار قبل از شروع پروژه
                </h2>
              </div>

              <EdxAccordion
                defaultValue="faq-0"
                items={EDX_FAQS.slice(0, 8).map((item, idx) => ({
                  id: `faq-${idx}`,
                  question: item.q.fa,
                  answer: item.a.fa,
                }))}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 9. Final High-Conversion Consultation CTA Band (Asymmetric Swept Architecture) */}
      <section className="relative py-20 sm:py-24 bg-[#EFF5F8] overflow-hidden">
        <SectionBackdrop
          src={EDX_ASSETS.heroBgStudio}
          tone="sky"
          imageOpacityClass="opacity-[0.20]"
        />

        <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-none rounded-se-[44px] rounded-es-[44px] border border-[#18212A]/14 bg-white shadow-[0_24px_60px_-24px_rgba(15,35,50,0.16)] grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-[2.5px] bg-gradient-to-l from-transparent via-[#0F5E72] via-50% to-[#F2B200] z-20"
            />
            <div className="relative overflow-hidden lg:col-span-7 p-8 sm:p-11 flex flex-col justify-center space-y-4 bg-white">
              <img
                src={EDX_ASSETS.edxOfficeWallHero}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.20]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-l from-white/93 via-white/88 to-[#F4F8FA]/82"
              />
              <div className="relative z-10 text-xs font-extrabold text-[#0F5E72]">
                شروع همکاری شفاف با استودیو EDX
              </div>
              <h2 className="relative z-10 text-2xl sm:text-3xl font-extrabold text-[#18212A] leading-snug">
                برای راه‌اندازی یا بازطراحی حرفه‌ای وب‌سایت خود آماده‌اید؟
              </h2>
              <p className="relative z-10 text-sm sm:text-[15px] leading-7 text-[#43505C] max-w-xl">
                در یک گفت‌وگوی صریح بررسی می‌کنیم چه ساختاری بیشترین بازدهی را برای کسب‌وکار شما دارد
                و چطور از هزینه‌های غیرضروری جلوگیری کنیم. همین حالا برآورد اولیه را ببینید یا فرم
                مشاوره را ثبت کنید.
              </p>
            </div>

            <div className="relative overflow-hidden lg:col-span-5 bg-[#0B151F] text-white p-8 sm:p-11 flex flex-col justify-center gap-4 border-t lg:border-t-0 lg:border-s border-[#FDCF35]/25">
              <img
                src={EDX_ASSETS.edxLoungeStudio}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-45 scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#0B151F]/92 via-[#10212E]/84 to-[#0F5E72]/76"
              />
              <div className="relative z-10 space-y-1">
                <div className="text-xs font-bold text-[#FDCF35]">مسیر سریع تصمیم‌گیری</div>
                <div className="text-sm font-semibold text-[#E2E8F0] leading-6">
                  برآورد آنلاین حدود هزینه به تومان یا رزرو مستقیم جلسه مشاوره رایگان
                </div>
              </div>
              <div className="relative z-10 flex flex-col gap-3 pt-1">
                <EdxPrimaryButton to="/contact" size="lg" pill className="w-full">
                  <span>درخواست مشاوره رایگان</span>
                  <RiArrowLeftLine className="h-4 w-4 text-[#18212A]" />
                </EdxPrimaryButton>
                <EdxGlassButton to="/pricing" size="lg" pill className="w-full">
                  <RiCalculatorLine className="h-4 w-4 text-[#0F5E72]" />
                  <span>محاسبه هزینه تقریبی پروژه</span>
                </EdxGlassButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Iranian Portfolio Demo Quick Inspection Modal (Radix Dialog) */}
      <DemoInspectionDialog
        demo={selectedDemo}
        onClose={() => setSelectedDemo(null)}
        galleryHref="/portfolio"
        galleryLabel="مشاهده گالری کامل"
      />

      {/* Brand Video Modal (Radix Dialog) */}
      <EdxDialog
        open={videoModalOpen}
        onOpenChange={setVideoModalOpen}
        title="معرفی رسمی استودیو EDX"
      >
        <div className="p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-sm font-bold text-[#18212A]">معرفی رسمی استودیو EDX</span>
            <button
              type="button"
              onClick={() => setVideoModalOpen(false)}
              aria-label="بستن ویدئو"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#18212A]/15 text-[#18212A] hover:bg-[#ECF1F5] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="aspect-video overflow-hidden rounded-2xl bg-[#111C24]">
            <video
              src={EDX_ASSETS.brandVideo}
              controls
              autoPlay
              playsInline
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </EdxDialog>
    </div>
  );
};
