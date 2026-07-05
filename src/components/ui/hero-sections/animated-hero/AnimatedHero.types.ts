import React from 'react';

export interface AnimatedHeroProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Main display header title
   */
  title: string;
  /**
   * Title highlighted text portion
   */
  highlightText?: string;
  /**
   * Subtitle description text
   */
  description?: string;
  /**
   * Label for primary button action
   */
  primaryCtaText?: string;
  /**
   * Primary action callback trigger
   */
  onPrimaryCtaClick?: () => void;
  /**
   * Label for secondary outline action
   */
  secondaryCtaText?: string;
  /**
   * Secondary action callback trigger
   */
  onSecondaryCtaClick?: () => void;
}
