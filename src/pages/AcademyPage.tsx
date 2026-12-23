import React, { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown } from 'lucide-react';
import { ACADEMY_COURSES } from '../data/catalog';
import { pickText, UI_COPY } from '../i18n/translations';
import { EDX_ASSETS } from '../lib/assets';
import { db } from '../lib/firebase';
import { PageLandingHero } from '../components/ui/PageLandingHero';

export const AcademyPage: React.FC = () => {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(ACADEMY_COURSES[0]?.slug || null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleInquiry = async (e: React.FormEvent, courseSlug: string) => {
    e.preventDefault();
    if (fullName.trim().length < 2 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      setErrorMsg('لطفاً نام و ایمیل معتبر وارد کنید.');
      return;
    }
    setBusy(true);
    setErrorMsg(null);
    try {
      await addDoc(collection(db, 'academy_inquiries'), {
        courseSlug,
        fullName: fullName.trim().slice(0, 120),
        email: email.trim().toLowerCase(),
        ...(phone.trim() ? { phone: phone.trim().slice(0, 40) } : {}),
        ...(message.trim() ? { message: message.trim().slice(0, 1000) } : {}),
        createdAt: serverTimestamp(),
      });
      setSubmitted((prev) => ({ ...prev, [courseSlug]: true }));
      setFullName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch {
      setErrorMsg('ثبت درخواست با خطا مواجه شد. لطفاً دوباره تلاش کنید.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="bg-[#F6F8FA] text-[#18212A]">
      <PageLandingHero
        kicker="آکادمی تخصصی EDX · دوره‌های پیش‌رو"
        title="کارگاه‌های عملی طراحی وب، هوش مصنوعی و اتوماسیون"
        subtitle="مسیر یادگیری در آکادمی EDX بر پایه پروژه‌های واقعی بازار کار طراحی شده است؛ از اصول طراحی و توسعه وب تا پیاده‌سازی جریان‌های هوشمند و خودکارسازی کارهای روزمره. سرفصل‌ها را بررسی کنید و در لیست انتظار دوره‌ها عضو شوید."
        image={EDX_ASSETS.heroAcademyTopic}
        imageAlt="فضای آموزشی و کارگاه‌های فناوری آکادمی EDX"
        scrollTargetId="academy-courses"
        scrollLabel="مشاهده سرفصل‌های آموزشی"
        sideContent={
          <div className="relative pt-3 ps-3">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 start-0 bottom-3 end-3 bg-[#FFD43B]"
            />
            <div className="relative overflow-hidden rounded-none rounded-se-[36px] border border-[#18212A]/14 bg-white p-2.5 shadow-[0_24px_60px_-20px_rgba(16,32,46,0.2)]">
              <div className="aspect-[16/10] overflow-hidden rounded-none rounded-se-[28px] bg-[#ECF1F5]">
                <img
                  src={EDX_ASSETS.teamStudio}
                  alt="کارگاه‌های عملی آکادمی EDX"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        }
      />

      <div id="academy-courses" className="mx-auto max-w-[1320px] px-5 pt-14 pb-24 sm:px-8 lg:px-10 space-y-16">
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
            <div className="text-xs font-extrabold text-[#64717D]">
              سرفصل دوره‌های تخصصی و کارگاهی آکادمی
            </div>
            <span className="text-[11px] font-bold text-[#0F5E72]">
              {ACADEMY_COURSES.length} دوره تخصصی و کارگاهی
            </span>
          </div>

          <div className="space-y-4">
            {ACADEMY_COURSES.map((course, idx) => {
              const isOpen = selectedSlug === course.slug;
              return (
                <div
                  key={course.slug}
                  className={`relative overflow-hidden border transition-all duration-300 ${
                    isOpen
                      ? 'rounded-none rounded-se-[28px] border-[#0F5E72]/55 bg-white shadow-[0_24px_56px_-26px_rgba(15,94,114,0.22)]'
                      : 'rounded-none border-[#18212A]/12 bg-white hover:border-[#0F5E72]/40 hover:shadow-[0_18px_40px_-24px_rgba(16,32,46,0.12)]'
                  }`}
                >
                  <div
                    className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 bg-gradient-to-l from-transparent via-[#0F5E72] to-transparent ${
                      isOpen ? 'opacity-100' : 'opacity-0'
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSlug(isOpen ? null : course.slug);
                      setErrorMsg(null);
                    }}
                    aria-expanded={isOpen}
                    className="w-full px-5 sm:px-7 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-start hover:bg-[#F6F8FA]/80 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start md:items-center gap-4 sm:gap-5 min-w-0">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-none font-mono text-xs font-extrabold tabular-nums transition-colors ${
                          isOpen
                            ? 'bg-[#0F5E72] text-white'
                            : 'bg-[#12202B] text-[#5EEAD4]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold text-[#64717D] mb-1">
                          {pickText(course.category, 'fa')} · {pickText(course.level, 'fa')} ·{' '}
                          <span className="text-[#0F5E72] font-extrabold">
                            {course.status === 'upcoming' ? 'به‌زودی' : 'لیست انتظار'}
                          </span>
                        </div>
                        <h2 className="text-lg sm:text-xl font-black text-[#18212A]">
                          {pickText(course.title, 'fa')}
                        </h2>
                      </div>
                    </div>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-none border transition-all duration-300 self-end md:self-center ${
                        isOpen
                          ? 'border-[#0F5E72] bg-[#ECF5F8] text-[#0F5E72]'
                          : 'border-[#18212A]/12 bg-[#F6F8FA] text-[#64717D]'
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden border-t border-[#18212A]/[0.08] bg-[#F6F8FA]/85"
                      >
                        <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                          <div className="lg:col-span-6 space-y-5">
                            <p className="text-sm leading-8 text-[#43505C]">
                              {pickText(course.summary, 'fa')}
                            </p>
                            <div className="rounded-none border border-[#18212A]/10 bg-white p-4 sm:p-5 space-y-2.5">
                              <div className="text-[11px] font-extrabold text-[#64717D] pb-1">
                                محورهای عملی دوره
                              </div>
                              <ul className="space-y-2.5">
                                {course.topics.map((t, i) => (
                                  <li key={i} className="flex items-start gap-2.5 text-sm font-medium text-[#18212A]">
                                    <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-none bg-[#0F5E72]/15 text-[#0F5E72]">
                                      <Check className="h-2.5 w-2.5" strokeWidth={3} />
                                    </span>
                                    <span>{pickText(t, 'fa')}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="lg:col-span-6">
                            {submitted[course.slug] ? (
                              <div className="p-6 rounded-none border border-emerald-500/35 bg-emerald-950 text-emerald-100 flex items-center gap-3 text-sm font-semibold shadow-lg">
                                <Check className="h-5 w-5 text-emerald-400 shrink-0" />
                                <span>درخواست اطلاع‌رسانی با موفقیت ثبت شد.</span>
                              </div>
                            ) : (
                              <form
                                onSubmit={(e) => handleInquiry(e, course.slug)}
                                className="relative overflow-hidden rounded-none rounded-es-[24px] border border-[#1E3342] bg-[#121E28] p-5 sm:p-6 text-white space-y-3.5 shadow-[0_20px_50px_-24px_rgba(10,22,32,0.55)]"
                              >
                                <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-l from-transparent via-[#FFD43B] to-transparent opacity-85" />
                                <div className="text-xs font-extrabold text-[#5EEAD4] mb-1">
                                  درخواست سرفصل و اطلاع از شروع دوره
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                  <input
                                    type="text"
                                    required
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    placeholder="نام و نام خانوادگی *"
                                    className="min-h-[44px] rounded-none border border-white/15 bg-white/[0.07] px-3.5 py-2 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#2DD4BF]"
                                  />
                                  <input
                                    type="email"
                                    required
                                    dir="ltr"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="email@example.com"
                                    className="min-h-[44px] rounded-none border border-white/15 bg-white/[0.07] px-3.5 py-2 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#2DD4BF]"
                                  />
                                </div>
                                <input
                                  type="text"
                                  dir="ltr"
                                  value={phone}
                                  onChange={(e) => setPhone(e.target.value)}
                                  placeholder="شماره تماس / تلگرام (اختیاری)"
                                  className="w-full min-h-[44px] rounded-none border border-white/15 bg-white/[0.07] px-3.5 py-2 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#2DD4BF]"
                                />
                                <textarea
                                  rows={2}
                                  value={message}
                                  onChange={(e) => setMessage(e.target.value)}
                                  placeholder="سؤال یا سطح فعلی شما (اختیاری)"
                                  className="w-full rounded-none border border-white/15 bg-white/[0.07] px-3.5 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#2DD4BF]"
                                />
                                {errorMsg && <p className="text-xs text-red-400">{errorMsg}</p>}
                                <button
                                  type="submit"
                                  disabled={busy}
                                  className="min-h-[44px] rounded-full bg-gradient-to-l from-[#FFD43B] to-[#E6A200] hover:brightness-105 px-6 py-2.5 text-xs font-extrabold text-[#18212A] shadow-md disabled:opacity-60 cursor-pointer transition-all"
                                >
                                  {busy ? pickText(UI_COPY.common.loading, 'fa') : pickText(UI_COPY.common.submit, 'fa')}
                                </button>
                              </form>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
