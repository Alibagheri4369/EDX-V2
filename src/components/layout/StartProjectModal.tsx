import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import {
  RiArrowLeftLine,
  RiCalculatorLine,
  RiChatSmile3Line,
  RiCheckDoubleLine,
  RiCloseLine,
  RiErrorWarningLine,
  RiLoginCircleLine,
  RiMailLine,
  RiSendPlane2Fill,
  RiSparkling2Fill,
  RiTimeLine,
  RiUserAddLine,
} from 'react-icons/ri';
import { db } from '../../lib/firebase';
import { EDX_ASSETS } from '../../lib/assets';
import { EDX_SERVICES } from '../../data/catalog';
import { useApp } from '../../context/AppContext';
import { generateTrackingCode } from '../../utils/pricingEngine';
import { EdxSocialChannels } from '../brand/SocialBrandIcons';
import { EdxDialog, EdxSelect, type EdxSelectGroup } from '../ui/EdxUiKit';

interface StartProjectModalProps {
  open: boolean;
  onClose: () => void;
}

const INPUT_CLASS =
  'w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-[#18212A]/14 bg-white text-xs sm:text-[13px] text-[#18212A] placeholder:text-[#64717D] focus:outline-none focus:border-[#0F5E72] transition-colors';

const START_SERVICE_GROUPS: EdxSelectGroup[] = [
  {
    label: 'طراحی وب و فروشگاهی',
    options: [
      { value: 'custom-websites', label: 'طراحی سایت اختصاصی' },
      { value: 'corporate-websites', label: 'طراحی سایت شرکتی' },
      { value: 'ecommerce', label: 'فروشگاه اینترنتی اختصاصی' },
      { value: 'wordpress-websites', label: 'طراحی سایت وردپرس' },
    ],
  },
  {
    label: 'کسب‌وکارهای تخصصی',
    options: [
      { value: 'medical-websites', label: 'طراحی سایت پزشکی و کلینیک' },
      { value: 'real-estate-websites', label: 'طراحی سایت املاک و ساختمان' },
      { value: 'legal-websites', label: 'طراحی سایت وکالت' },
      { value: 'tourism-websites', label: 'طراحی سایت گردشگری' },
    ],
  },
  {
    label: 'سامانه‌ها، اتوماسیون و رشد',
    options: [
      { value: 'web-applications', label: 'وب‌اپلیکیشن و سامانه' },
      { value: 'crm-development', label: 'طراحی CRM اختصاصی' },
      { value: 'ai-automation', label: 'اتوماسیون و ربات هوشمند' },
      { value: 'seo-visibility', label: 'سئو فنی و گوگل ادز' },
    ],
  },
];

const BEST_TIMES = [
  { id: 'سریع‌ترین', label: 'سریع‌ترین' },
  { id: '۹ الی ۱۳', label: '۹ الی ۱۳' },
  { id: '۱۴ الی ۱۸', label: '۱۴ الی ۱۸' },
] as const;

