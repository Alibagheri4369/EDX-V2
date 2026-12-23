import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CreditCard, FileText, Lock, ShieldCheck } from 'lucide-react';
import { PageLandingHero } from '../components/ui/PageLandingHero';
import { EdxGlassButton, EdxPrimaryButton } from '../components/ui/EdxButtons';
import { EDX_ASSETS } from '../lib/assets';

export type InfoPageKind = 'payment-methods' | 'privacy' | 'terms';

interface InfoSection {
  title: string;
  body: string[];
}

const INFO_CONTENT: Record<
  InfoPageKind,
  {
    badge: string;
    title: string;
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
    sections: InfoSection[];
  }
> = {
  'payment-methods': {
    badge: 'شفافیت مالی و قرارداد',
    title: 'روش‌های پرداخت و تسویه پروژه‌ها',
    subtitle:
      'تمامی برآوردهای آنلاین EDX به تومان نمایش داده می‌شوند و پرداخت مراحل پروژه تنها پس از بررسی فنی و توافق مکتوب انجام می‌گیرد.',
    icon: CreditCard,
    sections: [
      {
        title: '۱. پرداخت مرحله‌ای هم‌راستا با تحویل واقعی',
        body: [
          'در پروژه‌های طراحی سایت، فروشگاه اینترنتی و سامانه‌های اختصاصی، تسویه هزینه معمولاً در چند مرحله مشخص (شروع و طراحی اولیه، پیاده‌سازی نسخه آزمایشی، و استقرار نهایی روی دامنه) انجام می‌شود.',
          'مبلغ و درصد دقیق هر مرحله پیش از شروع کار در پیش‌فاکتور رسمی یا توافق‌نامه فنی مشخص می‌گردد.',
        ],
      },
      {
        title: '۲. تسویه ریالی (تومان) و هماهنگی پروژه‌های بین‌المللی',
        body: [
          'برای مشتریان داخل کشور، تسویه به‌صورت ریالی / تومانی از طریق شماره شبا یا درگاه پرداخت رسمی معرفی‌شده در پورتال انجام می‌شود.',
          'برای کارفرمایان خارج از کشور، در بخش برآوردگر آنلاین امکان مشاهده معادل ارزی و هماهنگی تسویه بین‌المللی از طریق تیم مالی وجود دارد.',
        ],
      },
      {
        title: '۳. حدود برآوردگر آنلاین قیمت',
        body: [
          'اعداد نمایش‌داده‌شده در صفحه محاسبه هزینه یک بازه تخمینی غیرالزام‌آور هستند و مبلغ قطعی پس از جلسه کشف نیاز و تعیین دقیق امکانات اعلام می‌شود.',
        ],
      },
    ],
  },
  privacy: {
    badge: 'صیانت از داده‌های کارفرما',
    title: 'سیاست حفظ حریم خصوصی در EDX',
    subtitle:
      'اطلاعات تماس، ایده کسب‌وکار و داده‌های ثبت‌شده در فرم‌های مشاوره و پورتال مشتری محرمانه تلقی شده و صرفاً برای بررسی و اجرای پروژه شما استفاده می‌شوند.',
    icon: Lock,
    sections: [
      {
        title: '۱. اطلاعاتی که دریافت می‌کنیم',
        body: [
          'هنگام ارسال فرم مشاوره، ثبت برآورد پروژه یا ورود به پورتال مشتری، اطلاعاتی مانند نام، ایمیل، شماره تماس (اختیاری) و شرح نیاز پروژه ذخیره می‌شوند تا تیم مهندسی بتواند پاسخ دقیق ارائه دهد.',
        ],
      },
      {
        title: '۲. عدم فروش یا اشتراک‌گذاری اطلاعات با اشخاص ثالث',
        body: [
          'EDX هیچ‌گونه اطلاعات مشتری، فایل پروژه یا داده‌های تماس را به شرکت‌های تبلیغاتی، بازاریابی یا اشخاص ثالث واگذار نمی‌کند.',
        ],
      },
      {
        title: '۳. امنیت کلیدهای API و دسترسی‌های سرور',
        body: [
          'در پروژه‌هایی که دارای اتصال هوش مصنوعی، ربات یا درگاه پرداخت هستند، تمامی کلیدهای حساس سمت سرور نگهداری می‌شوند و دسترسی اعضای تیم بر اساس نقش و نیاز واقعی محدود می‌گردد.',
        ],
      },
    ],
  },
  terms: {
    badge: 'اصول همکاری حرفه‌ای',
    title: 'شرایط و ضوابط ارائه سرویس‌ها',
    subtitle:
      'چهارچوب شفاف تعهدات متقابل میان کارفرما و استودیو EDX از مرحله طراحی و مالکیت کد منبع تا تحویل و پشتیبانی.',
    icon: FileText,
    sections: [
      {
        title: '۱. مالکیت دامنه، حساب کلود و کد منبع',
        body: [
          'دامنه، حساب‌های میزبانی و دسترسی‌های اصلی پروژه پس از تسویه نهایی به‌صورت کامل در اختیار کارفرما قرار می‌گیرند. EDX مالکیت معنوی دارایی‌های اختصاصی سفارش‌داده‌شده را به نام کارفرما تحویل می‌دهد.',
        ],
      },
      {
        title: '۲. محدوده توافق، تغییرات و زمان‌بندی',
        body: [
          'زمان‌بندی تحویل پروژه متناسب با آماده‌بودن محتوا (متن‌ها، تصاویر و اطلاعات خدمات) توسط کارفرما و تأیید هر مرحله طراحی تنظیم می‌شود. قابلیت‌های جدید خارج از محدوده اولیه با توافق شفاف به‌عنوان فاز بعدی برآورد می‌گردند.',
        ],
      },
      {
        title: '۳. پشتیبانی فنی و مجوزهای رسمی کسب‌وکار',
        body: [
          'در پروژه‌های فروشگاهی یا درگاه پرداخت، پیاده‌سازی فنی اتصال بر عهده EDX است و دریافت نمادهای قانونی یا قرارداد مستقیم درگاه بانکی بر عهده مالک کسب‌وکار خواهد بود.',
        ],
      },
    ],
  },
};

