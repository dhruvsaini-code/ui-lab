import React from 'react';

export interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Colors schema for the gradient
   */
  variant?: 'sunset' | 'ocean' | 'neon' | 'cosmic';
  /**
   * Sizing layout of the button
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * Displays a loading spinner and disables interaction
   */
  loading?: boolean;
  /**
   * Optional custom icon to prepend to the text
   */
  icon?: React.ReactNode;
}
