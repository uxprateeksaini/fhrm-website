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
  department: string; // a DepartmentSlug, or the name of a department added in the admin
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

// Departments added in the admin are stored by name; keep them to plain characters
// (they also end up in the page's markup as a filter value)
export const CUSTOM_DEPARTMENT_OK = /^[\p{L}\p{N}][\p{L}\p{N} &,.\-]{1,59}$/u;

/** The fixed departments, then the ones added in the admin that these jobs use */
export function departmentsOf(jobs: Pick<Job, 'department'>[]) {
  const custom = [...new Set(jobs.map((j) => j.department))]
    .filter((v) => v && !DEPARTMENTS.some((d) => d.slug === v))
    .sort((a, b) => a.localeCompare(b))
    .map((v) => ({ slug: v, label: v }));
  return [...DEPARTMENTS.map((d) => ({ slug: d.slug as string, label: d.label as string })), ...custom];
}
