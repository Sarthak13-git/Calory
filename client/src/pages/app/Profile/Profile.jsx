import React from 'react';
import { theme } from '../../../components/ui/theme';

export default function Profile() {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-3xl font-extrabold tracking-tight text-white select-none">
        Profile
      </h2>
      <p className={theme.typography.body + ' select-none'}>
        Update physical parameters, diet preferences, height indices, password parameters, and credentials settings.
      </p>
    </div>
  );
}
