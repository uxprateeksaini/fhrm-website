// Unmatched URLs anywhere (the site and /admin have separate root layouts, so there is
// no single layout for Next.js to wrap a 404 in).
import { SiteDocument } from '@/components/SiteDocument';
import { NotFoundContent, notFoundMetadata } from '@/components/NotFoundContent';

export const metadata = notFoundMetadata;

export default function GlobalNotFound() {
  return (
    <SiteDocument>
      <NotFoundContent />
    </SiteDocument>
  );
}
