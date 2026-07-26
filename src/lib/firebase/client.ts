import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { connectAuthEmulator, getAuth, type Auth } from "firebase/auth";
import { connectFirestoreEmulator, getFirestore, type Firestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export function isFirebaseClientConfigured(): boolean {
  return Boolean(
    firebaseConfig.apiKey &&
      firebaseConfig.authDomain &&
      firebaseConfig.projectId &&
      firebaseConfig.appId,
  );
}

let emulatorsConnected = false;

export function getFirebaseApp(): FirebaseApp {
  if (!isFirebaseClientConfigured()) {
    throw new Error(
      "Firebase web config missing. Set NEXT_PUBLIC_FIREBASE_* in .env.local.",
    );
  }

  if (getApps().length) {
    return getApps()[0]!;
  }
  return initializeApp(firebaseConfig);
}

export function getClientAuth(): Auth {
  const auth = getAuth(getFirebaseApp());
  connectEmulatorsOnce();
  return auth;
}

export function getClientFirestore(): Firestore {
  const db = getFirestore(getFirebaseApp());
  connectEmulatorsOnce();
  return db;
}

function connectEmulatorsOnce() {
  if (emulatorsConnected || typeof window === "undefined") {
    return;
  }

  const authHost = process.env.NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_HOST;
  const firestoreHost = process.env.NEXT_PUBLIC_FIREBASE_FIRESTORE_EMULATOR_HOST;

  if (authHost) {
    connectAuthEmulator(getAuth(getFirebaseApp()), `http://${authHost}`, {
      disableWarnings: true,
    });
  }
  if (firestoreHost) {
    const [host, port] = firestoreHost.split(":");
    connectFirestoreEmulator(getFirestore(getFirebaseApp()), host!, Number(port));
  }

  emulatorsConnected = true;
}
