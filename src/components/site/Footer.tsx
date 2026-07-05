import React from 'react';
import { Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-white/5 bg-zinc-950 py-10 px-6 sm:px-12 select-none">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-sm">
        
        {/* Left Side branding */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <p className="font-bold text-zinc-300">UI Lab &copy; {new Date().getFullYear()}</p>
          <p className="text-xs text-zinc-500 font-medium">Released under the MIT License.</p>
        </div>

        {/* Center Credits */}
        <div className="flex items-center gap-1.5 text-zinc-500 font-medium text-xs">
          <span>Crafted with</span>
          <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500/30" />
          <span>using React, Tailwind, and Framer Motion.</span>
        </div>

        {/* Right Links */}
        <div className="flex items-center gap-6 text-zinc-400 font-semibold text-xs">
          <a href="#" className="hover:text-zinc-200 transition-colors">Privacy</a>
          <a href="#" className="hover:text-zinc-200 transition-colors">Terms</a>
          <a href="#" className="hover:text-zinc-200 transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
