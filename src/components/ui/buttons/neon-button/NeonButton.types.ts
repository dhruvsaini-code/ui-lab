import React from 'react';

export interface NeonButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Neon glow color scheme
   */
  variant?: 'purple' | 'cyan' | 'green' | 'rose';
  /**
   * Sizing layout of the button
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * Toggles a slow pulsing animation on the neon shadow glow
   */
  pulse?: boolean;
  /**
   * Displays a loading spinner and disables interaction
   */
  loading?: boolean;
  /**
   * Optional custom icon to prepend to the text
   */
  icon?: React.ReactNode;
}
