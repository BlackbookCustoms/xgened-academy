// Mock Email Service for pending Supabase integration

export const sendConfirmationEmail = async (applicantEmail, applicantName) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        console.log(`[Email Service] Mock Confirmation sent to applicant: ${applicantName} <${applicantEmail}>`);
        resolve({ success: true });
      } catch (error) {
        console.error(`[Email Service] Failed to send confirmation email`, error);
        reject(error);
      }
    }, 500);
  });
};

export const sendAdminNotification = async (applicationData) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const admins = ['marcos@circlem-inc.com', 'chris@circlem-inc.com'];
        console.log(`[Email Service] Mock Admin Notification sent to ${admins.join(', ')} for application ID: ${applicationData.id}`);
        resolve({ success: true });
      } catch (error) {
        console.error(`[Email Service] Failed to send admin notification`, error);
        reject(error);
      }
    }, 500);
  });
};