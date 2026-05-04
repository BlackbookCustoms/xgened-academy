import { supabase } from '@/lib/customSupabaseClient';

// PocketBase URL/email-typed fields reject empty strings + bare-handle values
// as "invalid format". We normalize at the submit boundary so an applicant
// typing "myhandle" into Snapchat doesn't block the whole submission.
const URL_FIELDS = new Set([
  'facebook_url', 'instagram_url', 'twitter_url', 'tiktok_url', 'snapchat_url',
  'video_testimonial_url',
]);
const EMAIL_FIELDS = new Set([
  'parent_email', 'recommender_1_email', 'recommender_2_email',
]);

const looksLikeUrl = (v) => {
  try { new URL(v); return true; } catch { return false; }
};
const looksLikeEmail = (v) =>
  typeof v === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

const sanitize = (obj) => {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v === '' || v === null || v === undefined) continue;
    if (URL_FIELDS.has(k) && !looksLikeUrl(v)) continue;       // drop "myhandle"
    if (EMAIL_FIELDS.has(k) && !looksLikeEmail(v)) continue;   // drop typos
    out[k] = v;
  }
  return out;
};

export const saveApplication = async (applicationData, applicationType = 'student', employerData = null) => {
  try {
    const dataToSave = sanitize({
      ...applicationData,
      application_type: applicationType,
      employer_owner_name: employerData ? employerData.owner_name : null,
      employer_business_name: employerData ? employerData.business_name : null,
      employer_business_address: employerData ? employerData.business_address : null,
      employer_phone: employerData ? employerData.phone_number : null,
      employer_reason: employerData ? employerData.reason_for_enrollment : null,
      status: 'pending',
    });

    const { data, error } = await supabase
      .from('applications')
      .insert([dataToSave])
      .select()
      .single();

    if (error) throw error;

    // Invoke Edge Function for emails
    try {
      await supabase.functions.invoke('send-application-email', {
        body: {
          applicationId: data.id,
          applicantName: `${applicationData.first_name} ${applicationData.last_name}`,
          applicantEmail: applicationData.email,
          submissionDate: new Date().toISOString(),
          applicationType: applicationType,
          status: 'pending'
        }
      });
    } catch (emailError) {
      console.warn("Email notification failed, but data was saved:", emailError);
    }

    return data;
  } catch (error) {
    console.error('Error saving application:', error);
    throw error;
  }
};

export const getApplications = async () => {
  try {
    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching applications:', error);
    throw error;
  }
};

export const updateApplicationStatus = async (id, newStatus) => {
  try {
    // 1. Get current application details first to send email
    const { data: currentApp } = await supabase
      .from('applications')
      .select('email, first_name, application_type')
      .eq('id', id)
      .single();

    // 2. Update status
    const { data, error } = await supabase
      .from('applications')
      .update({ status: newStatus })
      .eq('id', id)
      .select();

    if (error) throw error;

    // 3. Trigger notification of status change
    if (currentApp) {
      try {
        await supabase.functions.invoke('send-application-email', {
          body: {
            applicationId: id,
            applicantName: currentApp.first_name,
            applicantEmail: currentApp.email,
            applicationType: currentApp.application_type,
            status: newStatus,
            isUpdate: true
          }
        });
      } catch (emailError) {
        console.warn("Status change email failed:", emailError);
      }
    }

    return data;
  } catch (error) {
    console.error('Error updating application status:', error);
    throw error;
  }
};

export const deleteApplication = async (id) => {
  try {
    const { error } = await supabase
      .from('applications')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return true;
  } catch (error) {
    console.error('Error deleting application:', error);
    throw error;
  }
};