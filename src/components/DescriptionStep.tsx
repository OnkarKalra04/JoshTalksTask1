'use client';

import { useState, useEffect } from 'react';
import { NUDGES } from '@/lib/languages';

export function DescriptionStep({ image, onComplete }: { image: string, onComplete: (desc: string, lang: string) => void }) {
  const [description, setDescription] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [detectedLang, setDetectedLang] = useState<{ code: string, name: string } | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);

  // Simulated AI Language Detection
  useEffect(() => {
    if (description.length > 5 && !detectedLang) {
      // Mock logic: detect Hindi if it contains certain characters or just default for prototype
      setTimeout(() => {
        setDetectedLang({ code: 'hi', name: 'Hindi' });
      }, 500);
    }
  }, [description]);

  const handleVoicePrimary = () => {
    setIsRecording(true);
    // Simulated Voice-to-Text
    setTimeout(() => {
      setIsRecording(false);
      setDescription('यहाँ बहुत सुंदर धान के खेत हैं, जो सुबह की धूप में चमक रहे हैं।');
      setDetectedLang({ code: 'hi', name: 'Hindi' });
    }, 2500);
  };

  const getNudge = () => {
    if (!detectedLang) return NUDGES['en-IN'];
    return NUDGES[detectedLang.code] || NUDGES['en-IN'];
  };

  return (
    <div className="flex-1 flex flex-col animate-in fade-in slide-in-from-right-4 duration-500 content-padding">
      <header className="mb-6">
        <h2 className="text-3xl font-black leading-tight">Tell us about this photo</h2>
        <p className="text-foreground/60 font-medium">Use your voice for the best experience.</p>
      </header>

      <div className="flex-1 flex flex-col gap-6">
        {/* Preview with Overlay */}
        <div className="relative aspect-[16/10] w-full rounded-[32px] overflow-hidden shadow-2xl border-4 border-white">
          <img src={image} alt="Preview" className="w-full h-full object-cover" />
          {detectedLang && (
            <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-2 border border-white/20">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse"></span>
              <span className="text-[10px] font-black text-white uppercase tracking-widest">Detected: {detectedLang.name}</span>
            </div>
          )}
        </div>

        {/* Text Area / Editing */}
        <div className="relative group">
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Speak or type here..."
            className="w-full p-6 bg-secondary rounded-[32px] text-xl font-bold border-4 border-transparent focus:border-primary/20 transition-all min-h-[160px] resize-none outline-none placeholder:opacity-30"
          />
          
          {description && (
            <button 
              onClick={() => setDescription('')}
              className="absolute top-4 right-4 text-foreground/20 hover:text-foreground transition-all"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
            </button>
          )}
        </div>

        {/* Localized Nudge */}
        {description && description.length < 15 && (
          <div className="p-4 bg-accent/10 rounded-2xl border border-accent/20 animate-in zoom-in duration-300">
            <p className="text-sm font-black text-accent flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
              {getNudge()}
            </p>
          </div>
        )}

        {/* Voice-First Action Area */}
        <div className="mt-auto space-y-6 pb-2 safe-area-bottom">
          <div className="flex flex-col items-center gap-4">
            <button
              onClick={handleVoicePrimary}
              className={`w-28 h-28 rounded-full flex items-center justify-center shadow-2xl transition-all active:scale-90 ${
                isRecording 
                  ? 'bg-error scale-110' 
                  : 'bg-primary hover:bg-primary/90'
              }`}
            >
              {isRecording ? (
                <div className="flex gap-1 items-center">
                  <div className="w-1.5 h-8 bg-white rounded-full animate-bounce delay-0"></div>
                  <div className="w-1.5 h-12 bg-white rounded-full animate-bounce delay-75"></div>
                  <div className="w-1.5 h-8 bg-white rounded-full animate-bounce delay-150"></div>
                </div>
              ) : (
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              )}
            </button>
            <p className="text-xs font-black uppercase tracking-widest opacity-40">
              {isRecording ? 'Listening...' : 'Tap Mic to Speak'}
            </p>
          </div>

          <button
            disabled={!description.trim() || isRecording}
            onClick={() => onComplete(description, detectedLang?.code || 'en-IN')}
            className={`w-full py-5 rounded-2xl font-black text-xl shadow-lg transition-all flex items-center justify-center gap-2 ${
              description.trim() && !isRecording
                ? 'bg-primary text-primary-foreground'
                : 'bg-border text-foreground/20'
            }`}
          >
            <span>Confirm & Review</span>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </button>
          
          <p className="text-[10px] text-center font-bold opacity-30 px-6 leading-tight">
            Your input will be used to improve AI understanding across Indian languages.
          </p>
        </div>
      </div>
    </div>
  );
}
