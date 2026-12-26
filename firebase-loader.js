// Firebase loader for the web build (migration thread, 1 Dec 2026). Copied to the site by tools/web.py.
// Gives the app (scripts/addons/cloud-db.js) a small API through window.__pfFbResolve.
// The Firebase SDK is self-hosted in vendor/firebase/ (same version for all three files).
// Analytics is not loaded: nothing about use of the app is sent anywhere.
import { initializeApp } from './vendor/firebase/firebase-app.js';
import { getAuth, GoogleAuthProvider, signInWithPopup, reauthenticateWithPopup, linkWithPopup, unlink, verifyBeforeUpdateEmail, applyActionCode, signOut, onAuthStateChanged, setPersistence, browserLocalPersistence } from './vendor/firebase/firebase-auth.js';
import { getFirestore, doc, getDoc, writeBatch, onSnapshot } from './vendor/firebase/firebase-firestore.js';
import { firebaseConfig } from './firebase-config.js';

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
// Sign-in stays on this browser until Sign out (closing the tab keeps it). The app adds a 30-day limit and one session at a time.
const ready = setPersistence(auth, browserLocalPersistence).catch(() => {});
const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: 'select_account' });

// The Google account now connected. Its email can differ from u.email while an account change waits for the emailed link.
const google = (u) => u && u.providerData.find((p) => p.providerId === 'google.com');
const mailOf = (u) => (google(u) && google(u).email) || u.email || '';
const same = (a, b) => String(a || '').toLowerCase() === String(b || '').toLowerCase();

window.__pfFbResolve({
  info: { project: firebaseConfig.projectId, number: firebaseConfig.messagingSenderId },
  onAuth: (cb) => { ready.then(() => onAuthStateChanged(auth, (u) => cb(u ? { uid: u.uid, email: mailOf(u), name: u.displayName || '', photo: u.photoURL || '' } : null))); },
  signIn: () => ready.then(() => signInWithPopup(auth, provider)),
  signOut: () => signOut(auth),
  // Change the Google account (26 Dec 2026, addons/moves.js). The Firebase user stays the same, so the data and the rules do too.
  // Firebase also lets a Google account in when its email equals the user's email, so the old one is out only after acctMail's link.
  acct: () => { const u = auth.currentUser; return u ? { email: mailOf(u), old: u.email || '', linked: !!google(u), waiting: !!google(u) && !same(mailOf(u), u.email) } : null; },
  acctCheck: () => ready.then(() => { const p = new GoogleAuthProvider(); p.setCustomParameters({ login_hint: mailOf(auth.currentUser) }); return reauthenticateWithPopup(auth.currentUser, p); }),
  acctLink: () => ready.then(async () => { const u = auth.currentUser; if (google(u)) await unlink(u, 'google.com'); await linkWithPopup(u, provider); }),
  acctMail: () => ready.then(() => verifyBeforeUpdateEmail(auth.currentUser, mailOf(auth.currentUser))),
  // Firebase's own page for that link always says "expired" while password sign-in is off (PASSWORD_LOGIN_DISABLED, seen 26 Dec 2026),
  // so the app takes the code out of the link and confirms it here.
  acctConfirm: (code) => ready.then(() => applyActionCode(auth, code)),
  // Backups to Google Drive (10 Dec 2026): asks Google for a short-lived (about 1 hour) key limited to the
  // drive.file scope, so the app can only see files it made itself. Same account only (Firebase refuses another
  // account). The key is returned to the app and kept in memory, never saved.
  driveToken: () => ready.then(() => {
    const u = auth.currentUser; if (!u) throw new Error('signed-out');
    const p = new GoogleAuthProvider(); p.addScope('https://www.googleapis.com/auth/drive.file');
    p.setCustomParameters({ login_hint: mailOf(u) });
    return reauthenticateWithPopup(u, p).then((r) => { const c = GoogleAuthProvider.credentialFromResult(r); if (!c || !c.accessToken) throw new Error('no-token'); return c.accessToken; });
  }),
  get: (path) => getDoc(doc(db, ...path)).then((s) => (s.exists() ? s.data() : null)),
  watch: (path, cb) => onSnapshot(doc(db, ...path), (s) => cb(s.exists() ? s.data() : null), () => {}),
  batch: (ops, dels) => { const b = writeBatch(db); ops.forEach((o) => b.set(doc(db, ...o.path), o.data)); (dels || []).forEach((p) => b.delete(doc(db, ...p))); return b.commit(); }
});
