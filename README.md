# FHRM Website

Static website for Fidelity Healthcare Receivables Management Pvt Ltd, built from the Figma file "Website".
Plain HTML, SCSS (compiled with Dart Sass) and vanilla JavaScript — no framework.

## Folder structure

```
FHRM-Website/
├── index.html                              Home
├── about.html                              About Us
├── leadership.html                         Leadership
├── services.html                           Services Overview
├── front-end-revenue-cycle-services.html
├── mid-revenue-cycle-services.html
├── back-end-revenue-cycle-services.html
├── provider-credentialing-enrollment.html
├── technology-quality-compliance.html
├── people-culture.html                     Our People & Culture
├── careers.html
├── contact.html
├── privacy-policy.html
├── terms-of-use.html
├── 404.html
├── application-confirmation.html           Shown after the resume form is submitted
├── package.json                            Sass compiler + scripts
└── assets/
    ├── scss/                               Edit styles here
    │   ├── main.scss                       Entry file (imports everything below)
    │   ├── abstracts/                      Tokens and mixins (no CSS output)
    │   │   ├── _variables.scss             Colours, type, spacing, radii, breakpoints
    │   │   └── _mixins.scss                mq(), heading(), body(), band(), card(), glass() …
    │   ├── base/                           Reset and typography
    │   ├── layout/                         Container, header, footer
    │   ├── components/                     Buttons, tags, hero, bands, cards, accordion, forms, misc
    │   └── pages/                          Page-specific styles
    ├── css/                                Compiled output — do not edit by hand
    │   ├── main.css
    │   └── main.min.css
    ├── js/
    │   └── main.js                         Menu, dropdowns, accordion, disclosures, cookie notice, back to top
    └── images/                             Logo and painted scenes (WebP; `-sm` versions are served to phones)
```

## Compile the SCSS

Requires Node.js 18 or newer.

```bash
npm install
```

```bash
npm run sass
```

`npm run sass` writes `assets/css/main.css` (readable) and `assets/css/main.min.css` (minified). The pages load `main.min.css`.
While working, keep this running so the CSS rebuilds on every save:

```bash
npm run sass:watch
```

For a local server with live reload plus the Sass watcher:

```bash
npm run dev
```

Then open http://localhost:5173. The pages also work by opening the `.html` files directly in a browser.

## Design tokens

All colours, sizes and breakpoints live in `assets/scss/abstracts/_variables.scss` and match the Figma
local styles (`FHRM/…`). Breakpoints are mobile-first: 768px (tablet), 1024px (laptop), 1280px (desktop).
Use the mixins instead of raw values, for example:

```scss
@use '../abstracts' as *;

.my-block {
  @include heading(24px, $fw-semibold);
  padding: 24px;

  @include mq(tablet) {
    padding: 40px;
  }
}
```

## Content still to be supplied by the client

These appear on the site in dashed boxes or square brackets so they are easy to find (search for `placeholder`):

- Telephone number and CIN (footer), privacy contact name and telephone (Privacy Policy)
- Bhubaneswar office address
- "FHRM at a Glance" figures shown as XX+ / XXX+ (Home)
- Aakash Kumar's profile (Leadership)
- Leader portraits — currently initials; each profile has a commented `<img>` line ready for the photo
- Job descriptions for the open roles (Careers)
- Office, event and award photographs and employee testimonials (Our People & Culture)
- LinkedIn URL, "Get directions" link for Bhubaneswar, "View All Events & Celebrations" link

Before launch, legal counsel should confirm the Privacy Policy and Terms of Use (per the content document).

## Notes for development

- Forms are front-end only. The resume form currently posts to `application-confirmation.html`; connect both
  forms to the backend or CMS (secure resume upload and email notifications are in the content brief).
- The cookie notice stores the visitor's choice in `localStorage`; "Manage Preferences" needs a preferences
  dialog once the analytics setup is decided.
- The painted images are illustrations, not photographs of FHRM; replace them with real photography when available.

## Performance notes

- Images are WebP. Large paintings have a `-sm.webp` copy (960px wide) that phones load instead of the full file.
- Each page preloads its hero painting, so the largest thing on screen starts downloading with the HTML.
- Images below the first screen use `loading="lazy"` and `decoding="async"`, with width and height set so nothing shifts while they load.
- The page title and hero painting are visible from the first paint and only glide into place; everything else reveals as it scrolls in.
- Only `opacity` and `transform` are animated, and visitors who prefer reduced motion get no animation.
