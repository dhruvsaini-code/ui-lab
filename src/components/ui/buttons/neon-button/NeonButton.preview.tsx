import React from 'react';
import { NeonButton } from './NeonButton';
import { Sparkles } from 'lucide-react';

export const NeonButtonPreview: React.FC = () => {
  return (
    <div className="flex items-center justify-center p-6 bg-zinc-950/40 rounded-2xl border border-white/5 w-full min-h-[140px]">
      <NeonButton variant="purple" icon={<Sparkles className="w-4 h-4 text-purple-400" />}>
        Neon Button
      </NeonButton>
    </div>
  );
};

export default NeonButtonPreview;
