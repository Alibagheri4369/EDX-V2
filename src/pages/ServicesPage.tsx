import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calculator,
  Check,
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
  X,
} from 'lucide-react';
import { EDX_SERVICES, PROCESS_STEPS, type ServiceItem } from '../data/catalog';
import { pickText } from '../i18n/translations';
import { EdxGlassButton, EdxPrimaryButton } from '../components/ui/EdxButtons';
import { SegmentedTabs } from '../components/ui/InteractiveShowcaseBlocks';
import { EdxAccordion, EdxTabs } from '../components/ui/EdxUiKit';
import { ServiceShowcaseBentoCard } from '../components/ui/ServiceShowcaseBentoCard';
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
      <div className="bg-[#F6F8FA] text-[#18212A] pb-24">
        <PageLandingHero
          kicker={CATEGORY_LABEL[selectedService.category]}
          title={pickText(selectedService.title, 'fa')}
          subtitle={pickText(selectedService.longDesc, 'fa')}
          image={selectedService.image || EDX_ASSETS.heroServicesTopic}
          imageAlt={selectedService.title.fa}
          breadcrumb={
            <nav aria-label="مسیر صفحه" className="flex flex-wrap items-center gap-2 text-xs text-[#64717D]">
              <Link to="/" className="hover:text-[#0F5E72]">صفحه اصلی</Link>
              <span>/</span>
              <Link to="/services" className="hover:text-[#0F5E72]">خدمات</Link>
              <span>/</span>
              <span className="font-semibold text-[#18212A]">{selectedService.title.fa}</span>
            </nav>
          }
          actions={
            <>
              <EdxPrimaryButton to={pricingHref} size="lg" pill>
                <Calculator className="h-4 w-4 text-[#18212A]" />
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
              <div className="relative pt-3 ps-3">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 start-0 bottom-3 end-3 bg-[#0F5E72]"
                />
                <div className="relative rounded-none rounded-ss-[34px] border border-[#18212A]/15 bg-white p-2.5 shadow-[0_24px_60px_-20px_rgba(15,35,50,0.2)]">
                  <div className="aspect-[4/3] overflow-hidden rounded-none rounded-ss-[26px] bg-[#ECF1F5]">
                    <img
                      src={selectedService.image}
                      alt={selectedService.title.fa}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="px-3 pt-3 pb-1 flex items-center justify-between text-xs text-[#43505C]">
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#18212A]">
                      <Icon className="h-4 w-4 text-[#0F5E72]" />
                      <span>{selectedService.title.fa}</span>
                    </span>
                    <span className="font-bold text-[#0F5E72]">طراحی اختصاصی</span>
                  </div>
                </div>
              </div>
            ) : undefined
          }
        />

        <div className="mx-auto max-w-[1280px] px-5 pt-14 sm:px-8 space-y-16">

          {/* Problem / Audience / Real Example (Asymmetric Architectural Triad) */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-none rounded-se-[28px] border border-[#18212A]/10 border-t-2 border-t-[#0F5E72]/40 bg-white space-y-2.5 shadow-2xs">
              <div className="flex items-center justify-between text-xs font-extrabold text-[#0F5E72]">
                <span>مناسب چه کسب‌وکارهایی؟</span>
                <Users className="h-4 w-4" />
              </div>
              <p className="text-sm leading-7 text-[#43505C]">
                {pickText(selectedService.whoNeedsIt, 'fa')}
              </p>
            </div>
            <div className="p-6 rounded-none border border-[#18212A]/10 border-t-2 border-t-[#FFD43B] bg-white space-y-2.5 shadow-2xs">
              <div className="flex items-center justify-between text-xs font-extrabold text-[#0F5E72]">
                <span>چه مشکلی را برطرف می‌کند؟</span>
                <SearchCheck className="h-4 w-4" />
              </div>
              <p className="text-sm leading-7 text-[#43505C]">
                {pickText(selectedService.problemSolved, 'fa')}
              </p>
            </div>
            <div className="p-6 rounded-none rounded-es-[28px] border border-[#0F5E72]/25 border-t-2 border-t-[#0F5E72] bg-[#ECF5F8] space-y-2.5 shadow-2xs">
              <div className="flex items-center justify-between text-xs font-extrabold text-[#0F5E72]">
                <span>مثال کاربرد واقعی</span>
                <Layers className="h-4 w-4" />
              </div>
              <p className="text-sm leading-7 text-[#18212A]">
                {pickText(selectedService.exampleScenario, 'fa')}
              </p>
            </div>
          </section>

          {/* Radix Tabbed Specification Workbench */}
          <section className="rounded-none rounded-ss-[36px] border border-[#18212A]/12 bg-white p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#18212A]/[0.08]">
              <div>
                <div className="text-xs font-bold text-[#0F5E72]">جزئیات فنی و اجرایی خدمت</div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#18212A] mt-0.5">
                  امکانات، خروجی‌های تحویلی و پیش‌نیازهای شروع
                </h2>
              </div>
            </div>

            <EdxTabs
              layoutId={`edx-svc-detail-${selectedService.slug}`}
              defaultValue="features"
              items={[
                {
                  value: 'features',
                  label: 'قابلیت‌ها و خروجی تحویلی',
                  content: (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-1">
                      <div className="p-6 rounded-none border border-[#18212A]/10 bg-[#F6F8FA] space-y-4">
                        <h3 className="text-base font-extrabold text-[#18212A]">
                          ویژگی‌ها و قابلیت‌های کلیدی
                        </h3>
                        <ul className="space-y-3">
                          {selectedService.features.map((f, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-sm leading-7 text-[#43505C]">
                              <Check className="h-4 w-4 text-[#0F5E72] shrink-0 mt-1.5" />
                              <span>{pickText(f, 'fa')}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-6 rounded-none border border-[#18212A]/10 bg-[#F6F8FA] space-y-4">
                        <h3 className="text-base font-extrabold text-[#18212A]">
                          مواردی که تحویل می‌گیرید
                        </h3>
                        <ul className="space-y-3">
                          {selectedService.deliverables.map((d, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-sm leading-7 text-[#43505C]">
                              <span className="font-mono text-xs font-bold text-[#0F5E72] pt-1 tabular-nums">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <span>{pickText(d, 'fa')}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ),
                },
                {
                  value: 'prerequisites',
                  label: 'پیش‌نیازها و پشتیبانی بعدی',
                  content: (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-1">
                      <div className="p-6 rounded-none border border-[#18212A]/10 bg-[#ECF1F5]/75 space-y-4">
                        <h3 className="text-base font-extrabold text-[#18212A]">
                          برای شروع به چه اطلاعاتی نیاز داریم؟
                        </h3>
                        <ul className="space-y-2.5 text-sm leading-7 text-[#43505C]">
                          {selectedService.neededToStart.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span className="text-[#0F5E72] font-bold">•</span>
                              <span>{pickText(item, 'fa')}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-6 rounded-none border border-[#0F5E72]/20 bg-[#ECF5F8] space-y-3">
                        <h3 className="text-base font-extrabold text-[#18212A]">
                          پشتیبانی و توسعه پس از تحویل پروژه
                        </h3>
                        <p className="text-sm leading-8 text-[#43505C]">
                          {pickText(selectedService.afterDelivery, 'fa')}
                        </p>
                      </div>
                    </div>
                  ),
                },
                {
                  value: 'pricing-factors',
                  label: 'عوامل مؤثر بر هزینه و زمان',
                  content: (
                    <div className="p-6 rounded-none border border-[#18212A]/10 bg-[#F6F8FA] space-y-4 mt-1">
                      <h3 className="text-base font-extrabold text-[#18212A]">
                        عوامل مؤثر بر هزینه و زمان اجرا
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm leading-7 text-[#43505C]">
                        {selectedService.pricingFactors.map((factor, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 rounded-none border border-[#18212A]/[0.08] bg-white p-3.5"
                          >
                            <span className="font-mono text-xs font-bold text-[#0F5E72] pt-1 tabular-nums">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span>{pickText(factor, 'fa')}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ),
                },
              ]}
            />
          </section>

          {/* Delivery Timeline Summary */}
          <section className="p-7 rounded-none border border-[#18212A]/10 bg-white space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-extrabold text-[#18212A]">روند اجرای پروژه در EDX</h2>
              <span className="text-xs font-bold text-[#0F5E72]">۷ گام شفاف تا تحویل نهایی</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
              {PROCESS_STEPS.map((st, idx) => (
                <div
                  key={st.step}
                  className="p-3.5 rounded-none border border-[#18212A]/[0.08] border-t-2 border-t-[#0F5E72]/35 bg-[#F6F8FA] hover:border-t-[#F2B200] hover:border-[#0F5E72]/40 transition-colors space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#0F5E72] tabular-nums">
                      {st.step}
                    </span>
                    <span className="text-[10px] font-bold text-[#64717D]">گام {idx + 1}</span>
                  </div>
                  <div className="text-xs font-bold text-[#18212A]">{st.title}</div>
                  <div className="text-[11px] leading-5 text-[#64717D]">{st.desc.fa}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Service FAQs (Radix Accordion) */}
          {selectedService.faqs.length > 0 && (
            <section className="space-y-5">
              <h2 className="text-xl font-extrabold text-[#18212A]">سؤالات متداول این خدمت</h2>
              <EdxAccordion
                defaultValue="svc-faq-0"
                items={selectedService.faqs.map((faq, idx) => ({
                  id: `svc-faq-${idx}`,
                  question: pickText(faq.q, 'fa'),
                  answer: pickText(faq.a, 'fa'),
                }))}
              />
            </section>
          )}

          {/* Related Services & Back Link */}
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-[#18212A]">سایر خدمات مرتبط</h2>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#18212A] hover:text-[#0F5E72]"
              >
                <ArrowRight className="h-3.5 w-3.5" />
                <span>بازگشت به فهرست کل خدمات</span>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedFill.map((rel, idx) => (
                <Link
                  key={rel.slug}
                  to={`/services/${rel.slug}`}
                  className={`p-5 border border-[#18212A]/10 bg-white hover:border-[#0F5E72]/45 transition-all space-y-2 ${
                    idx === 0
                      ? 'rounded-none rounded-se-[24px]'
                      : idx === 2
                        ? 'rounded-none rounded-es-[24px]'
                        : 'rounded-none'
                  }`}
                >
                  <div className="text-[11px] font-bold text-[#0F5E72]">
                    {CATEGORY_LABEL[rel.category]}
                  </div>
                  <div className="text-base font-bold text-[#18212A]">{rel.title.fa}</div>
                  <p className="text-xs leading-6 text-[#64717D] line-clamp-2">{rel.shortDesc.fa}</p>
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
    <div className="bg-[#F6F8FA] text-[#18212A] pb-24">
      <PageLandingHero
        kicker="مرکز خدمات دیجیتال EDX"
        title="خدمات طراحی سایت، فروشگاه اینترنتی، سئو، CRM و اتوماسیون"
        subtitle={`از طراحی وب‌سایت اختصاصی و فروشگاه اینترنتی تا سئو، گوگل ادز، سامانه CRM و اتوماسیون هوشمند؛ هر یک از ${EDX_SERVICES.length.toLocaleString('fa-IR')} خدمت EDX را با توضیح روشن کاربرد و برآورد هزینه ببینید.`}
        image={EDX_ASSETS.heroServicesTopic}
        imageAlt="مرکز خدمات دیجیتال استودیو EDX"
        scrollTargetId="services-catalog"
        scrollLabel="مشاهده فهرست خدمات"
        actions={
          <EdxPrimaryButton to="/pricing" size="lg" pill>
            <Calculator className="h-4 w-4 text-[#18212A]" />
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
        {/* Interactive Category Tabs + Search Toolbar */}
        <div className="flex flex-col gap-4 pb-6 border-b border-[#18212A]/[0.08]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <SegmentedTabs
              options={CATEGORY_FILTER}
              value={category}
              onChange={setCategory}
              layoutId="edx-services-page-tab"
            />

            <div className="relative w-full lg:w-80">
              <Search className="h-4 w-4 absolute start-3.5 top-1/2 -translate-y-1/2 text-[#64717D]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جست‌وجوی خدمت (مثلاً فروشگاه، CRM)..."
                className="w-full min-h-[44px] ps-10 pe-10 py-2 rounded-none border border-[#18212A]/16 bg-white text-xs text-[#18212A] placeholder:text-[#64717D] focus:outline-none focus:border-[#0F5E72]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="پاک کردن جست‌وجو"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#64717D] hover:bg-[#ECF1F5] hover:text-[#18212A] absolute end-2 top-1/2 -translate-y-1/2 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#64717D] tabular-nums">
            <span>
              نمایش{' '}
              <strong className="text-[#0F5E72] font-extrabold">
                {filteredServices.length.toLocaleString('fa-IR')}
              </strong>{' '}
              خدمت از {EDX_SERVICES.length.toLocaleString('fa-IR')}
            </span>
            {(category !== 'all' || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setCategory('all');
                  setSearchQuery('');
                }}
                className="text-xs font-bold text-[#0F5E72] hover:underline cursor-pointer"
              >
                بازنشانی فیلترها
              </button>
            )}
          </div>
        </div>

        {/* Service Cards */}
        {filteredServices.length === 0 ? (
          <div className="p-12 rounded-none border border-[#18212A]/10 bg-white text-center space-y-3">
            <p className="text-sm text-[#64717D]">خدمتی با این عبارت پیدا نشد.</p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setSearchQuery('');
              }}
              className="px-5 py-2 rounded-full bg-gradient-to-l from-[#FFD43B] to-[#E6A200] text-[#18212A] text-xs font-extrabold cursor-pointer"
            >
              نمایش همه خدمات
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredServices.map((svc, idx) => {
              const Icon = ICONS[svc.iconName] || Code2;
              const pricingType = PRICING_SERVICE_LINK[svc.slug] || 'pt-corporate';
              return (
                <ServiceShowcaseBentoCard
                  key={svc.slug}
                  service={svc}
                  index={idx}
                  categoryLabel={CATEGORY_LABEL[svc.category]}
                  Icon={Icon}
                  pricingType={pricingType}
                  showAudience
                />
              );
            })}
          </div>
        )}

        {/* Interactive Comparison Matrix: Website vs CMS vs CRM vs Web App */}
        <section className="edx-chamfer-corner relative overflow-hidden rounded-none border border-[#0F5E72]/25 bg-[#121E28] text-[#F6F8FA] p-6 sm:p-10 shadow-[0_24px_60px_-28px_rgba(10,24,36,0.5)] space-y-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-[2px] bg-gradient-to-l from-transparent via-[#FFD43B] to-transparent"
          />

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 max-w-3xl">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#5EEAD4]">
                <span className="h-[2px] w-6 rounded-full bg-[#2DD4BF]" aria-hidden="true" />
                <span>راهنمای انتخاب سریع</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                تفاوت سایت شرکتی، CMS، CRM و وب‌اپلیکیشن به زبان ساده
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                num: '01',
                name: 'سایت شرکتی و معرفی',
                tag: 'Web Presence',
                use: 'معرفی خدمات، ایجاد اعتماد و دریافت درخواست مشاوره یا استعلام قیمت',
                who: 'شرکت‌ها، مجموعه‌های خدماتی، مهندسی و B2B',
                to: '/services/corporate-websites',
                Icon: Building2,
                tone: 'bg-sky-500/18 border-sky-400/35 text-sky-300',
              },
              {
                num: '02',
                name: 'پنل مدیریت محتوا (CMS)',
                tag: 'Content Engine',
                use: 'ویرایش متن‌ها، مقالات، تصاویر، تعرفه‌ها و زبان‌های سایت بدون کدنویسی',
                who: 'تیم‌هایی که محتوا یا قیمت‌ها را مرتب به‌روز می‌کنند',
                to: '/services/cms-development',
                Icon: FileText,
                tone: 'bg-teal-500/18 border-teal-400/35 text-teal-300',
              },
              {
                num: '03',
                name: 'سیستم مدیریت مشتری (CRM)',
                tag: 'Sales Pipeline',
                use: 'ثبت سرنخ‌ها، پیگیری مراحل فروش، پیش‌فاکتور و سابقه مشتریان',
                who: 'تیم‌های فروش و خدماتی که پیگیری پیام و مشتری دارند',
                to: '/services/crm-development',
                Icon: Users,
                tone: 'bg-amber-400/18 border-amber-300/35 text-[#FFD43B]',
              },
              {
                num: '04',
                name: 'وب‌اپلیکیشن اختصاصی',
                tag: 'Custom SaaS',
                use: 'اتوماسیون فرآیندهای داخلی، پورتال مشتریان یا محصول نرم‌افزاری SaaS',
                who: 'کسب‌وکارهایی که فراتر از معرفی سایت به سیستم کاری نیاز دارند',
                to: '/services/web-applications',
                Icon: Layers,
                tone: 'bg-indigo-500/18 border-indigo-400/35 text-indigo-300',
              },
            ].map((row) => {
              const RowIcon = row.Icon;
              return (
                <Link
                  key={row.name}
                  to={row.to}
                  className="group rounded-none border border-white/12 border-t-2 border-t-white/20 bg-white/[0.045] hover:bg-white/[0.09] hover:border-t-[#FFD43B] hover:border-[#2DD4BF]/50 p-5 flex flex-col justify-between gap-5 transition-all"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`inline-flex h-10 w-10 items-center justify-center rounded-none border ${row.tone}`}>
                        <RowIcon className="h-5 w-5" />
                      </span>
                      <span dir="ltr" className="font-mono text-[11px] font-bold text-[#94A3B8] tabular-nums">
                        {row.num} · {row.tag}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-white group-hover:text-[#5EEAD4] transition-colors">
                      {row.name}
                    </h3>
                    <p className="text-xs leading-6 text-[#CBD5E1]">{row.use}</p>
                    <p className="text-[11.5px] leading-6 text-[#94A3B8] pt-2 border-t border-white/10">
                      <strong className="text-white">مناسب: </strong>
                      {row.who}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold text-[#5EEAD4] group-hover:text-[#FFD43B] transition-colors">
                    <span>مشاهده جزئیات</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
