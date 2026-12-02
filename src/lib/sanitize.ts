import sanitizeHtml from 'sanitize-html';

// Rich text comes from the admin editor; only allow the formatting the editor produces.
export const cleanRichText = (html: unknown) =>
  sanitizeHtml(typeof html === 'string' ? html : '', {
    allowedTags: ['p', 'br', 'strong', 'em', 'u', 's', 'ul', 'ol', 'li', 'a'],
    allowedAttributes: { a: ['href', 'target', 'rel'] },
    allowedSchemes: ['https', 'mailto'],
    transformTags: { a: sanitizeHtml.simpleTransform('a', { rel: 'noopener noreferrer' }) },
  });

// Links and image addresses typed or uploaded in the admin: site paths and http(s) only
export const safeUrl = (v: unknown) => {
  const s = typeof v === 'string' ? v.trim() : '';
  return /^(https?:\/\/|\/(?!\/))/i.test(s) ? s : '';
};
