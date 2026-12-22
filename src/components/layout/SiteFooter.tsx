import React from 'react';
import { Link } from 'react-router-dom';
import { RiArrowLeftLine, RiCalculatorLine } from 'react-icons/ri';
import { EdxLogo } from '../brand/EdxLogo';
import { OFFICIAL_SOCIAL_CHANNELS } from '../brand/SocialBrandIcons';
import { EdxGlassButton, EdxPrimaryButton } from '../ui/EdxButtons';
import { SectionBackdrop } from '../ui/SectionBackdrop';
import { useApp } from '../../context/AppContext';
import { EDX_ASSETS } from '../../lib/assets';

export const SiteFooter: React.FC = () => {
  const { isAdmin, user } = useApp();

  return (
    <footer className="relative overflow-hidden bg-[#F2ECE1] text-[#2D2824] border-t border-[#2D2824]/12">
      <SectionBackdrop
        src={EDX_ASSETS.sectionBackdropLight}
        tone="stone"
        imageOpacityClass="opacity-[0.18]"
        withDots={false}
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 pt-12 pb-14 sm:px-8 sm:pt-14 sm:pb-16 lg:px-10">
        {/* Elevated Modern Conversion Showcase Card at Footer Top */}
        <div className="rounded-3xl border border-[#2D2824]/12 bg-white/90 backdrop-blur-md p-6 sm:p-9 shadow-[0_20px_50px_-24px_rgba(45,40,36,0.16)] flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12 sm:mb-14">
          <div className="space-y-3 max-w-xl">
            <EdxLogo size="md" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#2D2824] leading-snug">
              آماده‌اید کسب‌وکارتان با یک زیرساخت حرفه‌ای دیده شود؟
            </h2>
            <p className="text-xs sm:text-sm leading-7 text-[#534B44]">
              از سایت تخصصی مشاغل و فروشگاه اینترنتی تا سئو، گوگل ادز، پنل CRM و اتوماسیون امن سمت
              سرور — با مالکیت کامل دامنه، کد منبع و برآورد شفاف تومانی.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <EdxPrimaryButton to="/pricing" size="md" pill>
              <RiCalculatorLine className="h-4 w-4 text-[#2D2824]" />
              <span>محاسبه هزینه تقریبی پروژه</span>
              <RiArrowLeftLine className="h-4 w-4" />
            </EdxPrimaryButton>
            <EdxGlassButton to="/contact" size="md" pill>
              <span>مشاوره رایگان</span>
            </EdxGlassButton>
          </div>
        </div>

        {/* Clean 4-Column Studio Directory */}
        <div className="grid grid-cols-2 gap-8 pb-12 md:grid-cols-4 border-b border-[#2D2824]/12">
          <div>
            <h3 className="text-xs font-extrabold text-[#B57D00] pb-2 mb-4 border-b border-[#FFC400]/45">
              طراحی سایت مشاغل
            </h3>
            <ul className="space-y-2.5 text-[13px] text-[#534B44]">
              <li><Link to="/services/corporate-websites" className="hover:text-[#2D2824] transition-colors">طراحی سایت شرکتی</Link></li>
              <li><Link to="/services/ecommerce" className="hover:text-[#2D2824] transition-colors">طراحی سایت فروشگاهی</Link></li>
              <li><Link to="/services/custom-websites" className="hover:text-[#2D2824] transition-colors">طراحی سایت اختصاصی</Link></li>
              <li><Link to="/services/personal-websites" className="hover:text-[#2D2824] transition-colors">طراحی سایت شخصی</Link></li>
              <li><Link to="/services/medical-websites" className="hover:text-[#2D2824] transition-colors">طراحی سایت پزشکی</Link></li>
              <li><Link to="/services/legal-websites" className="hover:text-[#2D2824] transition-colors">طراحی سایت وکالت</Link></li>
              <li><Link to="/services/tourism-websites" className="hover:text-[#2D2824] transition-colors">طراحی سایت گردشگری</Link></li>
              <li><Link to="/services/construction-websites" className="hover:text-[#2D2824] transition-colors">طراحی سایت ساختمانی</Link></li>
              <li><Link to="/services/real-estate-websites" className="hover:text-[#2D2824] transition-colors">طراحی سایت املاک</Link></li>
              <li><Link to="/services/wordpress-websites" className="hover:text-[#2D2824] transition-colors">طراحی سایت وردپرس</Link></li>
              <li><Link to="/services/wordpress-support" className="hover:text-[#2D2824] transition-colors">پشتیبانی سایت وردپرس</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold text-[#B57D00] pb-2 mb-4 border-b border-[#FFC400]/45">
              رشد، سئو و گوگل ادز
            </h3>
            <ul className="space-y-2.5 text-[13px] text-[#534B44] mb-8">
              <li><Link to="/services/seo-visibility" className="hover:text-[#2D2824] transition-colors">سئو فنی و جذب مشتری</Link></li>
              <li><Link to="/services/seo-consulting" className="hover:text-[#2D2824] transition-colors">مشاوره سئو و محتوا</Link></li>
              <li><Link to="/services/google-ads" className="hover:text-[#2D2824] transition-colors">مدیریت گوگل ادز</Link></li>
              <li><Link to="/services/branding-design" className="hover:text-[#2D2824] transition-colors">هویت بصری و UI/UX</Link></li>
            </ul>

            <h3 className="text-xs font-extrabold text-[#B57D00] pb-2 mb-4 border-b border-[#FFC400]/45">
              سامانه و اتوماسیون
            </h3>
            <ul className="space-y-2.5 text-[13px] text-[#534B44]">
              <li><Link to="/services/web-applications" className="hover:text-[#2D2824] transition-colors">وب‌اپلیکیشن و SaaS</Link></li>
              <li><Link to="/services/crm-development" className="hover:text-[#2D2824] transition-colors">طراحی CRM اختصاصی</Link></li>
              <li><Link to="/services/cms-development" className="hover:text-[#2D2824] transition-colors">پنل مدیریت محتوا (CMS)</Link></li>
              <li><Link to="/services/ai-automation" className="hover:text-[#2D2824] transition-colors">اتوماسیون n8n و ربات</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold text-[#B57D00] pb-2 mb-4 border-b border-[#FFC400]/45">
              اطلاعات و قراردادها
            </h3>
            <ul className="space-y-2.5 text-[13px] text-[#534B44]">
              <li><Link to="/academy" className="hover:text-[#2D2824] transition-colors">آکادمی و یادگیری</Link></li>
              <li><Link to="/contact" className="hover:text-[#2D2824] transition-colors">تماس با ما و رزرو جلسه</Link></li>
              <li><Link to="/about" className="hover:text-[#2D2824] transition-colors">درباره تیم مهندسی EDX</Link></li>
              <li><Link to="/payment-methods" className="hover:text-[#2D2824] transition-colors">روش‌های پرداخت</Link></li>
              <li><Link to="/privacy" className="hover:text-[#2D2824] transition-colors">حفظ حریم خصوصی</Link></li>
              <li><Link to="/terms" className="hover:text-[#2D2824] transition-colors">شرایط و ضوابط سرویس‌ها</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold text-[#B57D00] pb-2 mb-4 border-b border-[#FFC400]/45">
              دسترسی سریع و پورتال
            </h3>
            <ul className="space-y-2.5 text-[13px] text-[#534B44]">
              <li><Link to="/services" className="hover:text-[#2D2824] transition-colors">فهرست کل خدمات</Link></li>
              <li><Link to="/pricing" className="hover:text-[#2D2824] transition-colors">هزینه تقریبی پروژه</Link></li>
              <li><Link to="/portfolio" className="hover:text-[#2D2824] transition-colors">نمونه‌های نمایشی (Demo)</Link></li>
              <li><Link to="/products" className="hover:text-[#2D2824] transition-colors">محصولات (به‌زودی)</Link></li>
              <li><Link to="/services/pwa-development" className="hover:text-[#2D2824] transition-colors">وب‌اپلیکیشن PWA</Link></li>
              <li><Link to="/services/cloud-devops" className="hover:text-[#2D2824] transition-colors">زیرساخت ابری و DevOps</Link></li>
              <li><Link to="/portal" className="hover:text-[#2D2824] transition-colors">پورتال مشتری</Link></li>
              {user && isAdmin && (
                <li><Link to="/admin" className="hover:text-[#2D2824] transition-colors">پنل ادمین و CMS</Link></li>
              )}
            </ul>
          </div>
        </div>

        {/* Dedicated Footer Social Channels + Legal Bar */}
        <div className="pt-7 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-extrabold text-[#2D2824]">شبکه‌های اجتماعی رسمی EDX:</span>
            <div className="flex items-center gap-2.5">
              {OFFICIAL_SOCIAL_CHANNELS.map(({ id, label, title, href, GlyphIcon }) => (
                <a
                  key={id}
                  href={href}
                  target={id === 'email' ? undefined : '_blank'}
                  rel={id === 'email' ? undefined : 'noopener noreferrer'}
                  aria-label={label}
                  title={title}
                  className="group inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#352F29] to-[#231D18] text-[#FAF8F4] shadow-[0_8px_18px_-8px_rgba(45,40,36,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#FFD633] hover:to-[#F2AE00] hover:text-[#2D2824] hover:shadow-[0_12px_24px_-8px_rgba(242,174,0,0.45)] overflow-hidden"
                >
                  <GlyphIcon className="h-[22px] w-[22px] transition-transform duration-200 group-hover:scale-110" />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5 text-xs text-[#766D64]">
            <span>
              © {new Date().getFullYear()} استودیو دیجیتال EDX — تمامی برآوردهای آنلاین تقریبی و به تومان هستند.
            </span>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/payment-methods" className="hover:text-[#2D2824] transition-colors">روش‌های پرداخت</Link>
              <Link to="/privacy" className="hover:text-[#2D2824] transition-colors">حریم خصوصی</Link>
              <Link to="/terms" className="hover:text-[#2D2824] transition-colors">شرایط سرویس‌ها</Link>
              <span dir="ltr" className="font-mono text-[#766D64]">
                Engineering · Development · Experience
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
