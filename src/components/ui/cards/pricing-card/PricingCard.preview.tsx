import React from 'react';
import { PricingCard } from './PricingCard';

export const PricingCardPreview: React.FC = () => {
  const mockFeatures = [
    { text: '10 Projects & Repositories', included: true },
    { text: 'Custom domains support', included: true },
    { text: '24/7 dedicated assistance', included: false },
  ];

  return (
    <div className="flex items-center justify-center p-6 bg-zinc-950/40 rounded-2xl border border-white/5 w-full min-h-[220px]">
      <PricingCard
        className="w-full max-w-[280px] p-6 shadow-sm scale-95"
        title="Starter Plan"
        price="$19"
        period="/mo"
        description="Best option for developers starting out."
        features={mockFeatures}
        buttonText="Subscribe Now"
        highlighted={true}
        badge="POPULAR"
      />
    </div>
  );
};

export default PricingCardPreview;
