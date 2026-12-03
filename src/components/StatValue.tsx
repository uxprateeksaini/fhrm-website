// "20+" → 20 with the red plus (main.js rolls the digits in); empty → dashed placeholder
export function splitStat(value: string) {
  const m = value.trim().match(/^(.*?)(\+?)$/);
  return { num: m?.[1] ?? '', plus: m?.[2] === '+' };
}

export function StatValue({ value }: { value: string }) {
  if (!value.trim()) return <dd className="stat__value is-placeholder">XX+</dd>;
  const { num, plus } = splitStat(value);
  // "240K+": the K sits beside the rolling digits and is read out as "240,000+"
  const k = /^\d+K$/i.test(num);
  const digits = k ? num.slice(0, -1) : num;
  return (
    <dd className="stat__value" aria-label={k ? `${digits},000${plus ? '+' : ''}` : undefined}>
      {digits}
      {k && <span>K</span>}
      {plus && <span className="plus">+</span>}
    </dd>
  );
}
