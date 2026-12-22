import React, { useEffect, useState } from 'react';
import { useSpring } from 'framer-motion';

interface NumberTickerProps {
  value: number;
  formatter?: (val: number) => string;
  className?: string;
}

/**
 * Smooth tabular numeral spring transition (Magic UI / 21st.dev style)
 * tailored for Persian Toman totals and quick estimator readouts.
 */
export const NumberTicker: React.FC<NumberTickerProps> = ({
  value,
  formatter = (v) => Math.round(v).toLocaleString('fa-IR'),
  className = '',
}) => {
  const spring = useSpring(value, { stiffness: 120, damping: 22, mass: 0.7 });
  const [display, setDisplay] = useState<string>(() => formatter(value));

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  useEffect(() => {
    const unsubscribe = spring.on('change', (latest) => {
      setDisplay(formatter(latest));
    });
    return () => unsubscribe();
  }, [spring, formatter]);

  return <span className={`tabular-nums ${className}`}>{display}</span>;
};
