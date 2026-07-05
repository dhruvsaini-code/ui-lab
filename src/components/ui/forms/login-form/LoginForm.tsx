import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Loader2, Mail, Lock } from 'lucide-react';
import { cn } from '../../../../lib/utils';
import type { LoginFormProps } from './LoginForm.types';
import { fadeInUp } from '../../../../lib/motion';

export const LoginForm: React.FC<LoginFormProps> = ({
  className,
  onSubmitSuccess,
  loading: initialLoading = false,
  ...props
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(initialLoading);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validate = () => {
    const tempErrors: { email?: string; password?: string } = {};
    if (!email) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      tempErrors.password = 'Password is required';
    } else if (password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    // Simulate API delay
    setTimeout(() => {
      setLoading(false);
      if (onSubmitSuccess) {
        onSubmitSuccess({ email });
      }
    }, 1500);
  };

  return (
    <motion.div
      variants={fadeInUp}
      initial="initial"
      animate="animate"
      className={cn(
        'w-full max-w-md p-8 rounded-2xl border border-white/10 bg-zinc-900/40 backdrop-blur-md shadow-2xl select-none',
        className
      )}
    >
      <div className="mb-8 text-center">
        <h3 className="text-2xl font-bold text-white tracking-tight">Welcome Back</h3>
        <p className="text-sm text-zinc-400 mt-1.5 font-medium">Please enter your credentials to login</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6" {...props}>
        {/* Email input block */}
        <div className="space-y-2">
          <label htmlFor="email" className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
            Email Address
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-zinc-500">
              <Mail className="w-4 h-4" />
            </span>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              disabled={loading}
              className={cn(
                'w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-950/60 border text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none transition-all duration-200 focus:ring-1 focus:ring-violet-500 disabled:opacity-50 disabled:cursor-not-allowed',
                errors.email ? 'border-red-500 focus:border-red-500' : 'border-white/10 focus:border-white/20'
              )}
            />
          </div>
          {errors.email && (
            <p className="text-xs font-medium text-red-400 mt-1">{errors.email}</p>
          )}
        </div>

        {/* Password input block */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
              Password
            </label>
            <a href="#" className="text-xs font-semibold text-violet-400 hover:text-violet-300 transition-colors">
              Forgot password?
            </a>
          </div>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-zinc-500">
              <Lock className="w-4 h-4" />
            </span>
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              disabled={loading}
              className={cn(
                'w-full pl-10 pr-10 py-3 rounded-xl bg-zinc-950/60 border text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none transition-all duration-200 focus:ring-1 focus:ring-violet-500 disabled:opacity-50 disabled:cursor-not-allowed',
                errors.password ? 'border-red-500 focus:border-red-500' : 'border-white/10 focus:border-white/20'
              )}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              disabled={loading}
              className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
            </button>
          </div>
          {errors.password && (
            <p className="text-xs font-medium text-red-400 mt-1">{errors.password}</p>
          )}
        </div>

        {/* Submit button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-xl text-sm transition-all duration-200 shadow-lg hover:shadow-[0_8px_24px_rgba(139,92,246,0.3)] flex items-center justify-center gap-2 outline-none focus:ring-2 focus:ring-violet-500 active:scale-[0.98]"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Signing In...</span>
            </>
          ) : (
            <span>Sign In</span>
          )}
        </button>
      </form>
    </motion.div>
  );
};
