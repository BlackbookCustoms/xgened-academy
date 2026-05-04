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
const created = () => ({ name: 'created', type: 'autodate', system: true, onCreate: true });
const updated = () => ({ name: 'updated', type: 'autodate', system: true, onCreate: true, onUpdate: true });

const tracking = {
  name: 'page_views',
  type: 'base',
  listRule: null,        // admin-only
  viewRule: null,
  createRule: '',        // anyone can record a visit
  updateRule: null,
  deleteRule: null,
  fields: [
    text('path',       { required: true }),
    text('session_id'),
    text('referrer'),
    created(),
  ],
};

const collections = [
  tracking,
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
  { key: 'contact_email',          label: 'Contact email (shown on site)', kind: 'text', value: 'info@xgenacademy.com' },
  { key: 'contact_email_recipients', label: 'Contact email — actual recipients (comma-separated)', kind: 'text', value: 'Dan@circlem-inc.com,chris@circlem-inc.com' },
  { key: 'contact_phone',          label: 'Contact phone',         kind: 'text',      value: '+1 (661) 588-3841' },
  { key: 'contact_address',        label: 'Contact address',       kind: 'multiline', value: '10120 Rosedale Highway\nBakersfield, CA 93312' },
  { key: 'homepage_hero_title',    label: 'Homepage hero title',   kind: 'text',      value: 'innovation starts here.' },
  { key: 'homepage_hero_subtitle', label: 'Homepage hero subtitle',kind: 'multiline', value: 'Master the skills, lead the future.' },
  { key: 'qr_hero_title',          label: 'QR landing hero title', kind: 'text',      value: 'Your Future Starts Here' },
  { key: 'qr_video_url',           label: 'QR landing video URL',  kind: 'url',       value: '' },
  { key: 'notifications_email',    label: 'Notifications recipient',kind: 'text',     value: 'admin@xgened.email' },
  { key: 'public_site_url',        label: 'Public site URL',       kind: 'url',       value: 'http://localhost:3000' },
  // Email templates — {first_name} placeholder is replaced at send time
  { key: 'email_accepted_subject',  label: 'Email — accepted (subject)', kind: 'text',      value: 'Your XGEN Academy application has been accepted! 🎉' },
  { key: 'email_accepted_body',     label: 'Email — accepted (HTML body)', kind: 'multiline', value: '<h2>Congratulations, {first_name}!</h2><p>Your application to XGEN Academy has been <strong>accepted</strong>. Our team will be in touch shortly with next steps.</p><p>Welcome aboard.<br>— XGEN Academy</p>' },
  { key: 'email_rejected_subject',  label: 'Email — rejected (subject)', kind: 'text',      value: 'Update on your XGEN Academy application' },
  { key: 'email_rejected_body',     label: 'Email — rejected (HTML body)', kind: 'multiline', value: '<p>Hi {first_name},</p><p>Thank you for your interest in XGEN Academy. After careful review, we are unable to move forward with your application at this time. We wish you the very best in your career journey.</p><p>— XGEN Academy</p>' },
  { key: 'email_reviewing_subject', label: 'Email — reviewing (subject)',kind: 'text',      value: 'Your XGEN Academy application is under review' },
  { key: 'email_reviewing_body',    label: 'Email — reviewing (HTML body)', kind: 'multiline', value: '<p>Hi {first_name},</p><p>Just a quick note: your application has moved to the <strong>review</strong> stage. Our team is taking a closer look. You\'ll hear from us with a decision soon.</p><p>— XGEN Academy</p>' },
  // Hub subscription plan prices (yearly, USD)
  { key: 'plan_base_price',         label: 'Hub plan price — Base ($)',     kind: 'text',      value: '599' },
  { key: 'plan_preferred_price',    label: 'Hub plan price — Preferred ($)',kind: 'text',      value: '799' },
  { key: 'plan_founder_price',      label: 'Hub plan price — Founder ($)',  kind: 'text',      value: '999' },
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

// Ensure all collections have the autodate created/updated system fields.
// PocketBase 0.27+ doesn't add them implicitly, so the original bootstrap
// missed them — sort=-created and similar all fail without them.
for (const name of ['applications', 'contact_submissions', 'news', 'site_content']) {
  try {
    const c = await pb.collections.getOne(name);
    let touched = false;
    if (!c.fields.find(f => f.name === 'created')) { c.fields.push(created()); touched = true; }
    if (!c.fields.find(f => f.name === 'updated')) { c.fields.push(updated()); touched = true; }
    if (touched) {
      await pb.collections.update(c.id, c);
      console.log(`+ added created/updated autodate fields to ${name}`);
    } else {
      console.log(`✓ ${name} has created/updated`);
    }
  } catch (err) {
    console.error(`! failed adding autodate to ${name}:`, err?.response || err?.message);
  }
}

// Ensure the news collection has an `image` file field. Adding fields to
// existing collections requires fetching → mutating → updating the schema.
try {
  const news = await pb.collections.getOne('news');
  if (!news.fields.find(f => f.name === 'image')) {
    news.fields.push({
      name: 'image',
      type: 'file',
      maxSelect: 1,
      maxSize: 5242880,                                  // 5 MB
      mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
      thumbs: ['400x300', '800x600'],
    });
    await pb.collections.update(news.id, news);
    console.log('+ added news.image file field');
  } else {
    console.log('✓ news.image file field already present');
  }
} catch (err) {
  console.error('! failed adding news.image:', err?.response || err?.message || err);
}

// Ensure the applications collection has all fields the form submits, AND
// that social-link fields use 'text' type rather than 'url'. URL validation
// rejects bare usernames (e.g. snapchat handles) which is real applicant
// behavior — treat them as free-text.
try {
  const apps = await pb.collections.getOne('applications');
  const wantFields = [
    { name: 'recommender_1_name',         type: 'text' },
    { name: 'recommender_1_relationship', type: 'text' },
    { name: 'recommender_1_phone',        type: 'text' },
    { name: 'recommender_1_email',        type: 'email' },
    { name: 'recommender_2_name',         type: 'text' },
    { name: 'recommender_2_relationship', type: 'text' },
    { name: 'recommender_2_phone',        type: 'text' },
    { name: 'recommender_2_email',        type: 'email' },
    { name: 'video_testimonial_url',      type: 'url' },
  ];
  let added = 0;
  for (const f of wantFields) {
    if (!apps.fields.find(x => x.name === f.name)) {
      apps.fields.push(f);
      added++;
    }
  }
  if (added > 0) {
    await pb.collections.update(apps.id, apps);
    console.log(`+ added ${added} field(s) to applications`);
  } else {
    console.log('✓ applications fields all present');
  }
  // Note: social URL fields stay 'url'-typed — invalid values (bare handles)
  // are stripped at the saveApplication boundary instead, since PB doesn't
  // permit in-place field type changes.
} catch (err) {
  console.error('! failed updating applications fields:', err?.response || err?.message || err);
}

console.log('\nDone. Admin UI: http://127.0.0.1:8090/_/');
