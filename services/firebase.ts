// Fix: Use Firebase v9 compat library imports to match the modern SDK version.
import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";

// This configuration is dynamically injected by the environment.
const firebaseConfig = JSON.parse(atob(window.__firebase_config));

// Initialize Firebase
// Using v8 syntax with a guard to prevent re-initialization.
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

// Get Firebase services
const auth = firebase.auth();
const db = firebase.firestore();

export { auth, db };
