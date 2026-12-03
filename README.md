# FHRM website

Corporate website for **Fidelity Healthcare Receivables Management Pvt Ltd (FHRM)**, with a custom CMS.
Staff edit the content, post jobs and review applications in an admin panel at `/admin`.

- **Website:** Next.js 16 (App Router, Cache Components) and TypeScript. The original SCSS design and `public/js/main.js` are kept as they were.
- **Backend:** Firebase: Firestore, Storage, Auth and Cloud Functions, all in region `asia-south1` (Mumbai).
- **Admin panel:** Mantine UI, with the Tiptap rich-text editor.
- **Email:** SMTP from the Cloud Functions (Gmail with an App password by default). HR gets each application with the resume attached.

## What it does

| Area | Website | Admin panel |
|---|---|---|
| Careers | Open jobs with a department filter. The application form uploads a resume (PDF/DOC/DOCX, 5 MB max) | **Jobs:** add/edit with rich text, open/close, order. **Applications:** search, status, HR notes, resume download, delete |
| Contact | The enquiry form saves the message and emails the corporate inbox | **Enquiries:** new / handled, delete |
| Leadership | Featured profiles and team cards, with the bio in a dialog | Name, title, group, LinkedIn, bio, photo (cropped to 4:5 WebP in the browser), order, show/hide |
| People & Culture | Two four-photo galleries | Replace photos and alt text |
| About | Milestones timeline (hidden until one is added) | Add, edit, order, show/hide |
| Header, footer, home | Contact details, offices and the six "at a glance" figures | **Site settings** |
| — | — | **Users:** invite staff, change role, disable, recent changes |

### Roles

| Role | Access |
|---|---|
| **Admin** | Everything, including Users |
| **HR** | Jobs, Applications, Enquiries |
| **Editor** | Leadership, galleries, milestones, Site settings, Enquiries |

Access comes from `users/{uid}` in Firestore. This document is written only by Cloud Functions. The security rules and functions read the role from it, so when an admin changes someone's role or disables an account, it takes effect at once.

## How content reaches the site

The public pages are prerendered and cached (`'use cache'` together with `cacheTag`). When someone saves in the admin panel:

1. The `onContentWritten` function fires for `settings`, `jobs`, `leaders`, `gallery` or `milestones`.
2. It calls `POST /api/revalidate` with the collection name as the tag, authorised by `REVALIDATE_SECRET`.
3. The route calls `revalidateTag`, and the page shows the change within a few seconds.

If Firestore can't be reached, pages fall back to the original content for a few minutes.

## Project structure

```
src/
  app/
    (site)/            public pages (one folder per route) and the site layout
    admin/             admin panel; each section has page.tsx (server) + view.tsx (client UI)
      _components/     auth, shell, login, rich text, image upload, reorder
    api/revalidate/    cache refresh endpoint called by Cloud Functions
  components/          site components (header, footer, jobs, leaders, gallery, milestones, forms)
  lib/                 Firebase setup, cached data loaders, shared types, sanitising
  styles/              original SCSS (main.scss)
public/
  js/main.js           original site behaviour (menus, tabs, animations, form validation)
  images/, fonts/
functions/src/         Cloud Functions (emails, cache refresh, staff users)
scripts/               seed data, seeding and first-admin scripts
firestore.rules, storage.rules, firebase.json
```

## Local setup

The app runs against the **Firebase emulators**, so local work never touches real data.

### Requirements

- Node.js 22
- Java 21, needed by the emulators. On macOS: `brew install openjdk@21`. The `emulators` script expects it at `/opt/homebrew/opt/openjdk@21`; change that path in `package.json` on other systems.
- The Firebase CLI: `npm install -g firebase-tools`

### First run

```bash
npm install
```
```bash
npm --prefix functions install
```
```bash
cp .env.example .env.local
```
```bash
cp functions/.env.example functions/.env
```

Then create `functions/.secret.local` with these two lines:

```
SMTP_PASSWORD=dev
REVALIDATE_SECRET=<the same value as in .env.local>
```

`SMTP_PASSWORD=dev` logs emails to the emulator console instead of sending them.

### Every time

Start the emulators in one terminal, and leave them running:

```bash
npm run functions:build && npm run emulators
```

Start the site in a second terminal:

```bash
npm run dev
```

The first time only, add the starter content and an admin account:

```bash
npm run seed
```
```bash
npm run create-admin -- you@example.com <password>
```

| URL | What |
|---|---|
| http://localhost:3000 | Website |
| http://localhost:3000/admin | Admin panel |
| http://127.0.0.1:4000 | Emulator UI: data, files, users, function logs |

Emulator data is saved to `emulator-data/` when the emulators stop, and loaded again on the next start.

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Next.js dev server |
| `npm run build` / `npm start` | Production build / serve it |
| `npm run lint` | ESLint |
| `npm run emulators` | Firebase emulators (keeps data in `emulator-data/`) |
| `npm run functions:build` | Compile Cloud Functions to `functions/lib` |
| `npm run seed` | Add the starter settings, jobs, leaders and galleries where they are missing |
| `npm run create-admin -- email [password]` | Make a user an admin, creating them if a password is given |
| `npm run deploy:rules` | Deploy the Firestore and Storage rules and indexes |
| `npm run deploy:functions` | Deploy the Cloud Functions |

## Configuration

| File | Committed | Contents |
|---|---|---|
| `.env.local` | No | Firebase web config, emulator hosts, `REVALIDATE_SECRET` (template: `.env.example`) |
| `functions/.env` | No | `MAIL_FROM`, `HR_EMAIL`, `CONTACT_EMAIL`, `SITE_URL` (template: `functions/.env.example`) |
| `functions/.secret.local` | No | `SMTP_PASSWORD`, `REVALIDATE_SECRET`, for the emulators only |

In production the secrets live in Secret Manager:

```bash
firebase functions:secrets:set SMTP_PASSWORD
```
```bash
firebase functions:secrets:set REVALIDATE_SECRET
```

Never commit service-account keys, tokens or `.env*` files other than the examples.

## Before going live

- [ ] Create the Firebase project(s) on the Blaze plan in `asia-south1`, and set a billing alert. A separate dev project is recommended.
- [ ] Point `.env.local`, `.firebaserc` and `functions/.env` at the real project, and put in the client's real email addresses.
- [ ] Deploy the rules. The Storage rules read Firestore, so allow the permission Firebase asks for on the first deploy.
- [ ] Set `MAIL_FROM` and `SMTP_PASSWORD` (a Gmail App password, or another provider's SMTP login with `SMTP_HOST`/`SMTP_PORT`). For a company domain, add its SPF and DKIM records.
- [ ] App Check with reCAPTCHA. Watch the metrics before enforcing it.
- [ ] Choose hosting. The cache refresh needs a host whose cache is shared across instances (Vercel does this; App Hosting / Cloud Run needs checking). The build must be able to reach Firestore.
- [ ] Add every domain the site runs on (the App Hosting URL and the custom domain) to Firebase **Authentication → Settings → Authorized domains**. Without it, staff invite links fail with "Domain not allowlisted".
- [ ] Create the first admin, then invite the other staff from the Users screen.
- [ ] Get the client's content: phone, CIN, LinkedIn, figures, leader photos and bios, milestones, job descriptions.

### Not built yet

- Google Map embed on the Contact page
- `sitemap.xml` and `robots.txt`; SEO titles and descriptions editable in the admin panel
- Privacy and Terms pages editable in the admin panel
- Automatic deletion of old applications (data retention)
- Clean-up of unused uploaded files
- Two-step sign-in (MFA) for staff
