// "20+" → 20 with the red plus (main.js counts the number up); empty → dashed placeholder
export function splitStat(value: string) {
  const m = value.trim().match(/^(.*?)(\+?)$/);
  return { num: m?.[1] ?? '', plus: m?.[2] === '+' };
}

export function StatValue({ value }: { value: string }) {
  if (!value.trim()) return <dd className="stat__value is-placeholder">XX+</dd>;
  const { num, plus } = splitStat(value);
  return (
    <dd className="stat__value">
      {num}
      {plus && <span className="plus">+</span>}
    </dd>
  );
}
