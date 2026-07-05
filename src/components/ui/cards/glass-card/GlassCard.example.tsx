import React from 'react';
import { GlassCard } from './GlassCard';
import { Shield, TrendingUp, ArrowUpRight } from 'lucide-react';

export const GlassCardExample: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl mx-auto p-6">
      <GlassCard
        title="Analytical Metrics"
        description="Updated 5 minutes ago"
        headerAction={
          <button className="p-1.5 rounded-lg hover:bg-white/10 transition-colors border border-transparent hover:border-white/10">
            <ArrowUpRight className="w-4 h-4 text-zinc-400" />
          </button>
        }
      >
        <div className="mt-4 flex items-baseline gap-2">
          <span className="text-3xl font-bold text-zinc-50">142.8k</span>
          <span className="text-xs font-semibold text-emerald-400 flex items-center gap-0.5">
            <TrendingUp className="w-3.5 h-3.5" /> +12%
          </span>
        </div>
        <p className="text-xs text-zinc-500 mt-1">Overall monthly unique visitors</p>
      </GlassCard>

      <GlassCard
        title="Security Guard"
        description="Enterprise Protection Status"
        headerAction={<Shield className="w-5 h-5 text-violet-400" />}
      >
        <div className="mt-4 space-y-2">
          <div className="flex justify-between items-center text-sm">
            <span className="text-zinc-400">Firewall status</span>
            <span className="text-emerald-400 font-semibold text-xs">ONLINE</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-zinc-400">Threat detection</span>
            <span className="text-zinc-300 font-medium">0 Blocked</span>
          </div>
          <div className="w-full bg-zinc-800/60 rounded-full h-1.5 mt-2 overflow-hidden border border-white/5">
            <div className="bg-violet-500 h-full rounded-full w-[85%]" />
          </div>
        </div>
      </GlassCard>

      <GlassCard
        className="md:col-span-2"
        title="Team Directory"
        description="Collaborators active in workspace"
      >
        <div className="mt-4 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center font-bold text-white shadow-md">
              JD
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-100">Jane Doe</p>
              <p className="text-xs text-zinc-500">Lead Design Engineer</p>
            </div>
          </div>

          <div className="flex -space-x-2.5 overflow-hidden">
            <div className="inline-block h-8 w-8 rounded-full ring-2 ring-zinc-900 bg-zinc-700 flex items-center justify-center text-xs font-bold">A</div>
            <div className="inline-block h-8 w-8 rounded-full ring-2 ring-zinc-900 bg-zinc-600 flex items-center justify-center text-xs font-bold">B</div>
            <div className="inline-block h-8 w-8 rounded-full ring-2 ring-zinc-900 bg-zinc-500 flex items-center justify-center text-xs font-bold">C</div>
          </div>

          <button className="text-xs font-semibold text-zinc-300 border border-white/10 hover:border-white/20 px-3.5 py-1.5 rounded-lg hover:bg-white/5 transition-all">
            Manage Team
          </button>
        </div>
      </GlassCard>
    </div>
  );
};

export default GlassCardExample;
