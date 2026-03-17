'use client';

import { useApp } from '@/lib/store';
import { Trophy, Medal, Star } from 'lucide-react';

export function Leaderboard() {
  const { state } = useApp();

  // Sort contributors (mock + real)
  const allContributors = [
    { name: 'Ananya Sharma (You)', uploads: state.submissions.length + 42, trust: state.userTrustScore, isUser: true },
    { name: 'Rahul V.', uploads: 128, trust: 98, rank: 1 },
    { name: 'Priya K.', uploads: 115, trust: 96, rank: 2 },
    { name: 'Amit S.', uploads: 94, trust: 92, rank: 3 },
    { name: 'Sita D.', uploads: 67, trust: 88, rank: 4 },
    { name: 'Arjun M.', uploads: 52, trust: 85, rank: 5 },
  ].sort((a, b) => b.uploads - a.uploads);

  return (
    <div className="flex-1 flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500 content-padding">
      <header className="mb-8">
        <h2 className="text-3xl font-black leading-tight">Leaderboard</h2>
        <p className="text-foreground/60 font-medium">Top contributors bridging the gap.</p>
      </header>

      <div className="space-y-4">
        {allContributors.map((c, index) => {
          const rank = index + 1;
          const isTop3 = rank <= 3;
          
          return (
            <div 
              key={c.name}
              className={`card flex items-center gap-4 transition-all hover:scale-[1.02] ${
                c.isUser ? 'border-primary ring-2 ring-primary/10 bg-primary/5' : ''
              }`}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xl shadow-sm ${
                rank === 1 ? 'bg-yellow-400 text-yellow-900' :
                rank === 2 ? 'bg-slate-300 text-slate-800' :
                rank === 3 ? 'bg-amber-600 text-amber-50' :
                'bg-secondary text-foreground/40'
              }`}>
                {rank === 1 ? <Trophy size={24} /> : 
                 rank === 2 ? <Medal size={24} /> :
                 rank === 3 ? <Star size={24} /> : rank}
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-black text-lg truncate">{c.name}</h3>
                  {c.isUser && <span className="bg-primary text-white text-[8px] font-black uppercase px-2 py-0.5 rounded-full">YOU</span>}
                </div>
                <p className="text-xs font-bold opacity-40 uppercase tracking-widest">{c.trust}% Trust Score</p>
              </div>

              <div className="text-right">
                <p className="text-2xl font-black text-primary">{c.uploads}</p>
                <p className="text-[10px] font-black opacity-30 uppercase tracking-tighter">Images</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
