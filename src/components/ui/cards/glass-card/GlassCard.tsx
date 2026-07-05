import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../../../lib/utils';
import type { GlassCardProps } from './GlassCard.types';
import { hoverLift } from '../../../../lib/motion';

export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ children, className, hoverLift: enableHoverLift = true, title, description, headerAction, ...props }, ref) => {
    const cardContent = (
      <div className="p-6 flex flex-col h-full">
        {/* Subtle border reflection shine effect */}
        <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-white/[0.04] via-transparent to-transparent pointer-events-none rounded-2xl" />

        {(title || description || headerAction) && (
          <div className="flex flex-col gap-1.5 mb-4 relative z-10">
            <div className="flex items-start justify-between gap-4">
              {title && (
                <h3 className="text-xl font-semibold text-zinc-100 tracking-tight leading-none">
                  {title}
                </h3>
              )}
              {headerAction && <div className="flex-shrink-0">{headerAction}</div>}
            </div>
            {description && (
              <p className="text-sm text-zinc-400 font-medium leading-normal">
                {description}
              </p>
            )}
          </div>
        )}

        <div className="relative z-10 flex-grow">{children}</div>
      </div>
    );

    const baseStyles = 'relative overflow-hidden rounded-2xl border transition-all duration-300 select-none glass-morphic h-full';

    if (enableHoverLift) {
      return (
        <motion.div
          ref={ref as any}
          variants={hoverLift}
          whileHover="hover"
          className={cn(baseStyles, 'glass-card-hover', className)}
          {...(props as any)}
        >
          {cardContent}
        </motion.div>
      );
    }

    return (
      <div
        ref={ref}
        className={cn(baseStyles, className)}
        {...props}
      >
        {cardContent}
      </div>
    );
  }
);

GlassCard.displayName = 'GlassCard';
