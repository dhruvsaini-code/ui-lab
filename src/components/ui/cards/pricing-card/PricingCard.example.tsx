import React from 'react';
import { PricingCard } from './PricingCard';

export const PricingCardExample: React.FC = () => {
  const starterFeatures = [
    { text: 'Access to 10 Templates', included: true },
    { text: 'Weekly analytics reporting', included: true },
    { text: 'Custom logo integration', included: false },
    { text: 'Priority server nodes', included: false },
  ];

  const proFeatures = [
    { text: 'Access to All Templates', included: true },
    { text: 'Daily analytics reporting', included: true },
    { text: 'Custom logo integration', included: true },
    { text: 'Priority server nodes', included: true },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-3xl mx-auto p-6">
      <PricingCard
        title="Developer Tier"
        price="$0"
        period="/free"
        description="Great for experimenting and personal portfolios."
        features={starterFeatures}
        buttonText="Get Free Account"
        highlighted={false}
      />

      <PricingCard
        title="Creator Suite"
        price="$29"
        period="/month"
        description="Ideal for production apps and small teams."
        features={proFeatures}
        buttonText="Go Premium"
        highlighted={true}
        badge="BEST VALUE"
      />
    </div>
  );
};

export default PricingCardExample;
