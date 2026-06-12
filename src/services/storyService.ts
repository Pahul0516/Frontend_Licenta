import { supabase } from '../supabaseClient';

export interface DetectedObject {
  label: string;
  confidence: number;
}

export interface PhotoLog {
  id: string;
  url: string;
  timestamp: string;
  detections: DetectedObject[];
}

export interface DailyStory {
  id: string;
  date: string;
  summarySnippet: string;
  fullNarrative?: string;
  sourcePhotos?: PhotoLog[];
}

const BASE_URL = 'http://localhost:9001';

const getAuthHeader = async () => {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw new Error('No active session');
  }
  return {
    'Authorization': `Bearer ${session.access_token}`,
    'Content-Type': 'application/json',
  };
};

export const storyService = {
  // Since the provided controller only shows a singular /story endpoint, 
  // we'll fetch the current story data. If a list of historical stories 
  // is added later, we can re-add the list method.
  async getLatestStory(): Promise<DailyStory> {
    const headers = await getAuthHeader();
    const response = await fetch(`${BASE_URL}/photos/story`, { headers });
    if (!response.ok) throw new Error('Failed to fetch story');
    const sourcePhotos = await response.json();
    
    // We return a mock-wrapped object since the current backend returns 
    // the raw timeline JSON (sourcePhotos) directly.
    return {
      id: 'current',
      date: new Date().toISOString(),
      summarySnippet: 'Your latest narrative is ready to read.',
      sourcePhotos
    };
  },

  async getStoryNarrative(): Promise<string> {
    const headers = await getAuthHeader();
    // Path: /photos/story/narrative
    const response = await fetch(`${BASE_URL}/photos/story/narrative`, { headers });
    if (!response.ok) throw new Error('Failed to fetch narrative');
    return response.text();
  },

  async getStoryPhotos(): Promise<PhotoLog[]> {
    const headers = await getAuthHeader();
    // Path: /photos/story
    const response = await fetch(`${BASE_URL}/photos/story`, { headers });
    if (!response.ok) throw new Error('Failed to fetch story photos');
    return response.json();
  }
};
