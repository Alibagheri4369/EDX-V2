import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Layers, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { EDX_ASSETS } from '../../lib/assets';
import { EdxGlassButton, EdxPrimaryButton } from './EdxButtons';

const EDX_DIFFERENTIATORS = [
  {
    title: 'تیم چندتخصصی و هم‌افزا',
    desc: 'به‌جای سپردن پروژه به یک فرد، متخصصان UI/UX، فرانت‌اند، بک‌اند، امنیت و سئو هم‌زمان کنار هم روی نتیجه کار می‌کنند.',
    Icon: Users,
  },
  {
    title: 'کدنویسی کاملاً اختصاصی از صفر',
    desc: 'بدون قالب‌های تکراری و افزونه‌های دست‌وپاگیر؛ هر بخش متناسب با هویت و مدل درآمدی برند شما خلق می‌شود.',
    Icon: Layers,
  },
  {
    title: 'امنیت، سرعت و SXO یکپارچه',
    desc: 'از معماری کد و سرعت بارگذاری تا سئو تکنیکال و آمادگی برای دیده‌شدن در موتورهای جست‌وجو و هوش مصنوعی (GEO).',
    Icon: ShieldCheck,
  },
  {
    title: 'شروع همراهی پس از انتشار',
    desc: 'تحویل وب‌سایت نقطه پایان نیست؛ هدف ما حضور پایدار، اعتمادسازی برند و رشد واقعی کسب‌وکار شما در فضای دیجیتال است.',
    Icon: Sparkles,
  },
];

interface EdxTeamManifestoSectionProps {
  compact?: boolean;
}

/**
 * Editorial Differentiator Manifesto & Official EDX Studio Identity Spread
 * Showcases EDX Studio Lounge ("Design Develop Grow") + Promotional Postcard ("ایده شما، تخصص ما، نتیجه حرفه‌ای")
 * alongside the official, warm, human voice describing why EDX stands apart from template freelancers.
 */
