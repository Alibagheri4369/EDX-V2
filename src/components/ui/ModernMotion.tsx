import React from 'react';
import { motion } from 'framer-motion';

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  delay = 0,
  className = '',
  y = 22,
}) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

interface KineticMarqueeProps {
  items: string[];
  className?: string;
}

export const KineticMarquee: React.FC<KineticMarqueeProps> = ({ items, className = '' }) => {
  const repeated = [...items, ...items];
  return (
    <div
      dir="ltr"
      className={`relative w-full overflow-hidden border-y border-[#2D2824]/[0.09] bg-[#F4EFE6] py-3.5 ${className}`}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#F4EFE6] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#F4EFE6] to-transparent z-10" />
      <div className="edx-marquee-track items-center gap-8 px-6">
        {repeated.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            dir="rtl"
            className="flex items-center gap-8 whitespace-nowrap text-xs sm:text-[13px] font-bold text-[#534B44]"
          >
            <span className="hover:text-[#2D2824] transition-colors">{label}</span>
            <span className="text-[#C88A00] text-[10px]" aria-hidden="true">◆</span>
          </div>
        ))}
      </div>
    </div>
  );
};
