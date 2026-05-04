import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronRight, ChevronLeft, Save, Building2, Copy } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { validateEmail } from '@/lib/applicationUtils';
import { saveApplication } from '@/api/SupabaseApplicationService';
import VideoUploadField from './VideoUploadField';
import { Button } from '@/components/ui/button';
import { uploadVideoToSupabase } from '@/lib/applicationUtils';

const INITIAL_STATE = {
  first_name: '', last_name: '', email: '', phone_number: '', address: '', city: '', state: '', zip_code: '',
  date_of_birth: '', current_school: '', grade_level: '',
  parent_name: '', parent_email: '', parent_phone: '',
  emergency_contact_name: '', emergency_relationship: '', emergency_phone: '', allergies_medical_conditions: '',
  work_experience: '',
  skills_selected: [], other_skills: '', top_three_skills: '',
  personal_mission_statement: '', five_year_vision: '', career_goals: '',
  recommender_1_name: '', recommender_1_phone: '', recommender_1_email: '', recommender_1_relationship: '',
  recommender_2_name: '', recommender_2_phone: '', recommender_2_email: '', recommender_2_relationship: '',
  video_testimonial_url: '',
  facebook_url: '', instagram_url: '', twitter_url: '', snapchat_url: '', tiktok_url: ''
};

// Skills relevant to a 16-week ASE-aligned automotive technician program.
// Generic soft skills + a few program-relevant specifics.
const SKILL_OPTIONS = [
  'Mechanical Aptitude',
  'Tool Familiarity',
  'Electrical Diagnostics',
  'Customer Service',
  'Problem Solving',
  'Communication',
  'Time Management',
  'Leadership',
];

