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
  apiKey: "AIzaSyDDz4lotI3D5bzGjmjfb8cotVEW_tOViDQ",
  authDomain: "eciladabot.firebaseapp.com",
  projectId: "eciladabot",
  storageBucket: "eciladabot.firebasestorage.app",
  messagingSenderId: "938918562282",
  appId: "1:938918562282:web:731b035d38b1dfa7f2ca93",
  measurementId: "G-Y9TDNFDRJQ"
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