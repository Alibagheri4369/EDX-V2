import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calculator,
  Check,
  ChevronDown,
  Cloud,
  Code2,
  Cpu,
  FileText,
  Globe,
  GraduationCap,
  HardHat,
  Home,
  Layers,
  LifeBuoy,
  Megaphone,
  Palette,
  Plane,
  Scale,
  Search,
  SearchCheck,
  ShoppingBag,
  Smartphone,
  Stethoscope,
  TrendingUp,
  UserCheck,
  Users,
} from 'lucide-react';
import { EDX_SERVICES, PROCESS_STEPS, type ServiceItem } from '../data/catalog';
import { pickText } from '../i18n/translations';
import { EdxGlassButton, EdxPrimaryButton } from '../components/ui/EdxButtons';
import {
  InteractiveSpotlightTile,
  SegmentedTabs,
  type TileTint,
} from '../components/ui/InteractiveShowcaseBlocks';
import { PageLandingHero } from '../components/ui/PageLandingHero';
import { EDX_ASSETS } from '../lib/assets';

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Code2,
  Building2,
  ShoppingBag,
  Layers,
  Users,
  FileText,
  Smartphone,
  Cpu,
  TrendingUp,
  Cloud,
  Palette,
  GraduationCap,
  UserCheck,
  Stethoscope,
  Scale,
  Plane,
  HardHat,
  Home,
  Globe,
  LifeBuoy,
  SearchCheck,
  Megaphone,
};

const CATEGORY_FILTER: Array<{ id: 'all' | ServiceItem['category']; label: string }> = [
  { id: 'all', label: `همه خدمات (${EDX_SERVICES.length.toLocaleString('fa-IR')})` },
  { id: 'web', label: 'طراحی سایت تخصصی و فروش' },
  { id: 'platform', label: 'سامانه، CRM و پشتیبانی' },
  { id: 'ai', label: 'هوش مصنوعی و اتوماسیون' },
  { id: 'growth', label: 'سئو، گوگل ادز، برند و آموزش' },
];

const CATEGORY_LABEL: Record<ServiceItem['category'], string> = {
  web: 'طراحی سایت تخصصی و فروش',
  platform: 'سامانه، CRM و پشتیبانی',
  ai: 'هوش مصنوعی و اتوماسیون',
  growth: 'سئو، گوگل ادز، برند و آموزش',
};

const CATEGORY_TINT: Record<ServiceItem['category'], TileTint> = {
  web: 'amber',
  platform: 'sky',
  ai: 'violet',
  growth: 'emerald',
};

const PRICING_SERVICE_LINK: Record<string, string> = {
  'custom-websites': 'pt-custom',
  'corporate-websites': 'pt-corporate',
  'personal-websites': 'pt-personal',
  'medical-websites': 'pt-medical',
  'legal-websites': 'pt-legal',
  'tourism-websites': 'pt-tourism',
  'real-estate-websites': 'pt-realestate',
  'construction-websites': 'pt-construction',
  'wordpress-websites': 'pt-wordpress',
  'wordpress-support': 'pt-wordpress',
  ecommerce: 'pt-ecommerce',
  'web-applications': 'pt-webapp',
  'crm-development': 'pt-crm',
  'cms-development': 'pt-cms',
  'pwa-development': 'pt-pwa',
  'ai-automation': 'pt-ai',
  'seo-visibility': 'pt-seo',
  'seo-consulting': 'pt-seo',
  'google-ads': 'pt-google-ads',
  'cloud-devops': 'pt-devops',
  'branding-design': 'pt-branding',
  'academy-training': 'pt-service',
};

