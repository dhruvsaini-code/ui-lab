import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { cn } from '../../../../lib/utils';
import type { AnimatedHeroProps } from './AnimatedHero.types';
import { staggerContainer, staggerItem } from '../../../../lib/motion';

export const AnimatedHero: React.FC<AnimatedHeroProps> = ({
  className,
  title,
  highlightText,
  description,
  primaryCtaText,
  onPrimaryCtaClick,
  secondaryCtaText,
  onSecondaryCtaClick,
  ...props
}) => {
  return (
    <div
      className={cn(
        'relative min-h-[70vh] w-full flex items-center justify-center overflow-hidden bg-zinc-950 px-6 py-24 select-none',
        className
      )}
      {...props}
    >
      {/* Background Animated Gradient Mesh / Floating Blur Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -60, 40, 0],
            scale: [1, 1.15, 0.9, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -top-[20%] -left-[10%] w-[50%] h-[60%] rounded-full bg-violet-600/10 blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, -50, 30, 0],
            y: [0, 50, -40, 0],
            scale: [1, 0.9, 1.1, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-pink-600/10 blur-[130px]"
        />
      </div>

      {/* Grid overlay reflection layer */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Content wrapper */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center gap-6"
      >
        {/* Top Feature Pill */}
        <motion.div
          variants={staggerItem}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-violet-300 backdrop-blur-md"
        >
          <Sparkles className="w-3.5 h-3.5 text-violet-400" />
          <span>Next Generation Components</span>
        </motion.div>

        {/* Hero Headline */}
        <motion.h1
          variants={staggerItem}
          className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.1] max-w-3xl"
        >
          {title}{' '}
          {highlightText && (
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-400 to-pink-500 text-glow">
              {highlightText}
            </span>
          )}
        </motion.h1>

        {/* Hero Subtitle */}
        {description && (
          <motion.p
            variants={staggerItem}
            className="text-base sm:text-lg text-zinc-400 font-medium max-w-2xl leading-relaxed mt-2"
          >
            {description}
          </motion.p>
        )}

        {/* Action Buttons */}
        {(primaryCtaText || secondaryCtaText) && (
          <motion.div
            variants={staggerItem}
            className="flex flex-wrap items-center justify-center gap-4 mt-6"
          >
            {primaryCtaText && (
              <button
                onClick={onPrimaryCtaClick}
                className="group relative px-6 py-3 bg-white text-zinc-950 font-semibold rounded-xl text-sm transition-all duration-200 hover:shadow-[0_8px_30px_rgba(255,255,255,0.15)] flex items-center gap-1.5 active:scale-95 outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-zinc-950"
              >
                <span>{primaryCtaText}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            )}

            {secondaryCtaText && (
              <button
                onClick={onSecondaryCtaClick}
                className="px-6 py-3 bg-zinc-900/60 text-zinc-300 font-semibold rounded-xl text-sm border border-white/10 hover:border-white/20 hover:text-white hover:bg-zinc-800/60 transition-all duration-200 backdrop-blur-md active:scale-95 outline-none focus:ring-2 focus:ring-zinc-800 focus:ring-offset-2 focus:ring-offset-zinc-950"
              >
                {secondaryCtaText}
              </button>
            )}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

AnimatedHero.displayName = 'AnimatedHero';
