import React from 'react';
import { GlassButton } from './GlassButton';
import { Shield, Send, Check } from 'lucide-react';

export const GlassButtonExample: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 w-full max-w-xl mx-auto p-6 bg-zinc-900/50 rounded-2xl border border-white/10 backdrop-blur-md">
      <div>
        <h4 className="text-sm font-semibold text-zinc-400 mb-3 uppercase tracking-wider">Style Variants</h4>
        <div className="flex flex-wrap gap-4">
          <GlassButton variant="primary">Primary</GlassButton>
          <GlassButton variant="secondary">Secondary</GlassButton>
          <GlassButton variant="accent">Accent</GlassButton>
          <GlassButton variant="danger">Danger</GlassButton>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-zinc-400 mb-3 uppercase tracking-wider">Sizes</h4>
        <div className="flex flex-wrap items-center gap-4">
          <GlassButton size="sm">Small</GlassButton>
          <GlassButton size="md">Medium</GlassButton>
          <GlassButton size="lg">Large</GlassButton>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-zinc-400 mb-3 uppercase tracking-wider">States & Icons</h4>
        <div className="flex flex-wrap gap-4">
          <GlassButton loading>Processing</GlassButton>
          <GlassButton disabled icon={<Shield className="w-4 h-4" />}>
            Secure Area
          </GlassButton>
          <GlassButton icon={<Send className="w-4 h-4" />} variant="accent">
            Send Message
          </GlassButton>
          <GlassButton icon={<Check className="w-4 h-4 text-emerald-400" />} variant="primary">
            Completed
          </GlassButton>
        </div>
      </div>
    </div>
  );
};

export default GlassButtonExample;
