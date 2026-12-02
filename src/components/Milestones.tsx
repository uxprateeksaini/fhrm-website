import type { Milestone } from '@/lib/content-shared';

// About page timeline. Hidden until at least one milestone is added in the admin panel.
export function Milestones({ items }: { items: Milestone[] }) {
  if (!items.length) return null;
  return (
    <ol className="milestones" aria-label="Milestones in FHRM's journey">
      {items.map((m) => (
        <li key={m.id} className="milestone">
          <span className="milestone__year">{m.year}</span>
          <h3 className="milestone__title">{m.title}</h3>
          {m.text && <p className="milestone__text">{m.text}</p>}
        </li>
      ))}
    </ol>
  );
}
