import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cn } from '../../../../lib/utils';
import type { GlassButtonProps } from './GlassButton.types';
import { tapScale } from '../../../../lib/motion';

export const GlassButton = React.forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ children, className, variant = 'primary', size = 'md', loading = false, icon, disabled, ...props }, ref) => {
    const baseStyles = 'relative inline-flex items-center justify-center font-medium transition-all duration-300 rounded-xl overflow-hidden border backdrop-blur-md outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.98]';

    const variants = {
      primary: 'bg-white/10 hover:bg-white/15 text-white border-white/15 focus:ring-white/20 shadow-[0_4px_16px_rgba(255,255,255,0.05)] hover:shadow-[0_8px_24px_rgba(255,255,255,0.1)]',
      secondary: 'bg-zinc-800/40 hover:bg-zinc-800/60 text-zinc-300 border-zinc-700/40 focus:ring-zinc-600/40 shadow-[0_4px_16px_rgba(0,0,0,0.2)]',
      accent: 'bg-violet-500/20 hover:bg-violet-500/30 text-violet-300 border-violet-500/30 focus:ring-violet-500/40 shadow-[0_4px_16px_rgba(139,92,246,0.15)] hover:shadow-[0_8px_24px_rgba(139,92,246,0.25)]',
      danger: 'bg-red-500/15 hover:bg-red-500/25 text-red-300 border-red-500/25 focus:ring-red-500/30 shadow-[0_4px_16px_rgba(239,68,68,0.1)] hover:shadow-[0_8px_24px_rgba(239,68,68,0.2)]',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-sm gap-1.5',
      md: 'px-5 py-2.5 text-base gap-2',
      lg: 'px-7 py-3 text-lg gap-2.5',
    };

    return (
      <motion.button
        ref={ref}
        variants={tapScale}
        whileTap="tap"
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled || loading}
        {...(props as any)}
      >
        {/* Subtle border reflection shine effect */}
        <span className="absolute inset-0 w-full h-full bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none" />

        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin text-current" />
        ) : (
          icon && <span className="flex-shrink-0">{icon}</span>
        )}

        <span>{children}</span>
      </motion.button>
    );
  }
);

GlassButton.displayName = 'GlassButton';
