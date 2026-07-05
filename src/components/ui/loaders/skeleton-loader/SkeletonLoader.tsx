import React from 'react';
import { cn } from '../../../../lib/utils';
import type { SkeletonLoaderProps } from './SkeletonLoader.types';

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({
  className,
  variant = 'rectangular',
  animation = 'shimmer',
  height,
  width,
  style,
  ...props
}) => {
  const baseStyles = 'relative overflow-hidden bg-zinc-800/50 border border-white/5';

  const shapes = {
    text: 'h-4 w-full rounded-md',
    avatar: 'rounded-full flex-shrink-0',
    card: 'rounded-2xl h-48 w-full',
    rectangular: 'rounded-xl w-full',
  };

  const animations = {
    pulse: 'animate-pulse',
    shimmer: 'before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_2s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/[0.06] before:to-transparent',
    none: '',
  };

  const customStyle = {
    width: width !== undefined ? width : undefined,
    height: height !== undefined ? height : (variant === 'avatar' && width !== undefined ? width : undefined),
    ...style,
  };

  return (
    <div
      className={cn(
        baseStyles,
        shapes[variant],
        animations[animation],
        className
      )}
      style={customStyle}
      {...props}
    />
  );
};

SkeletonLoader.displayName = 'SkeletonLoader';
