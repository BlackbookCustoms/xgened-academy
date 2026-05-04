import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { pb } from '@/lib/customSupabaseClient';

const SID_KEY = 'xgen_sid';
const SKIP_PATH_PREFIXES = ['/admin', '/admin-login', '/admin-dashboard'];

const sessionId = () => {
  try {
    let id = localStorage.getItem(SID_KEY);
    if (!id) {
      id = (crypto.randomUUID && crypto.randomUUID()) ||
        Math.random().toString(36).slice(2) + Date.now().toString(36);
      localStorage.setItem(SID_KEY, id);
    }
    return id;
  } catch (_) {
    return 'no-storage';
  }
};

const isBot = () => {
  try {
    if (navigator.webdriver) return true;
    const ua = navigator.userAgent || '';
    return /bot|crawler|spider|headlesschrome|phantomjs|preview/i.test(ua);
  } catch (_) {
    return false;
  }
};

// Mounts once at the app root. Each route change posts a page_view row.
export const useTracker = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (isBot()) return;
    if (SKIP_PATH_PREFIXES.some((p) => pathname.startsWith(p))) return;

    pb.collection('page_views').create({
      path: pathname,
      session_id: sessionId(),
      referrer: document.referrer || '',
    }).catch(() => { /* silent — never block UX over analytics */ });
  }, [pathname]);
};
