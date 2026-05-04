import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, User, MapPin, Phone, FileText, ChevronRight, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';

const EmployerInfoForm = ({ onSubmit, onBack }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    owner_name: '',
    business_name: '',
    business_address: '',
    phone_number: '',
    reason_for_enrollment: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.owner_name.trim()) newErrors.owner_name = 'Owner/Operator name is required';
    if (!formData.business_name.trim()) newErrors.business_name = 'Business name is required';
    if (!formData.business_address.trim()) newErrors.business_address = 'Business address is required';
    
    if (!formData.phone_number.trim()) {
      newErrors.phone_number = 'Phone number is required';
    } else {
      const phoneRegex = /^[\d\s\-\(\)]+$/;
      if (!phoneRegex.test(formData.phone_number) || formData.phone_number.replace(/\D/g, '').length < 10) {
        newErrors.phone_number = 'Please enter a valid 10-digit phone number';
      }
    }

    if (!formData.reason_for_enrollment.trim()) {
      newErrors.reason_for_enrollment = 'Reason for enrollment is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    } else {
      toast({
        variant: 'destructive',
        title: 'Validation Error',
        description: 'Please correct the highlighted errors before proceeding.'
      });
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
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center shadow-lg">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Employer Information</h2>
              <p className="text-sm text-gray-500">Provide your business details before adding your employee's information.</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label htmlFor="owner_name" className="flex items-center gap-2 text-sm font-bold mb-2 text-gray-700">
              <User size={16} className="text-purple-600" />
              Owner/Operator Name *
            </Label>
            <input
              id="owner_name"
              name="owner_name"
              type="text"
              value={formData.owner_name}
              onChange={handleChange}
              placeholder="E.g. Jane Doe"
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-black transition-all ${errors.owner_name ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.owner_name && <p className="text-red-500 text-xs mt-1">{errors.owner_name}</p>}
          </div>

          <div>
            <Label htmlFor="business_name" className="flex items-center gap-2 text-sm font-bold mb-2 text-gray-700">
              <Building2 size={16} className="text-purple-600" />
              Business Name *
            </Label>
            <input
              id="business_name"
              name="business_name"
              type="text"
              value={formData.business_name}
              onChange={handleChange}
              placeholder="E.g. Acme Corp"
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-black transition-all ${errors.business_name ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.business_name && <p className="text-red-500 text-xs mt-1">{errors.business_name}</p>}
          </div>

          <div>
            <Label htmlFor="business_address" className="flex items-center gap-2 text-sm font-bold mb-2 text-gray-700">
              <MapPin size={16} className="text-purple-600" />
              Business Address *
            </Label>
            <input
              id="business_address"
              name="business_address"
              type="text"
              value={formData.business_address}
              onChange={handleChange}
              placeholder="123 Commerce St, City, State, ZIP"
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-black transition-all ${errors.business_address ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.business_address && <p className="text-red-500 text-xs mt-1">{errors.business_address}</p>}
          </div>

          <div>
            <Label htmlFor="phone_number" className="flex items-center gap-2 text-sm font-bold mb-2 text-gray-700">
              <Phone size={16} className="text-purple-600" />
              Phone Number *
            </Label>
            <input
              id="phone_number"
              name="phone_number"
              type="tel"
              value={formData.phone_number}
              onChange={handleChange}
              placeholder="(555) 123-4567"
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-black transition-all ${errors.phone_number ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.phone_number && <p className="text-red-500 text-xs mt-1">{errors.phone_number}</p>}
          </div>

          <div>
            <Label htmlFor="reason_for_enrollment" className="flex items-center gap-2 text-sm font-bold mb-2 text-gray-700">
              <FileText size={16} className="text-purple-600" />
              Reason for Enrolling Employee *
            </Label>
            <textarea
              id="reason_for_enrollment"
              name="reason_for_enrollment"
              value={formData.reason_for_enrollment}
              onChange={handleChange}
              rows={5}
              placeholder="Why are you sponsoring this employee for XGEN Academy?"
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-black transition-all resize-none ${errors.reason_for_enrollment ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.reason_for_enrollment && <p className="text-red-500 text-xs mt-1">{errors.reason_for_enrollment}</p>}
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-gray-100">
            <Button
              type="button"
              variant="outline"
              onClick={onBack}
              className="gap-2"
            >
              <ChevronLeft size={16} />
              Back
            </Button>

            <Button
              type="submit"
              className="gap-2 bg-purple-600 hover:bg-purple-700 text-white"
            >
              Next: Candidate Application
              <ChevronRight size={16} />
            </Button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default EmployerInfoForm;