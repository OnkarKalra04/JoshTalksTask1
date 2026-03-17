'use client';

import { useState } from 'react';
import { useApp } from '@/lib/store';
import { LANGUAGES } from '@/lib/languages';

export function LanguageSelector({ onSelect }: { onSelect: () => void }) {
  const { setLanguage, state } = useApp();
  const [search, setSearch] = useState('');

  const filteredLanguages = LANGUAGES.filter(l => 
    l.name.toLowerCase().includes(search.toLowerCase()) || 
    l.native.toLowerCase().includes(search.toLowerCase())
  );

  const frequent = LANGUAGES.slice(0, 4);

  return (
    <div className="flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500 content-padding">
      <div className="p-6 pb-2">
        <h2 className="text-3xl font-black mb-2">Select Language</h2>
        <p className="text-foreground/60 mb-6">Choose the language you are most comfortable with.</p>
        
        <div className="relative mb-6">
          <input
            type="text"
            placeholder="Search language..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-secondary px-12 py-4 rounded-2xl text-lg font-bold outline-none focus:ring-4 focus:ring-primary/10 transition-all"
          />
          <svg className="w-6 h-6 absolute left-4 top-1/2 -translate-y-1/2 text-foreground/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        {!search && (
          <div className="mb-6">
            <h3 className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-3 ml-1">Frequent</h3>
            <div className="grid grid-cols-2 gap-3">
              {frequent.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setLanguage(lang.code);
                    onSelect();
                  }}
                  className={`p-4 rounded-2xl border-2 transition-all text-left flex flex-col gap-1 ${
                    state.language === lang.code 
                      ? 'border-primary bg-primary/10 text-primary' 
                      : 'border-border bg-white'
                  }`}
                >
                  <span className="text-lg font-bold">{lang.native}</span>
                  <span className="text-[10px] font-black uppercase opacity-40">{lang.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-24">
        <h3 className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-3 ml-1">
          {search ? 'Search Results' : 'All Languages'}
        </h3>
        <div className="grid grid-cols-1 gap-2">
          {filteredLanguages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                setLanguage(lang.code);
                onSelect();
              }}
              className={`flex items-center justify-between p-5 rounded-2xl border-2 transition-all ${
                state.language === lang.code 
                  ? 'border-primary bg-primary/10' 
                  : 'border-border bg-white hover:border-primary/30'
              }`}
            >
              <div className="flex flex-col text-left">
                <span className="text-xl font-bold">{lang.native}</span>
                <span className="text-xs font-bold opacity-30">{lang.name}</span>
              </div>
              {state.language === lang.code && (
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
