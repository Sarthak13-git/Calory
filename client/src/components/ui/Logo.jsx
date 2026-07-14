import React from 'react';

/**
 * Logo — Reusable Logo component for Calory AI.
 * Design style inspired by Linear/Apple: minimal, clean vector emblem with elegant typography.
 */
export function Logo({ className = '', showText = true, size = 'md' }) {
  const sizeClasses = {
    sm: 'h-6 w-6 text-xl',
    md: 'h-8 w-8 text-2xl',
    lg: 'h-10 w-10 text-3xl',
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Emblem: Modern, glowing abstract shape representing energy/calory */}
      <div className="relative flex items-center justify-center">
        <div className="absolute inset-0 bg-indigo-500 rounded-lg blur-[6px] opacity-40 animate-pulse-subtle"></div>
        <svg
          className={`${size === 'sm' ? 'h-6 w-6' : size === 'lg' ? 'h-10 w-10' : 'h-8 w-8'} relative text-indigo-500 z-10`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* A sleek path that looks like a flame + lightning energy arc */}
          <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 3z" />
        </svg>
      </div>

      {showText && (
        <span className={`font-semibold tracking-tight text-white font-sans ${size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl'}`}>
          Calory<span className="text-indigo-500 font-extrabold">.</span>
        </span>
      )}
    </div>
  );
}
