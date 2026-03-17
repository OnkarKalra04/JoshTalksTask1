'use client';

import { useState } from 'react';
import { useApp } from '@/lib/store';
import { LanguageSelector } from './LanguageSelector';
import { LocationStep } from './LocationStep';
import { CaptureStep } from './CaptureStep';
import { DescriptionStep } from './DescriptionStep';
import { ReviewStep } from './ReviewStep';

export default function ContributorFlow() {
  const [step, setStep] = useState<'language' | 'entry' | 'location' | 'capture' | 'description' | 'review' | 'success'>('language');
  const [draft, setDraft] = useState<{ image?: string; description?: string; detectedLanguage?: string }>({});
  const { state } = useApp();

  if (step === 'language') {
    return <LanguageSelector onSelect={() => setStep('entry')} />;
  }

  if (step === 'location') {
    return <LocationStep onConfirm={() => setStep('capture')} />;
  }

  if (step === 'capture') {
    return (
      <CaptureStep 
        onCapture={(img) => {
          setDraft(prev => ({ ...prev, image: img }));
          setStep('description');
        }} 
      />
    );
  }

  if (step === 'description') {
    return (
      <DescriptionStep 
        image={draft.image || ''} 
        onComplete={(desc, lang) => {
          setDraft(prev => ({ ...prev, description: desc, detectedLanguage: lang }));
          setStep('review');
        }} 
      />
    );
  }

  if (step === 'review') {
    return (
      <ReviewStep 
        draft={draft} 
        onEdit={(s) => setStep(s)}
        onSuccess={() => setStep('success')}
      />
    );
  }

  if (step === 'success') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center animate-in zoom-in-95 duration-500 content-padding">
        <div className="w-24 h-24 bg-success/10 rounded-full flex items-center justify-center mb-6">
          <svg className="w-12 h-12 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-3xl font-black mb-2 text-success">Submission Sent!</h2>
        <p className="text-foreground/60 mb-12">Thank you for contributing. Our AI is now validating your data.</p>
        
        <div className="w-full space-y-4">
          <button
            onClick={() => {
              setDraft({});
              setStep('capture');
            }}
            className="w-full bg-primary text-primary-foreground py-5 rounded-2xl font-bold text-lg"
          >
            Add Another Photo
          </button>
          <button
            onClick={() => window.location.reload()}
            className="w-full py-4 font-bold text-foreground/50"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  if (step === 'entry') {
    return (
      <div className="flex-1 flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500 content-padding">
        <div className="flex-1 flex flex-col items-center justify-center text-center gap-6">
          <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-4">
            <svg className="w-12 h-12 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-primary">VillageLens</h1>
          <p className="text-lg text-foreground/70 leading-relaxed max-w-[280px]">
            Help build AI for India by sharing photos of your village.
          </p>
          
          <div className="w-full space-y-3 mt-8">
            <div className="flex items-center gap-3 p-4 bg-secondary rounded-xl text-left">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary font-bold">1</div>
              <div>
                <p className="font-bold">Confirm Location</p>
                <p className="text-xs opacity-60">We auto-detect your village</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-secondary rounded-xl text-left">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary font-bold">2</div>
              <div>
                <p className="font-bold">Take a Photo</p>
                <p className="text-xs opacity-60">Real-world scenes, no selfies</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-auto pt-6 safe-area-bottom">
          <button 
            onClick={() => setStep('location')}
            className="w-full bg-primary text-primary-foreground py-5 rounded-2xl font-bold text-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
          >
            Start Contributing
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
          <button 
            onClick={() => setStep('language')}
            className="w-full mt-4 text-sm font-medium opacity-60 py-2"
          >
            Change Language ({state.language.toUpperCase()})
          </button>
        </div>
      </div>
    );
  }

  return <div>Step: {step} - Implementation in progress</div>;
}
