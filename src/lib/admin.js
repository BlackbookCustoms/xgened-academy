const ADMIN_EMAILS = (import.meta.env.VITE_ADMIN_EMAILS || '1@xgen.academy')
  .toLowerCase()
  .split(',')
  .map((e) => e.trim())
  .filter(Boolean);

export const isAdminEmail = (email) =>
  Boolean(email) && ADMIN_EMAILS.includes(String(email).toLowerCase());
