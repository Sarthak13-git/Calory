import React, { useId } from 'react';
import { motion } from 'framer-motion';
import { theme } from './theme';

/**
 * Input — Accessible input field with focus ring transitions.
 * Consumes design tokens for height, border radius, animations, typography, and borders.
 */
export const Input = React.forwardRef(({
  label,
  type = 'text',
  error,
  placeholder,
  className = '',
  required = false,
  ...props
}, ref) => {
  const id = useId();

  return (
    <div className={`w-full flex flex-col gap-2 ${className}`}>
      {label && (
        <label htmlFor={id} className={theme.typography.label}>
          {label} {required && <span className={theme.colors.errorText}>*</span>}
        </label>
      )}

      <div className="relative">
        <input
          ref={ref}
          id={id}
          type={type}
          placeholder={placeholder}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          required={required}
          className={`${theme.inputs.base} ${
            error ? theme.inputs.error : theme.inputs.normal
          }`}
          {...props}
        />
      </div>

      {error && (
        <motion.p
          id={`${id}-error`}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className={`text-xs font-medium ${theme.colors.errorText}`}
        >
          {error}
        </motion.p>
      )}
    </div>
  );
});

Input.displayName = 'Input';
