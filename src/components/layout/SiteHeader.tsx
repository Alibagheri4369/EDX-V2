import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  RiArrowDownSLine,
  RiArrowLeftLine,
  RiArrowLeftUpLine,
  RiBox3Line,
  RiCalculatorLine,
  RiCloseLine,
  RiCustomerService2Line,
  RiGraduationCapLine,
  RiHome5Line,
  RiLayoutGridLine,
  RiMenu4Line,
  RiRocket2Line,
  RiStackLine,
  RiTeamLine,
  RiUser3Line,
} from 'react-icons/ri';
import { EdxLogo } from '../brand/EdxLogo';
import { OFFICIAL_SOCIAL_CHANNELS } from '../brand/SocialBrandIcons';
import { EdxPrimaryButton } from '../ui/EdxButtons';
import { StartProjectModal } from './StartProjectModal';
import { useApp } from '../../context/AppContext';
import { EDX_SERVICES } from '../../data/catalog';
import { EDX_ASSETS } from '../../lib/assets';

const PRIMARY_NAV = [
  { to: '/', label: 'صفحه اصلی' },
  { to: '/services', label: 'خدمات', hasMega: true },
  { to: '/portfolio', label: 'نمونه‌کارها' },
  { to: '/products', label: 'محصولات' },
  { to: '/academy', label: 'آکادمی' },
  { to: '/about', label: 'درباره ما' },
  { to: '/contact', label: 'تماس' },
] as const;

const MOBILE_NAV = [
  { to: '/', label: 'صفحه اصلی', subtitle: 'معماری دیجیتال و معرفی استودیو', Icon: RiHome5Line },
  { to: '/services', label: 'همه خدمات تخصصی', subtitle: 'سایت، فروشگاه، CRM و اتوماسیون', Icon: RiStackLine },
  { to: '/pricing', label: 'هزینه تقریبی پروژه (تومان)', subtitle: 'محاسبه آنلاین شفاف و فوری', Icon: RiCalculatorLine },
  { to: '/portfolio', label: 'نمونه‌های نمایشی', subtitle: 'پیش‌نمایش پروژه‌های ایرانی (Demo)', Icon: RiLayoutGridLine },
  { to: '/products', label: 'محصولات نرم‌افزاری (به‌زودی)', subtitle: 'ابزارهای آماده در حال توسعه', Icon: RiBox3Line },
  { to: '/academy', label: 'آکادمی EDX', subtitle: 'مقالات فنی و مسیرهای یادگیری', Icon: RiGraduationCapLine },
  { to: '/about', label: 'درباره تیم ما', subtitle: 'تعهد صداقت و استاندارد مهندسی', Icon: RiTeamLine },
  { to: '/contact', label: 'تماس و مشاوره', subtitle: 'رزرو وقت یا ارسال شرح نیاز', Icon: RiCustomerService2Line },
] as const;

const MEGA_GROUPS = [
  {
    key: 'web',
    title: 'طراحی سایت تخصصی و مشاغل',
    items: EDX_SERVICES.filter((s) =>
      [
        'corporate-websites',
        'ecommerce',
        'custom-websites',
        'personal-websites',
        'medical-websites',
        'legal-websites',
        'tourism-websites',
        'real-estate-websites',
        'construction-websites',
        'wordpress-websites',
      ].includes(s.slug)
    ),
  },
  {
    key: 'platform',
    title: 'سامانه، CRM و پشتیبانی',
    items: EDX_SERVICES.filter((s) => s.category === 'platform'),
  },
  {
    key: 'ai_growth',
    title: 'دیجیتال مارکتینگ، AI و آموزش',
    items: EDX_SERVICES.filter((s) => s.category === 'ai' || s.category === 'growth'),
  },
] as const;

