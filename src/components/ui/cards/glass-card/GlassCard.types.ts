import React from 'react';

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Toggles whether the card translates upward and gains glow on hover
   */
  hoverLift?: boolean;
  /**
   * Subtitle header element
   */
  title?: string;
  /**
   * Text snippet displayed under title
   */
  description?: string;
  /**
   * Additional items to display in the card header, like actions or status indicators
   */
  headerAction?: React.ReactNode;
}
