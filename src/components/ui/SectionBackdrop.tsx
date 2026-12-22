import React from 'react';

interface SectionBackdropProps {
  src: string;
  alt?: string;
  /** Soft daylight background tint for varied section rhythm */
  tone?: 'canvas' | 'white' | 'stone' | 'sky' | 'sage' | 'amber';
  /** Subtle image visibility between 0.08 and 0.28 for high-legibility light sections */
  imageOpacityClass?: string;
  /** Optional architectural dot texture overlay */
  withDots?: boolean;
  className?: string;
}

const TONE_GRADIENTS: Record<NonNullable<SectionBackdropProps['tone']>, string> = {
  canvas: 'from-[#FAF8F4]/92 via-[#FAF8F4]/84 to-[#FAF8F4]/94',
  white: 'from-white/93 via-white/85 to-white/95',
  stone: 'from-[#F4EFE6]/92 via-[#F4EFE6]/84 to-[#F4EFE6]/94',
  sky: 'from-[#F2F6FA]/93 via-[#EFF4F9]/85 to-[#F4F7FB]/94',
  sage: 'from-[#F3F7F4]/93 via-[#F0F5F2]/85 to-[#F4F8F5]/94',
  amber: 'from-[#FDF8EC]/92 via-[#FBF5E4]/84 to-[#FDF9EE]/94',
};

/**
 * Light architectural background photo layer with calibrated frosted scrim
 * so background photography adds depth and warmth while keeping text contrast crisp.
 */
export const SectionBackdrop: React.FC<SectionBackdropProps> = ({
  src,
  alt = '',
  tone = 'canvas',
  imageOpacityClass = 'opacity-[0.18]',
  withDots = true,
  className = '',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        className={`h-full w-full object-cover object-center scale-[1.03] saturate-[0.9] ${imageOpacityClass}`}
      />
      <div className={`absolute inset-0 bg-gradient-to-b ${TONE_GRADIENTS[tone]}`} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(255,196,0,0.07),transparent_70%)]" />
      {withDots && (
        <div
          className="absolute inset-0 opacity-[0.42]"
          style={{
            backgroundImage: 'radial-gradient(rgba(45,40,36,0.075) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
      )}
    </div>
  );
};
