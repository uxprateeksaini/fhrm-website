import { ArrowRight, Icon } from '@/lib/nav';
import { slug } from '@/lib/content-shared';
import { departmentLabel, departmentsOf, type Job } from '@/lib/jobs-shared';

// Same markup as the static site, so main.js keeps handling the filter chips,
// the expand/collapse toggles, the share buttons and "Apply for this role" (which fills the position field).

// Each job's anchor (#medical-billing-executive), so an open job can be shared; repeated titles get a number
export function jobAnchors(jobs: Job[]) {
  const seen = new Map<string, number>();
  return jobs.map((j) => {
    const base = slug(j.title) || 'job';
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    return n === 1 ? base : `${base}-${n}`;
  });
}

// "Career Opportunities" tiles: a function with openings filters the list; the others go to the general application
const FUNCTIONS: { label: string; dept: string | null }[] = [
  { label: 'Revenue Cycle Management', dept: 'revenue-cycle-management' },
  { label: 'Medical Billing', dept: 'revenue-cycle-management' },
  { label: 'Medical Coding', dept: null },
  { label: 'Accounts Receivable Management', dept: 'revenue-cycle-management' },
  { label: 'Provider Credentialing & Enrollment', dept: 'credentialing-enrollment' },
  { label: 'Quality Assurance & Training', dept: 'quality-assurance' },
  { label: 'Information Technology & Software Development', dept: 'information-technology' },
  { label: 'Sales & Business Development', dept: null },
  { label: 'Corporate & Support Functions', dept: 'corporate-support' },
];

export function RoleTiles({ jobs }: { jobs: Job[] }) {
  // Departments added in the admin, while they have open jobs: one named like a tile without its
  // own department (e.g. "Medical Coding") fills that tile; any other gets a tile of its own
  const custom = departmentsOf(jobs).filter(
    (d) => !FUNCTIONS.some((f) => f.dept === d.slug) && jobs.some((j) => j.department === d.slug),
  );
  const same = (a: string, b: string) => a.localeCompare(b, undefined, { sensitivity: 'base' }) === 0;
  const tiles = [
    ...FUNCTIONS.map((f) => (f.dept ? f : { ...f, dept: custom.find((d) => same(d.label, f.label))?.slug ?? null })),
    ...custom.filter((d) => !FUNCTIONS.some((f) => !f.dept && same(d.label, f.label))).map((d) => ({ label: d.label, dept: d.slug })),
  ];
  return (
    <ul className="grid grid--3 roles">
      {tiles.map((f) => {
        const count = f.dept ? jobs.filter((j) => j.department === f.dept).length : 0;
        return (
          <li key={`${f.label}|${f.dept}`}>
            {count ? (
              <button className="roles__item" type="button" data-dept={f.dept!}>
                <span>{f.label}</span>
                <small>
                  {count} {count === 1 ? 'opening' : 'openings'}
                </small>
                <ArrowRight />
              </button>
            ) : (
              <a className="roles__item" href="#apply" data-general="">
                <span>{f.label}</span>
                <small>Send your resume</small>
                <ArrowRight />
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function Detail({ title, html, fallback }: { title: string; html: string; fallback: string }) {
  return (
    <div>
      <h4>{title}</h4>
      {html.trim() ? <div dangerouslySetInnerHTML={{ __html: html }} /> : <p className="placeholder">{fallback}</p>}
    </div>
  );
}

// Filter chips: sit inside the section intro, next to the heading
export function JobFilter({ jobs }: { jobs: Job[] }) {
  if (!jobs.length) return null;
  const depts = departmentsOf(jobs).filter((d) => jobs.some((j) => j.department === d.slug));
  return (
    <>
      <div className="job-filter" role="group" aria-label="Filter roles by department">
        <button className="job-filter__chip" type="button" data-dept="all" aria-pressed="true">
          All roles <span>{jobs.length}</span>
        </button>
        {depts.map((d) => (
          <button key={d.slug} className="job-filter__chip" type="button" data-dept={d.slug} aria-pressed="false">
            {d.label} <span>{jobs.filter((j) => j.department === d.slug).length}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite" data-job-status="" />
    </>
  );
}

// Job cards (or a note when nothing is open)
export function JobCards({ jobs }: { jobs: Job[] }) {
  if (!jobs.length) {
    return (
      <p className="jobs__empty">
        There are no open roles right now. You are welcome to send us your resume below and we will contact you when a suitable position
        opens.
      </p>
    );
  }
  const anchors = jobAnchors(jobs);
  return (
    <div className="jobs">
      {jobs.map((job, i) => (
        <article key={job.id} className="job" id={anchors[i]} data-dept={job.department}>
          <div className="job__main">
            <h3>{job.title}</h3>
            <p className="job__dept">{departmentLabel(job.department)}</p>
            <p className="job__meta">
              {job.location && (
                <span>
                  <Icon>
                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                    <circle cx="12" cy="10" r="3" />
                  </Icon>
                  {job.location}
                </span>
              )}
              {job.experience && (
                <span>
                  <Icon>
                    <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                    <rect width="20" height="14" x="2" y="6" rx="2" />
                  </Icon>
                  {job.experience}
                </span>
              )}
              {job.type && (
                <span>
                  <Icon>
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </Icon>
                  {job.type}
                </span>
              )}
            </p>
          </div>
          <button
            className="job__toggle disclosure__trigger"
            type="button"
            aria-expanded="false"
            aria-controls={`job-${i}`}
            aria-label={`Show details for ${job.title}`}
          >
            <Icon>
              <path d="m6 9 6 6 6-6" />
            </Icon>
          </button>
          <div className="disclosure__panel job__panel" id={`job-${i}`} hidden>
            <div className="job__details">
              <Detail title="About the role" html={job.summary} fallback="[Role summary]" />
              <Detail title="Key responsibilities" html={job.responsibilities} fallback="[Responsibilities]" />
              <Detail title="What we look for" html={job.requirements} fallback="[Qualifications and skills]" />
            </div>
            <div className="job__actions">
              <a className="btn btn--primary btn--md" href="#apply-form">
                Apply for this role
              </a>
              <button className="link-chevron link-chevron--sm job__share" type="button">
                <Icon>
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                </Icon>
                <span className="link-text">Share this role</span>
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
