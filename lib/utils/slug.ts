// file: lib/utils/slug.ts

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function generatePostSlug(orgName: string, title: string): string {
  const orgSlug = generateSlug(orgName);
  const titleSlug = generateSlug(title);
  const year = new Date().getFullYear();
  return `${orgSlug}-${titleSlug}-${year}`;
}

export function generateUniqueSlug(base: string): string {
  const timestamp = Date.now().toString(36);
  return `${generateSlug(base)}-${timestamp}`;
}
