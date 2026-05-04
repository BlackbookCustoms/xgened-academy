import { pb } from './customSupabaseClient';

// Resolve the cover image URL for a news article.
// Prefers the uploaded PocketBase file; falls back to the legacy image_url
// text field (kept for backward compat with rows seeded before file uploads).
export const newsImageUrl = (article, opts = {}) => {
  if (article?.image) {
    return pb.files.getURL(article, article.image, opts);
  }
  return article?.image_url || '';
};
