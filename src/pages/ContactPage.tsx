import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { addDoc, collection, doc, getDocs, limit, query, serverTimestamp, setDoc } from 'firebase/firestore';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ShieldAlert,
} from 'lucide-react';
import {
  RiCalendarCheckLine,
  RiCustomerService2Line,
  RiMailSendLine,
  RiSendPlane2Fill,
  RiShieldCheckLine,
  RiTimeLine,
} from 'react-icons/ri';
import { db } from '../lib/firebase';
import { handleFirestoreError, OperationType } from '../lib/firestoreError';
import { useApp } from '../context/AppContext';
import { pickText, UI_COPY } from '../i18n/translations';
import { generateTrackingCode } from '../utils/pricingEngine';
import { EdxPrimaryButton } from '../components/ui/EdxButtons';
import { PageLandingHero } from '../components/ui/PageLandingHero';
import { EDX_ASSETS } from '../lib/assets';

const TIME_SLOTS = ['09:30', '11:00', '14:00', '16:00', '18:00'];

function getUpcomingDates(count = 7): string[] {
  const out: string[] = [];
  const d = new Date();
  for (let i = 1; out.length < count && i < 15; i++) {
    const next = new Date(d.getTime() + i * 86_400_000);
    const yyyy = next.getFullYear();
    const mm = String(next.getMonth() + 1).padStart(2, '0');
    const dd = String(next.getDate()).padStart(2, '0');
    out.push(`${yyyy}-${mm}-${dd}`);
  }
  return out;
}

const INPUT_CLASS =
  'w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#2D2824]/15 bg-[#FAF8F4] text-sm text-[#2D2824] placeholder:text-[#766D64] focus:outline-none focus:border-[#B57D00] transition-colors';

