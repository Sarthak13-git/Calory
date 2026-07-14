import React from 'react';

/**
 * Divider — A sleek separator line for lists or form groupings, optionally with text.
 */
export function Divider({ children, className = '' }) {
  if (children) {
    return (
      <div className={`relative flex py-4 items-center ${className}`}>
        <div className="flex-grow border-t border-zinc-800/80"></div>
        <span className="flex-shrink mx-4 text-xs font-semibold uppercase tracking-wider text-brand-text-muted select-none">
          {children}
        </span>
        <div className="flex-grow border-t border-zinc-800/80"></div>
      </div>
    );
  }

  return <hr className={`border-zinc-800/80 my-4 ${className}`} />;
}
