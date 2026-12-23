import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Globe2, Layers3, Sparkles, TrendingUp, type LucideIcon } from 'lucide-react';
import { EDX_ASSETS } from '../../lib/assets';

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

const DOCK_ICONS: Record<NonNullable<AnimatedDockTabOption<string>['iconKey']>, LucideIcon> = {
  all: Layers3,
  web: Globe2,
  platform: Cpu,
  ai: Sparkles,
  growth: TrendingUp,
};

/**
 * Sharp Architectural Broken-Corner Dock (Zero Pill / Zero Generic Roundness):
 * - Studio photography backdrop inside the dock rail & active tab plate
 * - Chamfered geometric corners + skewed parallelogram icon housings
 * - Crisp #FDCF35 & mineral-teal accent beams with pointer-tracked spotlight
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
      className={`relative w-full overflow-x-auto no-scrollbar rounded-none edx-chamfer-corner border border-[#18212A]/16 bg-[#F2F6F9] p-2 shadow-[0_18px_38px_-20px_rgba(14,25,36,0.28)] ${className}`}
    >
      {/* Studio Photography Backdrop inside Dock Rail */}
      <img
        src={EDX_ASSETS.heroServicesEdxStudio}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.18]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#F6F8FA]/88 via-white/84 to-[#EAF2F6]/88"
      />
      {/* Top crisp #FDCF35 architectural beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-l from-[#FDCF35] via-[#0F5E72]/45 to-transparent"
      />

      {/* Pointer-tracked spotlight aura across the dock */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.inside ? 1 : 0,
          background: `radial-gradient(300px circle at ${spot.x}px ${spot.y}px, rgba(253, 207, 53, 0.22), transparent 72%)`,
        }}
      />

      <div className="relative z-10 flex w-max min-w-full items-stretch gap-2">
        {options.map((opt, idx) => {
          const active = opt.id === value;
          const isHovered = hoveredId === opt.id;
          const Icon = opt.iconKey ? DOCK_ICONS[opt.iconKey] : Layers3;
          const cornerCutStyle =
            idx % 2 === 0
              ? { clipPath: 'polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)' }
              : { clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))' };

          return (
            <motion.button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(opt.id)}
              onMouseEnter={() => setHoveredId(opt.id)}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.14 }}
              style={cornerCutStyle}
              className={`group relative flex-1 min-h-[60px] rounded-none px-4 py-2.5 flex items-center justify-center gap-3 text-start cursor-pointer transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDCF35] ${
                active
                  ? 'text-[#F8FAFC]'
                  : 'text-[#18212A]/85 hover:text-[#18212A] bg-white/75 border border-[#18212A]/10'
              }`}
            >
              {/* Gliding Magnetic Hover Highlight */}
              {isHovered && !active && (
                <motion.span
                  layoutId={`${layoutId}-hover`}
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                  className="pointer-events-none absolute inset-0 rounded-none bg-white/95 border-b-2 border-b-[#FDCF35]"
                />
              )}

              {/* Active Spring Plate with Studio Backdrop + #FDCF35 Top Accent */}
              {active && (
                <motion.span
                  layoutId={layoutId}
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="pointer-events-none absolute inset-0 rounded-none bg-[#0B151F] shadow-[0_12px_28px_-10px_rgba(11,21,31,0.58)] overflow-hidden"
                >
                  <img
                    src={EDX_ASSETS.edxLoungeStudio}
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-cover opacity-40"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-l from-[#0B151F]/92 via-[#10212E]/84 to-[#0F5E72]/76"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 top-0 h-[2.5px] bg-[#FDCF35]"
                  />
                </motion.span>
              )}

              {/* Architectural Skewed Geometric Icon Frame */}
              <motion.span
                animate={
                  active
                    ? { scale: 1.06, y: -0.5 }
                    : isHovered
                      ? { scale: 1.08, y: -1 }
                      : { scale: 1, y: 0 }
                }
                transition={{ duration: 0.18 }}
                className={`relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-none -skew-x-12 shrink-0 border transition-colors duration-200 ${
                  active
                    ? 'bg-[#FDCF35] border-[#FDCF35] text-[#12202B] shadow-xs'
                    : 'bg-[#12202B] border-[#12202B] text-[#FDCF35] group-hover:bg-[#0F5E72] group-hover:border-[#0F5E72] group-hover:text-white'
                }`}
              >
                <Icon className="h-4.5 w-4.5 skew-x-12 stroke-[2.2]" />
              </motion.span>

              {/* Tab Label & Optional Subtitle */}
              <span className="relative z-10 flex flex-col items-start leading-tight">
                <span className="flex items-center gap-2">
                  <span className="text-xs sm:text-[13px] font-extrabold">{opt.label}</span>
                  {typeof opt.count === 'number' && (
                    <span
                      className={`font-mono text-[11px] font-bold tabular-nums transition-colors ${
                        active ? 'text-[#FDCF35]' : 'text-[#0F5E72] group-hover:text-[#12202B]'
                      }`}
                    >
                      {opt.count.toLocaleString('fa-IR')}
                    </span>
                  )}
                </span>
                {opt.subtitle && (
                  <span
                    className={`text-[10.5px] mt-0.5 font-medium transition-colors ${
                      active ? 'text-[#CBD5E1]' : 'text-[#64717D]'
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
