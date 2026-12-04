// Server-side Firebase (Admin SDK). Locally it signs in with the service account key named by
// GOOGLE_APPLICATION_CREDENTIALS in .env.local; on Firebase App Hosting it uses the built-in account.
import { getApps, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';

const app = getApps()[0] ?? initializeApp({ projectId: process.env.GCLOUD_PROJECT });

export const db = getFirestore(app);
// Website form uploads (resumes) are written on the server
export const bucket = () => getStorage(app).bucket(process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET);
