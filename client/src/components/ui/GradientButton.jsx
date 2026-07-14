import React from 'react';
import { motion } from 'framer-motion';
import { Loader } from './Loader';
import { theme } from './theme';

/**
 * GradientButton — Reusable premium gradient button.
 * Uses custom high-end blue-indigo colors and a clean radial glow effect for hover states.
 * Consumes design system tokens for border-radius, shadows, and click transitions.
 */
export function GradientButton({
  children,
  type = 'button',
  loading = false,
  disabled = false,
  className = '',
  onClick,
  ...props
}) {
  return (
    <div className={`relative group ${theme.radius.button} w-full`}>
      {/* Outer Glow Effect on Hover (Blue-Indigo) */}
      <div className={`absolute -inset-[1.5px] bg-gradient-to-r from-blue-500 to-indigo-500 ${theme.radius.button} blur-md opacity-15 group-hover:opacity-35 transition duration-300 pointer-events-none`}></div>

      <motion.button
        type={type}
        disabled={disabled || loading}
        onClick={onClick}
        whileHover={!disabled && !loading ? { scale: 1.005, y: -0.5 } : {}}
        whileTap={!disabled && !loading ? { scale: 0.995 } : {}}
        transition={{ duration: 0.15 }}
        className={`relative w-full h-11 flex items-center justify-center font-medium ${theme.radius.button} text-white text-sm px-4 bg-gradient-to-r from-blue-600 to-indigo-650 hover:from-blue-550 hover:to-indigo-550 border border-blue-500/20 ${theme.shadows.btnPrimary} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#030712] focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none tracking-wide transition-all ${className}`}
        {...props}
      >
        {loading && <Loader size="sm" className="mr-2" />}
        {children}
      </motion.button>
    </div>
  );
}
