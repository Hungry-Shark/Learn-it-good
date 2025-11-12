import { useState, useEffect } from 'react';
// Fix: Removed v9 modular imports as they are not found.
import { auth } from '../services/firebase';
import type { User } from '../types';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fix: Use v8 namespaced method on the auth object.
    const unsubscribe = auth.onAuthStateChanged(async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setLoading(false);
      } else {
        try {
          // Fix: Use v8 namespaced method on the auth object.
          const userCredential = await auth.signInAnonymously();
          setUser(userCredential.user);
        } catch (error) {
          console.error("Anonymous sign-in error:", error);
        } finally {
          setLoading(false);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  return { user, loading };
};