'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Upload, Trophy, ShieldCheck } from 'lucide-react';

export function Navigation() {
  const pathname = usePathname();

  const tabs = [
    { id: 'upload', label: 'Upload', icon: Upload, href: '/' },
    { id: 'leaderboard', label: 'Ranks', icon: Trophy, href: '/leaderboard' },
    { id: 'admin', label: 'Admin', icon: ShieldCheck, href: '/admin' },
  ] as const;

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md nav-blur z-50 px-6 py-3 safe-area-bottom">
      <div className="flex items-center justify-around bg-white/50 rounded-[24px] p-2 border border-white/20 shadow-lg">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = pathname === tab.href || (tab.id === 'admin' && pathname.startsWith('/admin'));
          
          return (
            <Link
              key={tab.id}
              href={tab.href}
              className={`flex flex-col items-center justify-center gap-1 px-4 py-2 rounded-2xl transition-all duration-300 ${
                isActive 
                  ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-105' 
                  : 'text-foreground/40 hover:text-foreground/60'
              }`}
            >
              <Icon size={20} className={isActive ? 'animate-bounce' : ''} />
              <span className="text-[10px] font-black uppercase tracking-widest">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