export const InfoPage: React.FC<{ pageKey: InfoPageKind }> = ({ pageKey }) => {
  const data = INFO_CONTENT[pageKey];
  const Icon = data.icon;

  return (
    <div className="bg-[#F6F8FA] text-[#18212A]">
      <PageLandingHero
        kicker={data.badge}
        title={data.title}
        subtitle={data.subtitle}
        image={pageKey === 'payment-methods' ? EDX_ASSETS.heroPricingTopic : EDX_ASSETS.heroContactTopic}
        imageAlt={data.title}
        scrollTargetId="info-content"
        scrollLabel="مطالعه جزئیات"
        breadcrumb={
          <nav aria-label="مسیر صفحه" className="flex items-center gap-2 text-xs text-[#64717D]">
            <Link to="/" className="hover:text-[#0F5E72]">صفحه اصلی</Link>
            <span>/</span>
            <span className="font-semibold text-[#18212A]">{data.title}</span>
          </nav>
        }
        actions={
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/92 border border-[#18212A]/12 text-[#0F5E72] shadow-xs">
            <Icon className="h-5 w-5" />
          </div>
        }
      />

      <section id="info-content" className="py-14 sm:py-16">
        <div className="mx-auto max-w-[960px] px-5 sm:px-8 space-y-6">
          {data.sections.map((sec) => (
            <article
              key={sec.title}
              className="rounded-3xl border border-[#18212A]/10 bg-white p-6 sm:p-8 shadow-2xs space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-extrabold text-[#18212A]">{sec.title}</h2>
              <div className="space-y-3 text-sm leading-8 text-[#43505C]">
                {sec.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </article>
          ))}

          <div className="rounded-3xl border border-[#18212A]/10 bg-[#ECF1F5] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-[#0F5E72] shrink-0 mt-1" />
              <div className="space-y-1">
                <div className="text-sm font-bold text-[#18212A]">سؤالی درباره قرارداد یا پرداخت دارید؟</div>
                <p className="text-xs leading-6 text-[#64717D]">
                  پیش از ثبت سفارش می‌توانید جزئیات را در صفحه تماس یا بخش هزینه تقریبی پروژه بررسی کنید.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <EdxPrimaryButton to="/pricing" size="sm" pill>
                <span>محاسبه هزینه تقریبی پروژه</span>
                <ArrowLeft className="h-3.5 w-3.5" />
              </EdxPrimaryButton>
              <EdxGlassButton to="/contact" size="sm" pill>
                <span>تماس با ما</span>
              </EdxGlassButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
