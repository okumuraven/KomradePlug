/**
 * Turns a display name into a URL-safe, unique-ish slug.
 * Not guaranteed unique on its own - callers that need uniqueness (e.g. a DB
 * @@unique constraint) should append a short suffix on collision.
 */
export const slugify = (value: string): string =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
