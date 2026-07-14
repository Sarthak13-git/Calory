import React from 'react';
import { theme } from '../../../components/ui/theme';

export default function Progress() {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-3xl font-extrabold tracking-tight text-white select-none">
        Progress
      </h2>
      <p className={theme.typography.body + ' select-none'}>
        View analytics trends tracking weight curves, nutrient target histories, and caloric balance charts.
      </p>
    </div>
  );
}
