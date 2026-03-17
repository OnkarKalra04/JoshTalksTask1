'use client';

import { useState, useRef } from 'react';

export function CaptureStep({ onCapture }: { onCapture: (image: string) => void }) {
  const [image, setImage] = useState<string | null>(null);
  const [validating, setValidating] = useState(false);
  const [aiFeedback, setAiFeedback] = useState<{ type: 'error' | 'warning' | 'success', message: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setImage(base64);
        validateImage(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateImage = (base64: string) => {
    setValidating(true);
    setAiFeedback(null);
    
    // Mock AI validation logic
    setTimeout(() => {
      setValidating(false);
      // Randomly simulate a blur or duplicate
      const rand = Math.random();
      if (rand < 0.2) {
        setAiFeedback({ type: 'warning', message: 'Image looks a bit blurry. Try to hold still!' });
      } else if (rand < 0.3) {
        setAiFeedback({ type: 'error', message: 'This looks like a duplicate. Please take a new photo.' });
      } else {
        setAiFeedback({ type: 'success', message: 'Quality check passed!' });
      }
    }, 1500);
  };

  return (
    <div className="flex-1 flex flex-col animate-in fade-in slide-in-from-right-4 duration-500 content-padding">
      <h2 className="text-2xl font-bold mb-2">Capture a Scene</h2>
      <p className="text-foreground/60 mb-8">Focus on buildings, fields, or tools. No people or selfies.</p>

      <div className="flex-1 flex flex-col gap-6">
        <div 
          className={`aspect-square w-full rounded-3xl border-4 border-dashed flex flex-col items-center justify-center relative overflow-hidden transition-all ${
            image ? 'border-primary' : 'border-border bg-secondary/50'
          }`}
          onClick={() => !image && fileInputRef.current?.click()}
        >
          {image ? (
            <>
              <img src={image} alt="Captured" className="w-full h-full object-cover" />
              <button 
                onClick={(e) => { e.stopPropagation(); setImage(null); setAiFeedback(null); }}
                className="absolute top-4 right-4 bg-white/80 backdrop-blur-md p-2 rounded-full shadow-lg"
              >
                <svg className="w-6 h-6 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </>
          ) : (
            <>
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <p className="font-bold text-lg">Tap to take photo</p>
              <p className="text-sm opacity-50">or upload from gallery</p>
            </>
          )}

          {validating && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <div className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                <p className="text-white font-bold text-sm">AI analyzing...</p>
              </div>
            </div>
          )}
        </div>

        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept="image/*" 
          capture="environment"
          onChange={handleFileChange} 
        />

        {aiFeedback && (
          <div className={`p-4 rounded-xl flex items-start gap-3 animate-in zoom-in duration-300 ${
            aiFeedback.type === 'error' ? 'bg-error/10 text-error' : 
            aiFeedback.type === 'warning' ? 'bg-warning/10 text-warning' : 'bg-success/10 text-success'
          }`}>
            <div className="mt-0.5">
              {aiFeedback.type === 'success' ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
              ) : (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
              )}
            </div>
            <p className="text-sm font-bold flex-1">{aiFeedback.message}</p>
          </div>
        )}

        <div className="mt-auto safe-area-bottom">
          <button
            disabled={!image || validating || aiFeedback?.type === 'error'}
            onClick={() => image && onCapture(image)}
            className={`w-full py-5 rounded-2xl font-bold text-xl shadow-lg transition-all ${
              image && !validating && aiFeedback?.type !== 'error'
                ? 'bg-primary text-primary-foreground'
                : 'bg-border text-foreground/30 opacity-50'
            }`}
          >
            Next Step
          </button>
        </div>
      </div>
    </div>
  );
}
