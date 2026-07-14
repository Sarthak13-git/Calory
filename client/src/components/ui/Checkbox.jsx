import React, { useId } from 'react';
import { motion } from 'framer-motion';

/**
 * Checkbox — Premium styled accessible Checkbox.
 */
export const Checkbox = React.forwardRef(({
  label,
  error,
  className = '',
  ...props
}, ref) => {
  const id = useId();

  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label htmlFor={id} className="flex items-center gap-2.5 cursor-pointer select-none text-sm text-brand-text-secondary hover:text-brand-text-primary transition-colors">
        <div className="relative flex items-center">
          <input
            ref={ref}
            id={id}
            type="checkbox"
            className="peer sr-only"
            {...props}
          />
          {/* Custom Styled Checkbox Box */}
          <div className="h-[18px] w-[18px] rounded border border-zinc-800 bg-zinc-900/60 transition-all peer-checked:border-indigo-500 peer-checked:bg-indigo-600 flex items-center justify-center peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-500/30">
            {/* Custom SVG Check Icon */}
            <svg
              className="h-3 w-3 text-white scale-0 transition-transform duration-150 peer-checked:scale-100"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="2.75 6.25 4.75 8.25 9.25 3.75" />
            </svg>
          </div>
        </div>
        {label && <span>{label}</span>}
      </label>

      {error && (
        <span className="text-xs text-red-400 font-medium pl-6">{error}</span>
      )}
    </div>
  );
});

Checkbox.displayName = 'Checkbox';
