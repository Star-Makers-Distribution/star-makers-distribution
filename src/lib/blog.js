import { format } from 'date-fns';

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function formatDate(date) {
  if (!date) return '';
  try {
    return format(new Date(date), 'MMMM d, yyyy');
  } catch {
    return '';
  }
}

export function plainExcerpt(body, len = 180) {
  const text = String(body || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return text.length > len ? `${text.slice(0, len).trimEnd()}…` : text;
}