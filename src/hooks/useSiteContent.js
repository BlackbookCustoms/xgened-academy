import { useEffect, useState } from 'react';
import { pb } from '@/lib/customSupabaseClient';

// Fetches all site_content rows once on mount and exposes a `get(key, fallback)`
// helper. Tiny in-memory cache keeps repeat mounts cheap on the same page load.
let cache = null;
let inflight = null;

const loadAll = async () => {
  if (cache) return cache;
  if (inflight) return inflight;
  inflight = pb.collection('site_content').getFullList()
    .then((rows) => {
      cache = Object.fromEntries(rows.map(r => [r.key, r.value || '']));
      return cache;
    })
    .catch(() => {
      cache = {};
      return cache;
    })
    .finally(() => { inflight = null; });
  return inflight;
};

export const useSiteContent = () => {
  const [content, setContent] = useState(cache || {});
  const [loading, setLoading] = useState(!cache);

  useEffect(() => {
    let mounted = true;
    loadAll().then((c) => { if (mounted) { setContent(c); setLoading(false); } });
    return () => { mounted = false; };
  }, []);

  const get = (key, fallback = '') => content[key] || fallback;
  return { content, loading, get };
};

// Force a refresh (call after admin saves)
export const invalidateSiteContent = () => { cache = null; };
