import React from 'react';
import { GlassCard } from './GlassCard';
import { Sparkles, ArrowUpRight } from 'lucide-react';

export const GlassCardPreview: React.FC = () => {
  return (
    <div className="flex items-center justify-center p-6 bg-zinc-950/40 rounded-2xl border border-white/5 w-full min-h-[180px]">
      <GlassCard
        className="w-full max-w-[280px]"
        title="Glass Card"
        description="Translucent backdrop blur container"
        headerAction={<ArrowUpRight className="w-4 h-4 text-violet-400" />}
      >
        <div className="flex items-center gap-2 mt-2 text-xs font-semibold text-violet-400 bg-violet-500/10 py-1.5 px-3 rounded-lg border border-violet-500/20 w-fit">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Framer Motion Active</span>
        </div>
      </GlassCard>
    </div>
  );
};

export default GlassCardPreview;
