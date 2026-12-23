import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiCheckDoubleLine,
  RiCodeSSlashLine,
  RiCompassDiscoverLine,
  RiDraftLine,
  RiLayoutMasonryLine,
  RiLoopRightLine,
  RiPauseLine,
  RiPlayFill,
  RiRocket2Line,
  RiShieldCheckLine,
} from 'react-icons/ri';
import type { IconType } from 'react-icons';
import { PROCESS_STEPS } from '../../data/catalog';
import { EDX_ASSETS } from '../../lib/assets';

interface StageMeta {
  Icon: IconType;
  badge: string;
  image: string;
  deliverables: string[];
  visualTag: string;
  accentHex: string;
  tintBg: string;
}

const STAGE_METAS: StageMeta[] = [
  {
    Icon: RiCompassDiscoverLine,
    badge: 'فاز کشف و هدف‌گذاری',
    image: EDX_ASSETS.teamStudio,
    deliverables: [
      'تحلیل مدل درآمد و مخاطب هدف کسب‌وکار',
      'بررسی دقیق جریان جذب مشتری یا ثبت سفارش',
      'تعیین اولویت امکانات ضروری و حذف بخش‌های اضافی',
    ],
    visualTag: 'کشف مسیر',
    accentHex: '#D99B00',
    tintBg: 'from-amber-500/20 via-amber-400/10 to-transparent',
  },
  {
    Icon: RiDraftLine,
    badge: 'فاز نقشه راه و زمان‌بندی',
    image: EDX_ASSETS.heroEditorial,
    deliverables: [
      'چیدمان ساختار منو، صفحات اصلی و زیرصفحه‌ها',
      'تعیین دقیق ماژول‌ها، زبان‌ها و برآورد شفاف تومانی',
      'تقسیم پروژه به فازهای تحویل کوتاه و قابل پیگیری',
    ],
    visualTag: 'معماری و برآورد',
    accentHex: '#0F766E',
    tintBg: 'from-teal-500/20 via-emerald-400/10 to-transparent',
  },
  {
    Icon: RiLayoutMasonryLine,
    badge: 'فاز طراحی تجربه و رابط کاربری',
    image: EDX_ASSETS.ecommerceUx,
    deliverables: [
      'طراحی اختصاصی نسخه‌های موبایل و دسکتاپ پیش از کدنویسی',
      'تنظیم تایپوگرافی دقیق فارسی، رنگ‌بندی و سلسله‌مراتب بصری',
      'تأیید نهایی ظاهر صفحات توسط شما قبل از ورود به پیاده‌سازی',
    ],
    visualTag: 'طراحی UI/UX',
    accentHex: '#B57D00',
    tintBg: 'from-yellow-500/20 via-orange-400/10 to-transparent',
  },
  {
    Icon: RiCodeSSlashLine,
    badge: 'فاز مهندسی و پیاده‌سازی',
    image: EDX_ASSETS.webappCrm,
    deliverables: [
      'پیاده‌سازی فرانت‌اند سریع، ریسپانسیو و ماژولار',
      'ساخت API، دیتابیس، پنل مدیریت و اتصال فرم‌ها یا درگاه پرداخت',
      'توسعه تمیز بدون وابستگی به قالب‌های سنگین و پلاگین‌های کند',
    ],
    visualTag: 'مهندسی کد',
    accentHex: '#1D4ED8',
    tintBg: 'from-blue-500/20 via-indigo-400/10 to-transparent',
  },
  {
    Icon: RiShieldCheckLine,
    badge: 'فاز کنترل کیفیت و امنیت',
    image: EDX_ASSETS.aiWorkflow,
    deliverables: [
      'تست کامل نمایش در موبایل، تبلت و دسکتاپ',
      'بررسی سطوح دسترسی کاربران، امنیت فرم‌ها و حفاظت کلیدهای API',
      'بازبینی سرعت بارگذاری، متادیتای سئو و لینک‌های کلیدی',
    ],
    visualTag: 'تست و امنیت',
    accentHex: '#047857',
    tintBg: 'from-emerald-500/20 via-green-400/10 to-transparent',
  },
  {
    Icon: RiRocket2Line,
    badge: 'فاز استقرار و تحویل کامل',
    image: EDX_ASSETS.corporateWeb,
    deliverables: [
      'اتصال دامنه، فعال‌سازی گواهی امنیتی SSL و تنظیمات سرور',
      'تحویل ۱۰۰٪ دسترسی‌های کلود، دامنه و مخزن کد به کارفرما',
      'آموزش عملی و ویدیویی کار با پنل مدیریت برای تیم شما',
    ],
    visualTag: 'انتشار نهایی',
    accentHex: '#C2410C',
    tintBg: 'from-orange-500/20 via-amber-400/10 to-transparent',
  },
  {
    Icon: RiLoopRightLine,
    badge: 'فاز نگهداری و توسعه تدریجی',
    image: EDX_ASSETS.heroColoredStudio,
    deliverables: [
      'پشتیبانی فنی منظم، پایش پایداری و رفع سریع خطاهای احتمالی',
      'به‌روزرسانی و افزودن امکانات جدید هم‌گام با رشد کسب‌وکار',
      'بهینه‌سازی مستمر بر اساس بازخورد واقعی کاربران سایت',
    ],
    visualTag: 'رشد مداوم',
    accentHex: '#7E22CE',
    tintBg: 'from-purple-500/20 via-violet-400/10 to-transparent',
  },
];

