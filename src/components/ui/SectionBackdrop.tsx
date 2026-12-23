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
  canvas: 'from-[#F6F8FA]/94 via-[#F6F8FA]/86 to-[#F6F8FA]/96',
  white: 'from-white/94 via-white/86 to-white/96',
  stone: 'from-[#ECF1F5]/94 via-[#ECF1F5]/86 to-[#ECF1F5]/96',
  sky: 'from-[#EFF5F9]/94 via-[#EAF2F7]/86 to-[#F2F7FA]/96',
  sage: 'from-[#F0F6F5]/94 via-[#ECF4F2]/86 to-[#F3F8F7]/96',
  amber: 'from-[#F3F7FA]/94 via-[#EEF4F7]/86 to-[#F6F9FB]/96',
};

/**
 * Light architectural background photo layer with calibrated frosted scrim
 * so background photography adds depth and clarity while keeping text contrast crisp.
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
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(15,94,114,0.065),transparent_70%)]" />
      {withDots && (
        <div
          className="absolute inset-0 opacity-[0.38]"
          style={{
            backgroundImage: 'radial-gradient(rgba(24,33,42,0.075) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
      )}
    </div>
  );
};
