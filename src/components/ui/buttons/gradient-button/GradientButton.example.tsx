import React from 'react';
import { GradientButton } from './GradientButton';
import { Sparkles, ZapOff, Anchor } from 'lucide-react';

export const GradientButtonExample: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 w-full max-w-xl mx-auto p-6 bg-zinc-900/50 rounded-2xl border border-white/10 backdrop-blur-md">
      <div>
        <h4 className="text-sm font-semibold text-zinc-400 mb-3 uppercase tracking-wider">Gradient Schemes</h4>
        <div className="flex flex-wrap gap-4">
          <GradientButton variant="sunset">Sunset Glow</GradientButton>
          <GradientButton variant="ocean">Ocean Breeze</GradientButton>
          <GradientButton variant="neon">Neon Lights</GradientButton>
          <GradientButton variant="cosmic">Cosmic Nebula</GradientButton>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-zinc-400 mb-3 uppercase tracking-wider">Sizes</h4>
        <div className="flex flex-wrap items-center gap-4">
          <GradientButton size="sm">Small Option</GradientButton>
          <GradientButton size="md">Medium Option</GradientButton>
          <GradientButton size="lg">Large Option</GradientButton>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-zinc-400 mb-3 uppercase tracking-wider">States & Icons</h4>
        <div className="flex flex-wrap gap-4">
          <GradientButton loading variant="ocean">Processing</GradientButton>
          <GradientButton disabled variant="sunset" icon={<ZapOff className="w-4 h-4" />}>
            Offline Mode
          </GradientButton>
          <GradientButton icon={<Sparkles className="w-4 h-4" />} variant="cosmic">
            Generate AI
          </GradientButton>
          <GradientButton icon={<Anchor className="w-4 h-4" />} variant="neon">
            Connect Port
          </GradientButton>
        </div>
      </div>
    </div>
  );
};

export default GradientButtonExample;
