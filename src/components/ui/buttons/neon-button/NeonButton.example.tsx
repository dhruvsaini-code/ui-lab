import React from 'react';
import { NeonButton } from './NeonButton';
import { Shield, Zap, Terminal } from 'lucide-react';

export const NeonButtonExample: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 w-full max-w-xl mx-auto p-6 bg-zinc-900/50 rounded-2xl border border-white/10 backdrop-blur-md">
      <div>
        <h4 className="text-sm font-semibold text-zinc-400 mb-3 uppercase tracking-wider">Neon Variants</h4>
        <div className="flex flex-wrap gap-4 bg-black/30 p-4 rounded-xl">
          <NeonButton variant="purple">Purple Glow</NeonButton>
          <NeonButton variant="cyan">Cyan Glow</NeonButton>
          <NeonButton variant="green">Green Glow</NeonButton>
          <NeonButton variant="rose">Rose Glow</NeonButton>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-zinc-400 mb-3 uppercase tracking-wider">Sizes</h4>
        <div className="flex flex-wrap items-center gap-4">
          <NeonButton size="sm" variant="cyan">Small Core</NeonButton>
          <NeonButton size="md" variant="cyan">Medium Core</NeonButton>
          <NeonButton size="lg" variant="cyan">Large Core</NeonButton>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-zinc-400 mb-3 uppercase tracking-wider">Pulse & Icon states</h4>
        <div className="flex flex-wrap gap-4">
          <NeonButton variant="green" pulse={false} icon={<Terminal className="w-4 h-4" />}>
            Terminal Static
          </NeonButton>
          <NeonButton variant="purple" pulse icon={<Shield className="w-4 h-4" />}>
            Pulsing Firewall
          </NeonButton>
          <NeonButton loading variant="rose">
            Connecting
          </NeonButton>
          <NeonButton variant="cyan" icon={<Zap className="w-4 h-4" />}>
            Execute Script
          </NeonButton>
        </div>
      </div>
    </div>
  );
};

export default NeonButtonExample;
