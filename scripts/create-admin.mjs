// Makes a Firebase Auth user an admin, creating it first if a password is given.
//   npm run create-admin -- you@example.com            (user already exists)
//   npm run create-admin -- you@example.com Secret123  (create the user too)
// Targets the emulators when .env.local has the *_EMULATOR_HOST lines, otherwise the real project.
import { initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';

const [email, password] = process.argv.slice(2);
if (!email) {
  console.error('Usage: npm run create-admin -- you@example.com');
  process.exit(1);
}
initializeApp({ projectId: process.env.GCLOUD_PROJECT });

let user;
try {
  user = await getAuth().getUserByEmail(email);
} catch (err) {
  if (err.code !== 'auth/user-not-found' || !password) throw err;
  user = await getAuth().createUser({ email, password });
}
await getAuth().setCustomUserClaims(user.uid, { role: 'admin' });
await getFirestore()
  .doc(`users/${user.uid}`)
  .set({ email, role: 'admin', disabled: false, createdAt: FieldValue.serverTimestamp() }, { merge: true });
console.log(`${email} is now an admin in ${process.env.GCLOUD_PROJECT}. Sign out and back in to pick up the role.`);
