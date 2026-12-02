import { Icon } from '@/lib/nav';
import { DEPARTMENTS, departmentLabel, type Job } from '@/lib/jobs-shared';

// Same markup as the static site, so main.js keeps handling the filter chips,
// the expand/collapse toggles and "Apply for this role" (which fills the position field).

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
  const depts = DEPARTMENTS.filter((d) => jobs.some((j) => j.department === d.slug));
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
  return (
    <div className="jobs">
      {jobs.map((job, i) => (
        <article key={job.id} className="job" data-dept={job.department}>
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
            <a className="btn btn--primary btn--md" href="#apply">
              Apply for this role
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
