import React from 'react';
import { LoadingSpinner } from './LoadingSpinner';

export const LoadingSpinnerPreview: React.FC = () => {
  return (
    <div className="flex items-center justify-center p-6 bg-zinc-950/40 rounded-2xl border border-white/5 w-full min-h-[140px]">
      <LoadingSpinner variant="rainbow" size="lg" label="Processing..." />
    </div>
  );
};

export default LoadingSpinnerPreview;
