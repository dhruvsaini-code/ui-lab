import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cn } from '../../../../lib/utils';
import type { NeonButtonProps } from './NeonButton.types';
import { tapScale } from '../../../../lib/motion';

export const NeonButton = React.forwardRef<HTMLButtonElement, NeonButtonProps>(
  ({ children, className, variant = 'purple', size = 'md', pulse = true, loading = false, icon, disabled, ...props }, ref) => {
    const baseStyles = 'relative inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 border bg-zinc-950 outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.98]';

    const variants = {
      purple: {
        border: 'border-purple-500/50 hover:border-purple-400 text-purple-400 hover:text-purple-300',
        shadow: 'shadow-[0_0_15px_rgba(168,85,247,0.2)] hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] focus:ring-purple-500/50',
        pulse: 'animate-glow-neon', // Uses custom keyframe defined in tailwind.config
      },
      cyan: {
        border: 'border-cyan-500/50 hover:border-cyan-400 text-cyan-400 hover:text-cyan-300',
        shadow: 'shadow-[0_0_15px_rgba(6,182,212,0.2)] hover:shadow-[0_0_25px_rgba(6,182,212,0.5)] focus:ring-cyan-500/50',
        pulse: 'shadow-[0_0_15px_rgba(6,182,212,0.2)] hover:shadow-[0_0_25px_rgba(6,182,212,0.5)]', // fallback/hover state
      },
      green: {
        border: 'border-emerald-500/50 hover:border-emerald-400 text-emerald-400 hover:text-emerald-300',
        shadow: 'shadow-[0_0_15px_rgba(16,185,129,0.2)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] focus:ring-emerald-500/50',
        pulse: 'shadow-[0_0_15px_rgba(16,185,129,0.2)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)]',
      },
      rose: {
        border: 'border-rose-500/50 hover:border-rose-400 text-rose-400 hover:text-rose-300',
        shadow: 'shadow-[0_0_15px_rgba(244,63,94,0.2)] hover:shadow-[0_0_25px_rgba(244,63,94,0.5)] focus:ring-rose-500/50',
        pulse: 'shadow-[0_0_15px_rgba(244,63,94,0.2)] hover:shadow-[0_0_25px_rgba(244,63,94,0.5)]',
      },
    };

    // Helper for glow colors
    const colors = {
      purple: 'rgba(168, 85, 247, 0.4)',
      cyan: 'rgba(6, 182, 212, 0.4)',
      green: 'rgba(16, 185, 129, 0.4)',
      rose: 'rgba(244, 63, 94, 0.4)',
    };

    const sizes = {
      sm: 'px-3.5 py-1.5 text-sm gap-1.5',
      md: 'px-5 py-2.5 text-base gap-2',
      lg: 'px-7 py-3.5 text-lg gap-2.5',
    };

    return (
      <motion.button
        ref={ref}
        variants={tapScale}
        whileTap="tap"
        className={cn(
          baseStyles,
          variants[variant].border,
          variants[variant].shadow,
          sizes[size],
          className
        )}
        style={{
          // Direct pulsing style if pulse is true and tailwind keyframe doesn't cover all colors
          animation: pulse && variant === 'purple' ? undefined : undefined,
        }}
        disabled={disabled || loading}
        {...(props as any)}
      >
        {/* Subtle background neon overlay gradient */}
        <span
          className="absolute inset-0 w-full h-full rounded-xl opacity-0 hover:opacity-[0.06] transition-opacity duration-300 pointer-events-none"
          style={{ backgroundColor: colors[variant] }}
        />
        
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin text-current" />
        ) : (
          icon && <span className="flex-shrink-0">{icon}</span>
        )}
        
        <span className="relative z-10 tracking-wide">{children}</span>
      </motion.button>
    );
  }
);

NeonButton.displayName = 'NeonButton';
