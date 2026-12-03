import View from './view';

// The admin panel renders in the browser behind sign-in (AdminShell shows a loader or the
// login screen until auth is known), so Next.js can't prerender this page to check instant
// navigation. Skip that check here; it only matters for the public site.
export const instant = false;

export default function Page() {
  return <View />;
}