const PERSIAN_DIGITS = ['۱', '۲', '۳', '۴', '۵', '۶', '۷'];

/**
 * Interactive contextual animated widget drawn dynamically inside the right preview stage
 * so each step 01 -> 07 displays a bespoke kinetic mini-visualization.
 */
const StageLiveSchematic: React.FC<{ stepIndex: number }> = ({ stepIndex }) => {
  switch (stepIndex) {
    case 0:
      return (
        <div className="space-y-2.5">
          {['تحلیل مخاطب هدف', 'مسیر فروش یا رزرو', 'اولویت‌بندی امکانات'].map((label, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.12 + i * 0.1, type: 'spring', stiffness: 320, damping: 24 }}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-[#121E28]/85 backdrop-blur-md px-3.5 py-2.5 text-xs text-[#F6F8FA]"
            >
              <span className="font-bold">{label}</span>
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0F5E72] text-[#5EEAD4] border border-[#2DD4BF]/40">
                <RiCheckDoubleLine className="h-3.5 w-3.5" />
              </span>
            </motion.div>
          ))}
        </div>
      );

    case 1:
      return (
        <div className="rounded-2xl border border-white/15 bg-[#121E28]/88 backdrop-blur-md p-3.5 space-y-2.5 text-[11px] text-[#F6F8FA]">
          <div className="flex items-center justify-between text-[#5EEAD4] font-bold">
            <span>نقشه زمان‌بندی و برآورد</span>
            <span>فاز ۱ تا ۳</span>
          </div>
          {[
            { name: 'ساختار صفحات و وایرفریم', width: '48%' },
            { name: 'طراحی رابط کاربری', width: '72%' },
            { name: 'پیاده‌سازی و تحویل', width: '96%' },
          ].map((bar, i) => (
            <div key={bar.name} className="space-y-1">
              <div className="text-[#CBD5E1]">{bar.name}</div>
              <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: bar.width }}
                  transition={{ delay: 0.15 + i * 0.12, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-gradient-to-l from-[#2DD4BF] via-[#0F8BA8] to-[#F2B200]"
                />
              </div>
            </div>
          ))}
        </div>
      );

    case 2:
      return (
        <div className="grid grid-cols-12 gap-2.5 items-end">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, type: 'spring', stiffness: 280, damping: 24 }}
            className="col-span-8 rounded-2xl border border-white/20 bg-[#121E28]/88 backdrop-blur-md p-3 space-y-2"
          >
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#2DD4BF]" />
              <span className="h-2 w-12 rounded-full bg-white/30" />
            </div>
            <div className="h-10 rounded-xl bg-gradient-to-l from-[#0F5E72]/60 to-white/10 border border-[#2DD4BF]/35" />
            <div className="grid grid-cols-2 gap-1.5">
              <div className="h-6 rounded-lg bg-white/12" />
              <div className="h-6 rounded-lg bg-white/12" />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, type: 'spring', stiffness: 280, damping: 24 }}
            className="col-span-4 rounded-2xl border border-[#2DD4BF]/45 bg-[#162834]/92 backdrop-blur-md p-2.5 space-y-1.5"
          >
            <div className="h-1.5 w-8 mx-auto rounded-full bg-white/30" />
            <div className="h-8 rounded-lg bg-[#F2B200]/30 border border-[#F2B200]/50" />
            <div className="h-8 rounded-lg bg-white/10" />
          </motion.div>
        </div>
      );

    case 3:
      return (
        <div className="rounded-2xl border border-white/15 bg-[#121E28]/90 backdrop-blur-md p-3.5 space-y-3">
          <div className="flex items-center justify-between text-[11px] text-[#5EEAD4] font-bold">
            <span>جریان یکپارچه سامانه</span>
            <span dir="ltr" className="font-mono text-[10px] text-[#FFD43B]">
              API · DB · UI
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-bold text-white">
            {['رابط کاربری', 'هسته سرور', 'دیتابیس'].map((node, idx) => (
              <motion.div
                key={node}
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1 + idx * 0.1 }}
                className="rounded-xl border border-white/18 bg-white/10 py-2.5 px-2 relative overflow-hidden"
              >
                <motion.span
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ repeat: Infinity, duration: 2.2, delay: idx * 0.35, ease: 'linear' }}
                  className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#2DD4BF]/30 to-transparent"
                />
                <span className="relative z-10">{node}</span>
              </motion.div>
            ))}
          </div>
        </div>
      );

    case 4:
      return (
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { label: 'سازگاری موبایل', score: '۱۰۰٪ ریسپانسیو' },
            { label: 'سرعت بارگذاری', score: 'بهینه و سبک' },
            { label: 'امنیت و دسترسی', score: 'کنترل RBAC' },
            { label: 'سئو فنی پایه', score: 'Schema & Meta' },
          ].map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.08 + idx * 0.08 }}
              className="rounded-xl border border-emerald-400/35 bg-[#112224]/88 backdrop-blur-md p-2.5 space-y-0.5"
            >
              <div className="text-[10px] text-[#5EEAD4] font-bold">{metric.score}</div>
              <div className="text-xs font-extrabold text-white">{metric.label}</div>
            </motion.div>
          ))}
        </div>
      );

    case 5:
      return (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-[#2DD4BF]/40 bg-[#12202B]/90 backdrop-blur-md p-4 flex items-center justify-between gap-3"
        >
          <div className="space-y-1">
            <div className="text-xs font-extrabold text-[#5EEAD4]">استقرار زنده با SSL و دامنه</div>
            <div className="text-[11px] text-[#CBD5E1]">
              تحویل کامل مخزن کد، پنل مدیریت و آموزش تیم
            </div>
          </div>
          <motion.span
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FFD43B] to-[#E6A200] text-[#18212A] shrink-0 shadow-md"
          >
            <RiRocket2Line className="h-5.5 w-5.5" />
          </motion.span>
        </motion.div>
      );

    default:
      return (
        <div className="rounded-2xl border border-white/20 bg-[#14222C]/90 backdrop-blur-md p-3.5 flex items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="text-xs font-extrabold text-[#5EEAD4]">چرخه توسعه و پشتیبانی مستمر</div>
            <div className="text-[11px] text-[#CBD5E1]">
              افزودن قابلیت‌های جدید همراه با رشد کسب‌وکار شما
            </div>
          </div>
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 9, ease: 'linear' }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#2DD4BF]/45 bg-[#0F5E72]/35 text-[#5EEAD4] shrink-0"
          >
            <RiLoopRightLine className="h-5 w-5" />
          </motion.span>
        </div>
      );
  }
};

