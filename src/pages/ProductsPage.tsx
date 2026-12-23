import React, { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { AnimatePresence, motion } from 'framer-motion';
import { Bell, Check } from 'lucide-react';
import { EDX_PRODUCTS } from '../data/catalog';
import { pickText, UI_COPY } from '../i18n/translations';
import { db } from '../lib/firebase';
import { PageLandingHero } from '../components/ui/PageLandingHero';
import { EDX_ASSETS } from '../lib/assets';

export const ProductsPage: React.FC = () => {
  const [activeProduct, setActiveProduct] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [savedFor, setSavedFor] = useState<Record<string, boolean>>({});
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleNotify = async (e: React.FormEvent, productSlug: string) => {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      setErrorMsg('لطفاً یک ایمیل معتبر وارد کنید.');
      return;
    }
    setBusy(true);
    setErrorMsg(null);
    try {
      await addDoc(collection(db, 'product_waitlist'), {
        productSlug,
        email: email.trim().toLowerCase(),
        ...(name.trim() ? { name: name.trim().slice(0, 120) } : {}),
        locale: 'fa',
        createdAt: serverTimestamp(),
      });
      setSavedFor((prev) => ({ ...prev, [productSlug]: true }));
      setEmail('');
      setName('');
      setActiveProduct(null);
    } catch {
      setErrorMsg('ثبت درخواست با خطا مواجه شد. لطفاً دوباره تلاش کنید.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="bg-[#F6F8FA] text-[#18212A] pb-24">
      <PageLandingHero
        kicker={`نقشه راه محصولات EDX · ${pickText(UI_COPY.common.comingSoon, 'fa')}`}
        title="ابزارهای نرم‌افزاری اختصاصی در حال آماده‌سازی"
        subtitle="در کنار پروژه‌های سفارشی، مجموعه‌ای از ابزارهای تخصصی برای فروش، نوبت‌دهی و اتوماسیون کسب‌وکارها را در حال توسعه داریم. با ثبت ایمیل در لیست اطلاع‌رسانی، به‌محض انتشار نسخه اول باخبر می‌شوید."
        image={EDX_ASSETS.heroProductsTopic}
        imageAlt="ابزارها و محصولات نرم‌افزاری در حال ساخت EDX"
        scrollTargetId="products-roadmap"
        scrollLabel="مشاهده محصولات در حال ساخت"
        highlights={[
          { label: 'انتشار پس از آزمون کامل', desc: 'هر محصول تنها پس از تست عملیاتی در دسترس قرار می‌گیرد.' },
          { label: 'اطلاع‌رسانی انتشار نسخه اول', desc: 'به‌محض آماده‌شدن محصول، اطلاعیه مستقیم دریافت می‌کنید.' },
          { label: 'هماهنگ با اکوسیستم EDX', desc: 'طراحی‌شده برای اتصال یکپارچه با وب‌سایت و CRM شما.' },
        ]}
      />

      <div id="products-roadmap" className="mx-auto max-w-[1320px] px-5 pt-14 sm:px-8 lg:px-10 space-y-8">
        {EDX_PRODUCTS.map((prod, idx) => {
          const isDark = idx % 2 === 1;
          return (
            <section
              key={prod.slug}
              className={`relative overflow-hidden border p-6 sm:p-10 transition-all ${
                idx % 2 === 0
                  ? 'rounded-none rounded-ss-[42px] rounded-ee-[42px]'
                  : 'rounded-none rounded-se-[42px] rounded-es-[42px]'
              } ${
                isDark
                  ? 'border-[#0F5E72]/25 bg-[#121E28] text-[#F6F8FA] shadow-[0_24px_60px_-28px_rgba(10,24,36,0.5)]'
                  : 'border-[#18212A]/12 bg-white text-[#18212A] shadow-[0_18px_48px_-24px_rgba(15,35,50,0.12)]'
              }`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-[2px] bg-gradient-to-l from-transparent via-[#2DD4BF]/75 to-transparent"
              />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div
                  className={`lg:col-span-6 overflow-hidden rounded-none border aspect-[16/10] ${
                    isDark
                      ? 'lg:order-2 border-white/15 bg-black/40 shadow-[6px_6px_0_0_#FFD43B]'
                      : 'border-[#18212A]/12 bg-[#ECF1F5] shadow-[6px_6px_0_0_rgba(15,94,114,0.22)]'
                  }`}
                >
                  <img
                    src={prod.image}
                    alt={pickText(prod.title, 'fa')}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover hover:scale-[1.03] transition-transform duration-700"
                  />
                </div>

                <div className="lg:col-span-6 space-y-5">
                  <div className="flex items-center gap-3 text-xs font-mono">
                    <span
                      className={`inline-flex h-7 min-w-[1.9rem] items-center justify-center rounded-none font-bold px-2 tabular-nums ${
                        isDark
                          ? 'bg-[#0F5E72] text-[#5EEAD4]'
                          : 'bg-[#172530] text-[#5EEAD4]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className={isDark ? 'text-[#5EEAD4] font-bold' : 'text-[#64717D] font-semibold'}>
                      {pickText(UI_COPY.common.comingSoon, 'fa')}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h2 className={`text-2xl sm:text-3xl font-extrabold ${isDark ? 'text-white' : 'text-[#18212A]'}`}>
                      {pickText(prod.title, 'fa')}
                    </h2>
                    <p className={`text-sm sm:text-base font-bold ${isDark ? 'text-[#5EEAD4]' : 'text-[#0F5E72]'}`}>
                      {pickText(prod.tagline, 'fa')}
                    </p>
                  </div>

                  <p className={`text-sm leading-8 max-w-xl ${isDark ? 'text-[#CBD5E1]' : 'text-[#43505C]'}`}>
                    {pickText(prod.description, 'fa')}
                  </p>

                  <ul
                    className={`grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-4 border-t text-xs ${
                      isDark ? 'border-white/12 text-[#F6F8FA]' : 'border-[#18212A]/[0.08] text-[#18212A]'
                    }`}
                  >
                    {prod.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className={`font-bold ${isDark ? 'text-[#2DD4BF]' : 'text-[#0F5E72]'}`}>•</span>
                        <span>{pickText(f, 'fa')}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <AnimatePresence mode="wait">
                      {savedFor[prod.slug] ? (
                        <motion.div
                          key="saved"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="inline-flex items-center gap-2 rounded-none border border-emerald-500/30 bg-emerald-500/12 px-4 py-2.5 text-sm font-semibold text-emerald-500"
                        >
                          <Check className="h-4 w-4 shrink-0" />
                          <span>ایمیل شما در لیست انتظار ثبت شد.</span>
                        </motion.div>
                      ) : activeProduct === prod.slug ? (
                        <motion.form
                          key="form"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2 }}
                          onSubmit={(e) => handleNotify(e, prod.slug)}
                          className="space-y-3 max-w-lg rounded-none border border-[#0F5E72]/25 bg-white/[0.06] p-4"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <input
                              type="text"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              placeholder="نام (اختیاری)"
                              aria-label="نام (اختیاری)"
                              className="min-h-[44px] rounded-none border border-[#18212A]/15 bg-white px-3.5 py-2 text-sm text-[#18212A] placeholder:text-[#64717D] focus:outline-none focus:border-[#0F5E72]"
                            />
                            <input
                              type="email"
                              required
                              dir="ltr"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="email@example.com"
                              aria-label="ایمیل برای اطلاع‌رسانی"
                              className="min-h-[44px] rounded-none border border-[#18212A]/15 bg-white px-3.5 py-2 text-sm text-[#18212A] placeholder:text-[#64717D] focus:outline-none focus:border-[#0F5E72]"
                            />
                          </div>
                          {errorMsg && <p className="text-xs text-red-500">{errorMsg}</p>}
                          <div className="flex items-center gap-3">
                            <button
                              type="submit"
                              disabled={busy}
                              className="min-h-[44px] rounded-full bg-gradient-to-l from-[#FFD43B] to-[#E6A200] hover:brightness-105 px-6 py-2 text-xs font-extrabold text-[#18212A] shadow-xs disabled:opacity-50 cursor-pointer transition-all"
                            >
                              {busy ? pickText(UI_COPY.common.loading, 'fa') : pickText(UI_COPY.common.submit, 'fa')}
                            </button>
                            <button
                              type="button"
                              onClick={() => setActiveProduct(null)}
                              className={`min-h-[44px] px-4 py-2 text-xs cursor-pointer ${
                                isDark ? 'text-[#94A3B8] hover:text-white' : 'text-[#64717D] hover:text-[#18212A]'
                              }`}
                            >
                              {pickText(UI_COPY.common.cancel, 'fa')}
                            </button>
                          </div>
                        </motion.form>
                      ) : (
                        <motion.button
                          key="trigger"
                          type="button"
                          onClick={() => {
                            setActiveProduct(prod.slug);
                            setErrorMsg(null);
                          }}
                          className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold transition-all cursor-pointer ${
                            isDark
                              ? 'border-[#2DD4BF]/35 bg-[#0F5E72]/35 text-white hover:bg-[#0F5E72] hover:border-[#2DD4BF]'
                              : 'border-[#18212A]/16 bg-white text-[#18212A] hover:border-[#0F5E72]/50 hover:bg-[#ECF5F8]'
                          }`}
                        >
                          <Bell className={`h-3.5 w-3.5 ${isDark ? 'text-[#5EEAD4]' : 'text-[#0F5E72]'}`} />
                          <span>{pickText(UI_COPY.common.notifyMe, 'fa')}</span>
                        </motion.button>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
