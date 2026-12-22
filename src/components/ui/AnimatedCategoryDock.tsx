import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { IconType } from 'react-icons';
import {
  RiApps2Fill,
  RiDatabase2Fill,
  RiGlobalFill,
  RiLineChartFill,
  RiRobot2Fill,
} from 'react-icons/ri';

export interface AnimatedDockTabOption<T extends string> {
  id: T;
  label: string;
  subtitle?: string;
  count?: number;
  iconKey?: 'all' | 'web' | 'platform' | 'ai' | 'growth';
}

interface AnimatedCategoryDockProps<T extends string> {
  options: ReadonlyArray<AnimatedDockTabOption<T>>;
  value: T;
  onChange: (value: T) => void;
  layoutId?: string;
  className?: string;
}

const DOCK_ICONS: Record<NonNullable<AnimatedDockTabOption<string>['iconKey']>, IconType> = {
  all: RiApps2Fill,
  web: RiGlobalFill,
  platform: RiDatabase2Fill,
  ai: RiRobot2Fill,
  growth: RiLineChartFill,
};

/**
 * Aceternity / Linear / Kokonut-inspired Magnetic Multi-Menu Dock:
 * - Cursor-tracked warm gold spotlight across the dock rail
 * - Gliding hover indicator (layoutId) following cursor across menu items
 * - Spring-physics active dark-espresso capsule with luminous top gold hairline
 * - Animated category icon + clean unboxed tabular count numerals
 */
export function AnimatedCategoryDock<T extends string>({
  options,
  value,
  onChange,
  layoutId = 'edx-dock-active-tab',
  className = '',
}: AnimatedCategoryDockProps<T>) {
  const dockRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<T | null>(null);
  const [spot, setSpot] = useState({ x: 240, y: 36, inside: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dockRef.current) return;
    const rect = dockRef.current.getBoundingClientRect();
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      inside: true,
    });
  };

  const handleMouseLeave = () => {
    setHoveredId(null);
    setSpot((prev) => ({ ...prev, inside: false }));
  };

  return (
    <div
      ref={dockRef}
      role="tablist"
      aria-label="فیلتر دسته‌بندی خدمات"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative w-full overflow-x-auto no-scrollbar rounded-2xl border border-[#2D2824]/12 bg-gradient-to-b from-[#FAF7F1] to-[#F3EDE2] p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_12px_30px_-18px_rgba(45,40,36,0.22)] ${className}`}
    >
      {/* Pointer-tracked gold spotlight aura across the dock */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: spot.inside ? 1 : 0,
          background: `radial-gradient(280px circle at ${spot.x}px ${spot.y}px, rgba(255, 196, 0, 0.22), transparent 72%)`,
        }}
      />

      <div className="relative z-10 flex w-max min-w-full items-stretch gap-1.5">
        {options.map((opt) => {
          const active = opt.id === value;
          const isHovered = hoveredId === opt.id;
          const Icon = opt.iconKey ? DOCK_ICONS[opt.iconKey] : RiApps2Fill;

          return (
            <motion.button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(opt.id)}
              onMouseEnter={() => setHoveredId(opt.id)}
              whileTap={{ scale: 0.975 }}
              transition={{ duration: 0.14 }}
              className={`group relative flex-1 min-h-[54px] rounded-xl px-4 py-2.5 flex items-center justify-center gap-3 text-start cursor-pointer transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B57D00] ${
                active
                  ? 'text-[#FAF8F4]'
                  : 'text-[#4A423B] hover:text-[#2D2824]'
              }`}
            >
              {/* Gliding Magnetic Hover Highlight */}
              {isHovered && !active && (
                <motion.span
                  layoutId={`${layoutId}-hover`}
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                  className="pointer-events-none absolute inset-0 rounded-xl bg-white/85 border border-[#B57D00]/22 shadow-2xs"
                />
              )}

              {/* Active Spring Capsule with Gold Top Accent Line */}
              {active && (
                <motion.span
                  layoutId={layoutId}
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-b from-[#332C26] to-[#231D18] shadow-[0_10px_24px_-8px_rgba(35,29,24,0.55)] overflow-hidden"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-4 top-0 h-[2px] rounded-full bg-gradient-to-l from-transparent via-[#FFC400] to-transparent"
                  />
                </motion.span>
              )}

              {/* Animated Category Icon */}
              <motion.span
                animate={
                  active
                    ? { scale: 1.05, y: -0.5 }
                    : isHovered
                      ? { scale: 1.08, rotate: -4 }
                      : { scale: 1, y: 0, rotate: 0 }
                }
                transition={{ duration: 0.18 }}
                className={`relative z-10 inline-flex h-8 w-8 items-center justify-center rounded-lg shrink-0 transition-colors duration-200 ${
                  active
                    ? 'bg-gradient-to-br from-[#FFD633] to-[#F5A600] text-[#2D2824] shadow-xs'
                    : 'bg-white/90 border border-[#2D2824]/10 text-[#B57D00] group-hover:border-[#B57D00]/35'
                }`}
              >
                <Icon className="h-4 w-4" />
              </motion.span>

              {/* Tab Label & Optional Subtitle */}
              <span className="relative z-10 flex flex-col items-start leading-tight">
                <span className="flex items-center gap-2">
                  <span className="text-xs sm:text-[13px] font-extrabold">{opt.label}</span>
                  {typeof opt.count === 'number' && (
                    <span
                      className={`font-mono text-[11px] font-bold tabular-nums transition-colors ${
                        active ? 'text-[#FFD633]' : 'text-[#8C6505]/80 group-hover:text-[#B57D00]'
                      }`}
                    >
                      {opt.count.toLocaleString('fa-IR')}
                    </span>
                  )}
                </span>
                {opt.subtitle && (
                  <span
                    className={`text-[10.5px] mt-0.5 font-medium transition-colors ${
                      active ? 'text-[#DFD5C5]' : 'text-[#766D64]'
                    }`}
                  >
                    {opt.subtitle}
                  </span>
                )}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
