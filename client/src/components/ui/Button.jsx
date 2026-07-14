import React from 'react';
import { motion } from 'framer-motion';
import { Loader } from './Loader';
import { theme } from './theme';

/**
 * Button — Reusable accessible Button with Framer Motion hover/tap interactions.
 * Consumes design system tokens from theme.js.
 */
export function Button({
  children,
  type = 'button',
  variant = 'primary', // primary, secondary, danger, ghost, link
  size = 'md', // sm, md, lg
  loading = false,
  disabled = false,
  className = '',
  onClick,
  ...props
}) {
  return (
    <motion.button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      whileHover={!disabled && !loading ? { scale: 1.005, y: -0.5 } : {}}
      whileTap={!disabled && !loading ? { scale: 0.995 } : {}}
      transition={{ duration: 0.15 }}
      className={`${theme.buttons.base} ${theme.buttons[variant]} ${theme.buttons.sizes[variant === 'link' ? 'sm' : size]} ${className}`}
      {...props}
    >
      {loading && <Loader size="sm" className="mr-2" />}
      {children}
    </motion.button>
  );
}
