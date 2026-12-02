// Job model shared by the website (server) and the admin panel (browser).

export const DEPARTMENTS = [
  { slug: 'revenue-cycle-management', label: 'Revenue Cycle Management' },
  { slug: 'credentialing-enrollment', label: 'Credentialing & Enrollment' },
  { slug: 'quality-assurance', label: 'Quality Assurance' },
  { slug: 'information-technology', label: 'Information Technology' },
  { slug: 'corporate-support', label: 'Corporate & Support Functions' },
] as const;

export type DepartmentSlug = (typeof DEPARTMENTS)[number]['slug'];

export const EMPLOYMENT_TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship'] as const;

export type Job = {
  id: string;
  title: string;
  department: DepartmentSlug;
  location: string;
  experience: string; // e.g. "1–3 years"
  type: string; // one of EMPLOYMENT_TYPES
  summary: string; // rich text (HTML from the admin editor)
  responsibilities: string; // rich text
  requirements: string; // rich text
  isOpen: boolean;
  order: number; // lower first
};

export const departmentLabel = (slug: string) => DEPARTMENTS.find((d) => d.slug === slug)?.label ?? slug;