export const EdxTeamManifestoSection: React.FC<EdxTeamManifestoSectionProps> = ({
  compact = false,
}) => {
  return (
    <section className="relative py-20 sm:py-24 bg-[#F6F8FA] border-b border-[#18212A]/[0.08] overflow-hidden">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Editorial Manifesto Narrative (7 Columns) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 text-xs font-extrabold text-[#0F5E72]">
                <span className="h-[2px] w-7 rounded-full bg-[#0F5E72]" aria-hidden="true" />
                <span>تفاوت واقعی EDX با رویکردهای معمولی و قالب‌های آماده</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18212A] leading-snug text-balance">
                پشت هر وب‌سایت موفق، یک تیم متخصص قرار دارد.
              </h2>
            </div>

            <div className="rounded-none rounded-ss-[38px] border border-[#18212A]/12 border-t-2 border-t-[#0F5E72] bg-white p-6 sm:p-8 shadow-[0_20px_50px_-28px_rgba(16,32,46,0.12)] space-y-4 text-sm sm:text-[15.5px] leading-8 text-[#384652]">
              <p>
                ما در <strong className="font-extrabold text-[#18212A]">EDX</strong> باور داریم طراحی یک وب‌سایت حرفه‌ای، فراتر از کنار هم قرار دادن چند صفحه و المان گرافیکی است. یک وب‌سایت خوب باید هویت برند شما را به‌درستی نمایش دهد، تجربه‌ای لذت‌بخش برای مخاطبانتان بسازد و در نهایت به رشد کسب‌وکارتان کمک کند.
              </p>
              <p>
                تفاوت ما از همین‌جا شروع می‌شود. برخلاف رویکردهای تک‌نفره، <strong className="font-extrabold text-[#0F5E72]">EDX</strong> یک تیم متشکل از متخصصان حوزه‌های مختلف طراحی و توسعه وب است؛ افرادی با تجربه و مهارت‌های مکمل که در کنار یکدیگر کار می‌کنند تا هر پروژه از جنبه‌های مختلف، با دقت و کیفیت بالایی اجرا شود.
              </p>
              <p>
                ما از فناوری‌های روز، ابزارهای پیشرفته و کامپوننت‌های تخصصی استفاده می‌کنیم تا وب‌سایت‌هایی کاملاً اختصاصی، با طراحی منحصربه‌فرد و کدنویسی اصولی خلق کنیم؛ نه قالب‌های تکراری و وب‌سایت‌هایی که صرفاً ظاهر زیبایی دارند.
              </p>
              <p>
                از طراحی رابط کاربری (UI/UX) و هویت بصری برند گرفته تا توسعه اختصاصی، امنیت، بهینه‌سازی سرعت، سئو تکنیکال، <strong className="font-semibold text-[#18212A]">SXO</strong> و آماده‌سازی زیرساخت وب‌سایت برای دیده‌شدن در موتورهای جست‌وجو و پلتفرم‌های مبتنی بر هوش مصنوعی (<strong className="font-semibold text-[#18212A]">GEO</strong>)، تلاش می‌کنیم تمام جزئیات مهم پروژه شما را در نظر بگیریم.
              </p>

              <div className="pt-3 border-t border-[#18212A]/[0.08] space-y-2">
                <p className="font-bold text-[#18212A]">
                  برای ما، تحویل یک وب‌سایت پایان کار نیست؛ بلکه شروع حضور حرفه‌ای کسب‌وکار شما در فضای دیجیتال است. به همین دلیل، کیفیت در تمام مراحل کار برایمان اولویت دارد و سعی می‌کنیم نتیجه نهایی چیزی فراتر از یک وب‌سایت معمولی باشد.
                </p>
                <p className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#0F5E72]">
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#0F5E72]" />
                  <span>
                    ما در EDX به کیفیت کارمان متعهدیم؛ نمونه‌کارهایمان را ببینید و خودتان درباره نتیجه قضاوت کنید.
                  </span>
                </p>
              </div>
            </div>

            {/* 4 Clean Editorial Distinction Pillars */}
            {!compact && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {EDX_DIFFERENTIATORS.map((item, idx) => {
                  const Icon = item.Icon;
                  return (
                    <div
                      key={item.title}
                      className={`rounded-none ${
                        idx === 0 ? 'rounded-se-[22px]' : idx === 3 ? 'rounded-es-[22px]' : ''
                      } border border-[#18212A]/12 bg-white p-4 sm:p-5 space-y-2 hover:border-[#F2B200] transition-colors`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-none bg-[#ECF5F8] text-[#0F5E72] shrink-0">
                          <Icon className="h-4.5 w-4.5" />
                        </span>
                        <h3 className="text-sm font-extrabold text-[#18212A]">{item.title}</h3>
                      </div>
                      <p className="text-xs leading-6 text-[#43505C]">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <EdxPrimaryButton to="/portfolio" size="lg" pill>
                <span>مشاهده نمونه‌کارهای واقعی EDX</span>
                <ArrowLeft className="h-4 w-4" />
              </EdxPrimaryButton>
              <EdxGlassButton to="/contact" size="lg" pill>
                <span>گفت‌وگوی مستقیم با تیم</span>
              </EdxGlassButton>
            </div>
          </div>

          {/* Real EDX Studio Visual Carrier: Ref-2 Organic Blob Studio Photo + Ref-3 Offset Framed Brand Postcard (5 Columns) */}
          <div className="lg:col-span-5 space-y-7 lg:sticky lg:top-28">
            {/* Primary Frame: Ref-2 Organic Asymmetric Contour around Studio Lounge */}
            <div className="relative pt-2">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 -end-2 h-4/5 w-4/5 edx-organic-blob bg-gradient-to-br from-[#FFD43B]/30 via-[#0F5E72]/20 to-transparent"
              />
              <div className="group relative overflow-hidden edx-organic-blob border-2 border-[#18212A]/15 bg-[#141C24] text-white shadow-[0_26px_62px_-24px_rgba(16,32,46,0.34)]">
                <div className="relative aspect-[16/11] overflow-hidden">
                  <img
                    src={EDX_ASSETS.edxLoungeStudio}
                    alt="استودیو طراحی و مهندسی EDX — Design Develop Grow"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F171F]/88 via-[#0F171F]/20 to-transparent" />
                  <div className="absolute inset-x-8 bottom-6 flex items-end justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-bold text-[#FFD43B]">
                        استودیو طراحی و مهندسی وب EDX
                      </div>
                      <div className="text-sm font-extrabold text-white mt-0.5">
                        همکاری چندتخصصی برای خلق تجربه‌ای ماندگار
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Secondary Card: Ref-3 Offset Sharp Architectural Gold/Navy Backing Frame */}
            <div className="relative ps-3 pt-3">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 start-0 h-[calc(100%-12px)] w-[calc(100%-12px)] bg-[#FFD43B] border border-[#18212A]/15"
              />
              <div className="group relative overflow-hidden rounded-none rounded-es-[30px] border border-[#18212A]/16 bg-white shadow-[0_20px_50px_-24px_rgba(16,32,46,0.22)]">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#141A20]">
                  <img
                    src={EDX_ASSETS.edxBrandPostcard}
                    alt="کارت هویت و معرفی خدمات تخصصی تیم طراحی سایت EDX"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                </div>
                <div className="p-5 flex items-center justify-between gap-4 border-t border-[#18212A]/[0.08]">
                  <div className="space-y-0.5">
                    <div className="text-sm font-extrabold text-[#18212A]">
                      ایده شما. تخصص ما. نتیجه حرفه‌ای.
                    </div>
                    <p className="text-xs text-[#43505C]">
                      از طراحی UI/UX و وب‌اپلیکیشن تا سئو، فروشگاه و استقرار ابری
                    </p>
                  </div>
                  <Link
                    to="/pricing"
                    className="text-xs font-extrabold text-[#0F5E72] hover:text-[#B87D00] whitespace-nowrap shrink-0 transition-colors"
                  >
                    برآورد هزینه →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
