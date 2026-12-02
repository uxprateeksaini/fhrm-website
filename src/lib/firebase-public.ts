// Firestore and Storage only: what the public forms need, without the Auth SDK.
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore';
import { connectStorageEmulator, getStorage } from 'firebase/storage';
import { app, emulator } from './firebase-app';

export const db = getFirestore(app);
export const storage = getStorage(app);

emulator('firestore', () => connectFirestoreEmulator(db, '127.0.0.1', 8080));
emulator('storage', () => connectStorageEmulator(storage, '127.0.0.1', 9199));