export const SiteHeader: React.FC = () => {
  const { user, isAdmin } = useApp();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [startModalOpen, setStartModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeServicesTimerRef = useRef<number | null>(null);
  const startHoverTimerRef = useRef<number | null>(null);

  const cancelServicesClose = () => {
    if (closeServicesTimerRef.current !== null) {
      window.clearTimeout(closeServicesTimerRef.current);
      closeServicesTimerRef.current = null;
    }
  };

  const openServices = () => {
    cancelServicesClose();
    setServicesOpen(true);
  };

  const scheduleServicesClose = () => {
    cancelServicesClose();
    closeServicesTimerRef.current = window.setTimeout(() => {
      setServicesOpen(false);
    }, 180);
  };

  const cancelStartHover = () => {
    if (startHoverTimerRef.current !== null) {
      window.clearTimeout(startHoverTimerRef.current);
      startHoverTimerRef.current = null;
    }
  };

  const handleStartMouseEnter = () => {
    cancelServicesClose();
    setServicesOpen(false);
    cancelStartHover();
    startHoverTimerRef.current = window.setTimeout(() => {
      setStartModalOpen(true);
    }, 260);
  };

  const handleStartClick = () => {
    cancelStartHover();
    setServicesOpen(false);
    setStartModalOpen(true);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setStartModalOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    return () => {
      cancelServicesClose();
      cancelStartHover();
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen && !servicesOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, servicesOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const isActive = (to: string) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

  const isHeroTop = !scrolled;
  const portalPath = user ? (isAdmin ? '/app/crm' : '/portal') : '/login';
  const portalLabel = user ? (isAdmin ? 'پنل مدیریت' : 'پورتال مشتری') : 'ورود به پورتال';

  return (
    <>
      {/* Scroll-Adaptive Header + Hover-Safe Continuous Mega Menu Wrapper */}
      <div
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 pointer-events-none ${
          isHeroTop ? 'px-4 pt-3.5 sm:px-8 sm:pt-4' : 'px-3 pt-3 sm:px-6 sm:pt-3.5'
        }`}
      >
        <div className="relative mx-auto max-w-[1260px]">
          <motion.header
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className={`pointer-events-auto relative rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isHeroTop
                ? 'edx-header-transparent py-2 px-2 sm:px-3'
                : 'edx-glass-sheen edx-glass-header-scrolled py-1.5 px-3 sm:px-4'
            }`}
          >
            <div className="relative z-10 flex h-[48px] sm:h-[52px] items-center justify-between gap-3">
              {/* Zone 1 (Right / Start): Brand Wordmark */}
              <Link
                to="/"
                aria-label="صفحه اصلی EDX"
                className="flex items-center whitespace-nowrap shrink-0 rounded-full px-2 py-1 hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B57D00]"
              >
                <EdxLogo size="sm" tone="dark" />
              </Link>

              {/* Zone 2 (Center): Single-Line Navigation */}
              <nav aria-label="منوی اصلی" className="hidden lg:flex items-center gap-0.5 xl:gap-1">
                {PRIMARY_NAV.map((item) => {
                  const active = isActive(item.to);
                  const isServices = 'hasMega' in item && item.hasMega;
                  return (
                    <div
                      key={item.to}
                      className="relative"
                      onMouseEnter={() => {
                        if (isServices) openServices();
                        else scheduleServicesClose();
                      }}
                      onMouseLeave={() => {
                        if (isServices) scheduleServicesClose();
                      }}
                    >
                      <Link
                        to={item.to}
                        onFocus={() => {
                          if (isServices) openServices();
                        }}
                        className={`relative inline-flex items-center gap-1 rounded-full px-2.5 xl:px-3.5 py-2 text-[12.5px] xl:text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 ${
                          active || (isServices && servicesOpen)
                            ? 'text-[#2D2824] font-bold'
                            : isHeroTop
                              ? 'text-[#2D2824]/90 hover:text-[#2D2824]'
                              : 'text-[#534B44] hover:text-[#2D2824]'
                        }`}
                      >
                        {(active || (isServices && servicesOpen)) && (
                          <motion.span
                            layoutId="edx-floating-nav-pill"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className={`absolute inset-0 -z-10 rounded-full ${
                              isHeroTop
                                ? 'bg-white/80 border border-[#FFC400]/55 backdrop-blur-xs shadow-2xs'
                                : 'bg-[#FFC400]/22 border border-[#FFC400]/35'
                            }`}
                          />
                        )}
                        <span>{item.label}</span>
                        {isServices && (
                          <RiArrowDownSLine
                            className={`h-4 w-4 transition-transform duration-200 ${
                              servicesOpen
                                ? 'rotate-180 opacity-100 text-[#B57D00]'
                                : 'opacity-75'
                            }`}
                          />
                        )}
                      </Link>
                    </div>
                  );
                })}
              </nav>

              {/* Zone 3 (Far Left / End in RTL): «شروع کنید» Interactive Trigger + Far-Left «ورود» */}
              <div className="flex items-center gap-2 shrink-0">
                <div
                  className="hidden sm:inline-flex"
                  onMouseEnter={handleStartMouseEnter}
                  onMouseLeave={cancelStartHover}
                >
                  <EdxPrimaryButton
                    type="button"
                    onClick={handleStartClick}
                    size="sm"
                    pill
                    ariaLabel="شروع کنید — ثبت‌نام، پورتال و درخواست مشاوره رایگان"
                  >
                    <RiRocket2Line className="h-4 w-4 text-[#2D2824]" />
                    <span>شروع کنید</span>
                  </EdxPrimaryButton>
                </div>

                {/* «ورود» anchored at the far left (end) of the header */}
                <Link
                  to={portalPath}
                  aria-label={portalLabel}
                  title={portalLabel}
                  onMouseEnter={cancelStartHover}
                  className={`hidden sm:inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-colors shrink-0 whitespace-nowrap border ${
                    isHeroTop
                      ? 'border-[#2D2824]/16 bg-white/80 text-[#2D2824] hover:bg-white hover:border-[#B57D00]/55 backdrop-blur-md shadow-2xs'
                      : 'border-[#2D2824]/14 bg-white/90 text-[#2D2824] hover:border-[#B57D00]/45 hover:bg-white'
                  }`}
                >
                  <RiUser3Line className="h-3.5 w-3.5 text-[#766D64]" />
                  <span>{user ? (isAdmin ? 'پنل' : 'پورتال') : 'ورود'}</span>
                </Link>

                <button
                  type="button"
                  onClick={() => setMobileOpen((v) => !v)}
                  aria-expanded={mobileOpen}
                  aria-label={mobileOpen ? 'بستن منو' : 'باز کردن منو'}
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full border lg:hidden shrink-0 cursor-pointer transition-all ${
                    isHeroTop
                      ? 'border-[#2D2824]/16 bg-white/80 text-[#2D2824] backdrop-blur-md hover:bg-white shadow-2xs'
                      : 'border-[#2D2824]/14 bg-white text-[#2D2824] hover:border-[#B57D00]/45'
                  }`}
                >
                  {mobileOpen ? <RiCloseLine className="h-5 w-5" /> : <RiMenu4Line className="h-5 w-5" />}
                </button>
              </div>
            </div>
          </motion.header>

          {/* Categorized Glossy Frosted Glass Mega Menu with Continuous Hover Bridge (pt-2.5 inside pointer-events-auto!) */}
          <AnimatePresence>
            {servicesOpen && (
              <div
                onMouseEnter={openServices}
                onMouseLeave={scheduleServicesClose}
                className="pointer-events-auto hidden lg:block absolute inset-x-0 top-full pt-2.5 z-50"
              >
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.99 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="mx-auto w-full rounded-3xl edx-glass-header-scrolled p-6 overflow-hidden"
                >
                  <div className="grid grid-cols-[1.52fr_1.08fr_1.15fr_0.9fr] gap-5 items-start">
                    {MEGA_GROUPS.map((group) => (
                      <div key={group.key} className="space-y-3 min-w-0">
                        <div className="text-xs font-extrabold text-[#B57D00] pb-2 border-b border-[#2D2824]/10">
                          {group.title}
                        </div>
                        <ul
                          className={
                            group.key === 'web'
                              ? 'grid grid-cols-2 gap-x-2.5 gap-y-1.5'
                              : 'space-y-1.5'
                          }
                        >
                          {group.items.map((svc) => (
                            <li key={svc.slug} className="min-w-0">
                              <Link
                                to={`/services/${svc.slug}`}
                                onClick={() => setServicesOpen(false)}
                                className="group flex items-start justify-between gap-1.5 rounded-xl p-2 hover:bg-[#F4EFE6] transition-colors"
                              >
                                <div className="min-w-0 flex-1">
                                  <div className="text-[12.5px] font-bold leading-5 text-[#2D2824] group-hover:text-[#B57D00] transition-colors">
                                    {svc.title.fa}
                                  </div>
                                  {group.key !== 'web' && (
                                    <p className="text-[11px] leading-4.5 text-[#766D64] line-clamp-1 mt-0.5">
                                      {svc.shortDesc.fa}
                                    </p>
                                  )}
                                </div>
                                <RiArrowLeftUpLine className="h-3.5 w-3.5 text-[#766D64] opacity-0 group-hover:opacity-100 shrink-0 mt-1 transition-opacity" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}

                    {/* Right-hand Preview & Cost Calculator Shortcut */}
                    <div className="rounded-2xl border border-[#2D2824]/10 bg-[#FAF8F4] p-4 flex flex-col justify-between gap-4 h-full">
                      <div className="space-y-3">
                        <div className="aspect-[4/3] overflow-hidden rounded-xl border border-[#2D2824]/10 bg-white">
                          <img
                            src={EDX_ASSETS.irRealestateWeb}
                            alt="خدمات طراحی و مهندسی وب EDX"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div>
                          <div className="text-xs font-extrabold text-[#2D2824] leading-5">
                            هنوز مطمئن نیستید کدام مسیر مناسب‌تر است؟
                          </div>
                          <p className="text-[11px] leading-5 text-[#766D64] mt-1">
                            تخمین‌گر آنلاین در ۲ دقیقه ساختار و بازه هزینه تقریبی پروژه شما را مشخص می‌کند.
                          </p>
                        </div>
                      </div>
                      <EdxPrimaryButton
                        to="/pricing"
                        size="sm"
                        pill
                        onClick={() => setServicesOpen(false)}
                        className="w-full"
                      >
                        <span>محاسبه هزینه تقریبی</span>
                        <RiArrowLeftLine className="h-4 w-4" />
                      </EdxPrimaryButton>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#2D2824]/10 flex items-center justify-between gap-4">
                    <Link
                      to="/services"
                      onClick={() => setServicesOpen(false)}
                      className="inline-flex items-center gap-2 text-xs font-bold text-[#2D2824] hover:text-[#B57D00] transition-colors"
                    >
                      <span>مشاهده فهرست کامل {EDX_SERVICES.length.toLocaleString('fa-IR')} خدمت تخصصی EDX</span>
                      <RiArrowLeftLine className="h-4 w-4" />
                    </Link>
                    <div className="flex items-center gap-5 text-xs text-[#766D64]">
                      <Link
                        to="/contact"
                        onClick={() => setServicesOpen(false)}
                        className="hover:text-[#2D2824] transition-colors"
                      >
                        درخواست مشاوره رایگان
                      </Link>
                      <Link
                        to="/portfolio"
                        onClick={() => setServicesOpen(false)}
                        className="hover:text-[#2D2824] transition-colors"
                      >
                        نمونه‌های نمایشی
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Modern Responsive Mobile Navigation Drawer with Social Channels & «شروع کنید» */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setMobileOpen(false)}
            className="lg:hidden fixed inset-0 z-[60] bg-[#1E1915]/55 backdrop-blur-sm flex justify-end"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="منوی ناوبری موبایل"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="w-[min(375px,92vw)] h-full flex flex-col justify-between overflow-y-auto bg-[#FAF8F4] border-s border-[#2D2824]/12 shadow-2xl"
            >
              <div>
                {/* Architectural Rich Header Banner inside Mobile Drawer */}
                <div className="relative overflow-hidden bg-gradient-to-l from-[#2D2620] via-[#26201B] to-[#1D252C] px-5 pt-5 pb-5 text-[#FAF8F4] border-b border-[#FFC400]/25">
                  <div className="flex items-center justify-between gap-3">
                    <div className="space-y-1">
                      <EdxLogo size="sm" tone="light" />
                      <p className="text-[11px] text-[#E6DFD3]/80">
                        معماری دیجیتال، سایت اختصاصی و اتوماسیون
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setMobileOpen(false)}
                      aria-label="بستن منو"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                    >
                      <RiCloseLine className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {/* Staggered Modern Card Navigation Items */}
                <nav aria-label="لینک‌های موبایل" className="p-4 space-y-2">
                  {MOBILE_NAV.map((item, idx) => {
                    const active = isActive(item.to);
                    const NavIcon = item.Icon;
                    return (
                      <motion.div
                        key={item.to}
                        initial={{ opacity: 0, x: -14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.03 * idx, duration: 0.24 }}
                      >
                        <Link
                          to={item.to}
                          onClick={() => setMobileOpen(false)}
                          className={`group flex items-center justify-between gap-3 rounded-2xl border p-3 transition-all ${
                            active
                              ? 'border-[#FFC400]/55 bg-white shadow-sm'
                              : 'border-[#2D2824]/[0.07] bg-white/75 hover:bg-white hover:border-[#B57D00]/35'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border shrink-0 transition-colors ${
                                active
                                  ? 'bg-gradient-to-br from-[#FFD633] to-[#F5B000] border-[#E0A100]/40 text-[#2D2824]'
                                  : 'bg-[#FAF8F4] border-[#2D2824]/10 text-[#B57D00]'
                              }`}
                            >
                              <NavIcon className="h-4.5 w-4.5" />
                            </span>
                            <div className="min-w-0">
                              <div className="text-[13.5px] font-bold text-[#2D2824] truncate">
                                {item.label}
                              </div>
                              <div className="text-[11px] text-[#766D64] truncate">
                                {item.subtitle}
                              </div>
                            </div>
                          </div>
                          <RiArrowLeftLine
                            className={`h-4 w-4 shrink-0 transition-transform group-hover:-translate-x-0.5 ${
                              active ? 'text-[#B57D00]' : 'text-[#766D64]/65'
                            }`}
                          />
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>
              </div>

              {/* Bottom CTA + Portal + Official Social Network Icons in Mobile Menu */}
              <div className="p-4 pt-3 space-y-2.5 bg-white border-t border-[#2D2824]/10">
                <EdxPrimaryButton
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setStartModalOpen(true);
                  }}
                  className="w-full"
                  size="md"
                  pill
                >
                  <RiRocket2Line className="h-4 w-4 text-[#2D2824]" />
                  <span>شروع کنید (مشاوره و ثبت‌نام)</span>
                </EdxPrimaryButton>

                <Link
                  to={portalPath}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#2D2824]/14 bg-[#FAF8F4] text-xs font-bold text-[#2D2824] hover:border-[#B57D00]/45 transition-colors"
                >
                  <RiUser3Line className="h-4 w-4 text-[#B57D00]" />
                  <span>{portalLabel}</span>
                </Link>

                {/* Social Networks Dock Inside Mobile Hamburger Menu */}
                <div className="pt-2.5 border-t border-[#2D2824]/[0.08] flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[#766D64]">
                    شبکه‌های اجتماعی EDX:
                  </span>
                  <div className="flex items-center gap-2">
                    {OFFICIAL_SOCIAL_CHANNELS.map(({ id, label, title, href, hoverRing, Icon }) => (
                      <a
                        key={id}
                        href={href}
                        target={id === 'email' ? undefined : '_blank'}
                        rel={id === 'email' ? undefined : 'noopener noreferrer'}
                        aria-label={label}
                        title={title}
                        onClick={() => setMobileOpen(false)}
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#2D2824]/10 bg-[#FAF8F4] shadow-2xs transition-transform active:scale-95 ${hoverRing}`}
                      >
                        <Icon className="h-5 w-5" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* «شروع کنید» Interactive Onboarding + Free Consultation Modal */}
      <StartProjectModal open={startModalOpen} onClose={() => setStartModalOpen(false)} />
    </>
  );
};
