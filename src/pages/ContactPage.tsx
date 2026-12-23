import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { addDoc, collection, doc, getDocs, limit, query, serverTimestamp, setDoc } from 'firebase/firestore';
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
import { EdxSelect, EdxTabs, type EdxSelectGroup } from '../components/ui/EdxUiKit';
import { EDX_ASSETS } from '../lib/assets';

const CONTACT_SERVICE_GROUPS: EdxSelectGroup[] = [
  {
    label: 'طراحی وب‌سایت و فروشگاه',
    options: [
      { value: 'custom-websites', label: 'طراحی سایت اختصاصی' },
      { value: 'corporate-websites', label: 'طراحی سایت شرکتی' },
      { value: 'ecommerce', label: 'فروشگاه اینترنتی' },
      { value: 'medical-websites', label: 'طراحی سایت پزشکی و کلینیک' },
      { value: 'real-estate-websites', label: 'طراحی سایت املاک و ساختمان' },
      { value: 'legal-websites', label: 'طراحی سایت وکالت' },
      { value: 'tourism-websites', label: 'طراحی سایت گردشگری' },
      { value: 'wordpress-websites', label: 'طراحی سایت وردپرس' },
    ],
  },
  {
    label: 'سامانه‌های اختصاصی و نرم‌افزار',
    options: [
      { value: 'web-applications', label: 'وب‌اپلیکیشن و SaaS' },
      { value: 'crm-development', label: 'CRM و سیستم‌های داخلی' },
      { value: 'cms-development', label: 'توسعه CMS اختصاصی' },
      { value: 'pwa-development', label: 'وب‌اپلیکیشن پیش‌رونده PWA' },
    ],
  },
  {
    label: 'رشد، اتوماسیون و زیرساخت',
    options: [
      { value: 'ai-automation', label: 'هوش مصنوعی و اتوماسیون' },
      { value: 'seo-visibility', label: 'سئو فنی و مشاوره' },
      { value: 'google-ads', label: 'گوگل ادز' },
      { value: 'cloud-devops', label: 'زیرساخت ابری و DevOps' },
      { value: 'branding-design', label: 'هویت بصری و UI' },
      { value: 'other', label: 'سایر موارد' },
    ],
  },
];

const TIME_SLOTS = ['09:30', '11:00', '14:00', '16:00', '18:00'];

interface UpcomingDateOption {
  iso: string;
  weekdayFa: string;
  shortFa: string;
}

function getUpcomingDates(count = 8): UpcomingDateOption[] {
  const out: UpcomingDateOption[] = [];
  const d = new Date();
  const weekdayFmt = new Intl.DateTimeFormat('fa-IR', { weekday: 'long' });
  const dateFmt = new Intl.DateTimeFormat('fa-IR', { month: 'short', day: 'numeric' });
  for (let i = 1; out.length < count && i < 16; i++) {
    const next = new Date(d.getTime() + i * 86_400_000);
    const yyyy = next.getFullYear();
    const mm = String(next.getMonth() + 1).padStart(2, '0');
    const dd = String(next.getDate()).padStart(2, '0');
    out.push({
      iso: `${yyyy}-${mm}-${dd}`,
      weekdayFa: weekdayFmt.format(next),
      shortFa: dateFmt.format(next),
    });
  }
  return out;
}

