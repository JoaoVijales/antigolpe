import { initializeApp, getApps, getApp, FirebaseApp, deleteApp, FirebaseAppSettings } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';



interface FirebaseConfig {
    apiKey: string;
    authDomain: string;
    projectId: string;
    storageBucket: string;
    messagingSenderId: string;
    appId: string;
}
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
let app: FirebaseApp;

if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
    app = await resetFirebaseAppIfNeeded(firebaseConfig)
}

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { app, auth, googleProvider };


export async function resetFirebaseAppIfNeeded(config: FirebaseConfig) {
  const currentApp = getApp();
  const currentConfig = currentApp.options;
  const configChanged = Object.entries(config).some(
    ([key, value]) => currentConfig[key as keyof typeof currentConfig] !== value
  );

  if (configChanged) {
    await deleteApp(currentApp);
    return initializeApp(config);
  }

  return currentApp as FirebaseApp;
}