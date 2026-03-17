'use client';

import { useState } from 'react';
import { useApp } from '@/lib/store';

export default function ReviewPage() {
  const { state, updateSubmissionStatus } = useApp();
  const [currentIdx, setCurrentIdx] = useState(0);
  
  const pendingSubmissions = state.submissions.filter(s => s.status === 'pending');
  const current = pendingSubmissions[currentIdx];

  const handleAction = (status: 'approved' | 'rejected' | 'needs_improvement') => {
    if (current) {
      updateSubmissionStatus(current.id, status);
      // Reset or adjust index if needed, but usually we just move to next (which is now at same index)
      if (currentIdx >= pendingSubmissions.length - 1 && currentIdx > 0) {
        setCurrentIdx(prev => prev - 1);
      }
    }
  };

  if (!current) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-white rounded-3xl border border-border">
        <div className="text-6xl mb-6">🎉</div>
        <h2 className="text-3xl font-black mb-2">Queue Clear!</h2>
        <p className="text-foreground/60">Take a break, all submissions are reviewed for now.</p>
        <div className="mt-8 p-6 bg-secondary/50 rounded-2xl border border-dashed border-border max-w-sm">
          <p className="text-xs font-bold opacity-40 uppercase tracking-widest mb-2">Tip for Reviewers</p>
          <p className="text-sm font-medium">New submissions from contributors will appear here in real-time. Check back soon!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-12 h-full content-padding max-w-7xl mx-auto">
      {/* Review Content */}
      <div className="space-y-6 sm:space-y-8">
        <div className="aspect-[4/3] w-full bg-secondary rounded-3xl sm:rounded-[40px] overflow-hidden border-4 sm:border-8 border-white shadow-xl sm:shadow-2xl relative">
          <img src={current.image} alt="Review" className="w-full h-full object-cover" />
          <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex flex-wrap gap-2">
            <span className="bg-white/90 backdrop-blur-md px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl sm:rounded-2xl text-[10px] sm:text-xs font-black shadow-lg uppercase">
              SUB ID: {current.id.toUpperCase()}
            </span>
            <span className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl sm:rounded-2xl text-[10px] sm:text-xs font-black shadow-lg backdrop-blur-md ${
              (current.aiScore || 0) > 80 ? 'bg-success/90 text-white' : 'bg-warning/90 text-white'
            }`}>
              AI SCORE: {current.aiScore || 0}%
            </span>
          </div>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-3xl sm:rounded-[40px] border border-border shadow-sm space-y-4 sm:space-y-6">
          <div>
            <h3 className="text-[10px] sm:text-xs font-black opacity-30 uppercase tracking-widest mb-2">Description ({current.language})</h3>
            <p className="text-xl sm:text-2xl font-bold leading-tight">"{current.description}"</p>
            {current.translatedDescription && current.language !== 'en' && (
              <div className="mt-4 p-4 bg-primary/5 rounded-2xl border border-primary/10">
                <h4 className="text-[10px] font-black text-primary uppercase mb-1">AI Translation (English)</h4>
                <p className="text-sm font-bold opacity-70 italic leading-relaxed">"{current.translatedDescription}"</p>
              </div>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-4 sm:pt-6 border-t border-border">
            <div>
              <h3 className="text-[10px] font-black opacity-30 uppercase mb-1">Location</h3>
              <p className="font-black text-sm sm:text-base">{current.location.village}, {current.location.state}</p>
            </div>
            <div>
              <h3 className="text-[10px] font-black opacity-30 uppercase mb-1">Submission Time</h3>
              <p className="font-black text-sm sm:text-base">{new Date(current.timestamp).toLocaleTimeString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Actions & AI Insights */}
      <div className="space-y-6 sm:space-y-8 flex flex-col">
        <div className="bg-primary/5 p-6 sm:p-8 rounded-3xl sm:rounded-[40px] border-2 border-primary/10 space-y-4 sm:space-y-6">
          <h3 className="font-black text-xl text-primary">AI Insights</h3>
          {current.aiFeedback ? (
            <div className="flex items-center gap-3 p-4 bg-success/10 text-success rounded-2xl border border-success/20">
              <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
              <span className="font-bold text-sm">AI Recommends Approval</span>
            </div>
          ) : (
            <div className="flex items-center gap-3 p-4 bg-warning/10 text-warning rounded-2xl border border-warning/20">
              <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98s1.613-2.46 1.743-2.98l4.42-7.86a.933.933 0 01.162-.162zM10 13a1 1 0 100-2 1 1 0 000 2zm0-4a1 1 0 11-2 0 1 1 0 012 0z" clipRule="evenodd" /></svg>
              <span className="font-bold text-sm">Potential issues detected by AI</span>
            </div>
          )}
          <p className="text-sm opacity-60 leading-relaxed font-medium">
            AI recommends <strong>{(current.aiScore || 0) > 75 ? 'Approval' : 'Reshoot'}</strong> based on location metadata and visual patterns.
          </p>
        </div>

        <div className="mt-auto grid grid-cols-2 gap-3 sm:gap-4">
          <button 
            onClick={() => handleAction('approved')}
            className="col-span-2 bg-success text-white py-5 sm:py-6 rounded-2xl sm:rounded-3xl font-black text-lg sm:text-xl shadow-xl shadow-success/20 flex items-center justify-center gap-3 hover:scale-[1.01] active:scale-95 transition-all"
          >
            <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
            Approve & Sync
          </button>
          <button
            onClick={() => handleAction('needs_improvement')}
            className="py-4 sm:p-5 bg-border rounded-2xl sm:rounded-3xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 hover:bg-secondary transition-all active:scale-95"
          >
            Improve
          </button>
          <button
            onClick={() => handleAction('rejected')}
            className="py-4 sm:p-5 bg-error text-white rounded-2xl sm:rounded-3xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-xl shadow-error/20 hover:scale-[1.01] active:scale-95 transition-all"
          >
            Reject
          </button>
        </div>
      </div>
    </div>
  );
}
