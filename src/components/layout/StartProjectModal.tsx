import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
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
import { OFFICIAL_SOCIAL_CHANNELS } from '../brand/SocialBrandIcons';

interface StartProjectModalProps {
  open: boolean;
  onClose: () => void;
}

const INPUT_CLASS =
  'w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-[#2D2824]/14 bg-white text-xs sm:text-[13px] text-[#2D2824] placeholder:text-[#766D64] focus:outline-none focus:border-[#B57D00] transition-colors';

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

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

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
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] bg-[#1F1914]/55 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="شروع همکاری و دریافت مشاوره رایگان EDX"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[1040px] my-auto rounded-3xl border border-[#2D2824]/14 bg-white shadow-[0_32px_90px_-24px_rgba(31,25,20,0.42)] overflow-hidden"
          >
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
              <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-center space-y-5 bg-white border-b lg:border-b-0 lg:border-e border-[#2D2824]/10">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#B57D00]">
                    <RiSparkling2Fill className="h-3.5 w-3.5" />
                    <span>مسیر شروع سریع در EDX</span>
                  </div>
                  <h2 className="text-lg font-extrabold text-[#2D2824]">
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
                        className="group flex items-start gap-3.5 rounded-2xl border border-[#2D2824]/[0.08] bg-[#FAF8F4]/75 p-3.5 hover:border-[#FFC400]/75 hover:bg-[#FFFDF7] hover:shadow-xs transition-all"
                      >
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#2D2824]/10 text-[#2D2824] group-hover:bg-gradient-to-br group-hover:from-[#FFD633] group-hover:to-[#F5B000] group-hover:border-[#E0A100]/40 transition-all shrink-0">
                          <StepIcon className="h-5 w-5 text-[#B57D00] group-hover:text-[#2D2824]" />
                        </span>
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex items-center gap-1.5 text-sm font-extrabold text-[#2D2824] group-hover:text-[#B57D00] transition-colors">
                            <span>{step.title}</span>
                            <RiArrowLeftLine className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                          </div>
                          <p className="text-[11.5px] leading-5 text-[#534B44]">{step.desc}</p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Left Column (RTL End): Framed Consultation Form + Studio Visual & Verified Channels */}
              <div className="lg:col-span-8 p-5 sm:p-8 bg-gradient-to-br from-[#FFFDF7] via-[#FAF6EC] to-[#F7EED7]/70">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch h-full">
                  {/* Consultation Request Form */}
                  <div className="md:col-span-7 flex flex-col justify-center space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-xl font-extrabold text-[#2D2824]">
                        مشاوره دریافت کنید
                      </h3>
                      <span className="inline-flex items-center rounded-full border border-[#B57D00]/30 bg-white px-3 py-0.5 text-[11px] font-extrabold text-[#B57D00] shadow-2xs">
                        رایگان
                      </span>
                    </div>
                    <p className="text-xs text-[#534B44] leading-6">
                      مشخصات پروژه یا ایده خود را ثبت کنید تا کارشناسان EDX مناسب‌ترین مسیر و حدود هزینه را بررسی کنند.
                    </p>

                    {sentCode ? (
                      <div className="rounded-2xl border border-[#B57D00]/30 bg-white p-6 text-center space-y-3 shadow-xs">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FFC400]/22 text-[#B57D00] mx-auto">
                          <RiCheckDoubleLine className="h-6 w-6" />
                        </span>
                        <h4 className="text-base font-extrabold text-[#2D2824]">
                          درخواست مشاوره شما ثبت شد
                        </h4>
                        <div dir="ltr" className="font-mono text-xs font-bold text-[#B57D00]">
                          {sentCode}
                        </div>
                        <p className="text-xs text-[#534B44] leading-6">
                          تیم EDX اطلاعات را بررسی کرده و در بازه انتخابی‌تان ({bestTime}) پاسخ می‌دهد.
                        </p>
                        <button
                          type="button"
                          onClick={() => setSentCode(null)}
                          className="min-h-[40px] px-5 rounded-full border border-[#2D2824]/15 bg-[#FAF8F4] text-xs font-bold text-[#2D2824] hover:border-[#B57D00] cursor-pointer"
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

                        <select
                          value={service}
                          onChange={(e) => setService(e.target.value)}
                          aria-label="انتخاب خدمات مورد نیاز"
                          className={INPUT_CLASS}
                        >
                          <option value="custom-websites">طراحی سایت اختصاصی</option>
                          <option value="corporate-websites">طراحی سایت شرکتی</option>
                          <option value="ecommerce">فروشگاه اینترنتی</option>
                          <option value="medical-websites">طراحی سایت پزشکی و کلینیک</option>
                          <option value="real-estate-websites">طراحی سایت املاک و ساختمان</option>
                          <option value="legal-websites">طراحی سایت وکالت</option>
                          <option value="tourism-websites">طراحی سایت گردشگری</option>
                          <option value="wordpress-websites">طراحی سایت وردپرس</option>
                          <option value="web-applications">وب‌اپلیکیشن و سامانه</option>
                          <option value="crm-development">طراحی CRM اختصاصی</option>
                          <option value="ai-automation">اتوماسیون و ربات هوشمند</option>
                          <option value="seo-visibility">سئو فنی و گوگل ادز</option>
                        </select>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <span className="text-xs font-bold text-[#2D2824]">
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
                                      ? 'bg-[#36302B] border-[#36302B] text-[#FFD633]'
                                      : 'bg-white border-[#2D2824]/14 text-[#534B44] hover:border-[#B57D00]'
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
                          className="w-full min-h-[46px] mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-[#FFD633] via-[#FFC400] to-[#F2AE00] text-[#2D2824] font-extrabold text-sm shadow-sm hover:brightness-105 disabled:opacity-55 transition-all cursor-pointer"
                        >
                          <RiSendPlane2Fill className="h-4 w-4 rotate-180" />
                          <span>{submitting ? 'در حال ثبت...' : 'درخواست مشاوره رایگان'}</span>
                        </button>
                      </form>
                    )}
                  </div>

                  {/* Studio Visual Card + Verified Direct Info */}
                  <div className="md:col-span-5 flex flex-col justify-between gap-4">
                    <div className="rounded-2xl border border-[#2D2824]/10 bg-white p-3 shadow-xs">
                      <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#F4EFE6]">
                        <img
                          src={EDX_ASSETS.teamStudio}
                          alt="تیم مهندسی و مشاوره استودیو EDX"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>

                    <div className="rounded-2xl border border-[#2D2824]/10 bg-white p-4 space-y-3 shadow-xs text-xs">
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#2D2824]/[0.07]">
                        <span className="text-[#766D64] font-semibold flex items-center gap-1.5">
                          <RiTimeLine className="h-3.5 w-3.5 text-[#B57D00]" />
                          <span>پاسخ‌گویی:</span>
                        </span>
                        <span className="font-bold text-[#2D2824]">شنبه تا چهارشنبه ۹:۳۰–۱۸</span>
                      </div>

                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#2D2824]/[0.07]">
                        <span className="text-[#766D64] font-semibold flex items-center gap-1.5">
                          <RiMailLine className="h-3.5 w-3.5 text-[#B57D00]" />
                          <span>ایمیل:</span>
                        </span>
                        <a
                          href="mailto:edxwebteam@gmail.com"
                          dir="ltr"
                          className="font-mono font-bold text-[#2D2824] hover:text-[#B57D00] transition-colors truncate"
                        >
                          edxwebteam@gmail.com
                        </a>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-0.5">
                        <span className="text-[#766D64] font-semibold">شبکه اجتماعی:</span>
                        <div className="flex items-center gap-1.5">
                          {OFFICIAL_SOCIAL_CHANNELS.map(({ id, label, title, href, hoverRing, Icon }) => (
                            <a
                              key={id}
                              href={href}
                              target={id === 'email' ? undefined : '_blank'}
                              rel={id === 'email' ? undefined : 'noopener noreferrer'}
                              aria-label={label}
                              title={title}
                              className={`inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#2D2824]/12 bg-[#FAF8F4] transition-transform hover:-translate-y-0.5 ${hoverRing}`}
                            >
                              <Icon className="h-4.5 w-4.5" />
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
