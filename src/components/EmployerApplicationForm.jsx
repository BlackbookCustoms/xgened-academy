import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, User, MapPin, Phone, FileText, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';

const EmployerApplicationForm = ({ onSubmit, onBack }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    owner_name: '',
    business_name: '',
    business_address: '',
    phone_number: '',
    reason_for_enrollment: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^[\d\s\-\(\)]+$/;
    return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.owner_name || !formData.business_name || !formData.business_address || !formData.phone_number || !formData.reason_for_enrollment) {
      toast({
        variant: 'destructive',
        title: 'Missing Required Fields',
        description: 'Please fill out all required fields.'
      });
      return;
    }

    if (!validatePhone(formData.phone_number)) {
      toast({
        variant: 'destructive',
        title: 'Invalid Phone Number',
        description: 'Please enter a valid phone number with at least 10 digits.'
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500)); // Simulate processing
      onSubmit(formData);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to process employer information.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4 sm:p-8 bg-white rounded-2xl shadow-xl border border-gray-100">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Business Information</h2>
              <p className="text-sm text-gray-500">Tell us about your business and employee enrollment</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label htmlFor="owner_name" className="flex items-center gap-2 text-sm font-bold mb-2">
              <User size={16} className="text-purple-600" />
              Owner/Operator Name *
            </Label>
            <input
              id="owner_name"
              name="owner_name"
              type="text"
              required
              value={formData.owner_name}
              onChange={handleChange}
              placeholder="John Smith"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-black transition-all"
            />
          </div>

          <div>
            <Label htmlFor="business_name" className="flex items-center gap-2 text-sm font-bold mb-2">
              <Building2 size={16} className="text-purple-600" />
              Business Name *
            </Label>
            <input
              id="business_name"
              name="business_name"
              type="text"
              required
              value={formData.business_name}
              onChange={handleChange}
              placeholder="Smith & Associates Inc."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-black transition-all"
            />
          </div>

          <div>
            <Label htmlFor="business_address" className="flex items-center gap-2 text-sm font-bold mb-2">
              <MapPin size={16} className="text-purple-600" />
              Business Address *
            </Label>
            <input
              id="business_address"
              name="business_address"
              type="text"
              required
              value={formData.business_address}
              onChange={handleChange}
              placeholder="123 Main Street, City, State 12345"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-black transition-all"
            />
          </div>

          <div>
            <Label htmlFor="phone_number" className="flex items-center gap-2 text-sm font-bold mb-2">
              <Phone size={16} className="text-purple-600" />
              Phone Number *
            </Label>
            <input
              id="phone_number"
              name="phone_number"
              type="tel"
              required
              value={formData.phone_number}
              onChange={handleChange}
              placeholder="(555) 123-4567"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-black transition-all"
            />
          </div>

          <div>
            <Label htmlFor="reason_for_enrollment" className="flex items-center gap-2 text-sm font-bold mb-2">
              <FileText size={16} className="text-purple-600" />
              Reason for Enrolling Employee *
            </Label>
            <textarea
              id="reason_for_enrollment"
              name="reason_for_enrollment"
              required
              value={formData.reason_for_enrollment}
              onChange={handleChange}
              rows={6}
              placeholder="Please explain why you're enrolling your employee in XGEN Academy and what skills you hope they'll develop..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-black transition-all resize-none"
            />
            <p className="text-xs text-gray-500 mt-1">Minimum 50 characters recommended</p>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-gray-100">
            <Button
              type="button"
              variant="outline"
              onClick={onBack}
              className="gap-2"
            >
              Back
            </Button>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="gap-2 bg-purple-600 hover:bg-purple-700 text-white"
            >
              {isSubmitting ? (
                'Processing...'
              ) : (
                <>
                  Continue to Employee Application
                  <ChevronRight size={16} />
                </>
              )}
            </Button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default EmployerApplicationForm;