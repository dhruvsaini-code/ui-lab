import React from 'react';
import { AnimatedHero } from './AnimatedHero';

export const AnimatedHeroExample: React.FC = () => {
  return (
    <div className="w-full max-w-4xl mx-auto rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
      <AnimatedHero
        title="Develop Code with"
        highlightText="Zero Gravity"
        description="Write high-performance frontends using pre-compiled UI primitives. Clean folder contracts, strict type safety, and seamless dark themes."
        primaryCtaText="Explore Elements"
        secondaryCtaText="Read Documentation"
        onPrimaryCtaClick={() => alert('Primary CTA Triggered!')}
        onSecondaryCtaClick={() => alert('Secondary CTA Triggered!')}
      />
    </div>
  );
};

export default AnimatedHeroExample;