const StudentApplicationForm = ({ applicationType = 'student', employerData = null, onBack = null }) => {
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const [videoFile, setVideoFile] = useState(null);

  const isEmployer = applicationType === 'employer';
  
  const STEPS = useMemo(() => [
    { id: 1, title: 'Contact Info' },
    { id: 2, title: isEmployer ? 'Employee Info' : 'Student Info' },
    { id: 3, title: 'Parent/Guardian' },
    { id: 4, title: 'Health' },
    { id: 5, title: 'Experience' },
    { id: 6, title: 'Skills' },
    { id: 7, title: 'Essays' },
    { id: 8, title: 'Recommendations' },
    { id: 9, title: 'Video' },
    { id: 10, title: 'Social Media' }
  ], [isEmployer]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      const updatedSkills = checked 
        ? [...formData.skills_selected, value]
        : formData.skills_selected.filter(skill => skill !== value);
      setFormData(prev => ({ ...prev, skills_selected: updatedSkills }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleVideoUpload = (file) => {
    setVideoFile(file);
  };

  const validateStep = () => {
    if (currentStep === 1) {
      if (!formData.first_name || !formData.last_name || !formData.email) {
        toast({ variant: 'destructive', title: 'Missing fields', description: 'Please fill out required contact info.' });
        return false;
      }
      if (!validateEmail(formData.email)) {
        toast({ variant: 'destructive', title: 'Invalid Email', description: 'Please enter a valid email address.' });
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep()) {
      setCurrentStep(prev => Math.min(prev + 1, STEPS.length));
      window.scrollTo({ top: document.getElementById('form-container')?.offsetTop - 100, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
    window.scrollTo({ top: document.getElementById('form-container')?.offsetTop - 100, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      let finalData = { ...formData };

      // Upload video if present
      if (videoFile && videoFile instanceof File) {
        toast({ title: 'Uploading Video...', description: 'Please wait while we upload your media.' });
        const videoUrl = await uploadVideoToSupabase(videoFile);
        finalData.video_testimonial_url = videoUrl;
      }

      const savedApp = await saveApplication(finalData, applicationType, employerData);
      
      setSubmittedData(savedApp);
      setIsSuccess(true);
      toast({
        title: 'Application Submitted Successfully! 🎉',
        description: 'Check your email for confirmation.',
      });
      window.scrollTo({ top: document.getElementById('form-container')?.offsetTop - 100, behavior: 'smooth' });
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'Submission Failed', description: error.message || 'Please try again later.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData(INITIAL_STATE);
    setVideoFile(null);
    setCurrentStep(1);
    setIsSuccess(false);
    setSubmittedData(null);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast({ title: 'Copied to clipboard', description: 'Reference ID has been copied.' });
  };

  const renderStepContent = () => {
    switch(currentStep) {
      case 1: return (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="text-sm font-bold block mb-1 text-gray-700">First Name *</label><input required name="first_name" value={formData.first_name} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300" /></div>
            <div><label className="text-sm font-bold block mb-1 text-gray-700">Last Name *</label><input required name="last_name" value={formData.last_name} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300" /></div>
          </div>
          <div><label className="text-sm font-bold block mb-1 text-gray-700">Email *</label><input type="email" required name="email" value={formData.email} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300" /></div>
          <div><label className="text-sm font-bold block mb-1 text-gray-700">Phone</label><input name="phone_number" value={formData.phone_number} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300" /></div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="col-span-2 md:col-span-4"><label className="text-sm font-bold block mb-1 text-gray-700">Address</label><input name="address" value={formData.address} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300" /></div>
            <div className="col-span-2"><label className="text-sm font-bold block mb-1 text-gray-700">City</label><input name="city" value={formData.city} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300" /></div>
            <div><label className="text-sm font-bold block mb-1 text-gray-700">State</label><input name="state" value={formData.state} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300" /></div>
            <div><label className="text-sm font-bold block mb-1 text-gray-700">Zip Code</label><input name="zip_code" value={formData.zip_code} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300" /></div>
          </div>
        </div>
      );
      case 2: return (
        <div className="space-y-4">
          <div><label className="text-sm font-bold block mb-1 text-gray-700">Date of Birth</label><input type="date" name="date_of_birth" value={formData.date_of_birth} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300" /></div>
          <div><label className="text-sm font-bold block mb-1 text-gray-700">Current School {isEmployer && "(Optional)"}</label><input name="current_school" value={formData.current_school} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300" /></div>
          <div>
            <label className="text-sm font-bold block mb-1 text-gray-700">Grade Level</label>
            <select name="grade_level" value={formData.grade_level} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black bg-white border-gray-300">
              <option value="">Select Grade</option>
              <option value="Middle School">Middle School</option>
              <option value="High School">High School</option>
              <option value="College">College</option>
              <option value="Post-Graduate / Working Professional">Post-Graduate / Working Professional</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
      );
      case 3: return (
        <div className="space-y-4">
          <div><label className="text-sm font-bold block mb-1 text-gray-700">Parent/Guardian Name</label><input name="parent_name" value={formData.parent_name} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300" /></div>
          <div><label className="text-sm font-bold block mb-1 text-gray-700">Parent Email</label><input type="email" name="parent_email" value={formData.parent_email} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300" /></div>
          <div><label className="text-sm font-bold block mb-1 text-gray-700">Parent Phone</label><input name="parent_phone" value={formData.parent_phone} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300" /></div>
        </div>
      );
      case 4: return (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="text-sm font-bold block mb-1 text-gray-700">Emergency Contact Name</label><input name="emergency_contact_name" value={formData.emergency_contact_name} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300" /></div>
            <div><label className="text-sm font-bold block mb-1 text-gray-700">Relationship</label><input name="emergency_relationship" value={formData.emergency_relationship} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300" /></div>
          </div>
          <div><label className="text-sm font-bold block mb-1 text-gray-700">Emergency Phone</label><input name="emergency_phone" value={formData.emergency_phone} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300" /></div>
          <div><label className="text-sm font-bold block mb-1 text-gray-700">Allergies/Medical Conditions</label><textarea name="allergies_medical_conditions" value={formData.allergies_medical_conditions} onChange={handleChange} rows={3} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300 resize-none" /></div>
        </div>
      );
      case 5: return (
        <div className="space-y-4">
          <div><label className="text-sm font-bold block mb-1 text-gray-700">Work Experience</label><textarea name="work_experience" value={formData.work_experience} onChange={handleChange} rows={5} placeholder="Describe any past jobs, internships, or relevant experiences..." className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300 resize-none" /></div>
        </div>
      );
      case 6: return (
        <div className="space-y-4">
          <label className="text-sm font-bold block mb-2 text-gray-700">Select your skills</label>
          <div className="grid grid-cols-2 gap-3 mb-4">
            {SKILL_OPTIONS.map(skill => (
              <label key={skill} className="flex items-center space-x-2 p-3 border border-gray-200 rounded-lg hover:bg-blue-50 cursor-pointer transition-colors">
                <input type="checkbox" name="skills_selected" value={skill} checked={formData.skills_selected.includes(skill)} onChange={handleChange} className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                <span className="text-gray-800">{skill}</span>
              </label>
            ))}
          </div>
          <div><label className="text-sm font-bold block mb-1 text-gray-700">Other Skills</label><input name="other_skills" value={formData.other_skills} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300" /></div>
          <div><label className="text-sm font-bold block mb-1 text-gray-700">Top Three Skills</label><input name="top_three_skills" value={formData.top_three_skills} onChange={handleChange} placeholder="e.g. Video Editing, Problem Solving, Communication" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300" /></div>
        </div>
      );
      case 7: return (
        <div className="space-y-6">
          <div><label className="text-sm font-bold block mb-1 text-gray-700">Personal Mission Statement</label><textarea name="personal_mission_statement" value={formData.personal_mission_statement} onChange={handleChange} rows={4} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300 resize-none" /></div>
          <div><label className="text-sm font-bold block mb-1 text-gray-700">Where do you see yourself in 5 years?</label><textarea name="five_year_vision" value={formData.five_year_vision} onChange={handleChange} rows={4} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300 resize-none" /></div>
          <div><label className="text-sm font-bold block mb-1 text-gray-700">Career Goals</label><textarea name="career_goals" value={formData.career_goals} onChange={handleChange} rows={4} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300 resize-none" /></div>
        </div>
      );
      case 8: return (
        <div className="space-y-6">
          <div className="p-5 border border-blue-100 bg-blue-50/50 rounded-xl space-y-4">
            <h4 className="font-bold text-blue-900">Recommender 1</h4>
            <div className="grid grid-cols-2 gap-4">
              <div><input placeholder="Name" name="recommender_1_name" value={formData.recommender_1_name} onChange={handleChange} className="w-full p-3 border rounded-lg border-gray-300 text-black focus:ring-2 focus:ring-blue-500" /></div>
              <div><input placeholder="Relationship" name="recommender_1_relationship" value={formData.recommender_1_relationship} onChange={handleChange} className="w-full p-3 border rounded-lg border-gray-300 text-black focus:ring-2 focus:ring-blue-500" /></div>
              <div><input placeholder="Phone" name="recommender_1_phone" value={formData.recommender_1_phone} onChange={handleChange} className="w-full p-3 border rounded-lg border-gray-300 text-black focus:ring-2 focus:ring-blue-500" /></div>
              <div><input placeholder="Email" type="email" name="recommender_1_email" value={formData.recommender_1_email} onChange={handleChange} className="w-full p-3 border rounded-lg border-gray-300 text-black focus:ring-2 focus:ring-blue-500" /></div>
            </div>
          </div>
          <div className="p-5 border border-gray-200 bg-gray-50 rounded-xl space-y-4">
            <h4 className="font-bold text-gray-700">Recommender 2 (Optional)</h4>
            <div className="grid grid-cols-2 gap-4">
              <div><input placeholder="Name" name="recommender_2_name" value={formData.recommender_2_name} onChange={handleChange} className="w-full p-3 border rounded-lg border-gray-300 text-black focus:ring-2 focus:ring-blue-500" /></div>
              <div><input placeholder="Relationship" name="recommender_2_relationship" value={formData.recommender_2_relationship} onChange={handleChange} className="w-full p-3 border rounded-lg border-gray-300 text-black focus:ring-2 focus:ring-blue-500" /></div>
              <div><input placeholder="Phone" name="recommender_2_phone" value={formData.recommender_2_phone} onChange={handleChange} className="w-full p-3 border rounded-lg border-gray-300 text-black focus:ring-2 focus:ring-blue-500" /></div>
              <div><input placeholder="Email" type="email" name="recommender_2_email" value={formData.recommender_2_email} onChange={handleChange} className="w-full p-3 border rounded-lg border-gray-300 text-black focus:ring-2 focus:ring-blue-500" /></div>
            </div>
          </div>
        </div>
      );
      case 9: return (
        <div className="space-y-4">
          <p className="text-gray-600 mb-4">Upload a short video introducing yourself and explaining why you want to join XGEN Academy.</p>
          <VideoUploadField onUploadSuccess={handleVideoUpload} />
        </div>
      );
      case 10: return (
        <div className="space-y-4">
          <div><label className="text-sm font-bold block mb-1 text-gray-700">Facebook URL</label><input type="url" name="facebook_url" value={formData.facebook_url} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300" /></div>
          <div><label className="text-sm font-bold block mb-1 text-gray-700">Instagram URL</label><input type="url" name="instagram_url" value={formData.instagram_url} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300" /></div>
          <div><label className="text-sm font-bold block mb-1 text-gray-700">Twitter URL</label><input type="url" name="twitter_url" value={formData.twitter_url} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300" /></div>
          <div><label className="text-sm font-bold block mb-1 text-gray-700">TikTok URL</label><input type="url" name="tiktok_url" value={formData.tiktok_url} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300" /></div>
          <div><label className="text-sm font-bold block mb-1 text-gray-700">Snapchat Username</label><input name="snapchat_url" value={formData.snapchat_url} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black border-gray-300" /></div>
        </div>
      );
      default: return null;
    }
  };

  if (isSuccess) {
    const referenceId = submittedData?.id || 'PENDING';
    
    return (
      <div id="form-container" className="max-w-3xl mx-auto p-8 bg-white rounded-2xl shadow-xl text-center border border-green-100">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Application Submitted!</h2>
        <p className="text-lg text-gray-600 mb-6">Thank you for applying to XGEN Academy. We have received your application and will review it shortly. A confirmation email is on its way.</p>
        
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-8 max-w-md mx-auto">
          <p className="text-sm text-gray-500 font-medium mb-2 uppercase tracking-wide">Your Application Reference ID</p>
          <div className="flex items-center justify-center gap-3">
            <span className="text-2xl font-mono font-bold text-gray-900 select-all">{referenceId}</span>
            <Button variant="ghost" size="icon" onClick={() => copyToClipboard(referenceId)} className="text-gray-500 hover:text-blue-600">
              <Copy className="w-5 h-5" />
            </Button>
          </div>
          <p className="text-xs text-gray-400 mt-3">Please save this ID to check your application status later.</p>
        </div>

        <Button onClick={resetForm} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg shadow-md">
          Submit Another Application
        </Button>
      </div>
    );
  }

  return (
    <div id="form-container" className="max-w-4xl mx-auto p-4 sm:p-8 bg-white rounded-2xl shadow-xl border border-gray-100">
      {isEmployer && employerData && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 p-5 bg-gradient-to-r from-purple-50 to-white border border-purple-200 rounded-xl shadow-sm"
        >
          <div className="flex items-start gap-3">
            <div className="bg-purple-100 p-2 rounded-lg">
              <Building2 className="w-5 h-5 text-purple-700" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-purple-900">Employer Application Context Active</h3>
              <p className="text-sm text-purple-800 mt-1">
                You are submitting an application for an employee under <span className="font-semibold">{employerData.business_name}</span>. Please complete the following candidate information for them.
              </p>
            </div>
          </div>
        </motion.div>
      )}

      <div className="mb-8 overflow-x-auto pb-4 hide-scrollbar">
        <div className="flex items-center min-w-max px-2">
          {STEPS.map((step, index) => (
            <React.Fragment key={step.id}>
              <div className={`flex flex-col items-center ${currentStep === step.id ? 'opacity-100' : 'opacity-60 hover:opacity-100 transition-opacity'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm mb-2 transition-all duration-300 ${
                  currentStep > step.id ? 'bg-green-500 text-white shadow-md' :
                  currentStep === step.id ? (isEmployer ? 'bg-purple-600 text-white shadow-lg ring-4 ring-purple-100' : 'bg-blue-600 text-white shadow-lg ring-4 ring-blue-100') : 
                  'bg-gray-100 text-gray-500 border border-gray-200'
                }`}>
                  {currentStep > step.id ? <CheckCircle2 className="w-5 h-5" /> : step.id}
                </div>
                <span className={`text-xs font-semibold w-20 text-center ${currentStep === step.id ? 'text-gray-900' : 'text-gray-500'}`}>
                  {step.title}
                </span>
              </div>
              {index < STEPS.length - 1 && (
                <div className={`w-8 sm:w-16 h-1 mx-2 rounded-full transition-colors duration-300 ${
                  currentStep > step.id ? (isEmployer ? 'bg-purple-400' : 'bg-blue-400') : 'bg-gray-100'
                }`} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{STEPS[currentStep - 1].title}</h3>
        <p className="text-gray-500 text-sm">Step {currentStep} of {STEPS.length}</p>
      </div>

      <form onSubmit={(e) => e.preventDefault()}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="min-h-[300px]"
          >
            {renderStepContent()}
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-between mt-10 pt-6 border-t border-gray-100">
          <Button 
            type="button" 
            variant="outline" 
            onClick={currentStep === 1 && onBack ? onBack : handlePrev} 
            disabled={currentStep === 1 && !onBack} 
            className="gap-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100"
          >
            <ChevronLeft size={16} /> {currentStep === 1 && onBack ? 'Back to Employer Info' : 'Previous'}
          </Button>
          
          {currentStep < STEPS.length ? (
            <Button 
              type="button" 
              onClick={handleNext} 
              className={`gap-2 text-white shadow-md ${isEmployer ? 'bg-purple-600 hover:bg-purple-700' : 'bg-blue-600 hover:bg-blue-700'}`}
            >
              Next <ChevronRight size={16} />
            </Button>
          ) : (
            <Button 
              type="button" 
              onClick={handleSubmit} 
              disabled={isSubmitting} 
              className="gap-2 bg-green-600 hover:bg-green-700 text-white shadow-md font-semibold px-6"
            >
              {isSubmitting ? 'Submitting...' : <><Save size={16} /> Submit Application</>}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
};

export default StudentApplicationForm;