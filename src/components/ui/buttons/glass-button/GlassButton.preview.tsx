import React from 'react';
import { GlassButton } from './GlassButton';
import { Sparkles } from 'lucide-react';

export const GlassButtonPreview: React.FC = () => {
  return (
    <div className="flex items-center justify-center p-6 bg-zinc-950/40 rounded-2xl border border-white/5 w-full min-h-[140px]">
      <GlassButton variant="primary" icon={<Sparkles className="w-4 h-4 text-violet-400" />}>
        Glass Button
      </GlassButton>
    </div>
  );
};

export default GlassButtonPreview;
