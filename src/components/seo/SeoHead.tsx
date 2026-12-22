import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { EDX_FAQS, EDX_SERVICES } from '../../data/catalog';
import { isPrivatePath, STATIC_PAGE_SEO } from '../../seo/seoConfig';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export const SeoHead: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const canonicalUrl = `${window.location.origin}${cleanPath}`;

    let title = STATIC_PAGE_SEO['/'].title.fa;
    let description = STATIC_PAGE_SEO['/'].description.fa;
    let noindex = isPrivatePath(cleanPath);

    const dynamicSchemaId = 'edx-route-schema';
    const existingSchema = document.getElementById(dynamicSchemaId);
    if (existingSchema) existingSchema.remove();

    const jsonLdBlocks: Record<string, unknown>[] = [];

    if (cleanPath.startsWith('/services/')) {
      const slug = cleanPath.replace('/services/', '');
      const svc = EDX_SERVICES.find((s) => s.slug === slug);
      if (svc) {
        title = `${svc.seoTitle.fa} | EDX`;
        description = svc.seoDescription.fa;

        jsonLdBlocks.push({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: svc.title.fa,
          description,
          provider: {
            '@type': 'Organization',
            name: 'EDX',
            email: 'edxwebteam@gmail.com',
          },
          serviceType: svc.primaryKeyword.fa,
          url: canonicalUrl,
        });

        jsonLdBlocks.push({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'خانه',
              item: `${window.location.origin}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'خدمات',
              item: `${window.location.origin}/services`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: svc.title.fa,
              item: canonicalUrl,
            },
          ],
        });

        if (svc.faqs.length > 0) {
          jsonLdBlocks.push({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: svc.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.q.fa,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.a.fa,
              },
            })),
          });
        }
      } else {
        title = 'خدمت پیدا نشد | EDX';
        description = 'خدمت مورد نظر در وب‌سایت EDX وجود ندارد.';
        noindex = true;
      }
    } else if (STATIC_PAGE_SEO[cleanPath]) {
      const meta = STATIC_PAGE_SEO[cleanPath];
      title = meta.title.fa;
      description = meta.description.fa;
      noindex = Boolean(meta.noindex || noindex);

      if (cleanPath === '/') {
        jsonLdBlocks.push({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: EDX_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.q.fa,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.a.fa,
            },
          })),
        });
      }

      if (cleanPath === '/pricing') {
        jsonLdBlocks.push({
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'ماشین‌حساب برآورد هزینه طراحی سایت EDX',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'All',
          url: canonicalUrl,
          description,
        });
      }
    } else if (noindex) {
      title = 'پورتال و فضای کاری | EDX';
      description = 'بخش داخلی مدیریت پروژه، پورتال مشتری و CRM استودیو دیجیتال EDX.';
    } else {
      title = 'صفحه پیدا نشد | EDX';
      description = 'صفحه مورد نظر در وب‌سایت EDX وجود ندارد.';
      noindex = true;
    }

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
    upsertCanonical(canonicalUrl);

    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', 'EDX');
    upsertMeta('property', 'og:locale', 'fa_IR');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    if (jsonLdBlocks.length > 0) {
      const script = document.createElement('script');
      script.id = dynamicSchemaId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(
        jsonLdBlocks.length === 1 ? jsonLdBlocks[0] : jsonLdBlocks
      );
      document.head.appendChild(script);
    }
  }, [pathname]);

  return null;
};
