import React, { useRef, useEffect } from 'react';

/**
 * OTPInput — A premium 6-digit OTP passcode input component.
 * Features:
 * - Auto-focus on mount.
 * - Automatic shift to next/previous input.
 * - Handles backspace, copy-paste (paste full 6-digit code), and arrow keys.
 */
export function OTPInput({ value = '', onChange, length = 6, error }) {
  const inputRefs = useRef([]);

  // Set up array for length
  const otpArray = value.split('').concat(Array(length).fill('')).slice(0, length);

  useEffect(() => {
    // Focus first input on mount
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleChange = (e, index) => {
    const val = e.target.value;
    if (!/^[0-9]?$/.test(val)) return; // Only allow single numeric digits

    const newOtp = [...otpArray];
    newOtp[index] = val;
    const combinedVal = newOtp.join('');

    onChange(combinedVal);

    // If typing (not deleting) and not last digit, move to next input
    if (val && index < length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    // Move backward on Backspace if empty
    if (e.key === 'Backspace') {
      if (!otpArray[index] && index > 0) {
        inputRefs.current[index - 1].focus();
      }
    }

    // Left/Right Arrow keys to navigate
    if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1].focus();
    }
    if (e.key === 'ArrowRight' && index < length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').trim();
    if (!/^\d+$/.test(pastedData)) return; // Allow numeric paste only

    const truncated = pastedData.slice(0, length);
    onChange(truncated);

    // Focus last filled input or last input in general
    const focusIndex = Math.min(truncated.length, length - 1);
    if (inputRefs.current[focusIndex]) {
      inputRefs.current[focusIndex].focus();
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div className="flex gap-2 sm:gap-3 justify-center w-full" onPaste={handlePaste}>
        {otpArray.map((digit, index) => (
          <input
            key={index}
            ref={(el) => (inputRefs.current[index] = el)}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={`w-11 h-12 sm:w-12 sm:h-14 text-center text-lg sm:text-xl font-bold rounded-lg border bg-zinc-900/60 text-brand-text-primary focus:outline-none transition-all duration-200 ${error
              ? 'border-red-500/80 focus:border-red-500 focus:ring-1 focus:ring-red-500/20'
              : 'border-zinc-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20'
              }`}
            aria-label={`Digit ${index + 1} of ${length}`}
          />
        ))}
      </div>

      {error && (
        <span className="text-xs text-red-400 font-medium text-center">{error}</span>
      )}
    </div>
  );
}
