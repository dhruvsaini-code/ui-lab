import React, { useState } from 'react';
import { AnimatedNavbar } from './AnimatedNavbar';

export const AnimatedNavbarExample: React.FC = () => {
  const [activeTab, setActiveTab] = useState('#features');
  const mockLinks = [
    { label: 'Features', href: '#features' },
    { label: 'Integrations', href: '#integrations' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Changelog', href: '#changelog' },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-zinc-900/50 rounded-2xl border border-white/10 backdrop-blur-md min-h-[300px] flex flex-col justify-between">
      <div>
        <h4 className="text-sm font-semibold text-zinc-400 mb-3 uppercase tracking-wider">Interactive Nav Pills (Desktop & Mobile Simulation)</h4>
        <p className="text-xs text-zinc-500 mb-6">Click tabs to see the backdrop glass indicator slide smoothly to the selected layout route.</p>
        
        {/* We strip fixed classes for simulation layout */}
        <div className="border border-white/5 bg-zinc-950/60 rounded-xl p-4 flex items-center justify-between">
          <AnimatedNavbar
            className="!position-relative !fixed-none !bg-transparent !border-b-0 !py-0 flex-grow"
            brandName="Alpha"
            links={mockLinks}
            activeLink={activeTab}
            onLinkClick={(href) => setActiveTab(href)}
            ctaText="Get Started"
          />
        </div>
      </div>

      <div className="mt-8 bg-zinc-950/50 border border-white/5 p-6 rounded-xl flex-grow flex items-center justify-center">
        <p className="text-sm text-zinc-400">
          Current Simulated Section: <span className="font-bold text-violet-400 uppercase">{activeTab.replace('#', '')}</span>
        </p>
      </div>
    </div>
  );
};

export default AnimatedNavbarExample;
