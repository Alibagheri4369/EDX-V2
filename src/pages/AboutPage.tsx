import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { EDX_ASSETS } from '../lib/assets';
import { EdxGlassButton, EdxPrimaryButton } from '../components/ui/EdxButtons';
import { PageLandingHero } from '../components/ui/PageLandingHero';

const CAPABILITIES = [
  'Web Engineering',
  'UI/UX Architecture',
  'Full-Stack Systems',
  'E-Commerce',
  'CRM & ERP',
  'Custom CMS',
  'AI Server Integration',
  'Workflow Automation (n8n)',
  'Cloud & DevOps',
  'SEO / GEO / SXO',
  'PWA Engineering',
  'Brand Systems',
];

const VALUES = [
  { t: 'کیفیت مهندسی', d: 'کد تایپ‌شده، ساختار ماژولار و قابلیت نگهداری واقعی در بلندمدت.' },
  { t: 'شفافیت محدوده و قیمت', d: 'تفکیک برآورد اولیه تومانی از قرارداد نهایی و عدم انتشار آمار ساختگی.' },
  { t: 'امنیت و کنترل دسترسی', d: 'اعتبارسنجی سمت سرور، محافظت از کلیدهای API و ایزوله‌سازی دقیق نقش‌ها.' },
  { t: 'مسئولیت‌پذیری در اجرا', d: 'تحویل مرحله‌به‌مرحله همراه با مستندات فنی و آموزش کار با پنل.' },
  { t: 'همکاری بلندمدت', d: 'پشتیبانی پس از راه‌اندازی، مانیتورینگ و توسعه تدریجی ماژول‌های بعدی.' },
];

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#FAF8F4] text-[#2D2824]">
      <PageLandingHero
        kicker="درباره استودیو مهندسی وب EDX"
        title="اول روش کار شما را می‌فهمیم، بعد وب‌سایت یا نرم‌افزار را می‌سازیم."
        subtitle="خیلی از پروژه‌های وب به‌دلیل نبود شفافیت در نیازهای واقعی شکست می‌خورند، نه به‌خاطر ظاهر بد. EDX تیمی است که از طراحی سایت شرکتی و فروشگاهی تا پنل مدیریت، CRM اختصاصی و اتوماسیون پیام‌رسان‌ها را با تمرکز بر سادگی استفاده و قابلیت توسعه اجرا می‌کند."
        image={EDX_ASSETS.heroLandingStudio}
        imageAlt="فضای کاری و استودیو طراحی و مهندسی EDX"
        scrollTargetId="about-studio-details"
        scrollLabel="آشنایی بیشتر با تیم و اصول کاری"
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

      <div id="about-studio-details" className="mx-auto max-w-[1320px] px-5 pt-16 pb-24 sm:px-8 lg:px-10 space-y-20">

        {/* Architectural Daylight Visual Band */}
        <section className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl border border-[#2D2824]/10 bg-white overflow-hidden shadow-sm">
          <div className="lg:col-span-7 aspect-[16/9] lg:aspect-auto overflow-hidden bg-[#F4EFE6]">
            <img
              src={EDX_ASSETS.teamStudio}
              alt="فضای کاری و همکاری تیم مهندسی و طراحی EDX"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between gap-10 border-t lg:border-t-0 lg:border-s border-[#2D2824]/10">
            <div className="space-y-3">
              <span className="text-xs font-bold text-[#B57D00]">معماری محصول محور</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2824] leading-snug">
                ساخته‌شده برای رشد واقعی کسب‌وکارهای فارسی‌زبان
              </h2>
            </div>
            <div className="divide-y divide-[#2D2824]/10 border-t border-[#2D2824]/10">
              {[
                { k: 'Engineering', d: 'معماری دقیق، امنیت و API تایپ‌شده.' },
                { k: 'Development', d: 'توسعه ماژولار، تست‌پذیر و مقیاس‌پذیر.' },
                { k: 'Experience', d: 'خوانایی، سرعت و تجربه روان موبایل و RTL.' },
              ].map((p) => (
                <div key={p.k} className="py-4 flex items-baseline justify-between gap-4">
                  <span className="font-latin-display text-sm font-bold text-[#B57D00]" dir="ltr">
                    {p.k}
                  </span>
                  <span className="text-xs text-[#534B44] text-end">{p.d}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Capabilities Matrix & Values Ledger */}
        <section className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs font-bold text-[#B57D00]">حوزه‌های اجرا</div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2824]">
              چه کارهایی در عمل انجام می‌دهیم
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 rounded-2xl overflow-hidden border border-[#2D2824]/10 bg-white">
              {CAPABILITIES.map((cap, idx) => (
                <div
                  key={cap}
                  className="border-e border-b border-[#2D2824]/[0.08] px-4 py-4 flex items-center justify-between gap-2 hover:bg-[#FAF8F4] transition-colors"
                >
                  <span dir="ltr" className="text-sm font-semibold text-[#2D2824]">
                    {cap}
                  </span>
                  <span className="font-mono text-[11px] text-[#766D64] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs font-bold text-[#B57D00]">اصول همکاری</div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2824]">
              اصول ما در طول پروژه
            </h2>
            <ul className="divide-y divide-[#2D2824]/10 border-y border-[#2D2824]/10 bg-white px-5 rounded-2xl">
              {VALUES.map((v, idx) => (
                <li key={v.t} className="py-4 flex items-start gap-4">
                  <span className="font-mono text-xs font-bold text-[#B57D00] pt-1 shrink-0 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[#2D2824]">{v.t}</h3>
                    <p className="text-xs leading-7 text-[#534B44] mt-0.5">{v.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Honest Team Disclosure */}
        <section className="rounded-3xl border border-[#2D2824]/10 bg-[#F4EFE6] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-bold text-[#B57D00]">شفافیت اطلاعات تیم</div>
            <h2 className="text-xl font-extrabold text-[#2D2824]">اعضای تیم EDX</h2>
            <p className="text-sm leading-8 text-[#534B44]">
              معرفی فردی اعضای تیم فقط پس از ثبت و تأیید پروفایل‌های واقعی در پنل مدیریت محتوا منتشر می‌شود. ما از قرار دادن عکس یا رزومه ساختگی در سایت خودداری می‌کنیم.
            </p>
          </div>
          <EdxGlassButton to="/contact" size="md" pill>
            مطرح کردن سؤال یا پروژه
          </EdxGlassButton>
        </section>
      </div>
    </div>
  );
};
