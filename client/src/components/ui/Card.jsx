import React from 'react';
import { motion } from 'framer-motion';
import { theme } from './theme';

/**
 * Card — Elegant premium card container with a smooth card entrance animation.
 * Consumes shared design system tokens for border-radius, shadows, colors, and padding.
 */
export function Card({ children, className = '', animate = true }) {
  const CardContainer = animate ? motion.div : 'div';
  const animationProps = animate
    ? {
      initial: { opacity: 0, y: 15 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
    }
    : {};

  return (
    <CardContainer
      className={`w-full max-w-md ${theme.colors.cardBg} ${theme.colors.cardBorder} ${theme.radius.card} ${theme.spacing.cardPadding} backdrop-blur-xl ${theme.shadows.card} ${className}`}
      {...animationProps}
    >
      {children}
    </CardContainer>
  );
}
