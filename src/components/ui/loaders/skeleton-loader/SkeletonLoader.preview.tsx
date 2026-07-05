import React from 'react';
import { SkeletonLoader } from './SkeletonLoader';

export const SkeletonLoaderPreview: React.FC = () => {
  return (
    <div className="flex items-center justify-center p-6 bg-zinc-950/40 rounded-2xl border border-white/5 w-full min-h-[140px]">
      <div className="w-full max-w-[240px] flex items-center gap-3">
        <SkeletonLoader variant="avatar" width={40} height={40} />
        <div className="flex-grow space-y-2">
          <SkeletonLoader variant="text" width="60%" />
          <SkeletonLoader variant="text" width="90%" />
        </div>
      </div>
    </div>
  );
};

export default SkeletonLoaderPreview;
