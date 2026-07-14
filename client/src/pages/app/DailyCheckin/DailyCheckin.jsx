import React from 'react';
import { theme } from '../../../components/ui/theme';

export default function DailyCheckin() {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-3xl font-extrabold tracking-tight text-white select-none">
        Daily Check-in
      </h2>
      <p className={theme.typography.body + ' select-none'}>
        Update logging metrics for current body weights, daily dynamic sleep patterns, active hours, and water cups counts.
      </p>
    </div>
  );
}
