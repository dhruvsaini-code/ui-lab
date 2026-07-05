import React from 'react';

export interface PricingFeature {
  text: string;
  included: boolean;
}

export interface PricingCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  price: string;
  period?: string;
  description?: string;
  features: PricingFeature[];
  buttonText?: string;
  highlighted?: boolean;
  badge?: string;
  onButtonClick?: () => void;
  loading?: boolean;
}
