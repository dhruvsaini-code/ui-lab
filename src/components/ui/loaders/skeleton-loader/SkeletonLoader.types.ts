import React from 'react';

export interface SkeletonLoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Layout shape variant
   */
  variant?: 'text' | 'avatar' | 'card' | 'rectangular';
  /**
   * Animation style
   */
  animation?: 'pulse' | 'shimmer' | 'none';
  /**
   * Layout height overrides
   */
  height?: string | number;
  /**
   * Layout width overrides
   */
  width?: string | number;
}
