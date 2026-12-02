// Browser-side Firebase for the admin panel.
import { connectAuthEmulator, getAuth } from 'firebase/auth';
import { connectFunctionsEmulator, getFunctions } from 'firebase/functions';
import { app, emulator } from './firebase-app';
import { db, storage } from './firebase-public';

export { db, storage };
export const auth = getAuth(app);
export const functions = getFunctions(app, 'asia-south1');

emulator('auth', () => connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true }));
emulator('functions', () => connectFunctionsEmulator(functions, '127.0.0.1', 5001));
