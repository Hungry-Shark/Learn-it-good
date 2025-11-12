
import type { Video } from './types';

export const MOCK_PLAYLISTS: Record<string, Video[]> = {
  'pl_12345': [
    { id: '843-062-749', title: '1. Introduction to Web Development' },
    { id: '843-062-750', title: '2. Understanding HTML Structure' },
    { id: '843-062-751', title: '3. CSS Basics and Styling' },
    { id: '843-062-752', title: '4. JavaScript Fundamentals' },
    { id: '843-062-753', title: '5. Final Project Walkthrough' }
  ],
  'pl_67890': [
    { id: '901-111-222', title: 'React Hooks: useState Explained' },
    { id: '901-111-333', title: 'React Hooks: useEffect in Depth' },
    { id: '901-111-444', title: 'Building Custom Hooks' },
  ]
};

// This is a placeholder for your app's unique identifier.
// In a real multi-tenant application, this could be dynamic.
export const APP_ID = 'youtube-learning-checkpoint';
