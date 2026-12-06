import type { ReactNode } from 'react';
import { motion } from 'motion/react';

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Whisper-soft compositor-only scroll reveal honoring reduced motion via MotionConfig.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 18,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Signature fine-line diamond divider motif repeated thoughtfully across sections.
 */
export function GoldOrnamentRule({
  align = 'left',
  dark = false,
  className = '',
}: {
  align?: 'left' | 'center';
  dark?: boolean;
  className?: string;
}) {
  const lineColor = dark ? 'bg-[#C6A56B]/45' : 'bg-[#C6A56B]/70';
  const diamondColor = dark ? 'border-[#E2CCA0]/75' : 'border-[#7D602B]/70';

  if (align === 'center') {
    return (
      <div
        aria-hidden="true"
        className={`flex items-center justify-center gap-3 ${className}`}
      >
        <span className={`h-px w-12 ${lineColor}`} />
        <span className={`h-1.5 w-1.5 rotate-45 border ${diamondColor}`} />
        <span className={`h-px w-12 ${lineColor}`} />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className={`flex items-center gap-2.5 ${className}`}>
      <span className={`h-1.5 w-1.5 rotate-45 border ${diamondColor}`} />
      <span className={`h-px w-16 ${lineColor}`} />
    </div>
  );
}
