'use client';

import { useApp } from '@/lib/store';

export default function ContributorsPage() {
  const { state } = useApp();

  const mockUsers = [
    { id: 'usr_1', name: 'Rahul Mishra', location: 'Palghar, MH', submissions: 142, rate: '94%', score: 92, type: 'Verified' },
    { id: 'usr_2', name: 'Priya Sundaram', location: 'Idukki, KL', submissions: 24, rate: '65%', score: 45, type: 'Open' },
    { id: 'usr_3', name: 'Amit Patel', location: 'Anand, GJ', submissions: 890, rate: '98%', score: 99, type: 'Verified' },
    { id: 'usr_4', name: 'Sita Devi', location: 'Puri, OR', submissions: 12, rate: '100%', score: 80, type: 'Open' },
  ];

  const currentUser = {
    id: 'you_contributor',
    name: 'Ananya Sharma (You)', // Mock name for the current logged in session
    location: state.location ? `${state.location.village}, ${state.location.state}` : 'Location Unknown',
    submissions: state.submissions.length,
    rate: state.submissions.length > 0 ? '100%' : '0%',
    score: state.userTrustScore,
    type: state.userTrustScore > 80 ? 'Verified' : 'Open'
  };

  const users = [currentUser, ...mockUsers];

  return (
    <div className="content-padding">
      <div className="bg-white rounded-3xl border border-border overflow-hidden shadow-sm">
        <div className="p-8 border-b border-border flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white sticky top-0 z-10">
          <div>
            <h2 className="text-2xl font-black mb-1">Contributor Network</h2>
            <p className="text-sm text-foreground/50 font-medium">Monitoring quality and trust scores at scale.</p>
          </div>
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="Search by name or ID..." 
              className="bg-secondary px-6 py-3 rounded-2xl outline-none focus:ring-2 font-medium focus:ring-primary/20 w-full md:w-64"
            />
          </div>
        </div>
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-secondary/50 text-[10px] font-black uppercase tracking-widest text-foreground/40">
                <th className="px-8 py-4">Name / ID</th>
                <th className="px-8 py-4">Location</th>
                <th className="px-8 py-4">Submissions</th>
                <th className="px-8 py-4">Trust Score</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="text-sm font-bold">
              {users.map((u) => (
                <tr 
                  key={u.id} 
                  className={`border-b border-border hover:bg-secondary/10 transition-all ${
                    u.id === 'you_contributor' ? 'bg-primary/5' : ''
                  }`}
                >
                  <td className="px-8 py-6">
                    <p className="font-black text-lg flex items-center gap-2">
                      {u.name}
                      {u.id === 'you_contributor' && <span className="bg-primary text-white text-[8px] px-1.5 py-0.5 rounded-full uppercase">Current Session</span>}
                    </p>
                    <p className="text-xs opacity-40 font-bold uppercase tracking-tighter">{u.id}</p>
                  </td>
                  <td className="px-8 py-6 text-foreground/60">{u.location}</td>
                  <td className="px-8 py-6">
                    <p className="text-lg">{u.submissions}</p>
                    <p className="text-xs text-primary">{u.rate} Approval</p>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <span className={`text-lg w-8 ${u.score > 80 ? 'text-success' : u.score > 50 ? 'text-warning' : 'text-error'}`}>
                        {Math.round(u.score)}
                      </span>
                      <div className="flex-1 w-24 h-2 bg-secondary rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-500 ${u.score > 80 ? 'bg-success' : u.score > 50 ? 'bg-warning' : 'bg-error'}`}
                          style={{ width: `${u.score}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase border ${
                      u.type === 'Verified' ? 'border-primary text-primary bg-primary/5' : 'border-border text-foreground/40'
                    }`}>{u.type}</span>
                  </td>
                  <td className="px-8 py-6">
                    <button className="text-primary hover:underline font-black uppercase text-[10px] tracking-widest">Manage</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden divide-y divide-border">
          {users.map((u) => (
            <div 
              key={u.id} 
              className={`p-6 space-y-4 ${u.id === 'you_contributor' ? 'bg-primary/5' : ''}`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-black text-lg leading-tight">
                    {u.name}
                    {u.id === 'you_contributor' && (
                       <span className="block mt-1 text-primary text-[8px] font-black uppercase">Current Session</span>
                    )}
                  </p>
                  <p className="text-[10px] opacity-40 font-bold uppercase tracking-tighter mt-1">{u.id}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-[8px] font-black uppercase border ${
                  u.type === 'Verified' ? 'border-primary text-primary bg-primary/5' : 'border-border text-foreground/40'
                }`}>{u.type}</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-[8px] font-black opacity-30 uppercase mb-1">Location</h4>
                  <p className="text-xs font-bold text-foreground/60">{u.location}</p>
                </div>
                <div>
                  <h4 className="text-[8px] font-black opacity-30 uppercase mb-1">Submissions</h4>
                  <p className="text-xs font-bold">{u.submissions} ({u.rate})</p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 pt-2">
                <div className="flex-1">
                  <h4 className="text-[8px] font-black opacity-30 uppercase mb-1">Trust Score</h4>
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-black ${u.score > 80 ? 'text-success' : u.score > 50 ? 'text-warning' : 'text-error'}`}>
                      {Math.round(u.score)}
                    </span>
                    <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${u.score > 80 ? 'bg-success' : u.score > 50 ? 'bg-warning' : 'bg-error'}`}
                        style={{ width: `${u.score}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
                <button className="bg-secondary px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap">
                  Manage
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
