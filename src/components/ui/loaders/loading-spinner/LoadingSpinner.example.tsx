import React from 'react';
import { LoadingSpinner } from './LoadingSpinner';

export const LoadingSpinnerExample: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 w-full max-w-xl mx-auto p-6 bg-zinc-900/50 rounded-2xl border border-white/10 backdrop-blur-md">
      <div>
        <h4 className="text-sm font-semibold text-zinc-400 mb-3 uppercase tracking-wider">Spinner Variations</h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 bg-black/30 p-6 rounded-xl">
          <LoadingSpinner variant="primary" label="Primary" />
          <LoadingSpinner variant="secondary" label="Secondary" />
          <LoadingSpinner variant="accent" label="Accent" />
          <LoadingSpinner variant="rainbow" label="Rainbow" />
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-zinc-400 mb-3 uppercase tracking-wider">Sizes & Thickness</h4>
        <div className="flex flex-wrap items-center justify-around gap-6 bg-black/20 p-6 rounded-xl">
          <LoadingSpinner size="sm" thickness="thin" variant="accent" />
          <LoadingSpinner size="md" thickness="normal" variant="accent" />
          <LoadingSpinner size="lg" thickness="thick" variant="accent" />
          <LoadingSpinner size="xl" thickness="thick" variant="rainbow" />
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinnerExample;
