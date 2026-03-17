'use client';

import { useState, useEffect } from 'react';
import { useApp } from '@/lib/store';

export function LocationStep({ onConfirm }: { onConfirm: () => void }) {
  const { setLocation, state } = useApp();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Simulated location data for prototype
  const mockLocation = {
    lat: 19.0760,
    lng: 72.8777,
    village: 'Wada',
    district: 'Palghar',
    state: 'Maharashtra'
  };

  useEffect(() => {
    // Simulate GPS detection delay
    const timer = setTimeout(() => {
      setLocation(mockLocation);
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex-1 flex flex-col p-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <h2 className="text-2xl font-bold mb-2">Where are you?</h2>
      <p className="text-foreground/60 mb-8">Confirm your village to help us map the data.</p>

      {loading ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-4">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="font-medium animate-pulse">Detecting your location...</p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="p-6 bg-secondary rounded-3xl border-2 border-primary/20 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p className="text-xs opacity-50 uppercase tracking-wider font-bold">Detected Village</p>
                <p className="text-2xl font-black text-primary">{state.location?.village}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-primary/10">
              <div>
                <p className="text-xs opacity-50 uppercase font-bold">District</p>
                <p className="font-bold">{state.location?.district}</p>
              </div>
              <div>
                <p className="text-xs opacity-50 uppercase font-bold">State</p>
                <p className="font-bold">{state.location?.state}</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={onConfirm}
              className="w-full bg-primary text-primary-foreground py-5 rounded-2xl font-bold text-xl shadow-lg"
            >
              Confirm Village
            </button>
            <button
              onClick={() => setError('Manual entry not implemented in prototype')}
              className="w-full py-4 text-primary font-bold"
            >
              Not my village? Fix manually
            </button>
          </div>

          {error && (
            <p className="text-center text-error font-medium text-sm bg-error/10 p-3 rounded-lg">
              {error}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
