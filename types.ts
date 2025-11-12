// Fix: Use Firebase v9 compat library for type imports.
import type firebase from 'firebase/compat/app';
import 'firebase/compat/auth'; // Import for side effects to get auth types

// Fix: Add a global declaration for the custom window property to resolve the TypeScript error in `services/firebase.ts`.
declare global {
  interface Window {
    __firebase_config: string;
  }
}

export interface Video {
  id: string;
  title: string;
}

export type MessageRole = 'user' | 'model';

export interface ChatMessage {
  id: string;
  role: MessageRole;
  text: string;
  timestamp: Date;
}

// Fix: Use the correct User type from the top-level firebase object with v8-compat.
export type User = firebase.User;