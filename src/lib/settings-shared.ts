// Settings model shared by the website (server) and the admin panel (browser).

export type Stat = { label: string; value: string }; // value '' = not supplied yet (shown as a placeholder)
export type Office = { name: string; lines: string[]; mapsUrl: string };

export type SiteSettings = {
  email: string;
  phone: string;
  cin: string;
  linkedin: string;
  offices: Office[];
  stats: Stat[]; // fixed order: matches the icons on the home page
};

// Used until the admin saves real values (and if Firestore can't be reached)
export const DEFAULT_SETTINGS: SiteSettings = {
  email: 'corporate@fhrmpl.com',
  phone: '+91-124-4105951',
  cin: 'U63999HR2023PTC113840',
  linkedin: 'https://www.linkedin.com/company/fidelity-healthcare-receivables-management-pvt-ltd',
  offices: [
    {
      name: 'Gurugram (Corporate Office)',
      lines: ['1005, Magnum Tower 1', 'Sector 58, Gurugram', 'Haryana – 122011, India'],
      mapsUrl: 'https://maps.google.com/?q=Magnum+Tower+1+Sector+58+Gurugram',
    },
  ],
  stats: [
    { label: 'Years of Experience', value: '20+' },
    { label: 'Healthcare Professionals', value: '265+' },
    { label: 'Medical Specialties', value: '35+' },
    { label: 'Healthcare Providers Supported', value: '520+' },
    { label: 'Technology Platforms', value: '31+' },
    { label: 'Annual Claims Processed', value: '240K+' },
  ],
};
