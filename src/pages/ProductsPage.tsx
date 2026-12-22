import React, { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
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
    <div className="bg-[#FAF8F4] text-[#2D2824] pb-24">
      <PageLandingHero
        kicker={`نقشه راه محصولات · ${pickText(UI_COPY.common.comingSoon, 'fa')}`}
        title="ابزارهای نرم‌افزاری در حال توسعه EDX"
        subtitle="این محصولات هنوز به انتشار عمومی نرسیده‌اند و قابل خرید نیستند. اگر مایلید فقط هنگام آماده شدن نسخه واقعی مطلع شوید، ایمیل خود را در لیست انتظار همان محصول ثبت کنید."
        image={EDX_ASSETS.heroLandingServices}
        imageAlt="ابزارها و محصولات نرم‌افزاری در حال ساخت EDX"
        scrollTargetId="products-roadmap"
        scrollLabel="مشاهده محصولات در حال ساخت"
        highlights={[
          { label: 'شفافیت در وضعیت انتشار', desc: 'هیچ محصول غیرآماده‌ای به‌عنوان محصول فروشی عرضه نمی‌شود.' },
          { label: 'اطلاع‌رسانی بدون اسپم', desc: 'تنها هنگام آماده شدن نسخه عملیاتی اطلاع دریافت می‌کنید.' },
          { label: 'هماهنگ با اکوسیستم EDX', desc: 'طراحی‌شده برای اتصال یکپارچه با سایت و CRM شما.' },
        ]}
      />

      <div id="products-roadmap">
        {EDX_PRODUCTS.map((prod, idx) => {
          const isAlt = idx % 2 === 1;
          return (
            <section
              key={prod.slug}
              className={`border-b border-[#2D2824]/[0.08] ${isAlt ? 'bg-white' : 'bg-[#FAF8F4]'}`}
            >
              <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div
                  className={`lg:col-span-6 overflow-hidden rounded-3xl border border-[#2D2824]/10 aspect-[16/10] bg-[#F4EFE6] shadow-xs ${
                    isAlt ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={prod.image}
                    alt={pickText(prod.title, 'fa')}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="lg:col-span-6 space-y-6">
                  <div className="flex items-center gap-3 text-xs font-mono">
                    <span className="text-[#B57D00] font-bold tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[#766D64]">
                      {pickText(UI_COPY.common.comingSoon, 'fa')}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2D2824]">
                      {pickText(prod.title, 'fa')}
                    </h2>
                    <p className="text-base font-bold text-[#B57D00]">
                      {pickText(prod.tagline, 'fa')}
                    </p>
                  </div>

                  <p className="text-sm leading-8 text-[#534B44] max-w-xl">
                    {pickText(prod.description, 'fa')}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-4 border-t border-[#2D2824]/[0.08] text-xs text-[#2D2824]">
                    {prod.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="text-[#B57D00] font-bold">•</span>
                        <span>{pickText(f, 'fa')}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    {savedFor[prod.slug] ? (
                      <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">
                        <Check className="h-4 w-4" />
                        <span>ایمیل شما در لیست انتظار ثبت شد.</span>
                      </div>
                    ) : activeProduct === prod.slug ? (
                      <form onSubmit={(e) => handleNotify(e, prod.slug)} className="space-y-3 max-w-lg">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="نام (اختیاری)"
                            className="min-h-[44px] rounded-xl border border-[#2D2824]/15 bg-white px-3.5 py-2 text-sm text-[#2D2824] placeholder:text-[#766D64] focus:outline-none focus:border-[#B57D00]"
                          />
                          <input
                            type="email"
                            required
                            dir="ltr"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="email@example.com"
                            className="min-h-[44px] rounded-xl border border-[#2D2824]/15 bg-white px-3.5 py-2 text-sm text-[#2D2824] placeholder:text-[#766D64] focus:outline-none focus:border-[#B57D00]"
                          />
                        </div>
                        {errorMsg && <p className="text-xs text-red-600">{errorMsg}</p>}
                        <div className="flex items-center gap-3">
                          <button
                            type="submit"
                            disabled={busy}
                            className="min-h-[44px] rounded-full bg-gradient-to-l from-[#FFD633] to-[#F5B000] hover:brightness-105 px-6 py-2 text-xs font-extrabold text-[#2D2824] shadow-xs disabled:opacity-50 cursor-pointer transition-all"
                          >
                            {busy ? pickText(UI_COPY.common.loading, 'fa') : pickText(UI_COPY.common.submit, 'fa')}
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveProduct(null)}
                            className="min-h-[44px] px-4 py-2 text-xs text-[#766D64] hover:text-[#2D2824] cursor-pointer"
                          >
                            {pickText(UI_COPY.common.cancel, 'fa')}
                          </button>
                        </div>
                      </form>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveProduct(prod.slug);
                          setErrorMsg(null);
                        }}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#2D2824]/16 bg-white px-5 py-2.5 text-xs font-bold text-[#2D2824] hover:border-[#B57D00]/50 transition-colors cursor-pointer"
                      >
                        <Bell className="h-3.5 w-3.5 text-[#B57D00]" />
                        <span>{pickText(UI_COPY.common.notifyMe, 'fa')}</span>
                      </button>
                    )}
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
