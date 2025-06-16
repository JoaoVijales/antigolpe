import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
// Importe outros serviços Firebase que você usa (firestore, etc.)
// import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyCirroxmPsvwMx83Qow8BMIxZm-RYj5OXw",
    authDomain: "antigolpe-9d5e3.firebaseapp.com",
    projectId: "antigolpe-9d5e3",
    storageBucket: "antigolpe-9d5e3.firebasestorage.app",
    messagingSenderId: "997074583987",
    appId: "1:997074583987:web:0cc3cdc764cebce7c98bc6",
    measurementId: "G-9CZ3CGJWQR"
  //measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID // Opcional, se estiver usando Analytics
};


const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();


export { app, auth, googleProvider};