import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, BookOpen, Layers } from 'lucide-react';
import { cn } from '../../lib/utils';

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 w-full z-40 transition-all duration-300 border-b select-none',
        isScrolled
          ? 'glass-morphic py-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.3)]'
          : 'bg-transparent border-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 flex items-center justify-between">
        
        {/* Brand Link */}
        <Link to="/" className="flex items-center gap-2.5 outline-none">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-violet-600 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white font-sans">
            UI Lab
          </span>
        </Link>

        {/* Navigation Elements */}
        <div className="flex items-center gap-6 sm:gap-8">
          <nav className="flex items-center gap-6">
            <Link
              to="/"
              className="flex items-center gap-1.5 text-sm font-semibold text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              <Layers className="w-4 h-4" />
              <span className="hidden sm:inline">Components</span>
            </Link>
            
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-sm font-semibold text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">Docs</span>
            </a>
          </nav>

          {/* Vertical Separator */}
          <div className="w-[1px] h-4 bg-zinc-800" />

          {/* GitHub redirect */}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 bg-white/5 border border-white/10 hover:border-white/20 rounded-xl text-zinc-400 hover:text-zinc-200 hover:bg-white/10 transition-all outline-none"
            aria-label="GitHub Repository"
          >
            <GithubIcon className="w-4.5 h-4.5 text-current" />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