const INPUT_CLASS =
  'w-full min-h-[44px] px-3.5 py-2.5 rounded-none border border-[#18212A]/16 bg-[#F6F8FA] text-sm text-[#18212A] placeholder:text-[#64717D] focus:outline-none focus:border-[#0F5E72] transition-colors';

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
  const dates = useMemo(() => getUpcomingDates(8), []);
  const [bookedSlotKeys, setBookedSlotKeys] = useState<Set<string>>(new Set());
  const [loadingSlots, setLoadingSlots] = useState(true);
  const [selectedDate, setSelectedDate] = useState(dates[0].iso);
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
    <div className="bg-[#F6F8FA] text-[#18212A]">
      <PageLandingHero
        kicker="تماس با تیم فنی و مشاوره پروژه"
        title="نیازی به اصطلاحات فنی نیست؛ هر چه در ذهن دارید به زبان ساده بنویسید"
        subtitle="پیام شما مستقیم به دست کارشناسان فنی EDX می‌رسد و با دقت بررسی و پاسخ داده می‌شود. اگر گفت‌وگوی کوتاه را ترجیح می‌دهید، یکی از زمان‌های آزاد مشاوره را رزرو کنید."
        image={EDX_ASSETS.heroContactTopic}
        imageAlt="تماس و جلسه مشاوره پروژه با تیم EDX"
        scrollTargetId="contact-workspace"
        scrollLabel="شروع ارسال پیام یا رزرو زمان"
        highlights={[
          { label: 'ارسال پیام با کد پیگیری', desc: 'بررسی کارشناسی درخواست و پاسخ دقیق متناسب با نیاز شما.' },
          { label: 'رزرو آنلاین وقت مشاوره', desc: 'انتخاب مستقیم روز و ساعت آزاد بدون تماس‌های تکراری.' },
          { label: 'پاسخ‌گویی شفاف تومانی', desc: 'ارائه مسیر درست و هزینه تقریبی پیش از شروع پروژه.' },
        ]}
      />

      <div id="contact-workspace" className="pt-14 pb-24 px-5 sm:px-8 lg:px-10 max-w-[1320px] mx-auto space-y-12">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Structured Communication Channels Panel */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-none rounded-se-[32px] border border-[#18212A]/10 bg-white p-6 space-y-5 shadow-2xs">
              <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#18212A]/10">
                <h2 className="text-sm font-extrabold text-[#18212A] flex items-center gap-2">
                  <RiCustomerService2Line className="h-4.5 w-4.5 text-[#0F5E72]" />
                  <span>راه‌های ارتباطی</span>
                </h2>
                <span className="text-[11px] font-bold text-[#0F5E72]">پاسخ‌گویی مستقیم</span>
              </div>

              <div className="space-y-3.5">
                <button
                  type="button"
                  onClick={() => setActiveTab('message')}
                  className={`w-full text-start rounded-none border p-3.5 transition-all flex items-start gap-3 cursor-pointer ${
                    activeTab === 'message'
                      ? 'border-[#0F5E72]/45 border-t-2 border-t-[#FFD43B] bg-[#ECF5F8]'
                      : 'border-[#18212A]/[0.08] bg-[#F6F8FA] hover:border-[#0F5E72]/40'
                  }`}
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-none bg-[#0F5E72]/12 text-[#0F5E72] shrink-0">
                    <RiMailSendLine className="h-4.5 w-4.5" />
                  </span>
                  <div className="space-y-0.5">
                    <div className="text-xs font-extrabold text-[#18212A]">ارسال شرح نیاز و پیام</div>
                    <p className="text-[11px] leading-5 text-[#43505C]">
                      ثبت مستقیم درخواست در فرم همین صفحه با دریافت کد پیگیری اختصاصی
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('consultation')}
                  className={`w-full text-start rounded-none border p-3.5 transition-all flex items-start gap-3 cursor-pointer ${
                    activeTab === 'consultation'
                      ? 'border-[#0F5E72]/45 border-t-2 border-t-[#FFD43B] bg-[#ECF5F8]'
                      : 'border-[#18212A]/[0.08] bg-[#F6F8FA] hover:border-[#0F5E72]/40'
                  }`}
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-none bg-[#0F5E72]/12 text-[#0F5E72] shrink-0">
                    <RiCalendarCheckLine className="h-4.5 w-4.5" />
                  </span>
                  <div className="space-y-0.5">
                    <div className="text-xs font-extrabold text-[#18212A]">رزرو جلسه مشاوره فنی</div>
                    <p className="text-[11px] leading-5 text-[#43505C]">
                      انتخاب روز و ساعت آزاد برای گفت‌وگوی کوتاه آنلاین با تیم فنی
                    </p>
                  </div>
                </button>

                <div className="rounded-none border border-[#18212A]/[0.08] bg-[#F6F8FA] p-3.5 flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-none bg-white border border-[#18212A]/10 text-[#43505C] shrink-0">
                    <RiTimeLine className="h-4.5 w-4.5 text-[#0F5E72]" />
                  </span>
                  <div className="space-y-0.5">
                    <div className="text-xs font-extrabold text-[#18212A]">ساعات پاسخ‌گویی استودیو</div>
                    <p className="text-[11px] leading-5 text-[#43505C]">
                      شنبه تا چهارشنبه ۹:۳۰ تا ۱۸:۰۰ · پاسخ به پیام‌ها حداکثر ظرف یک روز کاری
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-[#18212A]/[0.08] flex items-center gap-2 text-[11px] text-[#64717D]">
                <RiShieldCheckLine className="h-4 w-4 text-[#0F5E72] shrink-0" />
                <span>گفت‌وگوی مستقیم با تیم فنی بدون تماس‌های تبلیغاتی</span>
              </div>
            </div>

            <div className="edx-chamfer-corner rounded-none border border-[#18212A]/10 bg-[#ECF1F5] p-5 text-xs text-[#43505C] leading-7 space-y-3">
              <p>
                پیش از تماس می‌توانید حدود هزینه و زمان اجرای پروژه را به‌صورت آنلاین و به تومان
                برآورد کنید.
              </p>
              <EdxPrimaryButton to="/pricing" size="sm" pill className="w-full">
                <span>مشاهده هزینه تقریبی پروژه</span>
              </EdxPrimaryButton>
            </div>
          </div>

          {/* Form Column (Radix Tabs Synchronized with Left Channel Switcher) */}
          <div className="lg:col-span-8">
            <EdxTabs
              variant="underline"
              layoutId="edx-contact-tab"
              value={activeTab}
              onValueChange={setActiveTab}
              items={[
                {
                  value: 'message',
                  label: 'ارسال پیام',
                  icon: <RiMailSendLine className="w-4 h-4 text-[#0F5E72]" />,
                  content: (
                    <div className="rounded-none rounded-ss-[34px] border border-[#18212A]/10 bg-white p-6 sm:p-8 shadow-xs">
                      {msgSent ? (
                        <div className="py-10 text-center space-y-4">
                          <CheckCircle2 className="w-12 h-12 mx-auto text-[#0F5E72]" />
                          <h3 className="text-xl font-bold text-[#18212A]">پیام شما دریافت شد</h3>
                          <p className="text-sm text-[#43505C]">
                            تیم EDX پس از بررسی موضوع از طریق ایمیل یا کانال انتخابی‌تان پاسخ می‌دهد.
                          </p>
                          <button
                            type="button"
                            onClick={() => setMsgSent(false)}
                            className="min-h-[44px] px-5 py-2 rounded-full border border-[#18212A]/15 text-sm font-medium text-[#18212A] hover:border-[#0F5E72] cursor-pointer"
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
                              <span className="text-xs font-semibold text-[#43505C]">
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
                              <span className="text-xs font-semibold text-[#43505C]">نام شرکت / برند</span>
                              <input
                                type="text"
                                value={businessName}
                                onChange={(e) => setBusinessName(e.target.value)}
                                className={INPUT_CLASS}
                              />
                            </label>
                            <label className="block space-y-1.5">
                              <span className="text-xs font-semibold text-[#43505C]">ایمیل *</span>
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
                              <span className="text-xs font-semibold text-[#43505C]">شماره تماس</span>
                              <input
                                type="text"
                                dir="ltr"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className={INPUT_CLASS}
                              />
                            </label>
                            <label className="block space-y-1.5">
                              <span className="text-xs font-semibold text-[#43505C]">شهر / کشور</span>
                              <input
                                type="text"
                                value={country}
                                onChange={(e) => setCountry(e.target.value)}
                                className={INPUT_CLASS}
                              />
                            </label>
                            <div className="block space-y-1.5">
                              <label
                                htmlFor="contact-service-select"
                                className="block text-xs font-semibold text-[#43505C]"
                              >
                                موضوع خدمت
                              </label>
                              <EdxSelect
                                id="contact-service-select"
                                value={service}
                                onValueChange={setService}
                                groups={CONTACT_SERVICE_GROUPS}
                                ariaLabel="موضوع خدمت"
                              />
                            </div>
                          </div>
                          <label className="block space-y-1.5">
                            <span className="text-xs font-semibold text-[#43505C]">عنوان پیام *</span>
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
                            <span className="text-xs font-semibold text-[#43505C]">متن پیام *</span>
                            <textarea
                              rows={5}
                              required
                              minLength={5}
                              value={message}
                              onChange={(e) => setMessage(e.target.value)}
                              className={INPUT_CLASS}
                            />
                          </label>
                          <label className="flex items-start gap-2.5 text-xs text-[#43505C] cursor-pointer leading-6">
                            <input
                              type="checkbox"
                              checked={privacyConsent}
                              onChange={(e) => setPrivacyConsent(e.target.checked)}
                              className="mt-1 accent-[#0F5E72]"
                            />
                            <span>با ذخیره اطلاعات فرم جهت پاسخ‌گویی به پیام موافقم.</span>
                          </label>
                          <button
                            type="submit"
                            disabled={sendingMsg}
                            className="min-h-[48px] inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-l from-[#FFD43B] to-[#E6A200] hover:brightness-105 text-[#18212A] font-extrabold text-sm transition-all shadow-xs disabled:opacity-60 cursor-pointer"
                          >
                            <RiSendPlane2Fill className="w-4 h-4 rotate-180" />
                            <span>
                              {sendingMsg ? pickText(UI_COPY.common.loading, 'fa') : 'ارسال پیام'}
                            </span>
                          </button>
                        </form>
                      )}
                    </div>
                  ),
                },
                {
                  value: 'consultation',
                  label: 'رزرو مشاوره فنی',
                  icon: <RiCalendarCheckLine className="w-4 h-4 text-[#0F5E72]" />,
                  content: (
                    <div className="rounded-none rounded-ss-[34px] border border-[#18212A]/10 bg-white p-6 sm:p-8 shadow-xs">
                      {bookedOk ? (
                        <div className="py-10 text-center space-y-4">
                          <CheckCircle2 className="w-12 h-12 mx-auto text-[#0F5E72]" />
                          <h3 className="text-xl font-bold text-[#18212A]">درخواست مشاوره ثبت شد</h3>
                          <div dir="ltr" className="font-mono text-sm font-bold text-[#0F5E72]">
                            {bookedOk}
                          </div>
                          <p className="text-xs text-[#43505C]">
                            این زمان رزرو شد و تأیید نهایی به ایمیل شما ارسال می‌شود.
                          </p>
                          <button
                            type="button"
                            onClick={() => setBookedOk(null)}
                            className="min-h-[44px] px-5 py-2 rounded-full border border-[#18212A]/15 text-sm font-medium text-[#18212A] hover:border-[#0F5E72] cursor-pointer"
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
                            <div className="text-xs font-bold text-[#0F5E72] mb-2.5">۱. انتخاب روز مشاوره</div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                              {dates.map((dItem) => {
                                const isChosen = selectedDate === dItem.iso;
                                return (
                                  <button
                                    key={dItem.iso}
                                    type="button"
                                    onClick={() => setSelectedDate(dItem.iso)}
                                    aria-pressed={isChosen}
                                    className={`min-h-[58px] px-3 py-2.5 rounded-none border border-t-2 text-start transition-all cursor-pointer ${
                                      isChosen
                                        ? 'bg-[#0F5E72] border-[#0F5E72] border-t-[#FFD43B] text-white shadow-xs'
                                        : 'border-[#18212A]/12 border-t-transparent bg-[#F6F8FA] text-[#18212A] hover:border-[#0F5E72]/45 hover:bg-white'
                                    }`}
                                  >
                                    <div className="flex items-center justify-between gap-1 text-xs font-extrabold">
                                      <span>{dItem.weekdayFa}</span>
                                      <span className={isChosen ? 'text-[#5EEAD4]' : 'text-[#0F5E72]'}>
                                        {dItem.shortFa}
                                      </span>
                                    </div>
                                    <div
                                      dir="ltr"
                                      className={`mt-1 text-[10.5px] font-mono tabular-nums ${
                                        isChosen ? 'text-white/80' : 'text-[#64717D]'
                                      }`}
                                    >
                                      {dItem.iso}
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div>
                            <div className="text-xs font-bold text-[#0F5E72] mb-2.5 flex items-center gap-1.5">
                              <RiTimeLine className="w-4 h-4" />
                              <span>۲. انتخاب بازه آزاد</span>
                            </div>
                            {loadingSlots ? (
                              <div className="text-xs text-[#64717D]">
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
                                    aria-pressed={selectedSlot === slot}
                                    className={`min-h-[44px] px-5 py-2 rounded-none border border-t-2 text-xs font-mono transition-colors cursor-pointer ${
                                      selectedSlot === slot
                                        ? 'border-[#0F5E72] border-t-[#FFD43B] bg-[#0F5E72] text-white font-bold shadow-xs'
                                        : 'border-[#18212A]/14 border-t-transparent bg-[#F6F8FA] text-[#18212A] hover:border-[#0F5E72]'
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
                              <span className="text-xs font-semibold text-[#43505C]">موضوع جلسه *</span>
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
                              <span className="text-xs font-semibold text-[#43505C]">نام کامل *</span>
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
                              <span className="text-xs font-semibold text-[#43505C]">ایمیل *</span>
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
                              <span className="text-xs font-semibold text-[#43505C]">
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
                            <span className="text-xs font-semibold text-[#43505C]">توضیحات تکمیلی</span>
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
                            className="min-h-[48px] inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-l from-[#FFD43B] to-[#E6A200] hover:brightness-105 text-[#18212A] font-extrabold text-sm transition-all shadow-xs disabled:opacity-60 cursor-pointer"
                          >
                            <RiCalendarCheckLine className="w-4 h-4" />
                            <span>
                              {booking ? pickText(UI_COPY.common.loading, 'fa') : 'ثبت رزرو مشاوره'}
                            </span>
                          </button>
                        </form>
                      )}
                    </div>
                  ),
                },
              ]}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
