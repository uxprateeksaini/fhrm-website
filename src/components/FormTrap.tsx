import { TRAP_FIELD } from '@/lib/forms-shared';

// A field people never see or reach with the keyboard; simple bots fill every field, and the
// server quietly drops a form that has this one filled.
export function FormTrap() {
  return (
    <div className="form__trap" aria-hidden="true">
      <label htmlFor={`${TRAP_FIELD}-trap`}>Leave this empty</label>
      <input id={`${TRAP_FIELD}-trap`} name={TRAP_FIELD} type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}
