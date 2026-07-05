import React from 'react';
import { AnimatedNavbar } from './AnimatedNavbar';

export const AnimatedNavbarPreview: React.FC = () => {
  const mockLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
  ];

  return (
    <div className="flex items-center justify-center p-6 bg-zinc-950/40 rounded-2xl border border-white/5 w-full min-h-[160px] overflow-hidden">
      <div className="w-full relative min-h-[60px] flex items-center justify-center">
        <p className="text-xs text-zinc-500 absolute -top-2">Preview Layout (Strips default fixed positioning to match context)</p>
        <AnimatedNavbar
          className="absolute !top-0 !left-0 !right-0 !position-relative !fixed-none !py-2 border border-white/10 rounded-xl"
          brandName="UI Lab"
          links={mockLinks}
          ctaText="Login"
        />
      </div>
    </div>
  );
};

export default AnimatedNavbarPreview;
