import React, { useId } from 'react';

interface EdxLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'dark' | 'light';
}

const SIZE_MAP = {
  sm: { width: 76, height: 26 },
  md: { width: 92, height: 32 },
  lg: { width: 120, height: 42 },
} as const;

/**
 * Pure typographic/SVG wordmark for EDX:
 * - E crafted strictly from three stacked horizontal architectural bars
 * - D crafted in dark warm ink (#2D2824) or crisp cream (#FAF8F4) when placed over Hero image
 * - X rendered in bright luminous yellow (#FFE14D -> #FFC800 -> #F5A600)
 */
export const EdxLogo: React.FC<EdxLogoProps> = ({
  className = '',
  size = 'md',
  tone = 'dark',
}) => {
  const { width, height } = SIZE_MAP[size];
  const gradId = useId();
  const primaryColor = tone === 'light' ? '#F6F8FA' : '#18212A';

  return (
    <span
      dir="ltr"
      className={`inline-flex items-center select-none shrink-0 ${className}`}
    >
      <svg
        width={width}
        height={height}
        viewBox="0 0 112 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="EDX"
        className="overflow-visible transition-colors duration-300"
      >
        <defs>
          <linearGradient
            id={gradId}
            x1="74"
            y1="4"
            x2="108"
            y2="34"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#FFE14D" />
            <stop offset="0.52" stopColor="#FFC800" />
            <stop offset="1" stopColor="#F5A600" />
          </linearGradient>
        </defs>

        {/* E: Strictly three horizontal stacked bars */}
        <rect
          x="2"
          y="5"
          width="27"
          height="6"
          rx="2.2"
          fill={primaryColor}
          className="transition-colors duration-300"
        />
        <rect
          x="2"
          y="16"
          width="22"
          height="6"
          rx="2.2"
          fill={primaryColor}
          className="transition-colors duration-300"
        />
        <rect
          x="2"
          y="27"
          width="27"
          height="6"
          rx="2.2"
          fill={primaryColor}
          className="transition-colors duration-300"
        />

        {/* D: Bold architectural geometric D */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M36 5H51.5C61.2 5 67.5 10.6 67.5 19C67.5 27.4 61.2 33 51.5 33H36V5ZM42.8 11V27H51.1C56.8 27 60.4 23.8 60.4 19C60.4 14.2 56.8 11 51.1 11H42.8Z"
          fill={primaryColor}
          className="transition-colors duration-300"
        />

        {/* X: Bright luminous yellow with crisp geometry */}
        <path
          d="M74.2 5H82.2L90.2 15.6L98.2 5H106.2L94.3 19L106.8 33H98.7L90.2 22.3L81.7 33H73.6L86.1 19L74.2 5Z"
          fill={`url(#${gradId})`}
        />
      </svg>
    </span>
  );
};
