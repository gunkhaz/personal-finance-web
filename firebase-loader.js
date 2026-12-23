// Firebase loader for the web build (migration thread, 1 Dec 2026). Copied to the site by tools/web.py.
// Gives the app (scripts/addons/cloud-db.js) a small API through window.__pfFbResolve.
// The Firebase SDK is self-hosted in vendor/firebase/ (same version for all three files).
// Analytics is not loaded: nothing about use of the app is sent anywhere.
import { initializeApp } from './vendor/firebase/firebase-app.js';
import { getAuth, GoogleAuthProvider, signInWithPopup, reauthenticateWithPopup, signOut, onAuthStateChanged, setPersistence, browserLocalPersistence } from './vendor/firebase/firebase-auth.js';
import { getFirestore, doc, getDoc, writeBatch, onSnapshot } from './vendor/firebase/firebase-firestore.js';
import { firebaseConfig } from './firebase-config.js';

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
// Sign-in stays on this browser until Sign out (closing the tab keeps it). The app adds a 30-day limit and one session at a time.
const ready = setPersistence(auth, browserLocalPersistence).catch(() => {});
const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: 'select_account' });

window.__pfFbResolve({
  onAuth: (cb) => { ready.then(() => onAuthStateChanged(auth, (u) => cb(u ? { uid: u.uid, email: u.email || '', name: u.displayName || '', photo: u.photoURL || '' } : null))); },
  signIn: () => ready.then(() => signInWithPopup(auth, provider)),
  signOut: () => signOut(auth),
  // Idle lock (23 Dec 2026): the signed-in account confirms itself with Google again. Firebase refuses any other account.
  // Must start from a tap: Google opens a pop-up.
  reauth: () => { const u = auth.currentUser; if (!u) return Promise.reject(new Error('signed-out')); const p = new GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account', login_hint: u.email || '' }); return reauthenticateWithPopup(u, p); },
  // Backups to Google Drive (10 Dec 2026): asks Google for a short-lived (about 1 hour) key limited to the
  // drive.file scope, so the app can only see files it made itself. Same account only (Firebase refuses another
  // account). The key is returned to the app and kept in memory, never saved.
  driveToken: () => ready.then(() => {
    const u = auth.currentUser; if (!u) throw new Error('signed-out');
    const p = new GoogleAuthProvider(); p.addScope('https://www.googleapis.com/auth/drive.file');
    p.setCustomParameters({ login_hint: u.email || '' });
    return reauthenticateWithPopup(u, p).then((r) => { const c = GoogleAuthProvider.credentialFromResult(r); if (!c || !c.accessToken) throw new Error('no-token'); return c.accessToken; });
  }),
  get: (path) => getDoc(doc(db, ...path)).then((s) => (s.exists() ? s.data() : null)),
  watch: (path, cb) => onSnapshot(doc(db, ...path), (s) => cb(s.exists() ? s.data() : null), () => {}),
  batch: (ops, dels) => { const b = writeBatch(db); ops.forEach((o) => b.set(doc(db, ...o.path), o.data)); (dels || []).forEach((p) => b.delete(doc(db, ...p))); return b.commit(); }
});
