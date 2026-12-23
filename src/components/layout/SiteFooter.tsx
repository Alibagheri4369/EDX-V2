import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import {
  RiArrowDownSLine,
  RiArrowLeftLine,
  RiArrowLeftUpLine,
  RiCalculatorLine,
  RiCheckLine,
  RiFileCopyLine,
  RiMailLine,
  RiTimeLine,
} from 'react-icons/ri';
import { EdxLogo } from '../brand/EdxLogo';
import { EdxSocialChannels } from '../brand/SocialBrandIcons';
import { EdxPrimaryButton } from '../ui/EdxButtons';
import { useApp } from '../../context/AppContext';
import { EDX_ASSETS } from '../../lib/assets';

interface FooterLinkItem {
  label: string;
  to: string;
}

interface FooterGroup {
  id: string;
  index: string;
  title: string;
  items: FooterLinkItem[];
}

export const SiteFooter: React.FC = () => {
  const { isAdmin, user } = useApp();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('edxwebteam@gmail.com');
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions restricted
    }
  };

  const groups: FooterGroup[] = [
    {
      id: 'industries',
      index: '01',
      title: 'طراحی سایت مشاغل',
      items: [
        { label: 'طراحی سایت شرکتی', to: '/services/corporate-websites' },
        { label: 'طراحی سایت فروشگاهی', to: '/services/ecommerce' },
        { label: 'طراحی سایت اختصاصی', to: '/services/custom-websites' },
        { label: 'طراحی سایت شخصی', to: '/services/personal-websites' },
        { label: 'طراحی سایت پزشکی', to: '/services/medical-websites' },
        { label: 'طراحی سایت وکالت', to: '/services/legal-websites' },
        { label: 'طراحی سایت گردشگری', to: '/services/tourism-websites' },
        { label: 'طراحی سایت ساختمانی', to: '/services/construction-websites' },
        { label: 'طراحی سایت املاک', to: '/services/real-estate-websites' },
        { label: 'طراحی سایت وردپرس', to: '/services/wordpress-websites' },
        { label: 'پشتیبانی سایت وردپرس', to: '/services/wordpress-support' },
      ],
    },
    {
      id: 'growth-systems',
      index: '02',
      title: 'رشد، سئو و سامانه‌ها',
      items: [
        { label: 'سئو فنی و جذب مشتری', to: '/services/seo-visibility' },
        { label: 'مشاوره سئو و محتوا', to: '/services/seo-consulting' },
        { label: 'مدیریت گوگل ادز', to: '/services/google-ads' },
        { label: 'هویت بصری و UI/UX', to: '/services/branding-design' },
        { label: 'وب‌اپلیکیشن و SaaS', to: '/services/web-applications' },
        { label: 'طراحی CRM اختصاصی', to: '/services/crm-development' },
        { label: 'پنل مدیریت محتوا (CMS)', to: '/services/cms-development' },
        { label: 'اتوماسیون n8n و ربات', to: '/services/ai-automation' },
      ],
    },
    {
      id: 'studio-legal',
      index: '03',
      title: 'اطلاعات و قراردادها',
      items: [
        { label: 'آکادمی و یادگیری', to: '/academy' },
        { label: 'تماس با ما و رزرو جلسه', to: '/contact' },
        { label: 'درباره تیم مهندسی EDX', to: '/about' },
        { label: 'روش‌های پرداخت', to: '/payment-methods' },
        { label: 'حفظ حریم خصوصی', to: '/privacy' },
        { label: 'شرایط و ضوابط سرویس‌ها', to: '/terms' },
      ],
    },
    {
      id: 'portal-quick',
      index: '04',
      title: 'دسترسی سریع و پورتال',
      items: [
        { label: 'فهرست کل خدمات', to: '/services' },
        { label: 'هزینه تقریبی پروژه', to: '/pricing' },
        { label: 'نمونه‌های نمایشی (Demo)', to: '/portfolio' },
        { label: 'محصولات (به‌زودی)', to: '/products' },
        { label: 'وب‌اپلیکیشن PWA', to: '/services/pwa-development' },
        { label: 'زیرساخت ابری و DevOps', to: '/services/cloud-devops' },
        { label: 'پورتال مشتری', to: '/portal' },
        ...(user && isAdmin
          ? [{ label: 'پنل ادمین و CMS', to: '/admin' }]
          : []),
      ],
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#0B151F] text-[#F6F8FA]">
      {/* Studio Photography Backdrop Matching Floating Advisor Header */}
      <img
        src={EDX_ASSETS.edxLoungeStudio}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-40 scale-[1.03]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#0B151F]/94 via-[#10212E]/86 to-[#0F5E72]/78"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-l from-transparent via-[#FDCF35]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 end-1/4 h-64 w-[420px] rounded-full bg-[#FDCF35]/[0.08] blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 pt-12 pb-10 sm:px-8 sm:pt-16 sm:pb-12 lg:px-10">
        {/* TOP SPREAD: Brand Conversion + Direct Contact & Social Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 sm:pb-14 border-b border-white/[0.08] items-start">
          {/* Brand Editorial Pitch */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center justify-between gap-4">
              <Link to="/" aria-label="صفحه اصلی EDX" className="inline-flex">
                <EdxLogo size="lg" tone="light" />
              </Link>
              <span
                dir="ltr"
                className="hidden sm:inline-block font-mono text-[11px] tracking-[0.22em] text-[#64748B] uppercase"
              >
                EDX STUDIO
              </span>
            </div>

            <h2 className="text-xl sm:text-3xl font-extrabold text-white leading-[1.4] max-w-2xl">
              آماده‌اید حضور آنلاین کسب‌وکارتان{' '}
              <span className="text-[#FDCF35]">متمایز، سریع و اختصاصی</span> ساخته شود؟
            </h2>

            <p className="text-xs sm:text-sm leading-7 text-[#CBD5E1] max-w-xl">
              طراحی وب‌سایت، فروشگاه اینترنتی، سئو، گوگل ادز و سامانه‌های اختصاصی با مالکیت کامل
              دامنه و کد منبع، قرارداد شفاف تومانی و پشتیبانی مستقیم مهندسی.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
              <EdxPrimaryButton to="/pricing" size="md" pill className="w-full sm:w-auto">
                <RiCalculatorLine className="h-4 w-4 text-[#18212A]" />
                <span>محاسبه هزینه پروژه</span>
                <RiArrowLeftLine className="h-4 w-4" />
              </EdxPrimaryButton>
              <Link
                to="/contact"
                className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-none rounded-ss-[14px] rounded-ee-[14px] border border-white/20 bg-white/[0.06] backdrop-blur-xs px-6 text-sm font-bold text-[#F1F5F9] transition-all duration-200 hover:border-[#FDCF35] hover:bg-white/[0.1] hover:text-[#FDCF35]"
              >
                <span>مشاوره رایگان</span>
                <RiArrowLeftUpLine className="h-4 w-4 text-[#FDCF35]" />
              </Link>
            </div>
          </div>

          {/* Direct Studio Contact & Compact Social Panel */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-none rounded-ss-[28px] rounded-ee-[20px] border border-white/15 bg-[#0C1721]/75 backdrop-blur-md p-5 sm:p-6 space-y-5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]">
              <img
                src={EDX_ASSETS.edxOfficeWallHero}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.16]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0B151F]/88 via-[#10212E]/82 to-[#0F5E72]/72"
              />
              <div className="relative z-10 flex items-center justify-between gap-3 border-b border-white/[0.1] pb-4">
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-[#CBD5E1] mb-1 flex items-center gap-1.5">
                    <RiMailLine className="h-3.5 w-3.5 text-[#FDCF35]" />
                    <span>ایمیل مستقیم تیم مهندسی</span>
                  </div>
                  <a
                    href="mailto:edxwebteam@gmail.com"
                    dir="ltr"
                    className="font-mono text-sm sm:text-[15px] font-bold text-white hover:text-[#FDCF35] transition-colors block truncate"
                  >
                    edxwebteam@gmail.com
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => void handleCopyEmail()}
                  aria-label="کپی نشانی ایمیل"
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-none border border-white/18 bg-white/[0.06] px-3 text-[11px] font-semibold text-[#E2E8F0] transition-colors hover:border-[#FDCF35] hover:text-[#FDCF35] cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <RiCheckLine className="h-3.5 w-3.5 text-[#5EEAD4]" />
                      <span className="text-[#5EEAD4]">کپی شد</span>
                    </>
                  ) : (
                    <>
                      <RiFileCopyLine className="h-3.5 w-3.5" />
                      <span>کپی</span>
                    </>
                  )}
                </button>
              </div>

              <div className="relative z-10 flex items-center gap-2 text-xs text-[#CBD5E1]">
                <RiTimeLine className="h-4 w-4 text-[#5EEAD4] shrink-0" />
                <span>پاسخ‌گویی تیم فنی: شنبه تا چهارشنبه · ۹:۳۰ تا ۱۸</span>
              </div>

              <div className="relative z-10 flex items-center justify-between gap-3 pt-1">
                <span className="text-xs font-semibold text-[#E2E8F0]">شبکه‌های اجتماعی</span>
                <EdxSocialChannels size="sm" tone="dark" />
              </div>
            </div>
          </div>
        </div>

        {/* DESKTOP NAVIGATION DIRECTORY (md+) */}
        <div className="hidden md:grid md:grid-cols-4 gap-8 py-12 border-b border-white/[0.1]">
          {groups.map((group) => (
            <div key={group.id}>
              <div className="flex items-center gap-2 pb-3 mb-4 border-b border-white/[0.1]">
                <span dir="ltr" className="font-mono text-[11px] font-bold text-[#FDCF35]">
                  {group.index}
                </span>
                <h3 className="text-xs font-extrabold text-white">{group.title}</h3>
              </div>
              <ul className="space-y-2.5 text-[13px]">
                {group.items.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="group inline-flex items-center gap-1.5 text-[#CBD5E1] hover:text-[#FDCF35] transition-colors"
                    >
                      <span>{item.label}</span>
                      <RiArrowLeftUpLine className="h-3.5 w-3.5 opacity-0 translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0 text-[#FDCF35]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* MOBILE NAVIGATION DIRECTORY (< md) — Clean Collapsible Studio Drawers + Top Quick Row */}
        <div className="md:hidden py-6 border-b border-white/[0.1] space-y-5">
          {/* 3 Most-Visited Mobile Quick Links */}
          <div className="grid grid-cols-3 gap-2">
            <Link
              to="/pricing"
              className="flex min-h-[42px] items-center justify-center rounded-none rounded-ss-lg border border-white/15 bg-white/[0.05] px-2 text-center text-[11px] font-bold text-[#F1F5F9] hover:border-[#FDCF35] hover:text-[#FDCF35] transition-colors"
            >
              برآورد هزینه
            </Link>
            <Link
              to="/portfolio"
              className="flex min-h-[42px] items-center justify-center rounded-none border border-white/15 bg-white/[0.05] px-2 text-center text-[11px] font-bold text-[#F1F5F9] hover:border-[#FDCF35] hover:text-[#FDCF35] transition-colors"
            >
              نمونه‌کارها
            </Link>
            <Link
              to="/portal"
              className="flex min-h-[42px] items-center justify-center rounded-none rounded-ee-lg border border-white/15 bg-white/[0.05] px-2 text-center text-[11px] font-bold text-[#F1F5F9] hover:border-[#FDCF35] hover:text-[#FDCF35] transition-colors"
            >
              پورتال مشتری
            </Link>
          </div>

          <AccordionPrimitive.Root type="multiple" className="divide-y divide-white/[0.1]">
            {groups.map((group) => (
              <AccordionPrimitive.Item key={group.id} value={group.id} className="py-1">
                <AccordionPrimitive.Header>
                  <AccordionPrimitive.Trigger className="group flex min-h-[48px] w-full items-center justify-between gap-3 py-2 text-start text-[13px] font-bold text-white cursor-pointer">
                    <span className="inline-flex items-center gap-2.5">
                      <span dir="ltr" className="font-mono text-[11px] font-bold text-[#FDCF35]">
                        {group.index}
                      </span>
                      <span>{group.title}</span>
                    </span>
                    <RiArrowDownSLine className="h-4.5 w-4.5 text-[#CBD5E1] transition-transform duration-200 group-data-[state=open]:rotate-180 group-data-[state=open]:text-[#FDCF35]" />
                  </AccordionPrimitive.Trigger>
                </AccordionPrimitive.Header>
                <AccordionPrimitive.Content className="overflow-hidden pb-3 pt-1">
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 ps-6 text-xs">
                    {group.items.map((item) => (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          className="block py-1 text-[#CBD5E1] hover:text-[#FDCF35] transition-colors"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </AccordionPrimitive.Content>
              </AccordionPrimitive.Item>
            ))}
          </AccordionPrimitive.Root>
        </div>

        {/* BOTTOM LEGAL & CRAFT SIGNATURE BAR */}
        <div className="pt-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between text-xs text-[#94A3B8]">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
            <span className="text-[#CBD5E1]">
              © ۱۴۰۵ استودیو طراحی و مهندسی وب EDX — تمامی حقوق محفوظ است.
            </span>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/payment-methods" className="hover:text-[#FDCF35] transition-colors">
                روش‌های پرداخت
              </Link>
              <Link to="/privacy" className="hover:text-[#FDCF35] transition-colors">
                حریم خصوصی
              </Link>
              <Link to="/terms" className="hover:text-[#FDCF35] transition-colors">
                شرایط سرویس‌ها
              </Link>
            </div>
          </div>

          <div
            dir="ltr"
            className="font-mono text-[11px] tracking-[0.16em] text-[#475569] uppercase"
          >
            Engineering · Development · Experience
          </div>
        </div>
      </div>
    </footer>
  );
};
