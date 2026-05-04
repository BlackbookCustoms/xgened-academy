import React, { useState } from 'react';
import { X, User, Mail, Phone, Calendar, MessageSquare, Trash2, AlertCircle, Reply } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from '@/components/ui/use-toast';

const Field = ({ icon: Icon, label, value }) => (
  <div className="mb-4">
    <div className="flex items-center gap-2 text-sm font-semibold text-gray-500 mb-1">
      <Icon size={16} className="text-blue-600" />
      {label}
    </div>
    <p className="text-gray-900 whitespace-pre-wrap bg-gray-50 p-3 rounded-lg border border-gray-100">
      {value || 'N/A'}
    </p>
  </div>
);

const ContactSubmissionDetailModal = ({ submission, onClose, onRefresh }) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const { toast } = useToast();

  if (!submission) return null;

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this contact submission? This action cannot be undone.')) {
      return;
    }

    setIsDeleting(true);
    try {
      const { error } = await supabase
        .from('contact_submissions')
        .delete()
        .eq('id', submission.id);

      if (error) throw error;

      toast({
        title: 'Submission Deleted',
        description: 'The contact submission has been permanently removed.',
      });
      onRefresh();
      onClose();
    } catch (error) {
      console.error('Error deleting submission:', error);
      toast({
        variant: 'destructive',
        title: 'Delete Failed',
        description: error.message || 'Could not delete the submission.',
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b bg-gray-50">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Contact Submission</h2>
            <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
              <Calendar size={14} />
              {new Date(submission.created_at).toLocaleString()}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
              <X className="h-5 w-5 text-gray-500" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 bg-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
            <Field icon={User} label="Name" value={submission.name} />
            <Field icon={Mail} label="Email Address" value={submission.email} />
            <Field icon={Phone} label="Phone Number" value={submission.phone} />
          </div>
          
          <Field icon={MessageSquare} label="Message" value={submission.message} />
        </div>

        {/* Footer */}
        <div className="p-6 border-t bg-gray-50 flex flex-wrap justify-between items-center gap-3">
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={isDeleting}
            className="gap-2"
          >
            {isDeleting ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Trash2 size={16} />
            )}
            Delete Submission
          </Button>
          <div className="flex gap-2">
            <a
              href={`mailto:${submission.email}?subject=${encodeURIComponent('Re: Your message to XGEN Academy')}&body=${encodeURIComponent(`Hi ${submission.name || ''},\n\n\n\n\n— XGEN Academy\n\n--- On ${new Date(submission.created_at).toLocaleString()} you wrote ---\n${submission.message}`)}`}
            >
              <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
                <Reply size={16} /> Reply by email
              </Button>
            </a>
            <Button variant="outline" onClick={onClose}>Close</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSubmissionDetailModal;