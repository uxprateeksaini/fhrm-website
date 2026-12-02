// The browser Firebase app, shared by the admin panel (firebase-client) and the public forms (firebase-public).
import { getApp, getApps, initializeApp } from 'firebase/app';

export const app = getApps().length
  ? getApp()
  : initializeApp({
      apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
      authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
      appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    });

const useEmulators = process.env.NEXT_PUBLIC_USE_EMULATORS === '1';

// Connect each service to its local emulator exactly once per page, even when
// several modules use it or hot reload re-runs them.
const connected: Set<string> = ((globalThis as { __fbEmulators?: Set<string> }).__fbEmulators ??= new Set());

export function emulator(service: string, connect: () => void) {
  if (!useEmulators || connected.has(service)) return;
  connected.add(service);
  connect();
}
