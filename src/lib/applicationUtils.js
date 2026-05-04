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

export const exportToCSV = (applications) => {
  if (!applications || applications.length === 0) return;

  const headers = ['ID', 'First Name', 'Last Name', 'Email', 'Phone', 'Status', 'Date Submitted'];
  const csvRows = [];
  
  csvRows.push(headers.join(','));

  applications.forEach(app => {
    const row = [
      app.id,
      `"${app.first_name}"`,
      `"${app.last_name}"`,
      `"${app.email}"`,
      `"${app.phone}"`,
      app.status,
      new Date(app.created_at).toLocaleDateString()
    ];
    csvRows.push(row.join(','));
  });

  const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.setAttribute('hidden', '');
  a.setAttribute('href', url);
  a.setAttribute('download', `applications_export_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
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