import { useState, useEffect, useCallback } from 'react';
// Fix: Use v8 namespaced import from the v9 compat library.
import firebase from 'firebase/compat/app';
import 'firebase/compat/firestore'; // Import for side effects to attach firestore to firebase object
import { db } from '../services/firebase';
import { APP_ID } from '../constants';
import type { ChatMessage, MessageRole, User } from '../types';

export const useAnnotations = (user: User | null, videoId: string | null) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user || !videoId) {
      setMessages([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const messagesCollectionPath = `artifacts/${APP_ID}/users/${user.uid}/annotations/${videoId}/messages`;
    // Fix: Use v8 syntax for accessing collection and creating query.
    const messagesCollection = db.collection(messagesCollectionPath);
    const q = messagesCollection.orderBy('timestamp', 'asc');

    // Fix: Use v8 syntax for onSnapshot.
    const unsubscribe = q.onSnapshot((snapshot) => {
      const fetchedMessages = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          role: data.role,
          text: data.text,
          timestamp: data.timestamp?.toDate() || new Date(),
        } as ChatMessage;
      });
      setMessages(fetchedMessages);
      setLoading(false);
    }, (err) => {
      console.error("Error loading annotations:", err);
      setError("Failed to load annotations.");
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user, videoId]);

  const addMessage = useCallback(async (role: MessageRole, text: string) => {
    if (!user || !videoId) {
      console.error("Cannot save message: user or videoId is missing.");
      return;
    }

    const messagesCollectionPath = `artifacts/${APP_ID}/users/${user.uid}/annotations/${videoId}/messages`;
    try {
      // Fix: Use v8 syntax to add a document and get a server timestamp.
      await db.collection(messagesCollectionPath).add({
        role,
        text,
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
      });
    } catch (err) {
      console.error("Error saving annotation:", err);
    }
  }, [user, videoId]);

  return { messages, loading, error, addMessage };
};
