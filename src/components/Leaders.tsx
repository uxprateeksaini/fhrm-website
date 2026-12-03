import { initials, slug, type Leader } from '@/lib/content-shared';

// Same markup as the static site, so main.js keeps handling the mobile bio
// disclosures and the "See more" dialog. Bios are sanitized in getLeaders().

const LinkedInIcon = () => (
  <svg viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
    <path d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z" />
  </svg>
);

// The card shows the bio's first paragraph
const firstParagraph = (html: string) => html.match(/<p>([\s\S]*?)<\/p>/)?.[1] ?? '';

function Featured({ leader, index }: { leader: Leader; index: number }) {
  const id = slug(leader.name);
  return (
    <article className="profile profile--featured" id={id}>
      {leader.photo ? (
        <div className="profile__photo">
          <img
            src={leader.photo.src}
            alt={`${leader.name}, ${leader.role}`}
            width={leader.photo.width}
            height={leader.photo.height}
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
      ) : (
        <div className="profile__photo profile__photo--initials" role="img" aria-label={`${leader.name} (photo to be provided)`}>
          <span aria-hidden="true">{initials(leader.name)}</span>
        </div>
      )}
      <div className="profile__content">
        <div className="profile__head">
          <h3>
            <button className="disclosure__trigger" type="button" aria-expanded="true" aria-controls={`bio-${id}`} data-mobile-only="">
              {leader.name}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </h3>
          <p>{leader.role}</p>
          {leader.linkedin && (
            <a className="leader-linkedin" href={leader.linkedin} target="_blank" rel="noopener noreferrer" data-linkedin="">
              <LinkedInIcon />
              LinkedIn
              <span className="sr-only"> profile of {leader.name}</span>
            </a>
          )}
        </div>
        <div
          className="disclosure__panel profile__bio"
          id={`bio-${id}`}
          dangerouslySetInnerHTML={{ __html: leader.bio || '<p class="placeholder">[Profile to be provided]</p>' }}
        />
      </div>
    </article>
  );
}

function TeamCard({ leader }: { leader: Leader }) {
  const excerpt = firstParagraph(leader.bio);
  return (
    <article className="team-card" id={slug(leader.name)}>
      {leader.linkedin && (
        <a
          className="team-card__linkedin"
          href={leader.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          data-linkedin=""
          aria-label={`${leader.name} on LinkedIn`}
        >
          <LinkedInIcon />
        </a>
      )}
      <div className="team-card__head">
        <span className={'team-card__avatar' + (leader.photo ? ' team-card__avatar--photo' : '')} aria-hidden="true">
          {leader.photo ? <img src={leader.photo.src} alt="" width={192} height={192} loading="lazy" decoding="async" /> : initials(leader.name)}
        </span>
        <div>
          <h3 className="team-card__name">{leader.name}</h3>
          <p className="team-card__role">{leader.role}</p>
        </div>
      </div>
      {excerpt ? (
        <>
          <p className="team-card__excerpt" dangerouslySetInnerHTML={{ __html: excerpt }} />
          <button className="team-card__more" type="button" data-leader-open="" aria-haspopup="dialog">
            <span className="link-text">See more</span>
            <span className="sr-only"> about {leader.name}</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
          <div className="team-card__bio" hidden dangerouslySetInnerHTML={{ __html: leader.bio }} />
        </>
      ) : (
        <p className="team-card__excerpt placeholder">[Profile to be provided]</p>
      )}
    </article>
  );
}

export function Leaders({ leaders }: { leaders: Leader[] }) {
  const featured = leaders.filter((l) => l.group === 'featured');
  const team = leaders.filter((l) => l.group === 'team');
  return (
    <>
      {featured.length > 0 && (
        <div className="profiles">
          {featured.map((l, i) => (
            <Featured key={l.id} leader={l} index={i} />
          ))}
        </div>
      )}
      {team.length > 0 && (
        <div className="team">
          <h3 className="team__title">Leadership Team</h3>
          <div className="team__grid">
            {team.map((l) => (
              <TeamCard key={l.id} leader={l} />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
