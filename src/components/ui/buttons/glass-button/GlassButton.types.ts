import React from 'react';

export interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Style variant of the glass button
   */
  variant?: 'primary' | 'secondary' | 'accent' | 'danger';
  /**
   * Dimensions of the button
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * Shows a loading spinner inside the button and disables interaction
   */
  loading?: boolean;
  /**
   * Optional custom icon to prepend to the text
   */
  icon?: React.ReactNode;
}
