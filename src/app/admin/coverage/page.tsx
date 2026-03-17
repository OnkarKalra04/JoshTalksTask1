'use client';

import { useApp } from '@/lib/store';

export default function CoveragePage() {
  const { state } = useApp();
  
  const totalSubmissions = state.submissions.length;
  const approvedSubmissions = state.submissions.filter(s => s.status === 'approved').length;
  const uniqueVillages = new Set(state.submissions.map(s => s.location.village)).size;
  const approvalRate = totalSubmissions > 0 ? ((approvedSubmissions / totalSubmissions) * 100).toFixed(1) : '0';

  const stats = [
    { label: 'Total Images', value: (totalSubmissions + 42892).toLocaleString(), trend: `+${totalSubmissions} today`, icon: '🖼️' },
    { label: 'Villages Covered', value: (uniqueVillages + 1402).toLocaleString(), trend: '24% of target', icon: '📍' },
    { label: 'Active Contributors', value: '8,122', trend: '+45 recently', icon: '👥' },
    { label: 'Approval Rate', value: `${approvalRate}%`, trend: 'Mock + Real', icon: '✨' },
  ];

  // Group real submissions by village for hotspots
  const realHotspots = state.submissions.reduce((acc, s) => {
    const key = s.location.village;
    if (!acc[key]) {
      acc[key] = { village: key, district: s.location.district, state: s.location.state, count: 0, status: 'In Progress' };
    }
    acc[key].count += 1;
    return acc;
  }, {} as Record<string, any>);

  const hotspots = [
    ...Object.values(realHotspots),
    { village: 'Wada', district: 'Palghar', state: 'Maharashtra', count: 842, status: 'In Progress' },
    { village: 'Assagao', district: 'North Goa', state: 'Goa', count: 1000, status: 'Completed' },
    { village: 'Hampi', district: 'Vijayanagara', state: 'Karnataka', count: 423, status: 'In Progress' },
    { village: 'Munnar', district: 'Idukki', state: 'Kerala', count: 124, status: 'Not Started' },
  ].slice(0, 6);

  return (
    <div className="space-y-12 content-padding">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-3xl border border-border flex flex-col gap-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <span className="text-3xl">{stat.icon}</span>
              <span className="text-xs font-black text-success uppercase bg-success/10 px-2 py-1 rounded-full">{stat.trend}</span>
            </div>
            <div>
              <p className="text-xs font-bold opacity-40 uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-3xl font-black">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Map Visualization (Mock) */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-border flex flex-col overflow-hidden h-72 sm:h-96 lg:h-[500px] shadow-sm">
          <div className="p-4 sm:p-6 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between bg-white sticky top-0 z-10 gap-4">
            <h3 className="font-bold text-lg">National Coverage Map</h3>
            <div className="flex flex-wrap gap-3">
              <span className="flex items-center gap-1.5 text-[10px] sm:text-xs font-bold opacity-50"><span className="w-2.5 h-2.5 rounded-full bg-success"></span> Completed</span>
              <span className="flex items-center gap-1.5 text-[10px] sm:text-xs font-bold opacity-50"><span className="w-2.5 h-2.5 rounded-full bg-primary"></span> In Progress</span>
              <span className="flex items-center gap-1.5 text-[10px] sm:text-xs font-bold opacity-50"><span className="w-2.5 h-2.5 rounded-full bg-border"></span> Missing</span>
            </div>
          </div>
          <div className="flex-1 bg-secondary/10 flex flex-col items-center justify-center relative p-6 sm:p-12 overflow-hidden">
            <div className="w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80 bg-primary/5 rounded-full border-4 border-dashed border-primary/20 flex items-center justify-center animate-pulse">
               <span className="font-black text-primary opacity-20 uppercase tracking-widest text-[10px] sm:text-sm text-center px-4">Interactive Map Interface</span>
            </div>
            {/* Mock markers - adjust based on real data if possible */}
            <div className="absolute top-1/4 left-1/3 w-3 h-3 sm:w-4 sm:h-4 bg-success rounded-full shadow-lg shadow-success/40"></div>
            <div className="absolute top-1/2 left-2/3 w-4 h-4 sm:w-5 sm:h-5 bg-primary rounded-full shadow-lg shadow-primary/40 animate-bounce"></div>
            <div className="absolute bottom-1/3 left-1/2 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-primary rounded-full shadow-lg shadow-primary/40"></div>
            {state.submissions.length > 0 && (
              <div className="absolute bottom-1/4 right-1/4 w-5 h-5 sm:w-6 sm:h-6 bg-accent rounded-full shadow-lg shadow-accent/40 animate-pulse flex items-center justify-center">
                <span className="text-[6px] sm:text-[8px] text-white font-black">NEW</span>
              </div>
            )}
          </div>
        </div>

        {/* Priority List */}
        <div className="bg-white rounded-3xl border border-border flex flex-col overflow-hidden h-[400px] sm:h-[500px] shadow-sm">
          <div className="p-6 border-b border-border bg-white sticky top-0 z-10">
            <h3 className="font-bold text-lg">Village Status</h3>
          </div>
          <div className="flex-1 overflow-y-auto">
            {hotspots.map((h, i) => (
              <div key={i} className="p-6 border-b border-border hover:bg-secondary/20 transition-all cursor-pointer group">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-black text-lg group-hover:text-primary">{h.village}</h4>
                  <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-full ${
                    h.status === 'Completed' ? 'bg-success/10 text-success' : 
                    h.status === 'In Progress' ? 'bg-primary/10 text-primary' : 'bg-border text-foreground/40'
                  }`}>{h.status}</span>
                </div>
                <div className="flex items-center justify-between text-xs font-bold opacity-50">
                  <span>{h.district}, {h.state}</span>
                  <span>{h.count} / 1000</span>
                </div>
                <div className="mt-3 h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${h.status === 'Completed' ? 'bg-success' : 'bg-primary'}`} 
                    style={{ width: `${Math.min(100, (h.count / 1000) * 100)}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          <button className="p-4 bg-secondary text-primary font-bold text-sm text-center hover:bg-primary/10 transition-all">
            View All Districts
          </button>
        </div>
      </div>
    </div>
  );
}
