import React from 'react';
import { Logo } from '../ui/Logo';
import { ProgressBar } from './ProgressBar';
import { theme } from '../ui/theme';

/**
 * StepHeader — Unified onboarding header showing Logo, Progress percentage, and ProgressBar.
 * Consumes design system typography scales and colors.
 */
export function StepHeader({ progressPercent = 0, showProgress = true }) {
  return (
    <header className="w-full flex flex-col gap-4 select-none z-10">
      <div className="flex items-center justify-between">
        {/* Brand Logo */}
        <Logo size="sm" />

        {/* Progress Percentage Text */}
        {showProgress && (
          <span className={`${theme.typography.label} ${theme.colors.accentText}`}>
            {progressPercent}% Complete
          </span>
        )}
      </div>

      {/* Progress Bar Line */}
      {showProgress && <ProgressBar progressPercent={progressPercent} />}
    </header>
  );
}
