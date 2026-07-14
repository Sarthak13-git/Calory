import React from 'react';
import { theme } from '../../../components/ui/theme';

export default function AnalyzeMeal() {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-3xl font-extrabold tracking-tight text-white select-none">
        Analyze Meal
      </h2>
      <p className={theme.typography.body + ' select-none'}>
        Use AI vision calorie indicators or inputs to check macronutrients details from a single snap or description.
      </p>
    </div>
  );
}
