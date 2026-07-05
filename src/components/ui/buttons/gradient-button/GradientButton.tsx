import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cn } from '../../../../lib/utils';
import type { GradientButtonProps } from './GradientButton.types';
import { tapScale } from '../../../../lib/motion';

export const GradientButton = React.forwardRef<HTMLButtonElement, GradientButtonProps>(
  ({ children, className, variant = 'sunset', size = 'md', loading = false, icon, disabled, ...props }, ref) => {
    const baseStyles = 'relative inline-flex items-center justify-center font-semibold text-white transition-all duration-300 rounded-xl overflow-hidden shadow-lg select-none outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]';

    const gradients = {
      sunset: 'bg-gradient-to-r from-orange-500 via-pink-500 to-violet-600 hover:shadow-[0_8px_30px_rgba(236,72,153,0.3)] focus:ring-pink-500',
      ocean: 'bg-gradient-to-r from-blue-600 via-teal-500 to-emerald-500 hover:shadow-[0_8px_30px_rgba(20,184,166,0.3)] focus:ring-teal-500',
      neon: 'bg-gradient-to-r from-green-400 via-cyan-500 to-blue-600 hover:shadow-[0_8px_30px_rgba(6,182,212,0.3)] focus:ring-cyan-500',
      cosmic: 'bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-700 hover:shadow-[0_8px_30px_rgba(124,58,237,0.3)] focus:ring-violet-600',
    };

    const sizes = {
      sm: 'px-4 py-1.5 text-sm gap-1.5',
      md: 'px-6 py-2.5 text-base gap-2',
      lg: 'px-8 py-3.5 text-lg gap-2.5',
    };

    return (
      <motion.button
        ref={ref}
        variants={tapScale}
        whileTap="tap"
        className={cn(baseStyles, gradients[variant], sizes[size], className)}
        disabled={disabled || loading}
        {...(props as any)}
      >
        {/* Shine Overlay overlay that shifts position on hover */}
        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/10 to-white/0 transform translate-x-[-100%] hover:translate-x-[100%] transition-transform duration-1000 ease-out" />
        
        {/* Glow Hover Layer */}
        <span className="absolute inset-0 w-full h-full bg-black/5 hover:bg-transparent transition-colors duration-200" />
        
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin text-current" />
        ) : (
          icon && <span className="flex-shrink-0">{icon}</span>
        )}
        
        <span className="relative z-10">{children}</span>
      </motion.button>
    );
  }
);

GradientButton.displayName = 'GradientButton';
