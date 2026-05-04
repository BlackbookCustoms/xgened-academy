import { supabase } from '@/lib/customSupabaseClient';

export const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const validatePhone = (phone) => {
  return /^\+?[\d\s\-()]+$/.test(phone);
};

export const generateId = () => {
  return 'app_' + Math.random().toString(36).substr(2, 9);
};

// CSV-safe quoting: double quotes inside values escaped per RFC 4180.
const csvCell = (v) => {
  const s = v == null ? '' : String(v);
  return `"${s.replace(/"/g, '""')}"`;
};

const downloadCSV = (rows, filename) => {
  const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.setAttribute('hidden', '');
  a.setAttribute('href', url);
  a.setAttribute('download', filename);
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
};

export const exportToCSV = (applications) => {
  if (!applications || applications.length === 0) return;

  const headers = [
    'ID', 'Type', 'Status', 'First Name', 'Last Name', 'Email',
    'Phone', 'School', 'Grade', 'City', 'State', 'Submitted',
  ];
  const rows = [headers.map(csvCell).join(',')];

  applications.forEach((app) => {
    rows.push([
      app.id,
      app.application_type || 'student',
      app.status || 'pending',
      app.first_name,
      app.last_name,
      app.email,
      app.phone_number || app.phone,
      app.current_school,
      app.grade_level,
      app.city,
      app.state,
      app.created_at ? new Date(app.created_at).toLocaleDateString() : '',
    ].map(csvCell).join(','));
  });

  downloadCSV(rows, `applications_${new Date().toISOString().split('T')[0]}.csv`);
};

export const exportContactsCSV = (submissions) => {
  if (!submissions || submissions.length === 0) return;

  const headers = ['ID', 'Name', 'Email', 'Phone', 'Message', 'Submitted'];
  const rows = [headers.map(csvCell).join(',')];

  submissions.forEach((s) => {
    rows.push([
      s.id,
      s.name,
      s.email,
      s.phone,
      s.message,
      s.created_at ? new Date(s.created_at).toLocaleDateString() : '',
    ].map(csvCell).join(','));
  });

  downloadCSV(rows, `contacts_${new Date().toISOString().split('T')[0]}.csv`);
};

export const uploadVideoToSupabase = async (file, bucketName = 'application-videos') => {
  try {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`;
    const filePath = `videos/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from(bucketName)
      .upload(filePath, file, { cacheControl: '3600', upsert: false });

    if (uploadError) throw uploadError;

    const { data } = supabase.storage.from(bucketName).getPublicUrl(filePath);
    return data.publicUrl;
  } catch (error) {
    console.error('Error uploading video:', error);
    throw error;
  }
};