// Idempotent bootstrap: creates the collections this app needs.
// Run with:  node bootstrap.mjs
import PocketBase from 'pocketbase';

const PB_URL = process.env.PB_URL || 'http://127.0.0.1:8090';
const ADMIN_EMAIL = process.env.PB_ADMIN_EMAIL || 'admin@xgened.email';
const ADMIN_PASSWORD = process.env.PB_ADMIN_PASSWORD || 'DevAdmin123!';

const pb = new PocketBase(PB_URL);
await pb.collection('_superusers').authWithPassword(ADMIN_EMAIL, ADMIN_PASSWORD);

// PocketBase 0.27+ field shapes. Most are plain text for max flexibility
// (the React form is the source of truth for required-ness during dev).
const text  = (name, opts = {}) => ({ name, type: 'text',   ...opts });
const email = (name, opts = {}) => ({ name, type: 'email',  ...opts });
const url   = (name, opts = {}) => ({ name, type: 'url',    ...opts });
const bool  = (name, opts = {}) => ({ name, type: 'bool',   ...opts });
const json  = (name, opts = {}) => ({ name, type: 'json',   maxSize: 200000, ...opts });
const editor = (name, opts = {}) => ({ name, type: 'editor', ...opts });

const collections = [
  {
    name: 'applications',
    type: 'base',
    listRule: '',          // open during dev; tighten before deploy
    viewRule: '',
    createRule: '',
    updateRule: null,      // admin-only
    deleteRule: null,
    fields: [
      text('first_name', { required: true }),
      text('last_name',  { required: true }),
      email('email',     { required: true }),
      text('phone_number'),
      text('date_of_birth'),
      text('address'),
      text('city'),
      text('state'),
      text('zip_code'),
      text('current_school'),
      text('grade_level'),
      text('career_goals'),
      text('five_year_vision'),
      text('personal_mission_statement'),
      text('reason_for_enrollment'),
      text('top_three_skills'),
      text('other_skills'),
      text('work_experience'),
      json('skills_selected'),
      text('parent_name'),
      email('parent_email'),
      text('parent_phone'),
      text('emergency_contact_name'),
      text('emergency_phone'),
      text('emergency_relationship'),
      text('allergies_medical_conditions'),
      url('facebook_url'),
      url('instagram_url'),
      url('twitter_url'),
      url('tiktok_url'),
      url('snapchat_url'),
      text('application_type'),     // 'student' | 'employer'
      text('status'),               // 'pending' | 'reviewing' | 'accepted' | 'rejected'
      text('employer_owner_name'),
      text('employer_business_name'),
      text('employer_business_address'),
      text('employer_phone'),
      text('employer_reason'),
    ],
  },
  {
    name: 'contact_submissions',
    type: 'base',
    listRule: null,
    viewRule: null,
    createRule: '',        // anyone can submit
    updateRule: null,
    deleteRule: null,
    fields: [
      text('name', { required: true }),
      email('email', { required: true }),
      text('phone'),
      text('message', { required: true }),
    ],
  },
  {
    name: 'news',
    type: 'base',
    listRule: '',
    viewRule: '',
    createRule: null,                 // admin-only
    updateRule: null,
    deleteRule: null,
    fields: [
      text('title', { required: true }),
      text('description'),
      editor('content'),
      url('image_url'),
      bool('published'),
    ],
  },
  {
    name: 'site_content',
    type: 'base',
    listRule: '',
    viewRule: '',
    createRule: null,
    updateRule: null,
    deleteRule: null,
    fields: [
      text('key', { required: true }),
      text('label'),
      text('kind'),                   // 'text' | 'multiline' | 'url'
      text('value'),
    ],
    indexes: ['CREATE UNIQUE INDEX `idx_site_content_key` ON `site_content` (`key`)'],
  },
];

for (const def of collections) {
  try {
    const existing = await pb.collections.getOne(def.name).catch(() => null);
    if (existing) {
      console.log(`✓ ${def.name} already exists`);
      continue;
    }
    await pb.collections.create(def);
    console.log(`+ created ${def.name}`);
  } catch (err) {
    console.error(`! failed ${def.name}:`, err?.response || err?.message || err);
  }
}

// Seed/upsert default site_content rows so the admin Site Content tab has
// something to render. Existing rows have their *label/kind* refreshed but
// *value* is preserved (so we don't clobber edits made via the admin UI).
const seeds = [
  { key: 'contact_email',          label: 'Contact email',         kind: 'text',      value: 'info@xgenacademy.com' },
  { key: 'contact_phone',          label: 'Contact phone',         kind: 'text',      value: '+1 (661) 588-3841' },
  { key: 'contact_address',        label: 'Contact address',       kind: 'multiline', value: '10120 Rosedale Highway\nBakersfield, CA 93312' },
  { key: 'homepage_hero_title',    label: 'Homepage hero title',   kind: 'text',      value: 'innovation starts here.' },
  { key: 'homepage_hero_subtitle', label: 'Homepage hero subtitle',kind: 'multiline', value: 'Master the skills, lead the future.' },
  { key: 'qr_hero_title',          label: 'QR landing hero title', kind: 'text',      value: 'Your Future Starts Here' },
  { key: 'qr_video_url',           label: 'QR landing video URL',  kind: 'url',       value: '' },
  { key: 'notifications_email',    label: 'Notifications recipient',kind: 'text',     value: 'admin@xgened.email' },
  { key: 'public_site_url',        label: 'Public site URL',       kind: 'url',       value: 'http://localhost:3000' },
];

for (const s of seeds) {
  try {
    const existing = await pb.collection('site_content').getFirstListItem(`key = '${s.key}'`);
    // Refresh label/kind in case they evolved; preserve user-edited value.
    await pb.collection('site_content').update(existing.id, { label: s.label, kind: s.kind });
    console.log(`✓ site_content[${s.key}] kept value, label/kind refreshed`);
  } catch {
    try {
      await pb.collection('site_content').create(s);
      console.log(`+ seeded site_content[${s.key}]`);
    } catch (err) {
      console.error(`! seed failed for ${s.key}:`, err?.response || err?.message);
    }
  }
}

console.log('\nDone. Admin UI: http://127.0.0.1:8090/_/');
