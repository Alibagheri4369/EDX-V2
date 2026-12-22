import React from 'react';
import type { IconType } from 'react-icons';
import { SiGmail, SiInstagram, SiTelegram, SiWhatsapp } from 'react-icons/si';

interface BrandIconProps {
  className?: string;
}

export const TelegramBrandIcon: React.FC<BrandIconProps> = ({ className = 'w-6 h-6' }) => (
  <span
    className={`inline-flex items-center justify-center rounded-full bg-gradient-to-b from-[#37AEE2] to-[#1E96C8] text-white shadow-2xs ${className}`}
    aria-hidden="true"
  >
    <SiTelegram className="w-[58%] h-[58%] -translate-x-[3%]" />
  </span>
);

export const WhatsAppBrandIcon: React.FC<BrandIconProps> = ({ className = 'w-6 h-6' }) => (
  <span
    className={`inline-flex items-center justify-center rounded-full bg-gradient-to-b from-[#3BE370] to-[#1DA84E] text-white shadow-2xs ${className}`}
    aria-hidden="true"
  >
    <SiWhatsapp className="w-[58%] h-[58%]" />
  </span>
);

export const InstagramBrandIcon: React.FC<BrandIconProps> = ({ className = 'w-6 h-6' }) => (
  <span
    className={`inline-flex items-center justify-center rounded-xl bg-gradient-to-tr from-[#FD5949] via-[#D6249F] to-[#285AEB] text-white shadow-2xs ${className}`}
    aria-hidden="true"
  >
    <SiInstagram className="w-[58%] h-[58%]" />
  </span>
);

export const GmailBrandIcon: React.FC<BrandIconProps> = ({ className = 'w-6 h-6' }) => (
  <span
    className={`inline-flex items-center justify-center rounded-xl bg-white border border-[#E5E1D8] text-[#EA4335] shadow-2xs ${className}`}
    aria-hidden="true"
  >
    <SiGmail className="w-[58%] h-[58%]" />
  </span>
);

export interface OfficialSocialChannel {
  id: 'email' | 'instagram' | 'telegram' | 'whatsapp';
  label: string;
  title: string;
  href: string;
  hoverRing: string;
  Icon: React.FC<BrandIconProps>;
  GlyphIcon: IconType;
}

export const OFFICIAL_SOCIAL_CHANNELS: OfficialSocialChannel[] = [
  {
    id: 'telegram',
    label: 'تلگرام رسمی EDX',
    title: 'گفت‌وگو در تلگرام',
    href: 'https://t.me/edx_web',
    hoverRing: 'hover:border-[#229ED9]/45 hover:bg-[#229ED9]/[0.08]',
    Icon: TelegramBrandIcon,
    GlyphIcon: SiTelegram,
  },
  {
    id: 'whatsapp',
    label: 'واتس‌اپ رسمی EDX',
    title: 'پیام در واتس‌اپ',
    href: 'https://wa.me/edx_webdev',
    hoverRing: 'hover:border-[#25D366]/45 hover:bg-[#25D366]/[0.08]',
    Icon: WhatsAppBrandIcon,
    GlyphIcon: SiWhatsapp,
  },
  {
    id: 'instagram',
    label: 'اینستاگرام رسمی EDX',
    title: 'صفحه اینستاگرام',
    href: 'https://instagram.com/edx_web',
    hoverRing: 'hover:border-[#E1306C]/45 hover:bg-[#E1306C]/[0.08]',
    Icon: InstagramBrandIcon,
    GlyphIcon: SiInstagram,
  },
  {
    id: 'email',
    label: 'ایمیل مستقیم EDX',
    title: 'ارسال ایمیل به تیم',
    href: 'mailto:edxwebteam@gmail.com',
    hoverRing: 'hover:border-[#EA4335]/45 hover:bg-[#EA4335]/[0.08]',
    Icon: GmailBrandIcon,
    GlyphIcon: SiGmail,
  },
];
