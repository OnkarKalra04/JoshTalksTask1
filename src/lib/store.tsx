'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { AppState, Submission } from '@/types';

interface AppContextType {
  state: AppState;
  setLanguage: (lang: string) => void;
  setLocation: (loc: AppState['location']) => void;
  addSubmission: (sub: Omit<Submission, 'id' | 'timestamp' | 'status'>) => void;
  updateSubmissionStatus: (id: string, status: Submission['status'], feedback?: string) => void;
  syncDrafts: () => void;
}

const STORAGE_KEY = 'village_lens_state';

const defaultState: AppState = {
  language: 'en',
  location: null,
  submissions: [],
  userTrustScore: 75, // Starting score
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(defaultState);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setState(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load state', e);
      }
    }
  }, []);

  useEffect(() => {
    const safeSave = (stateToSave: AppState) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
      } catch (e: any) {
        if (e.name === 'QuotaExceededError' || e.name === 'NS_ERROR_DOM_QUOTA_REACHED') {
          // Find the oldest submission that still has an image and clear it
          const latestWithImage = [...stateToSave.submissions]
            .reverse() // Oldest first
            .find(s => s.image);

          if (latestWithImage) {
            console.warn(`LocalStorage quota exceeded. Dropping image for submission ${latestWithImage.id}`);
            const newState = {
              ...stateToSave,
              submissions: stateToSave.submissions.map(s => 
                s.id === latestWithImage.id ? { ...s, image: undefined } : s
              )
            };
            safeSave(newState); // Recursive attempt
          }
        } else {
          console.error('Failed to save state', e);
        }
      }
    };

    safeSave(state);
  }, [state]);

  const setLanguage = (lang: string) => setState(prev => ({ ...prev, language: lang }));
  const setLocation = (loc: AppState['location']) => setState(prev => ({ ...prev, location: loc }));
  
  const addSubmission = (sub: Omit<Submission, 'id' | 'timestamp' | 'status'>) => {
    const isOnline = typeof navigator !== 'undefined' ? navigator.onLine : true;
    
    // Simulate internal translation for AI
    const translatedDescription = sub.language === 'hi' 
      ? 'There are beautiful paddy fields here, shining in the morning sun.' 
      : sub.description;

    const newSubmission: Submission = {
      ...sub,
      translatedDescription,
      originalDescription: sub.description,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      status: isOnline ? 'pending' : 'draft',
      aiScore: 70 + Math.floor(Math.random() * 30), // Simulated AI score
      aiFeedback: 'Looks good, focus is clear.',
    };
    setState(prev => ({
      ...prev,
      submissions: [newSubmission, ...prev.submissions],
      userTrustScore: Math.min(100, prev.userTrustScore + 0.5),
    }));
  };

  const updateSubmissionStatus = (id: string, status: Submission['status'], feedback?: string) => {
    setState(prev => {
      const submissions = prev.submissions.map(s => 
        s.id === id ? { ...s, status, aiFeedback: feedback || s.aiFeedback } : s
      );
      
      // Update trust score based on admin action
      let trustDelta = 0;
      if (status === 'approved') trustDelta = 2;
      if (status === 'rejected') trustDelta = -5;
      if (status === 'needs_improvement') trustDelta = -1;

      return {
        ...prev,
        submissions,
        userTrustScore: Math.max(0, Math.min(100, prev.userTrustScore + trustDelta))
      };
    });
  };

  const syncDrafts = () => {
    setState(prev => ({
      ...prev,
      submissions: prev.submissions.map(s => 
        s.status === 'draft' ? { ...s, status: 'pending' } : s
      ),
    }));
  };

  return (
    <AppContext.Provider value={{ state, setLanguage, setLocation, addSubmission, updateSubmissionStatus, syncDrafts }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
