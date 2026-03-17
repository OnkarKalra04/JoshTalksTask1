'use client';

import { useState } from 'react';
import { Lock, User } from 'lucide-react';

interface AdminLoginProps {
  onLoginSuccess: () => void;
}

export function AdminLogin({ onLoginSuccess }: AdminLoginProps) {
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (id === 'Admin123' && password === '1234') {
      onLoginSuccess();
    } else {
      setError('Invalid credentials. Please try again.');
    }
  };

  return (
    <div className="flex-1 flex flex-col p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="mb-8">
        <h2 className="text-3xl font-black leading-tight">Admin Access</h2>
        <p className="text-foreground/60 font-medium">Restricted to authorized personnel.</p>
      </header>

      <form onSubmit={handleLogin} className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest opacity-40 ml-4">Authorized ID</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/20" size={20} />
              <input
                type="text"
                value={id}
                onChange={(e) => setId(e.target.value)}
                placeholder="Enter ID"
                className="w-full bg-secondary border-2 border-transparent focus:border-primary focus:bg-white outline-none rounded-[24px] py-4 pl-12 pr-6 font-bold transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest opacity-40 ml-4">Security Key</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/20" size={20} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Password"
                className="w-full bg-secondary border-2 border-transparent focus:border-primary focus:bg-white outline-none rounded-[24px] py-4 pl-12 pr-6 font-bold transition-all"
              />
            </div>
          </div>
        </div>

        {error && (
          <p className="text-error text-xs font-black bg-error/10 p-4 rounded-2xl animate-shake">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full bg-primary text-white py-6 rounded-[24px] font-black text-xl shadow-2xl shadow-primary/30 transition-all hover:scale-[1.02] active:scale-95"
        >
          Secure Login
        </button>
      </form>

      <div className="mt-auto pt-12 pb-6">
        <div className="p-6 bg-amber-50 rounded-[28px] border-2 border-amber-100 space-y-2">
          <p className="text-[10px] font-black uppercase tracking-widest text-amber-600">Demo Credentials</p>
          <div className="flex justify-between items-center text-xs font-bold text-amber-900">
            <span>ID: Admin123</span>
            <span>Password: 1234</span>
          </div>
        </div>
      </div>
    </div>
  );
}
