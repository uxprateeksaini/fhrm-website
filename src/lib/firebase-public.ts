// Firestore and Storage only: what the public forms need, without the Auth SDK.
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore';
import { connectStorageEmulator, getStorage } from 'firebase/storage';
import { app, emulator } from './firebase-app';

export const db = getFirestore(app);
export const storage = getStorage(app);
// The SDK keeps retrying a failed upload for 10 minutes by default, leaving the candidate on
// "Sending…". Give up after a minute so the form shows its error message instead.
storage.maxUploadRetryTime = 60_000;
storage.maxOperationRetryTime = 60_000;

emulator('firestore', () => connectFirestoreEmulator(db, '127.0.0.1', 8080));
emulator('storage', () => connectStorageEmulator(storage, '127.0.0.1', 9199));
