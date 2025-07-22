// config/firebase.ts
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Your Firebase configuration
// Replace these with your actual Firebase project credentials
const firebaseConfig = {
  apiKey: "AIzaSyDPUmejameZcgMcd4dNUq_9ozXQrZq8IsY",
  authDomain: "travel-planner-b532e.firebaseapp.com",
  projectId: "travel-planner-b532e",
  storageBucket: "travel-planner-b532e.firebasestorage.app",
  messagingSenderId: "997609304111",
  appId: "1:997609304111:web:3a39b472dd7cf8993656da",
  measurementId: "G-1YRLWL6KS2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;