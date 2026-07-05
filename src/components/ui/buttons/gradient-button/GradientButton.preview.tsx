import React from 'react';
import { GradientButton } from './GradientButton';
import { Sparkles } from 'lucide-react';

export const GradientButtonPreview: React.FC = () => {
  return (
    <div className="flex items-center justify-center p-6 bg-zinc-950/40 rounded-2xl border border-white/5 w-full min-h-[140px]">
      <GradientButton variant="sunset" icon={<Sparkles className="w-4 h-4" />}>
        Gradient Button
      </GradientButton>
    </div>
  );
};

export default GradientButtonPreview;
