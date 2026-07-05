import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { cn } from '../../../../lib/utils';
import type { AnimatedNavbarProps } from './AnimatedNavbar.types';

export const AnimatedNavbar: React.FC<AnimatedNavbarProps> = ({
  className,
  brandName = 'UI Lab',
  links,
  activeLink: initialActiveLink,
  onLinkClick,
  ctaText = 'Get Started',
  onCtaClick,
  ...props
}) => {
  const [activeLink, setActiveLink] = useState(initialActiveLink || (links[0] && links[0].href) || '');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (initialActiveLink) {
      setActiveLink(initialActiveLink);
    }
  }, [initialActiveLink]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleItemClick = (href: string, e: React.MouseEvent) => {
    e.preventDefault();
    setActiveLink(href);
    if (onLinkClick) onLinkClick(href);
    setIsMobileOpen(false);
  };

  return (
    <motion.header
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b select-none',
        isScrolled
          ? 'glass-morphic py-3 shadow-[0_10px_30px_rgba(0,0,0,0.3)]'
          : 'bg-transparent border-transparent py-5',
        className
      )}
      {...(props as any)}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand/Logo */}
        <a href="#" className="text-xl font-bold tracking-tight text-zinc-50 flex items-center gap-2">
          <span className="w-6 h-6 rounded-lg bg-gradient-to-tr from-violet-600 to-pink-500 flex-shrink-0" />
          <span>{brandName}</span>
        </a>

        {/* Desktop Navigation links with sliding background pill */}
        <nav className="hidden md:flex items-center gap-1 bg-zinc-900/50 border border-white/5 py-1 px-1.5 rounded-full relative">
          {links.map((link) => {
            const isActive = activeLink === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleItemClick(link.href, e)}
                className={cn(
                  'relative px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-250 outline-none focus-visible:ring-1 focus-visible:ring-violet-400',
                  isActive ? 'text-zinc-50 font-bold' : 'text-zinc-400 hover:text-zinc-200'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-white/[0.08] border border-white/5 rounded-full pointer-events-none"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA Action button */}
        <div className="hidden md:block">
          <button
            onClick={onCtaClick}
            className="flex items-center gap-1.5 px-4.5 py-2 text-sm font-semibold text-zinc-200 hover:text-white border border-white/10 hover:border-white/20 rounded-full hover:bg-white/5 transition-all outline-none focus:ring-1 focus:ring-violet-500"
          >
            <span>{ctaText}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="md:hidden p-2 text-zinc-400 hover:text-zinc-200 rounded-lg hover:bg-white/5 border border-transparent hover:border-white/5 transition-all outline-none"
          aria-label="Toggle navigation menu"
        >
          {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-t border-white/5 bg-zinc-950/95 backdrop-blur-lg overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {links.map((link) => {
                const isActive = activeLink === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleItemClick(link.href, e)}
                    className={cn(
                      'text-lg font-semibold py-2 transition-colors outline-none',
                      isActive ? 'text-violet-400' : 'text-zinc-400 hover:text-zinc-200'
                    )}
                  >
                    {link.label}
                  </a>
                );
              })}

              <button
                onClick={() => {
                  if (onCtaClick) onCtaClick();
                  setIsMobileOpen(false);
                }}
                className="w-full mt-4 py-3 bg-violet-600 text-white font-semibold rounded-xl text-center shadow-lg active:scale-95 transition-all"
              >
                {ctaText}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
