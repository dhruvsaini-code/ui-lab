import React from 'react';
import { SkeletonLoader } from './SkeletonLoader';

export const SkeletonLoaderExample: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 w-full max-w-xl mx-auto p-6 bg-zinc-900/50 rounded-2xl border border-white/10 backdrop-blur-md">
      <div>
        <h4 className="text-sm font-semibold text-zinc-400 mb-3 uppercase tracking-wider">Profile Mockup (Shimmer)</h4>
        <div className="flex items-center gap-4 bg-black/30 p-4 rounded-xl">
          <SkeletonLoader variant="avatar" width={48} height={48} />
          <div className="flex-grow space-y-2.5">
            <SkeletonLoader variant="text" width="40%" />
            <SkeletonLoader variant="text" width="80%" />
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-zinc-400 mb-3 uppercase tracking-wider">Post Card Mockup (Pulse)</h4>
        <div className="space-y-4 bg-black/20 p-4 rounded-xl">
          <SkeletonLoader variant="card" animation="pulse" height={160} />
          <div className="space-y-2">
            <SkeletonLoader variant="text" animation="pulse" width="30%" />
            <SkeletonLoader variant="text" animation="pulse" width="95%" />
            <SkeletonLoader variant="text" animation="pulse" width="60%" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonLoaderExample;
