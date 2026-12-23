import React from 'react';
import { Link } from 'react-router-dom';

type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  children: React.ReactNode;
  className?: string;
  size?: ButtonSize;
  pill?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  to?: string;
  href?: string;
  ariaLabel?: string;
  variant?: 'gold' | 'graphite';
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4.5 py-2 text-xs',
  md: 'min-h-[46px] px-6 py-2.5 text-sm',
  lg: 'min-h-[52px] px-7 py-3 text-sm sm:text-[15px]',
};

/**
 * High-conversion EDX CTA button:
 * - 'gold' (default): Luminous warm Gold-Amber button that stands out immediately on light daylight canvases
 * - 'graphite': Warm Espresso-Bronze architectural button for secondary dark-ink emphasis
 */
export const EdxPrimaryButton: React.FC<BaseProps> = ({
  children,
  className = '',
  size = 'md',
  pill = false,
  onClick,
  type = 'button',
  disabled = false,
  to,
  href,
  ariaLabel,
  variant = 'gold',
}) => {
  const radius = pill ? 'rounded-full' : 'rounded-xl';
  const styleClasses =
    variant === 'graphite'
      ? 'bg-[#17242E] text-[#F8FAFC] border border-[#0F1921] shadow-[0_12px_26px_-12px_rgba(23,36,46,0.45)] hover:bg-[#0F5E72] hover:border-[#0F5E72] hover:shadow-[0_16px_32px_-12px_rgba(15,94,114,0.42)]'
      : 'bg-gradient-to-l from-[#FFD43B] via-[#F5B800] to-[#E6A200] text-[#18212A] border border-[#D49500]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_12px_28px_-12px_rgba(180,128,0,0.44)] hover:from-[#FFE066] hover:to-[#F2AE00] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_16px_32px_-12px_rgba(180,128,0,0.54)]';

  const classes = `group relative inline-flex items-center justify-center gap-2 font-extrabold whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-55 disabled:pointer-events-none cursor-pointer ${radius} ${SIZE_CLASSES[size]} ${styleClasses} ${className}`;

  if (to) {
    return (
      <Link to={to} onClick={onClick} aria-label={ariaLabel} className={classes}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} onClick={onClick} aria-label={ariaLabel} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      className={classes}
    >
      {children}
    </button>
  );
};

export const EdxGlassButton: React.FC<BaseProps> = ({
  children,
  className = '',
  size = 'md',
  pill = false,
  onClick,
  type = 'button',
  disabled = false,
  to,
  href,
  ariaLabel,
}) => {
  const radius = pill ? 'rounded-full' : 'rounded-xl';
  const classes = `group inline-flex items-center justify-center gap-2 font-bold whitespace-nowrap shrink-0 border border-[#18212A]/16 bg-white/94 backdrop-blur-md text-[#18212A] shadow-[0_6px_18px_-10px_rgba(24,33,42,0.14)] hover:border-[#0F5E72]/55 hover:text-[#0F5E72] hover:bg-white hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-55 cursor-pointer ${radius} ${SIZE_CLASSES[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} onClick={onClick} aria-label={ariaLabel} className={classes}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} onClick={onClick} aria-label={ariaLabel} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      className={classes}
    >
      {children}
    </button>
  );
};

export const EdxTextLink: React.FC<{
  to: string;
  children: React.ReactNode;
  className?: string;
}> = ({ to, children, className = '' }) => (
  <Link
    to={to}
    className={`edx-underline-link text-sm font-bold text-[#0F5E72] hover:text-[#18212A] whitespace-nowrap transition-colors ${className}`}
  >
    {children}
  </Link>
);
