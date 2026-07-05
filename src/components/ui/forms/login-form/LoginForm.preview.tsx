import React from 'react';
import { LoginForm } from './LoginForm';

export const LoginFormPreview: React.FC = () => {
  return (
    <div className="flex items-center justify-center p-6 bg-zinc-950/40 rounded-2xl border border-white/5 w-full min-h-[300px]">
      <LoginForm className="scale-90 max-w-[340px]" />
    </div>
  );
};

export default LoginFormPreview;