export const ServicesPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const [category, setCategory] = useState<'all' | ServiceItem['category']>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const selectedService = useMemo(
    () => (slug ? EDX_SERVICES.find((s) => s.slug === slug) : undefined),
    [slug]
  );

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return EDX_SERVICES.filter((s) => {
      if (category !== 'all' && s.category !== category) return false;
      if (!q) return true;
      return (
        s.title.fa.toLowerCase().includes(q) ||
        s.shortDesc.fa.toLowerCase().includes(q) ||
        s.whoNeedsIt.fa.toLowerCase().includes(q)
      );
    });
  }, [category, searchQuery]);

  // Dedicated Service Detail View (/services/:slug)
  if (selectedService) {
    const Icon = ICONS[selectedService.iconName] || Code2;
    const pricingType = PRICING_SERVICE_LINK[selectedService.slug] || 'pt-corporate';
    const pricingHref = `/pricing?type=${pricingType}`;
    const related = EDX_SERVICES.filter(
      (s) => s.slug !== selectedService.slug && s.category === selectedService.category
    );
    const relatedFill =
      related.length >= 3
        ? related.slice(0, 3)
        : [
            ...related,
            ...EDX_SERVICES.filter(
              (s) => s.slug !== selectedService.slug && s.category !== selectedService.category
            ),
          ].slice(0, 3);

    return (
      <div className="bg-[#FAF8F4] text-[#2D2824] pb-24">
        <PageLandingHero
          kicker={CATEGORY_LABEL[selectedService.category]}
          title={pickText(selectedService.title, 'fa')}
          subtitle={pickText(selectedService.longDesc, 'fa')}
          image={EDX_ASSETS.heroLandingServices}
          imageAlt={selectedService.title.fa}
          breadcrumb={
            <nav aria-label="مسیر صفحه" className="flex flex-wrap items-center gap-2 text-xs text-[#766D64]">
              <Link to="/" className="hover:text-[#2D2824]">صفحه اصلی</Link>
              <span>/</span>
              <Link to="/services" className="hover:text-[#2D2824]">خدمات</Link>
              <span>/</span>
              <span className="font-semibold text-[#2D2824]">{selectedService.title.fa}</span>
            </nav>
          }
          actions={
            <>
              <EdxPrimaryButton to={pricingHref} size="lg" pill>
                <Calculator className="h-4 w-4 text-[#2D2824]" />
                <span>محاسبه هزینه تقریبی</span>
                <ArrowLeft className="h-4 w-4" />
              </EdxPrimaryButton>
              <EdxGlassButton to={`/contact?service=${selectedService.slug}`} size="lg" pill>
                <span>درخواست مشاوره رایگان</span>
              </EdxGlassButton>
            </>
          }
          sideContent={
            selectedService.image ? (
              <div className="rounded-3xl border border-[#2D2824]/12 bg-white/92 backdrop-blur-md p-2.5 shadow-[0_24px_60px_-20px_rgba(45,40,36,0.22)]">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#F4EFE6]">
                  <img
                    src={selectedService.image}
                    alt={selectedService.title.fa}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="px-3 pt-3 pb-1 flex items-center justify-between text-xs text-[#534B44]">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#2D2824]">
                    <Icon className="h-4 w-4 text-[#B57D00]" />
                    <span>{selectedService.title.fa}</span>
                  </span>
                  <span className="font-bold text-[#B57D00]">طراحی اختصاصی</span>
                </div>
              </div>
            ) : undefined
          }
        />

        <div className="mx-auto max-w-[1280px] px-5 pt-14 sm:px-8 space-y-16">

          {/* Problem / Audience / Real Example */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-2xl border border-[#2D2824]/10 bg-white space-y-2.5">
              <div className="text-xs font-bold text-[#B57D00]">مناسب چه کسب‌وکارهایی؟</div>
              <p className="text-sm leading-7 text-[#534B44]">
                {pickText(selectedService.whoNeedsIt, 'fa')}
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-[#2D2824]/10 bg-white space-y-2.5">
              <div className="text-xs font-bold text-[#B57D00]">چه مشکلی را برطرف می‌کند؟</div>
              <p className="text-sm leading-7 text-[#534B44]">
                {pickText(selectedService.problemSolved, 'fa')}
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-[#2D2824]/10 bg-[#F4EFE6] space-y-2.5">
              <div className="text-xs font-bold text-[#2D2824]">مثال کاربرد واقعی</div>
              <p className="text-sm leading-7 text-[#534B44]">
                {pickText(selectedService.exampleScenario, 'fa')}
              </p>
            </div>
          </section>

          {/* Features & Deliverables */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="p-7 rounded-3xl border border-[#2D2824]/10 bg-white space-y-5">
              <h2 className="text-xl font-extrabold text-[#2D2824]">ویژگی‌ها و قابلیت‌های کلیدی</h2>
              <ul className="space-y-3">
                {selectedService.features.map((f, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm leading-7 text-[#534B44]">
                    <Check className="h-4 w-4 text-[#B57D00] shrink-0 mt-1.5" />
                    <span>{pickText(f, 'fa')}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-7 rounded-3xl border border-[#2D2824]/10 bg-white space-y-5">
              <h2 className="text-xl font-extrabold text-[#2D2824]">مواردی که تحویل می‌گیرید</h2>
              <ul className="space-y-3">
                {selectedService.deliverables.map((d, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm leading-7 text-[#534B44]">
                    <span className="font-mono text-xs font-bold text-[#B57D00] pt-1 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{pickText(d, 'fa')}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-[#2D2824]/[0.08] space-y-1.5">
                <div className="text-xs font-bold text-[#2D2824]">بعد از تحویل پروژه</div>
                <p className="text-xs sm:text-sm leading-7 text-[#766D64]">
                  {pickText(selectedService.afterDelivery, 'fa')}
                </p>
              </div>
            </div>
          </section>

          {/* Prerequisites & Pricing Factors */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="p-7 rounded-3xl border border-[#2D2824]/10 bg-[#F4EFE6] space-y-4">
              <h2 className="text-lg font-extrabold text-[#2D2824]">برای شروع به چه اطلاعاتی نیاز داریم؟</h2>
              <ul className="space-y-2.5 text-sm leading-7 text-[#534B44]">
                {selectedService.neededToStart.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-[#B57D00] font-bold">•</span>
                    <span>{pickText(item, 'fa')}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-7 rounded-3xl border border-[#2D2824]/10 bg-[#F4EFE6] space-y-4">
              <h2 className="text-lg font-extrabold text-[#2D2824]">عوامل مؤثر بر هزینه و زمان اجرا</h2>
              <ul className="space-y-2.5 text-sm leading-7 text-[#534B44]">
                {selectedService.pricingFactors.map((factor, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-[#B57D00] font-bold">•</span>
                    <span>{pickText(factor, 'fa')}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Delivery Timeline Summary */}
          <section className="p-7 rounded-3xl border border-[#2D2824]/10 bg-white space-y-6">
            <h2 className="text-xl font-extrabold text-[#2D2824]">روند اجرای پروژه در EDX</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
              {PROCESS_STEPS.map((st) => (
                <div
                  key={st.step}
                  className="p-3.5 rounded-2xl border border-[#2D2824]/[0.08] bg-[#FAF8F4] space-y-1.5"
                >
                  <div className="font-mono text-xs font-bold text-[#B57D00] tabular-nums">{st.step}</div>
                  <div className="text-xs font-bold text-[#2D2824]">{st.title}</div>
                  <div className="text-[11px] leading-5 text-[#766D64]">{st.desc.fa}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Service FAQs */}
          {selectedService.faqs.length > 0 && (
            <section className="p-7 rounded-3xl border border-[#2D2824]/10 bg-white space-y-5">
              <h2 className="text-xl font-extrabold text-[#2D2824]">سؤالات متداول این خدمت</h2>
              <div className="divide-y divide-[#2D2824]/10">
                {selectedService.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={idx} className="py-4 first:pt-1 last:pb-1">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between gap-4 text-start cursor-pointer"
                      >
                        <span className="text-sm font-bold text-[#2D2824]">{pickText(faq.q, 'fa')}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-[#766D64] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180 text-[#B57D00]' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <p className="pt-3 text-sm leading-7 text-[#534B44]">
                              {pickText(faq.a, 'fa')}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Related Services & Back Link */}
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-[#2D2824]">سایر خدمات مرتبط</h2>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#2D2824] hover:text-[#B57D00]"
              >
                <ArrowRight className="h-3.5 w-3.5" />
                <span>بازگشت به فهرست کل خدمات</span>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedFill.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/services/${rel.slug}`}
                  className="p-5 rounded-2xl border border-[#2D2824]/10 bg-white hover:border-[#B57D00]/45 transition-all space-y-2"
                >
                  <div className="text-[11px] font-bold text-[#B57D00]">
                    {CATEGORY_LABEL[rel.category]}
                  </div>
                  <div className="text-base font-bold text-[#2D2824]">{rel.title.fa}</div>
                  <p className="text-xs leading-6 text-[#766D64] line-clamp-2">{rel.shortDesc.fa}</p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    );
  }

  // Main Services Catalog (/services)
  return (
    <div className="bg-[#FAF8F4] text-[#2D2824] pb-24">
      <PageLandingHero
        kicker="مرکز خدمات دیجیتال EDX"
        title="خدمات طراحی سایت، فروشگاه اینترنتی، سئو، CRM و اتوماسیون"
        subtitle={`تمامی ${EDX_SERVICES.length.toLocaleString('fa-IR')} خدمت تخصصی EDX در حوزه‌های طراحی سایت مشاغل، فروشگاه، سئو و گوگل ادز، CRM و اتوماسیون با توضیح شفاف کاربرد و محاسبه هزینه تقریبی در دسترس شماست.`}
        image={EDX_ASSETS.heroLandingServices}
        imageAlt="مرکز خدمات دیجیتال استودیو EDX"
        scrollTargetId="services-catalog"
        scrollLabel="مشاهده فهرست خدمات"
        actions={
          <EdxPrimaryButton to="/pricing" size="lg" pill>
            <Calculator className="h-4 w-4 text-[#2D2824]" />
            <span>محاسبه هزینه تقریبی پروژه</span>
          </EdxPrimaryButton>
        }
        highlights={[
          { label: 'طراحی سایت مشاغل و فروش', desc: 'شرکتی، فروشگاهی، پزشکی، املاک، وکالت و گردشگری.' },
          { label: 'سامانه‌ها، CRM و امنیت', desc: 'پنل مدیریت، پورتال مشتری، سرور ابری و نگهداری.' },
          { label: 'سئو، گوگل ادز و هوش مصنوعی', desc: 'رشد ورودی ارگانیک، تبلیغات هدفمند و اتوماسیون.' },
        ]}
      />

      <div id="services-catalog" className="mx-auto max-w-[1320px] px-5 pt-14 sm:px-8 space-y-14">
        {/* Interactive Category Tabs + Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#2D2824]/[0.08]">
          <SegmentedTabs
            options={CATEGORY_FILTER}
            value={category}
            onChange={setCategory}
            layoutId="edx-services-page-tab"
          />

          <div className="relative w-full lg:w-72">
            <Search className="h-4 w-4 absolute start-3.5 top-1/2 -translate-y-1/2 text-[#766D64]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="جست‌وجوی خدمت (مثلاً فروشگاه، CRM)..."
              className="w-full min-h-[42px] ps-10 pe-4 py-2 rounded-full border border-[#2D2824]/14 bg-white text-xs text-[#2D2824] placeholder:text-[#766D64] focus:outline-none focus:border-[#B57D00]"
            />
          </div>
        </div>

        {/* Service Cards */}
        {filteredServices.length === 0 ? (
          <div className="p-12 rounded-3xl border border-[#2D2824]/10 bg-white text-center space-y-3">
            <p className="text-sm text-[#766D64]">خدمتی با این عبارت پیدا نشد.</p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setSearchQuery('');
              }}
              className="px-5 py-2 rounded-full bg-gradient-to-l from-[#FFD633] to-[#F5B000] text-[#2D2824] text-xs font-extrabold cursor-pointer"
            >
              نمایش همه خدمات
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((svc, idx) => {
              const Icon = ICONS[svc.iconName] || Code2;
              const pricingType = PRICING_SERVICE_LINK[svc.slug] || 'pt-corporate';
              return (
                <InteractiveSpotlightTile
                  key={svc.slug}
                  backdropSrc={svc.image}
                  tint={CATEGORY_TINT[svc.category]}
                  className="overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {svc.image && (
                      <Link
                        to={`/services/${svc.slug}`}
                        className="block aspect-[16/10] overflow-hidden bg-[#F4EFE6] border-b border-[#2D2824]/[0.08]"
                      >
                        <img
                          src={svc.image}
                          alt={svc.title.fa}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover hover:scale-[1.03] transition-transform duration-500"
                        />
                      </Link>
                    )}

                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#B57D00]">
                          <Icon className="h-4 w-4 text-[#2D2824]" />
                          <span>{CATEGORY_LABEL[svc.category]}</span>
                        </div>
                        <span className="font-mono text-xs font-bold text-[#766D64] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>

                      <Link to={`/services/${svc.slug}`} className="block">
                        <h2 className="text-lg font-extrabold text-[#2D2824] hover:text-[#B57D00] transition-colors">
                          {svc.title.fa}
                        </h2>
                      </Link>

                      <p className="text-sm leading-7 text-[#534B44]">{svc.shortDesc.fa}</p>

                      <div className="pt-2 text-xs leading-6 text-[#766D64]">
                        <strong className="text-[#2D2824]">مناسب: </strong>
                        {svc.whoNeedsIt.fa}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-4 bg-white/80 backdrop-blur-xs border-t border-[#2D2824]/[0.08] flex items-center justify-between gap-3 text-xs">
                    <Link
                      to={`/services/${svc.slug}`}
                      className="inline-flex items-center gap-1.5 font-bold text-[#2D2824] hover:text-[#B57D00]"
                    >
                      <span>توضیحات کامل و FAQ</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to={`/pricing?type=${pricingType}`}
                      className="font-bold text-[#B57D00] hover:text-[#2D2824]"
                    >
                      محاسبه هزینه تقریبی
                    </Link>
                  </div>
                </InteractiveSpotlightTile>
              );
            })}
          </div>
        )}

        {/* Plain-Language Comparison Matrix: Website vs CMS vs CRM vs Web App */}
        <section className="rounded-3xl border border-[#2D2824]/10 bg-white p-6 sm:p-10 space-y-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-bold text-[#B57D00]">راهنمای انتخاب سریع</div>
            <h2 className="text-2xl font-extrabold text-[#2D2824]">
              تفاوت سایت شرکتی، CMS، CRM و وب‌اپلیکیشن به زبان ساده
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm text-start border-collapse">
              <thead>
                <tr className="border-b border-[#2D2824]/12 text-[#766D64]">
                  <th className="py-3.5 px-4 text-start font-bold">راهکار</th>
                  <th className="py-3.5 px-4 text-start font-bold">کاربرد اصلی</th>
                  <th className="py-3.5 px-4 text-start font-bold">برای چه تیمی مناسب است؟</th>
                  <th className="py-3.5 px-4 text-end font-bold">لینک</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2D2824]/[0.08]">
                {[
                  {
                    name: 'سایت شرکتی و معرفی',
                    use: 'معرفی خدمات، ایجاد اعتماد و دریافت درخواست مشاوره یا استعلام قیمت',
                    who: 'شرکت‌ها، مجموعه‌های خدماتی، مهندسی و B2B',
                    to: '/services/corporate-websites',
                  },
                  {
                    name: 'پنل مدیریت محتوا (CMS)',
                    use: 'ویرایش متن‌ها، مقالات، تصاویر، تعرفه‌ها و زبان‌های سایت بدون کدنویسی',
                    who: 'تیم‌هایی که محتوا یا قیمت‌ها را مرتب به‌روز می‌کنند',
                    to: '/services/cms-development',
                  },
                  {
                    name: 'سیستم مدیریت مشتری (CRM)',
                    use: 'ثبت سرنخ‌ها، پیگیری مراحل فروش، پیش‌فاکتور و سابقه مشتریان',
                    who: 'تیم‌های فروش و خدماتی که پیگیری پیام و مشتری دارند',
                    to: '/services/crm-development',
                  },
                  {
                    name: 'وب‌اپلیکیشن اختصاصی',
                    use: 'اتوماسیون فرآیندهای داخلی، پورتال مشتریان یا محصول نرم‌افزاری SaaS',
                    who: 'کسب‌وکارهایی که فراتر از معرفی سایت به سیستم کاری نیاز دارند',
                    to: '/services/web-applications',
                  },
                ].map((row) => (
                  <tr key={row.name} className="hover:bg-[#FAF8F4]">
                    <td className="py-4 px-4 font-bold text-[#2D2824] whitespace-nowrap">{row.name}</td>
                    <td className="py-4 px-4 text-[#534B44]">{row.use}</td>
                    <td className="py-4 px-4 text-[#766D64]">{row.who}</td>
                    <td className="py-4 px-4 text-end whitespace-nowrap">
                      <Link
                        to={row.to}
                        className="inline-flex items-center gap-1 font-bold text-[#2D2824] hover:text-[#B57D00]"
                      >
                        <span>مشاهده</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};
