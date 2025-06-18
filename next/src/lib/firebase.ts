import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBEhF2-Hnf8eC2NVHdTWnZISY0I8G3yfnc",
  authDomain: "eciladabotdev.firebaseapp.com",
  projectId: "eciladabotdev",
  storageBucket: "eciladabotdev.firebasestorage.app",
  messagingSenderId: "847687089971",
  appId: "1:847687089971:web:9183c91edd3e783d510846"
};

if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
  throw new Error("Firebase config is incomplete. Check your .env.local file.");
}

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { app, auth, googleProvider };