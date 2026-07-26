import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  label: string;
  value: number;
  delta: string;
  tone: 'emerald' | 'sky' | 'amber' | 'sand';
  delay?: number;
}

const toneMap = {
  emerald: {
    glow: 'from-[#355E3B]/40 to-transparent',
    accent: 'text-[#8FBC8F]',
    bar: 'bg-[#355E3B]',
  },
  sky: {
    glow: 'from-[#4A90E2]/40 to-transparent',
    accent: 'text-[#7EB6E8]',
    bar: 'bg-[#4A90E2]',
  },
  amber: {
    glow: 'from-[#D2B48C]/40 to-transparent',
    accent: 'text-[#E8C9A0]',
    bar: 'bg-[#D2B48C]',
  },
  sand: {
    glow: 'from-[#7D7D7D]/40 to-transparent',
    accent: 'text-[#B0B0B0]',
    bar: 'bg-[#7D7D7D]',
  },
};

const StatCard: React.FC<StatCardProps> = ({ label, value, delta, tone, delay = 0 }) => {
  const [display, setDisplay] = useState(0);
  const styles = toneMap[tone];

  useEffect(() => {
    let frame: number;
    const start = performance.now();
    const duration = 1200;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(value * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    const timeout = window.setTimeout(() => {
      frame = requestAnimationFrame(tick);
    }, delay * 1000);
    return () => {
      window.clearTimeout(timeout);
      cancelAnimationFrame(frame);
    };
  }, [value, delay]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ delay, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6 backdrop-blur-sm group"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${styles.glow} opacity-60 group-hover:opacity-90 transition-opacity`} />
      <div className="relative">
        <p className="text-xs sm:text-sm text-white/55 mb-3">{label}</p>
        <p className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
          {display}
        </p>
        <div className="mt-4 flex items-center justify-between gap-2">
          <span className={`text-xs font-medium ${styles.accent}`}>{delta}</span>
          <span className={`h-1 w-10 rounded-full ${styles.bar} opacity-80 group-hover:w-14 transition-all`} />
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
