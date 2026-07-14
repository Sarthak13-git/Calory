import React from 'react';
import { theme } from '../../../components/ui/theme';

export default function Goals() {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-3xl font-extrabold tracking-tight text-white select-none">
        My Goals
      </h2>
      <p className={theme.typography.body + ' select-none'}>
        Personalize weight gain or loss metrics, timeline constraints, custom target step milestones, and active ratios.
      </p>
    </div>
  );
}
