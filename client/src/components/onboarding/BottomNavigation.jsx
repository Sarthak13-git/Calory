import React from 'react';
import { Button } from '../ui/Button';
import { GradientButton } from '../ui/GradientButton';
import { theme } from '../ui/theme';

/**
 * BottomNavigation — Standard back and forward controls for onboarding steps.
 * Consumes design system borders, spacing scales, and layout metrics.
 */
export function BottomNavigation({
  onNext,
  onBack,
  nextDisabled = false,
  nextLoading = false,
  nextText = 'Continue',
  showBack = true,
  backText = 'Back',
}) {
  return (
    <div className={`w-full flex items-center justify-between gap-4 mt-8 pt-6 border-t ${theme.colors.cardBorder} z-10 select-none`}>
      {/* Back Button */}
      {showBack ? (
        <Button
          variant="secondary"
          onClick={onBack}
          disabled={nextLoading}
          className="px-5 h-11"
        >
          {backText}
        </Button>
      ) : (
        <div className="w-0 h-0" /> // Spacer to preserve alignment
      )}

      {/* Next Button */}
      <div className={showBack ? 'w-auto flex-grow max-w-[200px]' : 'w-full'}>
        <GradientButton
          type="button"
          onClick={onNext}
          disabled={nextDisabled}
          loading={nextLoading}
        >
          {nextText}
        </GradientButton>
      </div>
    </div>
  );
}
