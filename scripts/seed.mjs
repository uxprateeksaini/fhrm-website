// Creates the starter content in Firestore (settings, jobs, leaders, galleries) where it doesn't exist yet.
// Run: npm run seed   (uses GCLOUD_PROJECT + GOOGLE_APPLICATION_CREDENTIALS from .env.local)
// Values the client hasn't supplied stay empty and show as placeholders on the site.
import { initializeApp } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';

initializeApp({ projectId: process.env.GCLOUD_PROJECT });
const db = getFirestore();
const ref = db.doc('settings/site');

if ((await ref.get()).exists) {
  console.log('settings/site already exists – left unchanged (edit it in the admin panel).');
} else await ref.set({
  email: 'corporate@fhrmpl.com',
  phone: '',
  cin: '',
  linkedin: '',
  offices: [
    {
      name: 'Gurugram (Corporate Office)',
      lines: ['1005, Magnum Tower 1', 'Sector 58, Gurugram', 'Haryana – 122011, India'],
      mapsUrl: 'https://maps.google.com/?q=Magnum+Tower+1+Sector+58+Gurugram',
    },
  ],
  stats: [
    { label: 'Years of Experience', value: '20+' },
    { label: 'Healthcare Professionals', value: '' },
    { label: 'Medical Specialties', value: '' },
    { label: 'Healthcare Providers Supported', value: '' },
    { label: 'Technology Platforms', value: '' },
    { label: 'Annual Claims Processed', value: '' },
  ],
});
console.log(`Settings ready in project ${process.env.GCLOUD_PROJECT}`);

// The five roles from the original site; descriptions are left for HR to write.
const jobs = db.collection('jobs');
if (!(await jobs.limit(1).get()).empty) {
  console.log('jobs already has documents – left unchanged.');
} else {
  const starter = [
    ['Accounts Receivable Executive', 'revenue-cycle-management', '1–3 years'],
    ['Provider Credentialing Specialist', 'credentialing-enrollment', '2–4 years'],
    ['Medical Billing Executive', 'revenue-cycle-management', '1–3 years'],
    ['Quality Analyst – RCM', 'quality-assurance', '3–5 years'],
    ['Software Developer', 'information-technology', '2–5 years'],
  ];
  const batch = db.batch();
  starter.forEach(([title, department, experience], i) =>
    batch.set(jobs.doc(), {
      title, department, experience, location: 'Gurugram', type: 'Full-time',
      summary: '', responsibilities: '', requirements: '', isOpen: true, order: (i + 1) * 10,
      createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp(),
    }),
  );
  await batch.commit();
  console.log(`Added ${starter.length} starter jobs`);
}

// Leadership and People & Culture galleries: the content of the original site
const content = JSON.parse(await (await import('node:fs/promises')).readFile(new URL('./seed-content.json', import.meta.url), 'utf8'));

const leaders = db.collection('leaders');
if (!(await leaders.limit(1).get()).empty) {
  console.log('leaders already has documents – left unchanged.');
} else {
  const batch = db.batch();
  content.leaders.forEach((l, i) =>
    batch.set(leaders.doc(), {
      ...l, linkedin: '', photo: l.photo ?? null, visible: true, order: (i + 1) * 10,
      createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp(),
    }),
  );
  await batch.commit();
  console.log(`Added ${content.leaders.length} leaders`);
}

// Each gallery is a fixed set of four photos (the page layout is a four-tile bento)
for (const [id, items] of Object.entries(content.gallery)) {
  const g = db.doc(`gallery/${id}`);
  if ((await g.get()).exists) console.log(`gallery/${id} already exists – left unchanged.`);
  else {
    await g.set({ items: items.map((it) => ({ ...it, path: '' })), updatedAt: FieldValue.serverTimestamp() });
    console.log(`Added gallery/${id}`);
  }
}
