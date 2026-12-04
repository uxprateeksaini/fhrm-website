// Options shared by the website forms and the server that accepts them

export const INQUIRY_TOPICS = [
  'Revenue cycle management services',
  'Provider credentialing & enrollment',
  'Partnership',
  'Careers',
  'Something else',
] as const;

export const GENERAL_APPLICATION = 'General application';

// Hidden "website" field: people never see or fill it, simple bots do
export const TRAP_FIELD = 'website';
