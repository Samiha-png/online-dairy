/* =========================================================================
   FIREBASE INIT — single source of truth for app/auth/db/storage instances.
   Every other module imports from here. Never re-initialize elsewhere.
   ========================================================================= */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-app.js";
import {
  getAuth,
  setPersistence,
  browserLocalPersistence
} from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
import {
  getFirestore,
  initializeFirestore,
  enableIndexedDbPersistence
} from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyDDl5W8V582C1LBLdXrhO4J8hBpaSIxP1A",
  authDomain: "our-little-space-6f128.firebaseapp.com",
  projectId: "our-little-space-6f128",
  storageBucket: "our-little-space-6f128.firebasestorage.app",
  messagingSenderId: "380778121059",
  appId: "1:380778121059:web:6970e03feaa38819f0b556",
  measurementId: "G-R76FZ0NQDX"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Keep people signed in across browser restarts (this is just a UX
// convenience — it does NOT make localStorage authoritative for data).
setPersistence(auth, browserLocalPersistence).catch(() => {});

// Offline cache so the UI still reads instantly on a flaky connection,
// while Firestore listeners remain the single source of truth once online.
enableIndexedDbPersistence(db).catch(() => {
  // Multiple tabs open, or unsupported browser — app still works,
  // just without offline cache.
});
