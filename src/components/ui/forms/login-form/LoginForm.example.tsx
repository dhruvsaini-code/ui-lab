import React, { useState } from 'react';
import { LoginForm } from './LoginForm';
import { CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const LoginFormExample: React.FC = () => {
  const [successEmail, setSuccessEmail] = useState<string | null>(null);

  return (
    <div className="w-full max-w-xl mx-auto p-6 bg-zinc-900/50 rounded-2xl border border-white/10 backdrop-blur-md min-h-[460px] flex flex-col justify-center items-center">
      <AnimatePresence mode="wait">
        {!successEmail ? (
          <div className="w-full flex flex-col items-center">
            <h4 className="text-sm font-semibold text-zinc-400 mb-4 uppercase tracking-wider text-center">Interactive Form State</h4>
            <LoginForm 
              className="w-full"
              onSubmitSuccess={(data) => setSuccessEmail(data.email)} 
            />
          </div>
        ) : (
          <motion.div
            key="success-card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="text-center p-8 bg-zinc-950/60 rounded-2xl border border-emerald-500/20 max-w-sm flex flex-col items-center gap-4 shadow-xl"
          >
            <CheckCircle2 className="w-12 h-12 text-emerald-400" />
            <div>
              <h3 className="text-xl font-bold text-zinc-50">Login Successful!</h3>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                Successfully authenticated as <span className="text-emerald-400 font-semibold">{successEmail}</span>. Access token has been generated.
              </p>
            </div>
            <button
              onClick={() => setSuccessEmail(null)}
              className="mt-2 text-xs font-semibold bg-white/5 border border-white/10 hover:bg-white/10 px-4 py-2 rounded-lg text-zinc-300 hover:text-white transition-all active:scale-95"
            >
              Reset Simulation
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LoginFormExample;
