import React from 'react';
import { theme } from '../../../components/ui/theme';

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-3xl font-extrabold tracking-tight text-white select-none">
        Dashboard
      </h2>
      <p className={theme.typography.body + ' select-none'}>
        Welcome to your dashboard. Monitor daily calorie budgets, target macros, and activity progress details.
      </p>
    </div>
  );
}