export default function ContactPage() {
  const { user } = useApp();
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<'message' | 'consultation'>('message');

  // Message form state
  const [fullName, setFullName] = useState(user?.displayName || '');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [service, setService] = useState(() => searchParams.get('service') || 'custom-websites');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [sendingMsg, setSendingMsg] = useState(false);
  const [msgError, setMsgError] = useState<string | null>(null);
  const [msgSent, setMsgSent] = useState(false);

  // Consultation booking state
  const dates = useMemo(() => getUpcomingDates(7), []);
  const [bookedSlotKeys, setBookedSlotKeys] = useState<Set<string>>(new Set());
  const [loadingSlots, setLoadingSlots] = useState(true);
  const [selectedDate, setSelectedDate] = useState(dates[0]);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [topic, setTopic] = useState('');
  const [bookName, setBookName] = useState(user?.displayName || '');
  const [bookEmail, setBookEmail] = useState(user?.email || '');
  const [bookPhone, setBookPhone] = useState('');
  const [bookNotes, setBookNotes] = useState('');
  const [booking, setBooking] = useState(false);
  const [bookError, setBookError] = useState<string | null>(null);
  const [bookedOk, setBookedOk] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const snap = await getDocs(query(collection(db, 'public_slots'), limit(120)));
        if (!active) return;
        const set = new Set<string>();
        snap.forEach((docSnap) => {
          const data = docSnap.data();
          if (data?.booked) {
            set.add(`${data.date}_${data.slot}`);
          }
        });
        setBookedSlotKeys(set);
      } catch {
        // Keep slots selectable if collection is uninitialized
      } finally {
        if (active) setLoadingSlots(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const freeSlotsForDate = useMemo(
    () => TIME_SLOTS.filter((slot) => !bookedSlotKeys.has(`${selectedDate}_${slot}`)),
    [bookedSlotKeys, selectedDate]
  );

  useEffect(() => {
    if (!freeSlotsForDate.includes(selectedSlot)) {
      setSelectedSlot(freeSlotsForDate[0] || '');
    }
  }, [freeSlotsForDate, selectedSlot]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsgError(null);
    if (fullName.trim().length < 2) {
      setMsgError('لطفاً نام و نام خانوادگی معتبر وارد کنید.');
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      setMsgError('لطفاً یک ایمیل معتبر وارد کنید.');
      return;
    }
    if (!privacyConsent) {
      setMsgError('لطفاً رضایت‌نامه ذخیره اطلاعات جهت پاسخ‌گویی را تأیید کنید.');
      return;
    }

    setSendingMsg(true);
    try {
      const cleanEmail = email.trim().toLowerCase();
      await addDoc(collection(db, 'contact_messages'), {
        fullName: fullName.trim().slice(0, 120),
        ...(businessName.trim() ? { businessName: businessName.trim().slice(0, 140) } : {}),
        email: cleanEmail,
        ...(phone.trim() ? { phone: phone.trim().slice(0, 40) } : {}),
        ...(country.trim() ? { country: country.trim().slice(0, 80) } : {}),
        service,
        subject: subject.trim().slice(0, 160),
        message: message.trim().slice(0, 3000),
        privacyConsent: true,
        status: 'new',
        createdAt: serverTimestamp(),
      });

      await addDoc(collection(db, 'leads'), {
        fullName: fullName.trim().slice(0, 120),
        ...(businessName.trim() ? { businessName: businessName.trim().slice(0, 140) } : {}),
        email: cleanEmail,
        ...(phone.trim() ? { phone: phone.trim().slice(0, 40) } : {}),
        ...(country.trim() ? { country: country.trim().slice(0, 80) } : {}),
        preferredChannel: 'email',
        source: 'contact_form',
        service,
        message: `[${subject.trim()}] ${message.trim()}`.slice(0, 3000),
        status: 'new',
        priority: 'medium',
        trackingCode: generateTrackingCode('MSG'),
        ...(user ? { ownerUid: user.uid } : {}),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      setMsgSent(true);
      setSubject('');
      setMessage('');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, 'contact_messages');
      } catch {
        setMsgError(
          'ارسال پیام ناموفق بود. لطفاً از طریق ایمیل یا شبکه‌های رسمی EDX پیام دهید.'
        );
      }
    } finally {
      setSendingMsg(false);
    }
  };

  const handleBookConsultation = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookError(null);
    if (!selectedSlot) {
      setBookError('در این تاریخ بازه زمانی آزاد باقی نمانده است. لطفاً تاریخ دیگری انتخاب کنید.');
      return;
    }

    setBooking(true);
    const slotKeyId = `${selectedDate}_${selectedSlot.replace(':', '')}`;
    try {
      await addDoc(collection(db, 'consultations'), {
        topic: topic.trim().slice(0, 140),
        date: selectedDate,
        slot: selectedSlot,
        fullName: bookName.trim().slice(0, 120),
        email: bookEmail.trim().toLowerCase(),
        ...(bookPhone.trim() ? { phone: bookPhone.trim().slice(0, 40) } : {}),
        ...(bookNotes.trim() ? { notes: bookNotes.trim().slice(0, 1000) } : {}),
        status: 'pending',
        createdAt: serverTimestamp(),
      });

      await setDoc(doc(db, 'public_slots', slotKeyId), {
        date: selectedDate,
        slot: selectedSlot,
        booked: true,
        updatedAt: serverTimestamp(),
      });

      await addDoc(collection(db, 'leads'), {
        fullName: bookName.trim().slice(0, 120),
        email: bookEmail.trim().toLowerCase(),
        ...(bookPhone.trim() ? { phone: bookPhone.trim().slice(0, 40) } : {}),
        preferredChannel: 'consultation',
        source: 'consultation',
        service: topic.trim().slice(0, 100),
        message: `درخواست مشاوره: ${selectedDate} ساعت ${selectedSlot}. ${bookNotes.trim()}`.slice(
          0,
          3000
        ),
        status: 'new',
        priority: 'high',
        trackingCode: generateTrackingCode('CNS'),
        ...(user ? { ownerUid: user.uid } : {}),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      setBookedSlotKeys((prev) => new Set(prev).add(`${selectedDate}_${selectedSlot}`));
      setBookedOk(`${selectedDate} · ${selectedSlot}`);
      setTopic('');
      setBookNotes('');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, 'consultations');
      } catch {
        setBookError(
          'ثبت نوبت مشاوره با خطا مواجه شد. این بازه ممکن است هم‌اکنون رزرو شده باشد.'
        );
      }
    } finally {
      setBooking(false);
    }
  };

  return (
    <div className="bg-[#FAF8F4] text-[#2D2824]">
      <PageLandingHero
        kicker="تماس با تیم فنی و مشاوره پروژه"
        title="نیازی به اصطلاحات فنی نیست؛ هر چه در ذهن دارید به زبان ساده بنویسید."
        subtitle="پیام شما مستقیم برای بررسی انسانی به تیم می‌رسد و با حوصله پاسخ داده می‌شود. اگر گفت‌وگوی کوتاه می‌خواهید، می‌توانید یکی از زمان‌های آزاد مشاوره را انتخاب کنید."
        image={EDX_ASSETS.heroLandingStudio}
        imageAlt="تماس و جلسه مشاوره پروژه با تیم EDX"
        scrollTargetId="contact-workspace"
        scrollLabel="شروع ارسال پیام یا رزرو زمان"
        highlights={[
          { label: 'ارسال پیام با کد پیگیری', desc: 'بررسی انسانی درخواست و پاسخ دقیق متناسب با نیاز شما.' },
          { label: 'رزرو آنلاین وقت مشاوره', desc: 'انتخاب مستقیم روز و ساعت آزاد بدون تماس‌های تکراری.' },
          { label: 'پاسخ‌گویی شفاف تومانی', desc: 'ارائه مسیر درست و هزینه تقریبی پیش از شروع پروژه.' },
        ]}
      />

      <div id="contact-workspace" className="pt-14 pb-24 px-5 sm:px-8 lg:px-10 max-w-[1320px] mx-auto space-y-12">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Structured Communication Channels Panel (Focused Replacement) */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-3xl border border-[#2D2824]/10 bg-white p-6 space-y-5 shadow-2xs">
              <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#2D2824]/10">
                <h2 className="text-sm font-extrabold text-[#2D2824] flex items-center gap-2">
                  <RiCustomerService2Line className="h-4.5 w-4.5 text-[#B57D00]" />
                  <span>راه‌های ارتباطی</span>
                </h2>
                <span className="text-[11px] font-bold text-[#B57D00]">پاسخ‌گویی مستقیم</span>
              </div>

              <div className="space-y-3.5">
                <button
                  type="button"
                  onClick={() => setActiveTab('message')}
                  className={`w-full text-start rounded-2xl border p-3.5 transition-all flex items-start gap-3 cursor-pointer ${
                    activeTab === 'message'
                      ? 'border-[#FFC400]/60 bg-[#FFFDF7]'
                      : 'border-[#2D2824]/[0.08] bg-[#FAF8F4] hover:border-[#B57D00]/40'
                  }`}
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFC400]/20 text-[#B57D00] shrink-0">
                    <RiMailSendLine className="h-4.5 w-4.5" />
                  </span>
                  <div className="space-y-0.5">
                    <div className="text-xs font-extrabold text-[#2D2824]">ارسال شرح نیاز و پیام</div>
                    <p className="text-[11px] leading-5 text-[#534B44]">
                      ثبت مستقیم درخواست در فرم همین صفحه با دریافت کد پیگیری اختصاصی
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('consultation')}
                  className={`w-full text-start rounded-2xl border p-3.5 transition-all flex items-start gap-3 cursor-pointer ${
                    activeTab === 'consultation'
                      ? 'border-[#FFC400]/60 bg-[#FFFDF7]'
                      : 'border-[#2D2824]/[0.08] bg-[#FAF8F4] hover:border-[#B57D00]/40'
                  }`}
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFC400]/20 text-[#B57D00] shrink-0">
                    <RiCalendarCheckLine className="h-4.5 w-4.5" />
                  </span>
                  <div className="space-y-0.5">
                    <div className="text-xs font-extrabold text-[#2D2824]">رزرو جلسه مشاوره فنی</div>
                    <p className="text-[11px] leading-5 text-[#534B44]">
                      انتخاب روز و ساعت آزاد برای گفت‌وگوی کوتاه آنلاین با تیم فنی
                    </p>
                  </div>
                </button>

                <div className="rounded-2xl border border-[#2D2824]/[0.08] bg-[#FAF8F4] p-3.5 flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-[#2D2824]/10 text-[#534B44] shrink-0">
                    <RiTimeLine className="h-4.5 w-4.5 text-[#B57D00]" />
                  </span>
                  <div className="space-y-0.5">
                    <div className="text-xs font-extrabold text-[#2D2824]">ساعات پاسخ‌گویی استودیو</div>
                    <p className="text-[11px] leading-5 text-[#534B44]">
                      شنبه تا چهارشنبه ۹:۳۰ تا ۱۸:۰۰ · لینک شبکه‌های رسمی در فوتر پایین صفحه
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-[#2D2824]/[0.08] flex items-center gap-2 text-[11px] text-[#766D64]">
                <RiShieldCheckLine className="h-4 w-4 text-[#B57D00] shrink-0" />
                <span>بررسی توسط تیم مهندسی EDX بدون پیام‌های خودکار تبلیغاتی</span>
              </div>
            </div>

            <div className="rounded-2xl border border-[#2D2824]/10 bg-[#F4EFE6] p-5 text-xs text-[#534B44] leading-7 space-y-3">
              <p>
                اگر دوست دارید قبل از تماس حدود سرمایه و زمان اجرا را به تومان ببینید، بخش تخمین هزینه تقریبی دقیقاً برای همین طراحی شده است.
              </p>
              <EdxPrimaryButton to="/pricing" size="sm" pill className="w-full">
                <span>مشاهده هزینه تقریبی پروژه</span>
              </EdxPrimaryButton>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-8">
            <div className="flex gap-8 border-b border-[#2D2824]/10 mb-6" role="tablist" aria-label="نوع ارتباط">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'message'}
                onClick={() => setActiveTab('message')}
                className={`relative pb-3.5 min-h-[44px] text-sm font-bold transition-colors cursor-pointer ${
                  activeTab === 'message' ? 'text-[#2D2824]' : 'text-[#766D64] hover:text-[#2D2824]'
                }`}
              >
                ارسال پیام
                {activeTab === 'message' && (
                  <motion.span
                    layoutId="edx-contact-tab"
                    className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#FFC400]"
                  />
                )}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'consultation'}
                onClick={() => setActiveTab('consultation')}
                className={`relative pb-3.5 min-h-[44px] text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                  activeTab === 'consultation' ? 'text-[#2D2824]' : 'text-[#766D64] hover:text-[#2D2824]'
                }`}
              >
                <RiCalendarCheckLine className="w-4 h-4 text-[#B57D00]" />
                <span>رزرو مشاوره فنی</span>
                {activeTab === 'consultation' && (
                  <motion.span
                    layoutId="edx-contact-tab"
                    className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#FFC400]"
                  />
                )}
              </button>
            </div>

            <div className="rounded-3xl border border-[#2D2824]/10 bg-white p-6 sm:p-8 shadow-xs">
              {activeTab === 'message' ? (
                msgSent ? (
                  <div className="py-10 text-center space-y-4">
                    <CheckCircle2 className="w-12 h-12 mx-auto text-[#B57D00]" />
                    <h3 className="text-xl font-bold text-[#2D2824]">پیام شما دریافت شد</h3>
                    <p className="text-sm text-[#534B44]">
                      تیم EDX پس از بررسی موضوع از طریق ایمیل یا کانال انتخابی‌تان پاسخ می‌دهد.
                    </p>
                    <button
                      type="button"
                      onClick={() => setMsgSent(false)}
                      className="min-h-[44px] px-5 py-2 rounded-full border border-[#2D2824]/15 text-sm font-medium text-[#2D2824] hover:border-[#B57D00] cursor-pointer"
                    >
                      ارسال پیام جدید
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSendMessage} className="space-y-4">
                    {msgError && (
                      <div className="p-3.5 rounded-xl border border-red-300 bg-red-50 text-red-700 text-sm flex items-start gap-2">
                        <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{msgError}</span>
                      </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-[#534B44]">
                          نام و نام خانوادگی *
                        </span>
                        <input
                          type="text"
                          required
                          minLength={2}
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className={INPUT_CLASS}
                        />
                      </label>
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-[#534B44]">نام شرکت / برند</span>
                        <input
                          type="text"
                          value={businessName}
                          onChange={(e) => setBusinessName(e.target.value)}
                          className={INPUT_CLASS}
                        />
                      </label>
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-[#534B44]">ایمیل *</span>
                        <input
                          type="email"
                          required
                          dir="ltr"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className={INPUT_CLASS}
                        />
                      </label>
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-[#534B44]">شماره تماس</span>
                        <input
                          type="text"
                          dir="ltr"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className={INPUT_CLASS}
                        />
                      </label>
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-[#534B44]">شهر / کشور</span>
                        <input
                          type="text"
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          className={INPUT_CLASS}
                        />
                      </label>
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-[#534B44]">موضوع خدمت</span>
                        <select
                          value={service}
                          onChange={(e) => setService(e.target.value)}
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
                          <option value="web-applications">وب‌اپلیکیشن و SaaS</option>
                          <option value="crm-development">CRM و سیستم‌های داخلی</option>
                          <option value="cms-development">توسعه CMS اختصاصی</option>
                          <option value="pwa-development">وب‌اپلیکیشن پیش‌رونده PWA</option>
                          <option value="ai-automation">هوش مصنوعی و اتوماسیون</option>
                          <option value="seo-visibility">سئو فنی و مشاوره</option>
                          <option value="google-ads">گوگل ادز</option>
                          <option value="cloud-devops">زیرساخت ابری و DevOps</option>
                          <option value="branding-design">هویت بصری و UI</option>
                          <option value="other">سایر موارد</option>
                        </select>
                      </label>
                    </div>
                    <label className="block space-y-1.5">
                      <span className="text-xs font-semibold text-[#534B44]">عنوان پیام *</span>
                      <input
                        type="text"
                        required
                        minLength={2}
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className="block space-y-1.5">
                      <span className="text-xs font-semibold text-[#534B44]">متن پیام *</span>
                      <textarea
                        rows={5}
                        required
                        minLength={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className="flex items-start gap-2.5 text-xs text-[#534B44] cursor-pointer leading-6">
                      <input
                        type="checkbox"
                        checked={privacyConsent}
                        onChange={(e) => setPrivacyConsent(e.target.checked)}
                        className="mt-1 accent-[#B57D00]"
                      />
                      <span>با ذخیره اطلاعات فرم جهت پاسخ‌گویی به پیام موافقم.</span>
                    </label>
                    <button
                      type="submit"
                      disabled={sendingMsg}
                      className="min-h-[48px] inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-l from-[#FFD633] to-[#F5B000] hover:brightness-105 text-[#2D2824] font-extrabold text-sm transition-all shadow-xs disabled:opacity-60 cursor-pointer"
                    >
                      <RiSendPlane2Fill className="w-4 h-4 rotate-180" />
                      <span>
                        {sendingMsg ? pickText(UI_COPY.common.loading, 'fa') : 'ارسال پیام'}
                      </span>
                    </button>
                  </form>
                )
              ) : bookedOk ? (
                <div className="py-10 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 mx-auto text-[#B57D00]" />
                  <h3 className="text-xl font-bold text-[#2D2824]">درخواست مشاوره ثبت شد</h3>
                  <div dir="ltr" className="font-mono text-sm font-bold text-[#B57D00]">
                    {bookedOk}
                  </div>
                  <p className="text-xs text-[#534B44]">
                    این زمان رزرو شد و تأیید نهایی به ایمیل شما ارسال می‌شود.
                  </p>
                  <button
                    type="button"
                    onClick={() => setBookedOk(null)}
                    className="min-h-[44px] px-5 py-2 rounded-full border border-[#2D2824]/15 text-sm font-medium text-[#2D2824] hover:border-[#B57D00] cursor-pointer"
                  >
                    رزرو نوبت دیگر
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookConsultation} className="space-y-5">
                  {bookError && (
                    <div className="p-3.5 rounded-xl border border-red-300 bg-red-50 text-red-700 text-sm flex items-start gap-2">
                      <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{bookError}</span>
                    </div>
                  )}

                  <div>
                    <div className="text-xs font-bold text-[#B57D00] mb-2.5">۱. انتخاب روز</div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {dates.map((dateStr) => (
                        <button
                          key={dateStr}
                          type="button"
                          onClick={() => setSelectedDate(dateStr)}
                          dir="ltr"
                          className={`min-h-[44px] px-3 py-2.5 rounded-xl border text-xs font-mono transition-colors cursor-pointer ${
                            selectedDate === dateStr
                              ? 'bg-[#36302B] border-[#36302B] text-[#FAF8F4] font-bold'
                              : 'border-[#2D2824]/12 bg-[#FAF8F4] text-[#534B44] hover:text-[#2D2824]'
                          }`}
                        >
                          {dateStr}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-bold text-[#B57D00] mb-2.5 flex items-center gap-1.5">
                      <RiTimeLine className="w-4 h-4" />
                      <span>۲. انتخاب بازه آزاد</span>
                    </div>
                    {loadingSlots ? (
                      <div className="text-xs text-[#766D64]">
                        {pickText(UI_COPY.common.loading, 'fa')}
                      </div>
                    ) : freeSlotsForDate.length === 0 ? (
                      <div className="text-xs text-red-600">تمام زمان‌های این روز رزرو شده است.</div>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {freeSlotsForDate.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            dir="ltr"
                            className={`min-h-[44px] px-5 py-2 rounded-full border text-xs font-mono transition-colors cursor-pointer ${
                              selectedSlot === slot
                                ? 'border-[#36302B] bg-[#36302B] text-[#FAF8F4] font-bold'
                                : 'border-[#2D2824]/14 bg-[#FAF8F4] text-[#2D2824] hover:border-[#B57D00]'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block space-y-1.5">
                      <span className="text-xs font-semibold text-[#534B44]">موضوع جلسه *</span>
                      <input
                        type="text"
                        required
                        minLength={2}
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className="block space-y-1.5">
                      <span className="text-xs font-semibold text-[#534B44]">نام کامل *</span>
                      <input
                        type="text"
                        required
                        minLength={2}
                        value={bookName}
                        onChange={(e) => setBookName(e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className="block space-y-1.5">
                      <span className="text-xs font-semibold text-[#534B44]">ایمیل *</span>
                      <input
                        type="email"
                        required
                        dir="ltr"
                        value={bookEmail}
                        onChange={(e) => setBookEmail(e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className="block space-y-1.5">
                      <span className="text-xs font-semibold text-[#534B44]">
                        شماره تماس / تلگرام
                      </span>
                      <input
                        type="text"
                        dir="ltr"
                        value={bookPhone}
                        onChange={(e) => setBookPhone(e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                  </div>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#534B44]">توضیحات تکمیلی</span>
                    <textarea
                      rows={3}
                      value={bookNotes}
                      onChange={(e) => setBookNotes(e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </label>

                  <button
                    type="submit"
                    disabled={booking || !selectedSlot}
                    className="min-h-[48px] inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-l from-[#FFD633] to-[#F5B000] hover:brightness-105 text-[#2D2824] font-extrabold text-sm transition-all shadow-xs disabled:opacity-60 cursor-pointer"
                  >
                    <RiCalendarCheckLine className="w-4 h-4" />
                    <span>
                      {booking ? pickText(UI_COPY.common.loading, 'fa') : 'ثبت رزرو مشاوره'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
