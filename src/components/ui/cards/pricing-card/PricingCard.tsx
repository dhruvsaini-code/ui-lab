import React from 'react';
import { motion } from 'framer-motion';
import { Check, X, Loader2 } from 'lucide-react';
import { cn } from '../../../../lib/utils';
import type { PricingCardProps } from './PricingCard.types';
import { hoverLift } from '../../../../lib/motion';

export const PricingCard = React.forwardRef<HTMLDivElement, PricingCardProps>(
  (
    {
      className,
      title,
      price,
      period = '/month',
      description,
      features,
      buttonText = 'Get Started',
      highlighted = false,
      badge,
      onButtonClick,
      loading = false,
      ...props
    },
    ref
  ) => {
    return (
      <motion.div
        ref={ref as any}
        variants={hoverLift}
        whileHover="hover"
        className={cn(
          'relative flex flex-col p-8 rounded-2xl border transition-all duration-300 select-none bg-zinc-900/40 backdrop-blur-md',
          highlighted
            ? 'border-violet-500 shadow-[0_12px_40px_-10px_rgba(139,92,246,0.25)] scale-[1.02]'
            : 'border-white/10 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.4)]',
          className
        )}
        {...(props as any)}
      >
        {/* Glow overlay for highlighted card */}
        {highlighted && (
          <div className="absolute top-0 right-0 left-0 h-[2px] bg-gradient-to-r from-transparent via-violet-400 to-transparent rounded-t-2xl pointer-events-none" />
        )}

        {badge && (
          <span className="absolute -top-3 left-6 px-3 py-1 text-xs font-bold text-violet-300 bg-violet-500/25 border border-violet-500/30 rounded-full tracking-wide">
            {badge}
          </span>
        )}

        <div className="mb-6">
          <h3 className="text-xl font-bold text-zinc-100">{title}</h3>
          {description && <p className="text-xs text-zinc-400 font-medium mt-1">{description}</p>}
        </div>

        <div className="flex items-baseline gap-1 mb-8">
          <span className="text-4xl font-extrabold text-white tracking-tight">{price}</span>
          <span className="text-sm font-semibold text-zinc-500">{period}</span>
        </div>

        <ul className="space-y-4 mb-8 flex-grow">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm">
              {feature.included ? (
                <Check className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
              ) : (
                <X className="w-5 h-5 text-zinc-600 flex-shrink-0 mt-0.5" />
              )}
              <span className={cn('leading-relaxed', feature.included ? 'text-zinc-300 font-medium' : 'text-zinc-500 line-through')}>
                {feature.text}
              </span>
            </li>
          ))}
        </ul>

        <button
          onClick={onButtonClick}
          disabled={loading}
          className={cn(
            'w-full py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background active:scale-[0.98]',
            highlighted
              ? 'bg-violet-500 hover:bg-violet-600 text-white shadow-[0_4px_16px_rgba(139,92,246,0.3)] focus:ring-violet-500'
              : 'bg-zinc-800 hover:bg-zinc-700/80 text-zinc-200 border border-white/5 focus:ring-zinc-600'
          )}
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin text-current" />
          ) : (
            buttonText
          )}
        </button>
      </motion.div>
    );
  }
);

PricingCard.displayName = 'PricingCard';
