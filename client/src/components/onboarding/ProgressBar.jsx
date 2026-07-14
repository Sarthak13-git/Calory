import React from 'react';
import { motion } from 'framer-motion';
import { theme } from '../ui/theme';

/**
 * ProgressBar — Premium animated progress bar using Framer Motion.
 * Consumes design system tokens for transitions and colors.
 */
export function ProgressBar({ progressPercent = 0 }) {
  return (
    <div className={`w-full h-1.5 bg-zinc-900/80 rounded-full overflow-hidden border border-white/[0.03]`}>
      <motion.div
        className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `${progressPercent}%` }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      />
    </div>
  );
}
