import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { EDX_ASSETS } from '../lib/assets';
import { EdxGlassButton, EdxPrimaryButton } from '../components/ui/EdxButtons';
import { PageLandingHero } from '../components/ui/PageLandingHero';
import { AboutCapabilitiesShowcase } from '../components/ui/AboutCapabilitiesShowcase';
import { EdxTeamManifestoSection } from '../components/ui/EdxTeamManifestoSection';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#F6F8FA] text-[#18212A]">
      <PageLandingHero
        kicker="داستان و فلسفه استودیو EDX"
        title="وب‌سایت برای ما یک ویترین تزئینی نیست؛ ابزار فروش و اعتبار برند شماست."
        subtitle="EDX از کنار هم قرار گرفتن سه ستون شکل گرفته است: مهندسی دقیق (Engineering)، توسعه اصولی (Development) و تجربه دلنشین کاربر (Experience). ما کنار کسب‌وکارهای ایرانی و بین‌المللی می‌ایستیم تا به‌جای سایت‌های تکراری و کند، پلتفرمی سریع، خوش‌دست و ماندگار بسازیم."
        image={EDX_ASSETS.studioTeam}
        imageAlt="فضای کاری و استودیو طراحی و مهندسی EDX"
        scrollTargetId="about-studio-details"
        scrollLabel="آشنایی با داستان و روش کار EDX"
        actions={
          <>
            <EdxPrimaryButton to="/pricing" size="lg" pill>
              <span>محاسبه هزینه تقریبی پروژه</span>
              <ArrowLeft className="h-4 w-4" />
            </EdxPrimaryButton>
            <EdxGlassButton to="/contact" size="lg" pill>
              <span>گفت‌وگو با تیم</span>
            </EdxGlassButton>
          </>
        }
      />

      <div id="about-studio-details" className="mx-auto max-w-[1320px] px-5 pt-16 pb-24 sm:px-8 lg:px-10 space-y-16 sm:space-y-20">
        {/* Section 1: Who is EDX — Story & Three Pillars */}
        <section className="grid grid-cols-1 lg:grid-cols-12 rounded-none rounded-se-[44px] rounded-es-[26px] border border-[#18212A]/12 bg-white overflow-hidden shadow-[0_24px_60px_-28px_rgba(16,32,46,0.18)]">
          <div className="lg:col-span-7 relative aspect-[16/9] lg:aspect-auto min-h-[320px] overflow-hidden bg-[#121E28] group">
            <img
              src={EDX_ASSETS.corporateBrand}
              alt="فضای کاری و همکاری تیم مهندسی و طراحی EDX"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1821]/88 via-[#0E1821]/28 to-transparent" />
            <div className="absolute inset-x-6 bottom-6 flex flex-wrap items-end justify-between gap-4 text-white">
              <div className="space-y-1.5 max-w-lg">
                <div className="text-[11px] font-bold text-[#5EEAD4]">هویت و نام EDX</div>
                <div className="text-base sm:text-xl font-extrabold leading-snug">
                  چرا نام ما EDX است و این سه حرف در عمل چه تأثیری روی پروژه شما دارند؟
                </div>
                <p className="text-xs leading-6 text-[#CBD5E1]">
                  هر پروژه‌ای که به ما سپرده می‌شود از این سه فیلتر عبور می‌کند تا هم زیبا باشد، هم سریع کار کند و هم سال‌ها بدون دردسر قابل توسعه بماند.
                </p>
              </div>
              <span className="text-xs font-bold text-[#5EEAD4] bg-[#0F1B24]/85 border border-[#2DD4BF]/35 backdrop-blur-md px-3.5 py-1.5 rounded-none shrink-0">
                ایران و پروژه‌های بین‌المللی
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-8 border-t lg:border-t-0 lg:border-s border-[#18212A]/10 bg-gradient-to-b from-white to-[#F6F8FA]">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#0F5E72]">
                <span className="h-[2px] w-6 rounded-full bg-[#0F5E72]" aria-hidden="true" />
                <span>فلسفه سه حرفی EDX</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18212A] leading-snug">
                از ایده تا محصول زنده، با یک زبان مشترک
              </h2>
              <p className="text-xs sm:text-[13px] leading-6 text-[#43505C]">
                بسیاری از کسب‌وکارها میان طراح گرافیک، برنامه‌نویس و تیم سئو سردرگم می‌شوند. در EDX تمام این حلقه‌ها یکپارچه پیش می‌روند.
              </p>
            </div>

            <div className="space-y-3">
              {[
                {
                  k: 'E · Engineering',
                  title: 'مهندسی و معماری مطمئن',
                  d: 'طراحی اصولی زیرساخت، امنیت داده‌های مشتریان و ارتباط پایدار با درگاه‌ها و نرم‌افزارهای شما.',
                },
                {
                  k: 'D · Development',
                  title: 'توسعه تمیز و آینده‌نگر',
                  d: 'ساخت صفحات سریع بدون قالب‌های سنگین و وابستگی به افزونه‌های پردردسر؛ آماده رشد در فازهای بعدی.',
                },
                {
                  k: 'X · Experience',
                  title: 'تجربه کاربری دلنشین و ساده',
                  d: 'چیدمان خوانا در موبایل و دسکتاپ تا مخاطب شما در چند ثانیه اعتماد کند و به‌سادگی سفارش یا پیام ثبت کند.',
                },
              ].map((p, i) => (
                <motion.div
                  key={p.k}
                  whileHover={{ x: -3 }}
                  transition={{ duration: 0.18 }}
                  className="rounded-none border border-[#18212A]/10 border-t-2 border-t-[#0F5E72]/35 bg-white p-4 shadow-2xs hover:border-t-[#F2B200] hover:border-[#0F5E72]/45 transition-colors flex items-start justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="text-xs sm:text-[13px] font-extrabold text-[#18212A]">{p.title}</div>
                    <div className="text-xs leading-6 text-[#43505C]">{p.d}</div>
                  </div>
                  <div className="text-end shrink-0">
                    <span dir="ltr" className="block font-latin-display text-[11px] font-extrabold text-[#0F5E72]">
                      {p.k}
                    </span>
                    <span className="font-mono text-[10px] font-bold text-[#64717D] tabular-nums">
                      0{i + 1}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 1.5: Why EDX Stands Apart — Official & Friendly Team Manifesto */}
        <div className="-mx-5 sm:-mx-8 lg:-mx-10">
          <EdxTeamManifestoSection />
        </div>

        {/* Section 2: Interactive Capabilities Bento + Working Culture */}
        <AboutCapabilitiesShowcase />

        {/* Section 3: Human Studio Ethos & Direct Invitation */}
        <section className="edx-chamfer-corner relative overflow-hidden rounded-none border border-[#1E3342] bg-[#12202B] text-[#F6F8FA] p-8 sm:p-10 shadow-[0_24px_60px_-28px_rgba(10,22,32,0.55)]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              src={EDX_ASSETS.academyCloud}
              alt=""
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover opacity-[0.18]"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-[#101C26]/95 via-[#12202B]/90 to-[#142532]/82" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-[2px] bg-gradient-to-l from-transparent via-[#FFD43B] to-transparent"
          />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-none bg-[#2DD4BF]/14 border border-[#2DD4BF]/35 text-[#5EEAD4] shrink-0">
                <ShieldCheck className="h-6 w-6" />
              </span>
              <div className="space-y-1.5">
                <div className="text-xs font-extrabold text-[#5EEAD4]">فرهنگ کاری در EDX</div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                  پروژه شما را به دست تیمی می‌سپارید که مستقیم با آن گفت‌وگو می‌کنید
                </h2>
                <p className="text-xs sm:text-sm leading-7 text-[#CBD5E1]">
                  در استودیو EDX میان شما و طراحان یا مهندسان پروژه واسطه‌ای وجود ندارد. از جلسه اول نیازسنجی تا طراحی، کدنویسی و آموزش پنل مدیریت، مستقیم با تیم اجرا در ارتباط هستید تا هیچ جزئیاتی در ترجمه و انتقال از بین نرود.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <EdxPrimaryButton to="/contact" size="md" pill>
                <span>شروع گفت‌وگو با تیم</span>
                <ArrowLeft className="h-4 w-4" />
              </EdxPrimaryButton>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
