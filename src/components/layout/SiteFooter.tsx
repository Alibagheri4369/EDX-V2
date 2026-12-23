import React from 'react';
import { Link } from 'react-router-dom';
import { RiArrowLeftLine, RiCalculatorLine } from 'react-icons/ri';
import { EdxLogo } from '../brand/EdxLogo';
import { EdxSocialChannels } from '../brand/SocialBrandIcons';
import { EdxGlassButton, EdxPrimaryButton } from '../ui/EdxButtons';
import { SectionBackdrop } from '../ui/SectionBackdrop';
import { useApp } from '../../context/AppContext';
import { EDX_ASSETS } from '../../lib/assets';

export const SiteFooter: React.FC = () => {
  const { isAdmin, user } = useApp();

  return (
    <footer className="relative overflow-hidden bg-[#ECF1F5] text-[#18212A] border-t border-[#18212A]/12">
      <SectionBackdrop
        src={EDX_ASSETS.sectionBackdropLight}
        tone="sky"
        imageOpacityClass="opacity-[0.16]"
        withDots={false}
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 pt-12 pb-14 sm:px-8 sm:pt-14 sm:pb-16 lg:px-10">
        {/* Elevated Modern Conversion Showcase Card at Footer Top */}
        <div className="rounded-3xl border border-[#18212A]/12 bg-white/92 backdrop-blur-md p-6 sm:p-9 shadow-[0_20px_50px_-24px_rgba(24,33,42,0.14)] flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12 sm:mb-14">
          <div className="space-y-3 max-w-xl">
            <EdxLogo size="md" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#18212A] leading-snug">
              آماده‌اید کسب‌وکارتان با یک زیرساخت حرفه‌ای دیده شود؟
            </h2>
            <p className="text-xs sm:text-sm leading-7 text-[#43505C]">
              از وب‌سایت تخصصی مشاغل و فروشگاه اینترنتی تا سئو، گوگل ادز، پنل CRM و اتوماسیون
              هوشمند — با مالکیت کامل دامنه، کد منبع و برآورد شفاف تومانی.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <EdxPrimaryButton to="/pricing" size="md" pill>
              <RiCalculatorLine className="h-4 w-4 text-[#18212A]" />
              <span>محاسبه هزینه تقریبی پروژه</span>
              <RiArrowLeftLine className="h-4 w-4" />
            </EdxPrimaryButton>
            <EdxGlassButton to="/contact" size="md" pill>
              <span>مشاوره رایگان</span>
            </EdxGlassButton>
          </div>
        </div>

        {/* Clean 4-Column Studio Directory */}
        <div className="grid grid-cols-2 gap-8 pb-12 md:grid-cols-4 border-b border-[#18212A]/12">
          <div>
            <h3 className="text-xs font-extrabold text-[#0F5E72] pb-2 mb-4 border-b border-[#0F5E72]/30">
              طراحی سایت مشاغل
            </h3>
            <ul className="space-y-2.5 text-[13px] text-[#43505C]">
              <li><Link to="/services/corporate-websites" className="hover:text-[#0F5E72] transition-colors">طراحی سایت شرکتی</Link></li>
              <li><Link to="/services/ecommerce" className="hover:text-[#0F5E72] transition-colors">طراحی سایت فروشگاهی</Link></li>
              <li><Link to="/services/custom-websites" className="hover:text-[#0F5E72] transition-colors">طراحی سایت اختصاصی</Link></li>
              <li><Link to="/services/personal-websites" className="hover:text-[#0F5E72] transition-colors">طراحی سایت شخصی</Link></li>
              <li><Link to="/services/medical-websites" className="hover:text-[#0F5E72] transition-colors">طراحی سایت پزشکی</Link></li>
              <li><Link to="/services/legal-websites" className="hover:text-[#0F5E72] transition-colors">طراحی سایت وکالت</Link></li>
              <li><Link to="/services/tourism-websites" className="hover:text-[#0F5E72] transition-colors">طراحی سایت گردشگری</Link></li>
              <li><Link to="/services/construction-websites" className="hover:text-[#0F5E72] transition-colors">طراحی سایت ساختمانی</Link></li>
              <li><Link to="/services/real-estate-websites" className="hover:text-[#0F5E72] transition-colors">طراحی سایت املاک</Link></li>
              <li><Link to="/services/wordpress-websites" className="hover:text-[#0F5E72] transition-colors">طراحی سایت وردپرس</Link></li>
              <li><Link to="/services/wordpress-support" className="hover:text-[#0F5E72] transition-colors">پشتیبانی سایت وردپرس</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold text-[#0F5E72] pb-2 mb-4 border-b border-[#0F5E72]/30">
              رشد، سئو و گوگل ادز
            </h3>
            <ul className="space-y-2.5 text-[13px] text-[#43505C] mb-8">
              <li><Link to="/services/seo-visibility" className="hover:text-[#0F5E72] transition-colors">سئو فنی و جذب مشتری</Link></li>
              <li><Link to="/services/seo-consulting" className="hover:text-[#0F5E72] transition-colors">مشاوره سئو و محتوا</Link></li>
              <li><Link to="/services/google-ads" className="hover:text-[#0F5E72] transition-colors">مدیریت گوگل ادز</Link></li>
              <li><Link to="/services/branding-design" className="hover:text-[#0F5E72] transition-colors">هویت بصری و UI/UX</Link></li>
            </ul>

            <h3 className="text-xs font-extrabold text-[#0F5E72] pb-2 mb-4 border-b border-[#0F5E72]/30">
              سامانه و اتوماسیون
            </h3>
            <ul className="space-y-2.5 text-[13px] text-[#43505C]">
              <li><Link to="/services/web-applications" className="hover:text-[#0F5E72] transition-colors">وب‌اپلیکیشن و SaaS</Link></li>
              <li><Link to="/services/crm-development" className="hover:text-[#0F5E72] transition-colors">طراحی CRM اختصاصی</Link></li>
              <li><Link to="/services/cms-development" className="hover:text-[#0F5E72] transition-colors">پنل مدیریت محتوا (CMS)</Link></li>
              <li><Link to="/services/ai-automation" className="hover:text-[#0F5E72] transition-colors">اتوماسیون n8n و ربات</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold text-[#0F5E72] pb-2 mb-4 border-b border-[#0F5E72]/30">
              اطلاعات و قراردادها
            </h3>
            <ul className="space-y-2.5 text-[13px] text-[#43505C]">
              <li><Link to="/academy" className="hover:text-[#0F5E72] transition-colors">آکادمی و یادگیری</Link></li>
              <li><Link to="/contact" className="hover:text-[#0F5E72] transition-colors">تماس با ما و رزرو جلسه</Link></li>
              <li><Link to="/about" className="hover:text-[#0F5E72] transition-colors">درباره تیم مهندسی EDX</Link></li>
              <li><Link to="/payment-methods" className="hover:text-[#0F5E72] transition-colors">روش‌های پرداخت</Link></li>
              <li><Link to="/privacy" className="hover:text-[#0F5E72] transition-colors">حفظ حریم خصوصی</Link></li>
              <li><Link to="/terms" className="hover:text-[#0F5E72] transition-colors">شرایط و ضوابط سرویس‌ها</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold text-[#0F5E72] pb-2 mb-4 border-b border-[#0F5E72]/30">
              دسترسی سریع و پورتال
            </h3>
            <ul className="space-y-2.5 text-[13px] text-[#43505C]">
              <li><Link to="/services" className="hover:text-[#0F5E72] transition-colors">فهرست کل خدمات</Link></li>
              <li><Link to="/pricing" className="hover:text-[#0F5E72] transition-colors">هزینه تقریبی پروژه</Link></li>
              <li><Link to="/portfolio" className="hover:text-[#0F5E72] transition-colors">نمونه‌های نمایشی (Demo)</Link></li>
              <li><Link to="/products" className="hover:text-[#0F5E72] transition-colors">محصولات (به‌زودی)</Link></li>
              <li><Link to="/services/pwa-development" className="hover:text-[#0F5E72] transition-colors">وب‌اپلیکیشن PWA</Link></li>
              <li><Link to="/services/cloud-devops" className="hover:text-[#0F5E72] transition-colors">زیرساخت ابری و DevOps</Link></li>
              <li><Link to="/portal" className="hover:text-[#0F5E72] transition-colors">پورتال مشتری</Link></li>
              {user && isAdmin && (
                <li><Link to="/admin" className="hover:text-[#0F5E72] transition-colors">پنل ادمین و CMS</Link></li>
              )}
            </ul>
          </div>
        </div>

        {/* Dedicated Footer Social Channels + Legal Bar */}
        <div className="pt-7 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3.5">
            <span className="text-xs font-extrabold text-[#12202B]">شبکه‌های اجتماعی رسمی EDX:</span>
            <EdxSocialChannels size="md" />
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5 text-xs text-[#64717D]">
            <span>
              © ۱۴۰۵ استودیو طراحی و مهندسی وب EDX — تمامی حقوق محفوظ است.
            </span>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/payment-methods" className="hover:text-[#0F5E72] transition-colors">روش‌های پرداخت</Link>
              <Link to="/privacy" className="hover:text-[#0F5E72] transition-colors">حریم خصوصی</Link>
              <Link to="/terms" className="hover:text-[#0F5E72] transition-colors">شرایط سرویس‌ها</Link>
              <span dir="ltr" className="font-mono text-[#64717D]">
                Engineering · Development · Experience
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
