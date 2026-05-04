import React, { useState } from 'react';
import { X, Mail, Phone, MapPin, Briefcase, GraduationCap, Link as LinkIcon, Activity, CheckCircle, Clock, Save, User } from 'lucide-react';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';

const ApplicationDetailModal = ({ application, onClose, onUpdateStatus }) => {
  const { toast } = useToast();
  const [status, setStatus] = useState(application.status || 'pending');
  const [isUpdating, setIsUpdating] = useState(false);

  const handleUpdateStatus = async () => {
    setIsUpdating(true);
    try {
      const { error } = await supabase
        .from('applications')
        .update({ status })
        .eq('id', application.id);

      if (error) throw error;

      toast({
        title: 'Status Updated',
        description: `Application status has been changed to ${status}.`,
      });
      
      if (onUpdateStatus) {
        onUpdateStatus(application.id, status);
      }
    } catch (error) {
      console.error('Error updating status:', error);
      toast({
        variant: 'destructive',
        title: 'Update Failed',
        description: 'Could not update application status. Please try again.',
      });
    } finally {
      setIsUpdating(false);
    }
  };

  const Section = ({ title, icon: Icon, children }) => (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-4 border-b border-gray-100 pb-2">
        <Icon className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {children}
      </div>
    </div>
  );

  const Field = ({ label, value, fullWidth = false }) => {
    if (!value) return null;
    return (
      <div className={`${fullWidth ? 'col-span-1 md:col-span-2' : ''}`}>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">{label}</p>
        <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-lg">{value}</p>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {application.first_name} {application.last_name}
            </h2>
            <p className="text-sm text-gray-500 mt-1 flex items-center gap-2">
              <span className="uppercase tracking-wider font-semibold bg-gray-200 px-2 py-0.5 rounded text-xs">
                {application.application_type || 'student'}
              </span>
              Submitted on {new Date(application.created_at).toLocaleString()}
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-200 rounded-full transition-colors text-gray-500 hover:text-gray-900"
          >
            <X size={24} />
          </button>
        </div>

        {/* Action Bar */}
        <div className="px-6 py-4 bg-blue-50 border-b border-blue-100 flex flex-col sm:flex-row items-center gap-4 justify-between">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <span className="text-sm font-semibold text-blue-900">Current Status:</span>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="bg-white border border-blue-200 text-blue-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2 font-medium shadow-sm flex-1 sm:w-auto"
            >
              <option value="pending">Pending</option>
              <option value="reviewing">Reviewing</option>
              <option value="accepted">Accepted</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            {application.email && (
              <a
                href={`mailto:${application.email}?subject=${encodeURIComponent(`Re: Your XGEN Academy application (#${String(application.id || '').slice(0, 8)})`)}&body=${encodeURIComponent(`Hi ${application.first_name || ''},\n\n\n\n— XGEN Academy`)}`}
                className="flex-1 sm:flex-initial"
              >
                <Button variant="outline" className="w-full gap-2">
                  <Mail className="w-4 h-4" /> Email applicant
                </Button>
              </a>
            )}
            <Button
              onClick={handleUpdateStatus}
              disabled={isUpdating || status === application.status}
              className="flex-1 sm:flex-initial gap-2 bg-blue-600 hover:bg-blue-700 text-white"
            >
              {isUpdating ? <Activity className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Update Status
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 admin-scroll">
          <Section title="Contact Information" icon={User}>
            <Field label="Email" value={application.email} />
            <Field label="Phone" value={application.phone_number || application.phone} />
            <Field label="Address" value={`${application.address}, ${application.city}, ${application.state} ${application.zip_code}`} fullWidth />
            <Field label="Date of Birth" value={application.date_of_birth} />
          </Section>

          {application.application_type === 'employer' && (
            <Section title="Employer Details" icon={Briefcase}>
              <Field label="Business Name" value={application.employer_business_name} />
              <Field label="Owner Name" value={application.employer_owner_name} />
              <Field label="Business Address" value={application.employer_business_address} fullWidth />
              <Field label="Business Phone" value={application.employer_phone} />
              <Field label="Reason for Enrollment" value={application.employer_reason} fullWidth />
            </Section>
          )}

          <Section title="Education & Background" icon={GraduationCap}>
            <Field label="Current School" value={application.current_school} />
            <Field label="Grade Level" value={application.grade_level} />
            <Field label="Work Experience" value={application.work_experience} fullWidth />
          </Section>

          <Section title="Skills & Goals" icon={Activity}>
            <div className="col-span-1 md:col-span-2 mb-4">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Selected Skills</p>
              <div className="flex flex-wrap gap-2">
                {application.skills_selected && application.skills_selected.length > 0 ? (
                  application.skills_selected.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-blue-100 text-blue-800 text-xs rounded-full font-medium">
                      {skill}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-gray-500">No skills selected</span>
                )}
              </div>
            </div>
            <Field label="Other Skills" value={application.other_skills} />
            <Field label="Top Three Skills" value={application.top_three_skills} />
            <Field label="Personal Mission" value={application.personal_mission_statement} fullWidth />
            <Field label="5 Year Vision" value={application.five_year_vision} fullWidth />
            <Field label="Career Goals" value={application.career_goals} fullWidth />
          </Section>

          <Section title="Parent & Emergency Contact" icon={Phone}>
            <Field label="Parent Name" value={application.parent_name} />
            <Field label="Parent Phone" value={application.parent_phone} />
            <Field label="Parent Email" value={application.parent_email} />
            <div className="col-span-1 md:col-span-2 border-t border-gray-100 my-2"></div>
            <Field label="Emergency Contact" value={application.emergency_contact_name} />
            <Field label="Relationship" value={application.emergency_relationship} />
            <Field label="Emergency Phone" value={application.emergency_phone} />
            <Field label="Medical Conditions/Allergies" value={application.allergies_medical_conditions} fullWidth />
          </Section>

          <Section title="Recommendations" icon={CheckCircle}>
            <div className="col-span-1 md:col-span-2 bg-gray-50 p-4 rounded-xl mb-4">
              <h4 className="font-semibold text-gray-700 mb-3">Recommender 1</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Name" value={application.recommender_1_name} />
                <Field label="Relationship" value={application.recommender_1_relationship} />
                <Field label="Phone" value={application.recommender_1_phone} />
                <Field label="Email" value={application.recommender_1_email} />
              </div>
            </div>
            {(application.recommender_2_name || application.recommender_2_email) && (
              <div className="col-span-1 md:col-span-2 bg-gray-50 p-4 rounded-xl">
                <h4 className="font-semibold text-gray-700 mb-3">Recommender 2</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Field label="Name" value={application.recommender_2_name} />
                  <Field label="Relationship" value={application.recommender_2_relationship} />
                  <Field label="Phone" value={application.recommender_2_phone} />
                  <Field label="Email" value={application.recommender_2_email} />
                </div>
              </div>
            )}
          </Section>

          <Section title="Media & Links" icon={LinkIcon}>
            {application.video_testimonial_url && (
              <div className="col-span-1 md:col-span-2 mb-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Video Testimonial</p>
                <a 
                  href={application.video_testimonial_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 bg-blue-50 px-4 py-3 rounded-lg font-medium transition-colors"
                >
                  <Activity className="w-5 h-5" /> View Uploaded Video
                </a>
              </div>
            )}
            <Field label="Facebook" value={application.facebook_url} />
            <Field label="Instagram" value={application.instagram_url} />
            <Field label="Twitter" value={application.twitter_url} />
            <Field label="TikTok" value={application.tiktok_url} />
            <Field label="Snapchat" value={application.snapchat_url} />
          </Section>
        </div>
      </div>
    </div>
  );
};

export default ApplicationDetailModal;