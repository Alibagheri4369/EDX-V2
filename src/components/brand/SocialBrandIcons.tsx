import React from 'react';
import type { IconType } from 'react-icons';
import { SiGmail, SiInstagram, SiTelegram, SiWhatsapp } from 'react-icons/si';

interface BrandIconProps {
  className?: string;
}

const createUnifiedThemeIcon = (
  Glyph: IconType,
  extraGlyphClass = ''
): React.FC<BrandIconProps> => {
  const UnifiedIcon: React.FC<BrandIconProps> = ({ className = 'w-6 h-6' }) => (
    <span
      className={`inline-flex items-center justify-center rounded-full border border-[#64717D]/30 bg-[#12202B] text-[#FFD43B] ${className}`}
      aria-hidden="true"
    >
      <Glyph className={`w-[50%] h-[50%] ${extraGlyphClass}`} />
    </span>
  );
  return UnifiedIcon;
};

export const TelegramBrandIcon = createUnifiedThemeIcon(SiTelegram, '-translate-x-[3%]');
export const WhatsAppBrandIcon = createUnifiedThemeIcon(SiWhatsapp);
export const InstagramBrandIcon = createUnifiedThemeIcon(SiInstagram);
export const GmailBrandIcon = createUnifiedThemeIcon(SiGmail);

export interface OfficialSocialChannel {
  id: 'email' | 'instagram' | 'telegram' | 'whatsapp';
  shortName: string;
  handle: string;
  label: string;
  title: string;
  href: string;
  Icon: React.FC<BrandIconProps>;
  GlyphIcon: IconType;
}

export const OFFICIAL_SOCIAL_CHANNELS: OfficialSocialChannel[] = [
  {
    id: 'telegram',
    shortName: 'تلگرام',
    handle: '@edx_web',
    label: 'تلگرام رسمی EDX',
    title: 'گفت‌وگو در تلگرام',
    href: 'https://t.me/edx_web',
    Icon: TelegramBrandIcon,
    GlyphIcon: SiTelegram,
  },
  {
    id: 'whatsapp',
    shortName: 'واتس‌اپ',
    handle: 'edx_webdev',
    label: 'واتس‌اپ رسمی EDX',
    title: 'پیام در واتس‌اپ',
    href: 'https://wa.me/edx_webdev',
    Icon: WhatsAppBrandIcon,
    GlyphIcon: SiWhatsapp,
  },
  {
    id: 'instagram',
    shortName: 'اینستاگرام',
    handle: '@edx_web',
    label: 'اینستاگرام رسمی EDX',
    title: 'صفحه اینستاگرام',
    href: 'https://instagram.com/edx_web',
    Icon: InstagramBrandIcon,
    GlyphIcon: SiInstagram,
  },
  {
    id: 'email',
    shortName: 'ایمیل',
    handle: 'edxwebteam@gmail.com',
    label: 'ایمیل مستقیم EDX',
    title: 'ارسال ایمیل به تیم',
    href: 'mailto:edxwebteam@gmail.com',
    Icon: GmailBrandIcon,
    GlyphIcon: SiGmail,
  },
];

interface EdxSocialChannelsProps {
  size?: 'sm' | 'md';
  tone?: 'light' | 'dark';
  onItemClick?: () => void;
  showTooltips?: boolean;
  className?: string;
}

/**
 * Refined, compact & minimal EDX Social Icons
 * Designed for crisp integration across light modals/drawers and dark architectural footer.
 */
export const EdxSocialChannels: React.FC<EdxSocialChannelsProps> = ({
  size = 'sm',
  tone = 'light',
  onItemClick,
  className = '',
}) => {
  const isCompact = size === 'sm';
  const boxClass = isCompact ? 'h-8 w-8' : 'h-9 w-9';
  const glyphClass = isCompact ? 'h-3.5 w-3.5' : 'h-4 w-4';

  const toneClasses =
    tone === 'dark'
      ? 'border-white/12 bg-white/[0.04] text-[#CBD5E1] hover:border-[#FFD43B]/65 hover:bg-[#FFD43B]/12 hover:text-[#FFD43B] focus-visible:outline-[#FFD43B]'
      : 'border-[#18212A]/12 bg-[#F4F7FA] text-[#43505C] hover:border-[#12202B] hover:bg-[#12202B] hover:text-[#FFD43B] focus-visible:outline-[#12202B]';

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      {OFFICIAL_SOCIAL_CHANNELS.map(({ id, label, title, href, GlyphIcon }) => (
        <a
          key={id}
          href={href}
          target={id === 'email' ? undefined : '_blank'}
          rel={id === 'email' ? undefined : 'noopener noreferrer'}
          aria-label={label}
          title={title}
          onClick={onItemClick}
          className={`inline-flex ${boxClass} items-center justify-center rounded-full border transition-[transform,background-color,border-color,color] duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${toneClasses}`}
        >
          <GlyphIcon
            className={`${glyphClass} ${id === 'telegram' ? '-translate-x-[3%]' : ''}`}
          />
        </a>
      ))}
    </div>
  );
};
