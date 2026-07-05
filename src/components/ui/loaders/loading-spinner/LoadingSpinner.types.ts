import React from 'react';

export interface LoadingSpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Color variations
   */
  variant?: 'primary' | 'secondary' | 'accent' | 'rainbow';
  /**
   * Size configurations
   */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /**
   * Thickness settings
   */
  thickness?: 'thin' | 'normal' | 'thick';
  /**
   * Custom label displayed below or next to the loader
   */
  label?: string;
}
