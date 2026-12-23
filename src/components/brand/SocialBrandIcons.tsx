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
      className={`inline-flex items-center justify-center rounded-xl border border-[#64717D]/40 bg-gradient-to-b from-[#1A2936] to-[#12202B] text-[#FFD43B] shadow-2xs ${className}`}
      aria-hidden="true"
    >
      <Glyph className={`w-[54%] h-[54%] ${extraGlyphClass}`} />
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
  onItemClick?: () => void;
  showTooltips?: boolean;
  className?: string;
}

/**
 * Unified EDX Social Dock — Navy (#12202B), Slate-Gray (#43505C / #D6DEE6), and Precision Yellow (#FFD43B / #F2B200)
 * Uses pure compositor-only transitions (transform & opacity) with nested radius symmetry.
 */
export const EdxSocialChannels: React.FC<EdxSocialChannelsProps> = ({
  size = 'md',
  onItemClick,
  showTooltips = true,
  className = '',
}) => {
  const isCompact = size === 'sm';
  const buttonBoxClass = isCompact
    ? 'h-10 w-10 rounded-[10px]'
    : 'h-11 w-11 rounded-[11px]';
  const iconSizeClass = isCompact ? 'h-[18px] w-[18px]' : 'h-[20px] w-[20px]';

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-2xl border border-[#64717D]/25 bg-[#DFE7EE]/90 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] ${className}`}
    >
      {OFFICIAL_SOCIAL_CHANNELS.map(({ id, shortName, label, title, href, GlyphIcon }) => (
        <a
          key={id}
          href={href}
          target={id === 'email' ? undefined : '_blank'}
          rel={id === 'email' ? undefined : 'noopener noreferrer'}
          aria-label={label}
          title={title}
          onClick={onItemClick}
          className={`group relative inline-flex ${buttonBoxClass} items-center justify-center border border-[#43505C]/35 bg-gradient-to-b from-[#1A2936] to-[#12202B] text-[#DCE4EC] shadow-[0_6px_14px_-8px_rgba(18,32,43,0.6)] transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#FFD43B] hover:shadow-[0_12px_24px_-8px_rgba(242,178,0,0.55)] active:translate-y-0 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12202B]`}
        >
          {/* Clipped inner hover surface (Yellow gradient reveal + subtle specular rim) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
          >
            <span className="absolute inset-0 bg-gradient-to-br from-[#FFE066] via-[#FFD43B] to-[#E6A200] opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100 group-focus-visible:opacity-100" />
            {/* Signature golden hairline bar at bottom on rest, transitions seamlessly on hover */}
            <span className="absolute inset-x-2.5 bottom-1 h-[2px] rounded-full bg-[#FFD43B]/65 transition-[transform,opacity] duration-200 group-hover:scale-x-0 group-hover:opacity-0" />
          </span>

          {/* Crisp Monochrome Glyph: Slate Silver on Navy -> Deep Navy on Yellow */}
          <GlyphIcon
            className={`relative z-10 ${iconSizeClass} ${
              id === 'telegram' ? '-translate-x-[2%]' : ''
            } transition-[transform,color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:text-[#12202B] group-focus-visible:text-[#12202B]`}
          />

          {/* Clean architectural floating label on hover/focus */}
          {showTooltips && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-9 left-1/2 z-30 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-lg border border-[#FFD43B]/45 bg-[#12202B] px-2.5 py-1 text-[11px] font-bold text-[#FFD43B] opacity-0 shadow-[0_8px_18px_-6px_rgba(18,32,43,0.55)] transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
            >
              {shortName}
              <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-b border-r border-[#FFD43B]/45 bg-[#12202B]" />
            </span>
          )}
        </a>
      ))}
    </div>
  );
};
