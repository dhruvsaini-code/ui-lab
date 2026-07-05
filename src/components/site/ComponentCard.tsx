import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import type { RegistryComponent } from '../../types/registry';
import { staggerItem } from '../../lib/motion';

interface ComponentCardProps {
  component: RegistryComponent;
}

export const ComponentCard: React.FC<ComponentCardProps> = ({ component }) => {
  const PreviewComponent = component.previewComponent;

  return (
    <motion.div
      variants={staggerItem}
      className="group relative flex flex-col rounded-2xl border border-white/10 bg-zinc-900/20 backdrop-blur-md overflow-hidden hover:bg-zinc-900/40 hover:border-violet-500/30 transition-all duration-300 shadow-xl"
    >
      {/* Live / Static Component Preview Window */}
      <div className="relative border-b border-white/5 bg-zinc-950/40 min-h-[160px] flex items-center justify-center overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-violet-500/5 via-transparent to-pink-500/5 pointer-events-none" />
        
        <div className="w-full flex items-center justify-center scale-90">
          <PreviewComponent />
        </div>

        {/* View affordance overlay on hover */}
        <div className="absolute inset-0 bg-zinc-950/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none sm:pointer-events-auto">
          <Link
            to={`/component/${component.id}`}
            className="flex items-center gap-2 px-5 py-2.5 bg-white text-zinc-950 font-bold rounded-xl text-sm shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 outline-none focus:ring-2 focus:ring-violet-500"
          >
            <Eye className="w-4 h-4" />
            <span>Explore Playground</span>
          </Link>
        </div>
      </div>

      {/* Info panel */}
      <div className="p-5 flex-grow flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-base font-bold text-zinc-100 tracking-tight">
              {component.name}
            </h3>
            <span className="text-[10px] font-bold text-violet-400 uppercase tracking-widest bg-violet-500/10 py-1 px-2.5 rounded-full border border-violet-500/25">
              {component.category}
            </span>
          </div>
          
          <p className="text-xs text-zinc-400 font-medium leading-relaxed mt-2.5">
            {component.description}
          </p>
        </div>

        {/* Footer View link for mobile fallback */}
        <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
          <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider">
            100% Reusable
          </span>
          <Link
            to={`/component/${component.id}`}
            className="inline-flex items-center gap-1 text-xs font-bold text-violet-400 hover:text-violet-300 transition-colors sm:hidden"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
export default ComponentCard;
