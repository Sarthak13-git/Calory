import React from 'react';
import { motion } from 'framer-motion';
import { theme } from '../ui/theme';

/**
 * OptionCard — Premium interactive selection card for options (gender, activity, goal, diet).
 * Consumes design system colors, shadows, borders, transitions, and typography.
 */
export function OptionCard({
  selected = false,
  onClick,
  title,
  description,
  icon,
  layout = 'default', // default (horizontal), stacked (vertical)
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.015, y: -1 }}
      whileTap={{ scale: 0.995 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={`w-full flex text-left p-4.5 rounded-2xl border ${theme.transitions.all} focus:outline-none focus:ring-4 focus:ring-indigo-500/10 cursor-pointer ${
        selected
          ? `${theme.colors.cardBorderActive} ${theme.shadows.cardActive}`
          : `${theme.colors.cardBorder} ${theme.colors.cardBg} ${theme.colors.cardBorderHover}`
      } ${layout === 'stacked' ? 'flex-col items-center text-center gap-3' : 'items-center gap-4.5'}`}
    >
      {/* Icon Area */}
      {icon && (
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl shrink-0 border ${theme.transitions.all} ${
            selected
              ? `bg-indigo-500/10 ${theme.colors.accentBorder} ${theme.colors.accentText}`
              : `bg-zinc-900/60 ${theme.colors.cardBorder} ${theme.colors.textMuted} group-hover:text-zinc-200`
          }`}
        >
          {icon(selected ? `h-5.5 w-5.5 ${theme.colors.accentText}` : `h-5.5 w-5.5 ${theme.colors.textMuted}`)}
        </div>
      )}

      {/* Text Metadata */}
      <div className="flex-grow min-w-0">
        <h3 className={`text-sm font-semibold tracking-wide transition-colors ${
          selected ? theme.colors.accentText : 'text-zinc-200'
        }`}>
          {title}
        </h3>
        {description && (
          <p className={`text-xs ${theme.colors.textMuted} mt-1 font-normal leading-relaxed`}>
            {description}
          </p>
        )}
      </div>

      {/* Select Circle Indicator (Right side checkmark) */}
      {layout !== 'stacked' && (
        <div
          className={`h-5 w-5 rounded-full border flex items-center justify-center shrink-0 ${theme.transitions.all} ${
            selected ? `${theme.colors.accentBorder} ${theme.colors.accentBg}` : 'border-zinc-850 bg-transparent'
          }`}
        >
          {selected && (
            <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </div>
      )}
    </motion.button>
  );
}