export const StartProjectModal: React.FC<StartProjectModalProps> = ({ open, onClose }) => {
  const { user, isAdmin } = useApp();
  const [fullName, setFullName] = useState(user?.displayName || '');
  const [businessName, setBusinessName] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('custom-websites');
  const [bestTime, setBestTime] = useState<string>('سریع‌ترین');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentCode, setSentCode] = useState<string | null>(null);

  const portalPath = user ? (isAdmin ? '/app/crm' : '/portal') : '/login';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (fullName.trim().length < 2) {
      setError('لطفاً نام و نام خانوادگی معتبر وارد کنید.');
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      setError('لطفاً ایمیل معتبر خود را جهت ثبت پیگیری وارد کنید.');
      return;
    }
    if (phone.trim().length < 5) {
      setError('لطفاً شماره تماس یا آیدی معتبر وارد کنید.');
      return;
    }

    setSubmitting(true);
    const tracking = generateTrackingCode('STR');
    const cleanEmail = email.trim().toLowerCase();
    const svcTitle = EDX_SERVICES.find((s) => s.slug === service)?.title.fa || service;
    const summaryText = [
      `خدمت انتخابی: ${svcTitle}`,
      `بهترین زمان تماس: ${bestTime}`,
      websiteUrl.trim() ? `وب‌سایت فعلی: ${websiteUrl.trim()}` : '',
    ]
      .filter(Boolean)
      .join(' | ');

    try {
      await addDoc(collection(db, 'leads'), {
        fullName: fullName.trim().slice(0, 120),
        ...(businessName.trim() ? { businessName: businessName.trim().slice(0, 140) } : {}),
        email: cleanEmail,
        phone: phone.trim().slice(0, 40),
        preferredChannel: 'consultation',
        source: 'consultation',
        service,
        message: summaryText.slice(0, 3000),
        status: 'new',
        priority: 'high',
        trackingCode: tracking,
        ...(user ? { ownerUid: user.uid } : {}),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      await addDoc(collection(db, 'contact_messages'), {
        fullName: fullName.trim().slice(0, 120),
        ...(businessName.trim() ? { businessName: businessName.trim().slice(0, 140) } : {}),
        email: cleanEmail,
        phone: phone.trim().slice(0, 40),
        service,
        subject: `درخواست شروع پروژه (${bestTime})`,
        message: summaryText.slice(0, 3000),
        privacyConsent: true,
        status: 'new',
        createdAt: serverTimestamp(),
      });

      setSentCode(tracking);
      setBusinessName('');
      setWebsiteUrl('');
    } catch {
      setError('ثبت درخواست با خطا مواجه شد. لطفاً از صفحه تماس یا ایمیل اقدام کنید.');
    } finally {
      setSubmitting(false);
    }
  };

  const onboardingSteps = [
    {
      title: 'ثبت‌نام کنید',
      desc: 'ساخت حساب کاربری در EDX برای مدیریت آسان سرویس‌ها، سفارش‌ها و پیگیری مراحل اجرا',
      to: '/login',
      Icon: RiUserAddLine,
    },
    {
      title: 'وارد پورتال شوید',
      desc: 'دسترسی یکجا به وضعیت پیشرفت پروژه، فاکتورها، فایل‌های تحویلی و درخواست‌ها',
      to: portalPath,
      Icon: RiLoginCircleLine,
    },
    {
      title: 'هزینه تقریبی را بسنجید',
      desc: 'تنظیم صفحات، زبان‌ها و ماژول‌ها با برآورد شفاف بازه سرمایه‌گذاری به تومان',
      to: '/pricing',
      Icon: RiCalculatorLine,
    },
    {
      title: 'مشاوره و گفت‌وگو بگیرید',
      desc: 'رزرو زمان گفت‌وگوی کوتاه یا ثبت شرح نیاز برای راهنمایی دقیق پیش از شروع',
      to: '/contact',
      Icon: RiChatSmile3Line,
    },
  ];

  return (
    <EdxDialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
      title="شروع همکاری و دریافت مشاوره رایگان EDX"
      maxWidthClass="max-w-[1040px]"
    >
      <div className="relative">
        {/* Top Corner Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن پنجره شروع"
          className="absolute top-3.5 end-3.5 z-20 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#EF4444]/90 hover:bg-[#DC2626] text-white shadow-sm transition-colors cursor-pointer"
        >
          <RiCloseLine className="h-5 w-5" />
        </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Right Column (RTL Start): 4 Onboarding Journey Cards */}
              <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-center space-y-5 bg-white border-b lg:border-b-0 lg:border-e border-[#18212A]/10">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#0F5E72]">
                    <RiSparkling2Fill className="h-3.5 w-3.5" />
                    <span>مسیر شروع سریع در EDX</span>
                  </div>
                  <h2 className="text-lg font-extrabold text-[#18212A]">
                    چطور پروژه خود را آغاز کنیم؟
                  </h2>
                </div>

                <div className="space-y-3">
                  {onboardingSteps.map((step) => {
                    const StepIcon = step.Icon;
                    return (
                      <Link
                        key={step.title}
                        to={step.to}
                        onClick={onClose}
                        className="group flex items-start gap-3.5 rounded-2xl border border-[#18212A]/[0.08] bg-[#F6F8FA]/80 p-3.5 hover:border-[#0F5E72]/45 hover:bg-[#ECF5F8] hover:shadow-xs transition-all"
                      >
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#18212A]/10 text-[#0F5E72] group-hover:bg-[#0F5E72] group-hover:border-[#0F5E72] group-hover:text-white transition-all shrink-0">
                          <StepIcon className="h-5 w-5" />
                        </span>
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex items-center gap-1.5 text-sm font-extrabold text-[#18212A] group-hover:text-[#0F5E72] transition-colors">
                            <span>{step.title}</span>
                            <RiArrowLeftLine className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                          </div>
                          <p className="text-[11.5px] leading-5 text-[#43505C]">{step.desc}</p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Left Column (RTL End): Framed Consultation Form + Studio Visual & Verified Channels */}
              <div className="lg:col-span-8 p-5 sm:p-8 bg-gradient-to-br from-[#FFFFFF] via-[#F5F9FB] to-[#E8F1F5]/75">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch h-full">
                  {/* Consultation Request Form */}
                  <div className="md:col-span-7 flex flex-col justify-center space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-xl font-extrabold text-[#18212A]">
                        مشاوره دریافت کنید
                      </h3>
                      <span className="inline-flex items-center rounded-full border border-[#0F5E72]/25 bg-white px-3 py-0.5 text-[11px] font-extrabold text-[#0F5E72] shadow-2xs">
                        رایگان
                      </span>
                    </div>
                    <p className="text-xs text-[#43505C] leading-6">
                      مشخصات پروژه یا ایده خود را ثبت کنید تا کارشناسان EDX مناسب‌ترین مسیر و حدود هزینه را بررسی کنند.
                    </p>

                    {sentCode ? (
                      <div className="rounded-2xl border border-[#0F5E72]/30 bg-white p-6 text-center space-y-3 shadow-xs">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#0F5E72]/12 text-[#0F5E72] mx-auto">
                          <RiCheckDoubleLine className="h-6 w-6" />
                        </span>
                        <h4 className="text-base font-extrabold text-[#18212A]">
                          درخواست مشاوره شما ثبت شد
                        </h4>
                        <div dir="ltr" className="font-mono text-xs font-bold text-[#0F5E72]">
                          {sentCode}
                        </div>
                        <p className="text-xs text-[#43505C] leading-6">
                          تیم EDX اطلاعات را بررسی کرده و در بازه انتخابی‌تان ({bestTime}) پاسخ می‌دهد.
                        </p>
                        <button
                          type="button"
                          onClick={() => setSentCode(null)}
                          className="min-h-[40px] px-5 rounded-full border border-[#18212A]/15 bg-[#F6F8FA] text-xs font-bold text-[#18212A] hover:border-[#0F5E72] cursor-pointer"
                        >
                          ثبت درخواست جدید
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-3">
                        {error && (
                          <div className="p-2.5 rounded-xl border border-red-300 bg-red-50 text-red-700 text-xs flex items-center gap-2">
                            <RiErrorWarningLine className="h-4 w-4 shrink-0" />
                            <span>{error}</span>
                          </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <input
                            type="text"
                            required
                            minLength={2}
                            placeholder="نام کامل *"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className={INPUT_CLASS}
                          />
                          <input
                            type="text"
                            placeholder="نام برند / شرکت"
                            value={businessName}
                            onChange={(e) => setBusinessName(e.target.value)}
                            className={INPUT_CLASS}
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <input
                            type="email"
                            required
                            dir="ltr"
                            placeholder="ایمیل *"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className={INPUT_CLASS}
                          />
                          <input
                            type="text"
                            required
                            dir="ltr"
                            placeholder="شماره همراه / تلگرام *"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className={INPUT_CLASS}
                          />
                        </div>

                        <input
                          type="text"
                          dir="ltr"
                          placeholder="آدرس سایت فعلی (در صورت وجود)"
                          value={websiteUrl}
                          onChange={(e) => setWebsiteUrl(e.target.value)}
                          className={INPUT_CLASS}
                        />

                        <EdxSelect
                          value={service}
                          onValueChange={setService}
                          ariaLabel="انتخاب خدمات مورد نیاز"
                          groups={START_SERVICE_GROUPS}
                          triggerClassName="min-h-[42px] bg-white text-xs sm:text-[13px]"
                        />

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <span className="text-xs font-bold text-[#18212A]">
                            بهترین زمان دریافت تماس:
                          </span>
                          <div className="flex items-center gap-2">
                            {BEST_TIMES.map((t) => {
                              const active = bestTime === t.id;
                              return (
                                <button
                                  key={t.id}
                                  type="button"
                                  onClick={() => setBestTime(t.id)}
                                  className={`px-3 py-1 rounded-full text-[11px] font-bold border transition-colors cursor-pointer ${
                                    active
                                      ? 'bg-[#0F5E72] border-[#0F5E72] text-white'
                                      : 'bg-white border-[#18212A]/14 text-[#43505C] hover:border-[#0F5E72]'
                                  }`}
                                >
                                  {t.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <button
                          type="submit"
                          disabled={submitting}
                          className="w-full min-h-[46px] mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-[#FFD43B] via-[#F2B200] to-[#E6A200] text-[#18212A] font-extrabold text-sm shadow-sm hover:brightness-105 disabled:opacity-55 transition-all cursor-pointer"
                        >
                          <RiSendPlane2Fill className="h-4 w-4 rotate-180" />
                          <span>{submitting ? 'در حال ثبت...' : 'درخواست مشاوره رایگان'}</span>
                        </button>
                      </form>
                    )}
                  </div>

                  {/* Studio Visual Card + Verified Direct Info */}
                  <div className="md:col-span-5 flex flex-col justify-between gap-4">
                    <div className="rounded-2xl border border-[#18212A]/10 bg-white p-3 shadow-xs">
                      <div className="aspect-[16/10] overflow-hidden rounded-xl bg-[#141A20]">
                        <img
                          src={EDX_ASSETS.edxBrandPostcard}
                          alt="کارت هویت و خدمات تیم طراحی سایت EDX"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>

                    <div className="rounded-2xl border border-[#18212A]/10 bg-white p-4 space-y-3 shadow-xs text-xs">
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#18212A]/[0.07]">
                        <span className="text-[#64717D] font-semibold flex items-center gap-1.5">
                          <RiTimeLine className="h-3.5 w-3.5 text-[#0F5E72]" />
                          <span>پاسخ‌گویی:</span>
                        </span>
                        <span className="font-bold text-[#18212A]">شنبه تا چهارشنبه ۹:۳۰–۱۸</span>
                      </div>

                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#18212A]/[0.07]">
                        <span className="text-[#64717D] font-semibold flex items-center gap-1.5">
                          <RiMailLine className="h-3.5 w-3.5 text-[#0F5E72]" />
                          <span>ایمیل:</span>
                        </span>
                        <a
                          href="mailto:edxwebteam@gmail.com"
                          dir="ltr"
                          className="font-mono font-bold text-[#18212A] hover:text-[#0F5E72] transition-colors truncate"
                        >
                          edxwebteam@gmail.com
                        </a>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-0.5">
                        <span className="text-[#43505C] font-semibold">شبکه اجتماعی:</span>
                        <EdxSocialChannels size="sm" />
                      </div>
                    </div>
                  </div>
            </div>
          </div>
        </div>
      </div>
    </EdxDialog>
  );
};