export const InteractiveProcessShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const currentStep = PROCESS_STEPS[activeIndex] || PROCESS_STEPS[0];
  const meta = STAGE_METAS[activeIndex] || STAGE_METAS[0];
  const ActiveIcon = meta.Icon;
  const progressPercent = (activeIndex / Math.max(PROCESS_STEPS.length - 1, 1)) * 100;

  const selectStep = (idx: number) => {
    setActiveIndex(idx);
    setAutoPlay(false);
  };

  return (
    <div className="space-y-8">
      {/* 1. Kinetic 7-Node Interactive Metro Pipeline Rail */}
      <div className="relative overflow-hidden edx-chamfer-corner border border-[#18212A]/14 bg-white p-4 sm:p-6 shadow-[0_18px_48px_-24px_rgba(15,35,50,0.16)] space-y-5">
        <img
          src={EDX_ASSETS.heroServicesEdxStudio}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.14]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-l from-white/92 via-white/88 to-[#ECF4F8]/90"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-l from-[#FDCF35] via-[#0F5E72] to-transparent"
        />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#18212A]/[0.09]">
          <div className="flex items-center gap-2.5 text-xs font-extrabold text-[#18212A]">
            <span className="inline-flex h-7 px-2.5 items-center justify-center rounded-none bg-[#12202B] border border-[#0F5E72]/35 text-[#FDCF35] tabular-nums">
              مرحله {PERSIAN_DIGITS[activeIndex]} از ۷
            </span>
            <span className="text-[#43505C] font-semibold hidden sm:inline">
              هر گام را انتخاب کنید تا خروجی و جزئیات همان مرحله نمایش داده شود
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              aria-label={autoPlay ? 'توقف حرکت خودکار' : 'شروع حرکت خودکار'}
              className={`inline-flex h-8.5 items-center gap-1.5 rounded-none border px-3 text-[11px] font-bold transition-colors cursor-pointer ${
                autoPlay
                  ? 'border-[#0F5E72]/35 bg-[#ECF5F8] text-[#0F5E72]'
                  : 'border-[#18212A]/14 bg-[#F6F8FA] text-[#43505C] hover:text-[#18212A]'
              }`}
            >
              {autoPlay ? <RiPauseLine className="h-3.5 w-3.5" /> : <RiPlayFill className="h-3.5 w-3.5" />}
              <span>{autoPlay ? 'حرکت خودکار فعال' : 'پخش خودکار'}</span>
            </button>

            <div className="inline-flex items-center gap-1">
              <button
                type="button"
                onClick={() => selectStep((activeIndex - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length)}
                aria-label="مرحله قبلی"
                className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-none border border-[#18212A]/14 bg-[#F6F8FA] text-[#18212A] hover:border-[#0F5E72] hover:text-[#0F5E72] cursor-pointer transition-colors"
              >
                <RiArrowRightLine className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => selectStep((activeIndex + 1) % PROCESS_STEPS.length)}
                aria-label="مرحله بعدی"
                className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-none border border-[#18212A]/14 bg-[#F6F8FA] text-[#18212A] hover:border-[#0F5E72] hover:text-[#0F5E72] cursor-pointer transition-colors"
              >
                <RiArrowLeftLine className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop & Tablet Animated Connected Rail (sm+) */}
        <div className="relative pt-2 pb-1">
          {/* Background Rail Track + Animated Complementary Teal-to-Gold Beam (md+) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-9 inset-x-10 h-1 bg-[#E1E8EE] overflow-hidden"
          >
            <motion.div
              animate={{ width: `${progressPercent}%` }}
              transition={{ type: 'spring', stiffness: 220, damping: 28 }}
              className="h-full bg-gradient-to-l from-[#0F5E72] via-[#178CA8] to-[#F2B200]"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2.5 sm:gap-3 relative z-10">
            {PROCESS_STEPS.map((st, idx) => {
              const stepMeta = STAGE_METAS[idx];
              const StepIcon = stepMeta.Icon;
              const isCurrent = idx === activeIndex;
              const isPassed = idx < activeIndex;

              return (
                <motion.button
                  key={st.step}
                  type="button"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => selectStep(idx)}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`group relative flex flex-col items-center text-center gap-2 rounded-none rounded-ss-[16px] p-2.5 transition-all cursor-pointer border ${
                    isCurrent
                      ? 'border-[#0F5E72]/50 bg-[#F2F8FA] shadow-[0_14px_30px_-14px_rgba(15,94,114,0.32)]'
                      : isPassed
                        ? 'border-[#0F5E72]/20 bg-[#ECF3F6]/70 hover:border-[#0F5E72]/45'
                        : 'border-[#18212A]/[0.09] bg-white/85 hover:border-[#0F5E72]/40 hover:bg-white'
                  }`}
                >
                  {isCurrent && (
                    <motion.span
                      layoutId="edx-process-active-ring"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="pointer-events-none absolute inset-0 rounded-none rounded-ss-[16px] ring-2 ring-[#0F5E72]/50"
                    />
                  )}

                  <div
                    className={`relative inline-flex h-11 w-11 items-center justify-center rounded-none rounded-se-[14px] border transition-all duration-300 ${
                      isCurrent
                        ? 'bg-gradient-to-br from-[#FFD43B] to-[#E6A200] border-[#D99B00]/45 text-[#18212A] scale-105 shadow-sm'
                        : isPassed
                          ? 'bg-[#17242E] border-[#17242E] text-[#5EEAD4]'
                          : 'bg-[#F6F8FA] border-[#18212A]/12 text-[#64717D] group-hover:text-[#0F5E72]'
                    }`}
                  >
                    <StepIcon className="h-5 w-5" />
                    <span
                      className={`absolute -top-1.5 -start-1.5 inline-flex h-5 min-w-[20px] px-1 items-center justify-center rounded-none text-[10px] font-extrabold tabular-nums border ${
                        isCurrent
                          ? 'bg-[#0F5E72] text-white border-[#0F5E72]'
                          : 'bg-white text-[#18212A] border-[#18212A]/15'
                      }`}
                    >
                      {PERSIAN_DIGITS[idx]}
                    </span>
                  </div>

                  <div className="space-y-0.5 min-w-0 w-full">
                    <div
                      className={`text-[12px] font-extrabold truncate transition-colors ${
                        isCurrent ? 'text-[#0F5E72]' : 'text-[#43505C] group-hover:text-[#18212A]'
                      }`}
                    >
                      {st.title}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. Split Animated Stage Theater (Showing Deep Detail + Kinetic Blueprint Visual per Stage 1..7) */}
      <div className="relative rounded-none rounded-es-[42px] border border-[#18212A]/14 bg-white shadow-[0_24px_64px_-24px_rgba(15,35,50,0.16)] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep.step}
            initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -14, filter: 'blur(4px)' }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            {/* Copy & Deliverables Side */}
            <div className="lg:col-span-6 p-6 sm:p-9 lg:p-10 flex flex-col justify-between gap-7 relative overflow-hidden">
              {/* Giant Kinetic Background Step Number */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85, x: -16 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.45 }}
                aria-hidden="true"
                className="pointer-events-none select-none absolute -bottom-5 end-4 text-[7.5rem] sm:text-[9.5rem] font-black leading-none text-[#0F5E72]/[0.06] tabular-nums"
              >
                {currentStep.step}
              </motion.div>

              <div className="relative z-10 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-none rounded-ss-[14px] bg-[#0F5E72] text-white shadow-xs">
                    <ActiveIcon className="h-5 w-5" />
                  </span>
                  <div className="space-y-0.5">
                    <div className="text-[11px] font-extrabold text-[#0F5E72]">
                      گام {PERSIAN_DIGITS[activeIndex]} · {meta.badge}
                    </div>
                    <h3 className="text-xl sm:text-3xl font-extrabold text-[#18212A]">
                      {currentStep.title}
                    </h3>
                  </div>
                </div>

                <p className="text-sm sm:text-base leading-8 text-[#43505C]">
                  {currentStep.desc.fa}
                </p>

                <div className="pt-2 space-y-2.5">
                  <div className="text-xs font-extrabold text-[#18212A]">
                    خروجی‌های شفاف این مرحله:
                  </div>
                  <ul className="space-y-2.5">
                    {meta.deliverables.map((item, dIdx) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 + dIdx * 0.08, duration: 0.28 }}
                        className="flex items-start gap-2.5 rounded-none border border-[#18212A]/[0.09] bg-[#F6F8FA] px-3.5 py-2.5 text-xs sm:text-[13px] font-semibold text-[#18212A]"
                      >
                        <RiCheckDoubleLine className="h-4 w-4 text-[#0F5E72] shrink-0 mt-0.5" />
                        <span className="leading-6">{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Animated Step Dot Progress Bar */}
              <div className="relative z-10 pt-4 border-t border-[#18212A]/[0.08] flex items-center justify-between gap-4">
                <div className="flex items-center gap-1.5">
                  {PROCESS_STEPS.map((st, idx) => (
                    <button
                      key={st.step}
                      type="button"
                      onClick={() => selectStep(idx)}
                      aria-label={`انتخاب مرحله ${PERSIAN_DIGITS[idx]}: ${st.title}`}
                      className={`h-2 transition-all duration-300 cursor-pointer ${
                        idx === activeIndex
                          ? 'w-7 bg-[#0F5E72]'
                          : 'w-2 bg-[#18212A]/18 hover:bg-[#0F5E72]/50'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-bold text-[#64717D] tabular-nums">
                  {currentStep.step} / 07
                </span>
              </div>
            </div>

            {/* Visual Stage Photography + Contextual Live Animated Schematic */}
            <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[380px] overflow-hidden bg-[#111D26] flex flex-col justify-between p-5 sm:p-7">
              <motion.img
                key={meta.image}
                src={meta.image}
                alt={currentStep.title}
                initial={{ scale: 1.07, opacity: 0.65 }}
                animate={{ scale: 1.02, opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                referrerPolicy="no-referrer"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1820]/94 via-[#12202B]/68 to-[#12202B]/55" />
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${meta.tintBg}`}
              />

              <div className="relative z-10 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-none border border-[#5EEAD4]/30 bg-[#12202B]/80 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-[#5EEAD4]">
                  <span>فاز {currentStep.step}</span>
                  <span>·</span>
                  <span>{meta.visualTag}</span>
                </span>
                <span className="text-[11px] font-bold text-white/80">
                  همراه با تأیید مرحله‌به‌مرحله شما
                </span>
              </div>

              <div className="relative z-10 mt-auto pt-8">
                <StageLiveSchematic stepIndex={activeIndex} />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
