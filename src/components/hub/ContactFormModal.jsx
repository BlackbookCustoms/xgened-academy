import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import apiServerClient from '@/lib/apiServerClient.js';

const ContactFormModal = ({ isOpen, onClose, candidateName, currentUserEmail, currentUserName }) => {
  const [formData, setFormData] = useState({
    sender_name: currentUserName || '',
    sender_email: currentUserEmail || '',
    candidate_name: candidateName || '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await apiServerClient.fetch('/contact/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Failed to send inquiry');
      }

      toast({
        title: 'Inquiry Sent!',
        description: 'Your message has been sent to the XGEN team. They will contact you soon.',
      });

      setFormData({
        sender_name: currentUserName || '',
        sender_email: currentUserEmail || '',
        candidate_name: candidateName || '',
        message: ''
      });
      onClose();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to send inquiry. Please try again.',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Contact About Candidate</DialogTitle>
          <DialogDescription>
            Send an inquiry to the XGEN team about {candidateName}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="sender_name">Your Name</Label>
            <Input
              id="sender_name"
              value={formData.sender_name}
              onChange={(e) => setFormData({ ...formData, sender_name: e.target.value })}
              required
              className="text-gray-900"
            />
          </div>

          <div>
            <Label htmlFor="sender_email">Your Email</Label>
            <Input
              id="sender_email"
              type="email"
              value={formData.sender_email}
              onChange={(e) => setFormData({ ...formData, sender_email: e.target.value })}
              required
              className="text-gray-900"
            />
          </div>

          <div>
            <Label htmlFor="candidate_name">Candidate Name</Label>
            <Input
              id="candidate_name"
              value={formData.candidate_name}
              readOnly
              className="bg-gray-50 text-gray-900"
            />
          </div>

          <div>
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
              rows={5}
              placeholder="Tell us about your interest in this candidate..."
              className="text-gray-900"
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'Sending...' : 'Send Inquiry'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ContactFormModal;