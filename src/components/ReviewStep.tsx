'use client';

import { useState } from 'react';
import { useApp } from '@/lib/store';

export function ReviewStep({ draft, onEdit, onSuccess }: { 
  draft: { image?: string; description?: string; detectedLanguage?: string }; 
  onEdit: (step: 'capture' | 'description') => void;
  onSuccess: () => void;
}) {
  const { addSubmission, state } = useApp();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = () => {
    setSubmitting(true);
    // Simulate network delay
    setTimeout(() => {
      addSubmission({
        image: draft.image!,
        description: draft.description!,
        location: state.location!,
        language: draft.detectedLanguage || state.language,
      });
      setSubmitting(false);
      onSuccess();
    }, 2000);
  };

  return (
    <div className="flex-1 flex flex-col animate-in fade-in slide-in-from-right-4 duration-500 content-padding">
      <header className="mb-8">
        <h2 className="text-3xl font-black leading-tight">Final Check</h2>
        <p className="text-foreground/60 font-medium">Your contribution helps build better AI for India.</p>
      </header>

      <div className="space-y-8">
        {/* Quality Profile Card */}
        <div className="bg-primary/5 rounded-[32px] p-6 border-2 border-primary/10 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-primary">AI Trust Profile</h3>
            <span className="text-[10px] font-black bg-primary text-white px-2 py-0.5 rounded-full">OPTIMIZED</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex-1 h-2 bg-primary/10 rounded-full overflow-hidden">
              <div className="h-full bg-primary w-[88%] rounded-full"></div>
            </div>
            <span className="font-black text-primary">88%</span>
          </div>
          <p className="text-[10px] font-bold opacity-60 leading-tight">
            High quality detection: Clear focus, valid location metadata, and descriptive {draft.detectedLanguage || 'native'} text.
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[10px] font-black uppercase tracking-widest opacity-40">Captured Scene</h3>
            <button onClick={() => onEdit('capture')} className="text-xs font-black text-primary uppercase tracking-tighter hover:underline">Edit</button>
          </div>
          <div className="aspect-[16/10] w-full rounded-[24px] overflow-hidden border-4 border-white shadow-xl relative group">
            <img src={draft.image} alt="Final" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[10px] font-black uppercase tracking-widest opacity-40">Description</h3>
            <button onClick={() => onEdit('description')} className="text-xs font-black text-primary uppercase tracking-tighter hover:underline">Edit</button>
          </div>
          <div className="p-6 bg-secondary rounded-[24px] border-2 border-transparent hover:border-border transition-all">
            <p className="text-xl font-bold leading-tight">"{draft.description}"</p>
            <div className="mt-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-success"></span>
              <span className="text-[10px] font-black opacity-40 uppercase tracking-widest">Detected: {draft.detectedLanguage || 'Regional'}</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-[10px] font-black uppercase tracking-widest opacity-40">Location Tag</h3>
          <div className="flex items-center gap-4 p-5 bg-secondary/50 rounded-[24px] border border-border/50">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <p className="font-black text-lg">{state.location?.village}</p>
              <p className="text-xs font-bold opacity-40">{state.location?.district}, {state.location?.state}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 safe-area-bottom pt-4 bg-white">
        <button
          disabled={submitting}
          onClick={handleSubmit}
          className={`w-full py-6 rounded-[24px] font-black text-xl shadow-2xl transition-all flex items-center justify-center gap-3 active:scale-95 ${
            submitting 
              ? 'bg-border text-foreground/20' 
              : 'bg-primary text-primary-foreground shadow-primary/30 hover:shadow-primary/40'
          }`}
        >
          {submitting ? (
            <>
              <div className="w-6 h-6 border-[3px] border-white/30 border-t-white rounded-full animate-spin"></div>
              <span className="uppercase tracking-widest text-sm">Uploading...</span>
            </>
          ) : (
            <>
              <span>Submit Contribution</span>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </>
          )}
        </button>
        <p className="text-[10px] text-center font-bold opacity-30 mt-4 leading-tight">
          By submitting, you agree to share this data for open AI research.
        </p>
      </div>
    </div>
  );
}
