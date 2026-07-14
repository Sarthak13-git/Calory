import React, { useState, useId } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import { theme } from './theme';

/**
 * PasswordInput — Password field with visibility toggle and focus ring transition.
 * Consumes design system tokens for height, border radius, colors, and typography.
 */
export const PasswordInput = React.forwardRef(({
  label,
  error,
  placeholder = '••••••••',
  className = '',
  required = false,
  ...props
}, ref) => {
  const id = useId();
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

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
          type={showPassword ? 'text' : 'password'}
          placeholder={placeholder}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          required={required}
          className={`${theme.inputs.base} pl-3.5 pr-10 ${
            error ? theme.inputs.error : theme.inputs.normal
          }`}
          {...props}
        />

        <button
          type="button"
          onClick={toggleShowPassword}
          aria-label={showPassword ? 'Hide password' : 'Show password'}
          className={`absolute right-3.5 top-1/2 -translate-y-1/2 ${theme.colors.textMuted} hover:text-zinc-300 transition-colors focus:outline-none`}
        >
          {showPassword ? (
            <EyeOff className="h-4 w-4" />
          ) : (
            <Eye className="h-4 w-4" />
          )}
        </button>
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

PasswordInput.displayName = 'PasswordInput';
