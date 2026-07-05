import type { Variants } from 'framer-motion';

// Easing token from design system typed as a 4-number Bezier tuple
export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const fadeIn: Variants = {
  initial: { opacity: 0 },
  animate: { 
    opacity: 1,
    transition: { duration: 0.5, ease: EASE_OUT_EXPO }
  },
  exit: { 
    opacity: 0,
    transition: { duration: 0.3, ease: EASE_OUT_EXPO }
  }
};

export const fadeInUp: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT_EXPO }
  },
  exit: { 
    opacity: 0, 
    y: 10,
    transition: { duration: 0.4, ease: EASE_OUT_EXPO }
  }
};

export const scaleIn: Variants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.4, ease: EASE_OUT_EXPO }
  },
  exit: { 
    opacity: 0, 
    scale: 0.95,
    transition: { duration: 0.3, ease: EASE_OUT_EXPO }
  }
};

export const slideIn = (direction: 'left' | 'right' | 'up' | 'down'): Variants => {
  const offsets = {
    left: { x: -40, y: 0 },
    right: { x: 40, y: 0 },
    up: { x: 0, y: 40 },
    down: { x: 0, y: -40 },
  };

  return {
    initial: { opacity: 0, ...offsets[direction] },
    animate: { 
      opacity: 1, 
      x: 0, 
      y: 0,
      transition: { duration: 0.5, ease: EASE_OUT_EXPO }
    },
    exit: { 
      opacity: 0, 
      ...offsets[direction],
      transition: { duration: 0.4, ease: EASE_OUT_EXPO }
    }
  };
};

export const hoverLift: Variants = {
  hover: {
    y: -4,
    transition: { duration: 0.2, ease: 'easeOut' }
  }
};

export const tapScale: Variants = {
  tap: {
    scale: 0.97,
    transition: { duration: 0.1, ease: 'easeOut' }
  }
};

export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.08
    }
  }
};

export const staggerItem: Variants = {
  initial: { opacity: 0, y: 15 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT_EXPO }
  }
};

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.4, ease: EASE_OUT_EXPO }
  },
  exit: { 
    opacity: 0, 
    y: -10,
    transition: { duration: 0.3, ease: EASE_OUT_EXPO }
  }
};
