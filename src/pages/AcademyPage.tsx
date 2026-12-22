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
    <div className="bg-[#FAF8F4] text-[#2D2824]">
      <PageLandingHero
        kicker="آکادمی EDX · سرفصل‌های آینده"
        title="آموزش عملی طراحی وب، هوش مصنوعی و اتوماسیون روی پروژه واقعی"
        subtitle="هدف این دوره‌ها انتقال تجربه اجرایی بدون حاشیه تئوری طولانی است. در حال حاضر ثبت‌نام در لیست انتظار انجام می‌شود و سامانه کامل آموزش آنلاین برای فاز بعدی برنامه‌ریزی شده است."
        image={EDX_ASSETS.heroLandingAcademy}
        imageAlt="فضای آموزشی و کارگاه‌های فناوری آکادمی EDX"
        scrollTargetId="academy-courses"
        scrollLabel="مشاهده سرفصل‌های آموزشی"
        sideContent={
          <div className="overflow-hidden rounded-3xl border border-[#2D2824]/12 bg-white/90 p-2.5 shadow-[0_24px_60px_-20px_rgba(45,40,36,0.2)]">
            <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-[#F4EFE6]">
              <img
                src={EDX_ASSETS.teamStudio}
                alt="کارگاه‌های عملی آکادمی EDX"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        }
      />

      <div id="academy-courses" className="mx-auto max-w-[1320px] px-5 pt-14 pb-24 sm:px-8 lg:px-10 space-y-16">
        <section className="space-y-4">
          <div className="text-xs font-bold text-[#766D64] pb-2">
            سرفصل‌های آموزشی (در حال ثبت لیست انتظار)
          </div>

          <div className="rounded-2xl overflow-hidden border border-[#2D2824]/10 divide-y divide-[#2D2824]/[0.08] bg-white">
            {ACADEMY_COURSES.map((course, idx) => {
              const isOpen = selectedSlug === course.slug;
              return (
                <div key={course.slug}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSlug(isOpen ? null : course.slug);
                      setErrorMsg(null);
                    }}
                    aria-expanded={isOpen}
                    className="w-full px-5 sm:px-7 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-start hover:bg-[#FAF8F4] transition-colors cursor-pointer"
                  >
                    <div className="flex items-start md:items-center gap-5 min-w-0">
                      <span className="font-mono text-xs font-bold text-[#B57D00] pt-1 md:pt-0 shrink-0 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] text-[#766D64] mb-1">
                          {pickText(course.category, 'fa')} · {pickText(course.level, 'fa')} ·{' '}
                          <span className="text-[#B57D00] font-semibold">
                            {course.status === 'upcoming' ? 'به‌زودی' : 'لیست انتظار'}
                          </span>
                        </div>
                        <h2 className="text-lg sm:text-xl font-extrabold text-[#2D2824]">
                          {pickText(course.title, 'fa')}
                        </h2>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#B57D00]' : 'text-[#766D64]'
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden border-t border-[#2D2824]/[0.08] bg-[#FAF8F4]"
                      >
                        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                          <div className="lg:col-span-6 space-y-4">
                            <p className="text-sm leading-8 text-[#534B44]">
                              {pickText(course.summary, 'fa')}
                            </p>
                            <ul className="space-y-2.5 border-t border-[#2D2824]/[0.08] pt-4">
                              {course.topics.map((t, i) => (
                                <li key={i} className="flex items-center gap-2.5 text-sm text-[#2D2824]">
                                  <span className="text-[#B57D00] font-bold">•</span>
                                  <span>{pickText(t, 'fa')}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="lg:col-span-6">
                            {submitted[course.slug] ? (
                              <div className="p-6 rounded-2xl border border-emerald-600/30 bg-emerald-50 flex items-center gap-3 text-sm font-semibold text-emerald-800">
                                <Check className="h-5 w-5 shrink-0" />
                                <span>درخواست اطلاع‌رسانی با موفقیت ثبت شد.</span>
                              </div>
                            ) : (
                              <form onSubmit={(e) => handleInquiry(e, course.slug)} className="space-y-3">
                                <div className="text-xs font-bold text-[#B57D00] mb-2">
                                  درخواست سرفصل و اطلاع از شروع دوره
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                  <input
                                    type="text"
                                    required
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    placeholder="نام و نام خانوادگی *"
                                    className="min-h-[44px] rounded-xl border border-[#2D2824]/14 bg-white px-3.5 py-2 text-sm text-[#2D2824] placeholder:text-[#766D64] focus:outline-none focus:border-[#B57D00]"
                                  />
                                  <input
                                    type="email"
                                    required
                                    dir="ltr"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="email@example.com"
                                    className="min-h-[44px] rounded-xl border border-[#2D2824]/14 bg-white px-3.5 py-2 text-sm text-[#2D2824] placeholder:text-[#766D64] focus:outline-none focus:border-[#B57D00]"
                                  />
                                </div>
                                <input
                                  type="text"
                                  dir="ltr"
                                  value={phone}
                                  onChange={(e) => setPhone(e.target.value)}
                                  placeholder="شماره تماس / تلگرام (اختیاری)"
                                  className="w-full min-h-[44px] rounded-xl border border-[#2D2824]/14 bg-white px-3.5 py-2 text-sm text-[#2D2824] placeholder:text-[#766D64] focus:outline-none focus:border-[#B57D00]"
                                />
                                <textarea
                                  rows={2}
                                  value={message}
                                  onChange={(e) => setMessage(e.target.value)}
                                  placeholder="سؤال یا سطح فعلی شما (اختیاری)"
                                  className="w-full rounded-xl border border-[#2D2824]/14 bg-white px-3.5 py-2.5 text-sm text-[#2D2824] placeholder:text-[#766D64] focus:outline-none focus:border-[#B57D00]"
                                />
                                {errorMsg && <p className="text-xs text-red-600">{errorMsg}</p>}
                                <button
                                  type="submit"
                                  disabled={busy}
                                  className="min-h-[44px] rounded-full bg-gradient-to-l from-[#FFD633] to-[#F5B000] hover:brightness-105 px-6 py-2.5 text-xs font-extrabold text-[#2D2824] shadow-xs disabled:opacity-60 cursor-pointer transition-all"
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
