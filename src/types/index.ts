export interface Submission {
  id: string;
  image?: string; // base64 for local storage, optional to allow dropping when quota is hit
  location: {
    lat: number;
    lng: number;
    village: string;
    district: string;
    state: string;
  };
  description: string;
  originalDescription?: string;
  translatedDescription?: string;
  detectedLanguage?: string;
  language: string;
  status: 'pending' | 'draft' | 'approved' | 'rejected' | 'needs_improvement';
  timestamp: number;
  aiScore?: number;
  aiFeedback?: string;
}

export interface AppState {
  language: string;
  location: {
    lat: number;
    lng: number;
    village: string;
    district: string;
    state: string;
  } | null;
  submissions: Submission[];
  userTrustScore: number;
}
