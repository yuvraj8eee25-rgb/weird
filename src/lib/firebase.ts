/**
 * Firebase Web SDK v10 setup for Veritas.
 *
 * The `firebaseConfig` values are the public Web SDK config — safe to ship
 * to the browser (Firebase enforces access via App Check + Firestore rules).
 * These match the values from the uploaded `firebase-config.js`.
 *
 * Do NOT put service-account keys, Anthropic keys, or GNews keys here — those
 * live in Cloud Functions secrets.
 */
import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import {
  getAuth,
  onAuthStateChanged,
  signInAnonymously,
  type Auth,
  type User,
} from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";
import { getFunctions, type Functions } from "firebase/functions";

const firebaseConfig = {
  apiKey: "AIzaSyC7iMjYTJXdFyQDHAMNWA7RyuX5ToO802g",
  authDomain: "veritas-labs-af962.firebaseapp.com",
  projectId: "veritas-labs-af962",
  storageBucket: "veritas-labs-af962.firebasestorage.app",
  messagingSenderId: "99374158078",
  appId: "1:99374158078:web:3ffd09df586e91a11c95af",
};

let app: FirebaseApp | undefined;
let auth: Auth | undefined;
let db: Firestore | undefined;
let functions: Functions | undefined;

function ensureApp(): FirebaseApp {
  if (typeof window === "undefined") {
    throw new Error("Firebase can only be initialised in the browser.");
  }
  if (!app) {
    app = getApps()[0] ?? initializeApp(firebaseConfig);
  }
  return app;
}

export function getFirebase() {
  const a = ensureApp();
  if (!auth) auth = getAuth(a);
  if (!db) db = getFirestore(a);
  if (!functions) functions = getFunctions(a, "us-central1");
  return { app: a, auth, db, functions };
}

/** Wait for Firebase Auth to resolve; sign in anonymously if nobody is signed in. */
export function ensureSignedIn(): Promise<User> {
  const { auth } = getFirebase();
  return new Promise((resolve, reject) => {
    const unsub = onAuthStateChanged(
      auth,
      (user) => {
        if (user) {
          unsub();
          resolve(user);
          return;
        }
        signInAnonymously(auth).catch((err) => {
          unsub();
          reject(err);
        });
      },
      (err) => {
        unsub();
        reject(err);
      },
    );
  });
}
