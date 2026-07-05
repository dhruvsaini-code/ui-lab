import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../../../lib/utils';
import type { LoadingSpinnerProps } from './LoadingSpinner.types';

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  className,
  variant = 'primary',
  size = 'md',
  thickness = 'normal',
  label,
  ...props
}) => {
  const sizes = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
  };

  const borders = {
    thin: 'border-2',
    normal: 'border-[3px]',
    thick: 'border-4',
  };

  const gradients = {
    primary: 'border-violet-500/20 border-t-violet-500',
    secondary: 'border-zinc-700/30 border-t-zinc-300',
    accent: 'border-purple-500/20 border-t-purple-500',
    rainbow: 'border-white/10 border-t-pink-500 border-r-violet-500 border-b-cyan-500',
  };

  return (
    <div className={cn('flex flex-col items-center justify-center gap-3', className)} {...props}>
      <div className="relative">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            repeat: Infinity,
            duration: variant === 'rainbow' ? 1.2 : 0.8,
            ease: 'linear',
          }}
          className={cn(
            'rounded-full',
            sizes[size],
            borders[thickness],
            gradients[variant]
          )}
        />
        
        {/* Subtle center core reflection for high-end feel */}
        <div className="absolute inset-0 m-auto w-1.5 h-1.5 bg-zinc-950 rounded-full shadow-[inset_0_0_4px_rgba(255,255,255,0.1)] pointer-events-none" />
      </div>

      {label && (
        <span className="text-xs font-semibold text-zinc-400 tracking-wider uppercase animate-pulse">
          {label}
        </span>
      )}
    </div>
  );
};
