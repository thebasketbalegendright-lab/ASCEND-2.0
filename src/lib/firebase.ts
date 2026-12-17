import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyCNI2WWTwE-9dv1DLMj9Bw6QU-FkP2bzZg",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "uba-dashboard.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "uba-dashboard",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "uba-dashboard.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "856621455223",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:856621455223:web:526b434eac8b58bee27372",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-EY58YZF4J7",
};

export const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);