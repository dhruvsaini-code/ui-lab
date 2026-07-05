import React from 'react';
import { AnimatedHero } from './AnimatedHero';

export const AnimatedHeroPreview: React.FC = () => {
  return (
    <div className="relative overflow-hidden w-full min-h-[260px] rounded-2xl border border-white/5 bg-zinc-950 flex items-center justify-center">
      <AnimatedHero
        className="w-full !min-h-0 py-8 bg-transparent"
        title="Build Stunning"
        highlightText="Interfaces"
        description="A hand-crafted set of dark-mode animations."
        primaryCtaText="Get Started"
      />
    </div>
  );
};

export default AnimatedHeroPreview;
