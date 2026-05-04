import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Phone, User, FileText, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const ApplicationForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    background: '',
    motivation: '',
    availability: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s\-()]+$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    
    if (!formData.background.trim()) {
      newErrors.background = 'Background information is required';
    }
    
    if (!formData.motivation.trim()) {
      newErrors.motivation = 'Motivation statement is required';
    }
    
    if (!formData.availability) {
      newErrors.availability = 'Please select your availability';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast({
        variant: 'destructive',
        title: 'Validation Error',
        description: 'Please fill in all required fields correctly.',
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      toast({
        title: 'Application Submitted Successfully! 🎉',
        description: 'Thank you for applying to XGEN Academy. Our admissions team will review your application and contact you soon.',
      });
      
      setFormData({
        name: '',
        email: '',
        phone: '',
        background: '',
        motivation: '',
        availability: ''
      });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section id="apply" className="bg-gray-50 py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-black mb-6">
            Apply <span className="text-blue-600">Now</span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Take the first step towards building your future with XGEN Academy
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border-2 border-blue-600 p-8 shadow-xl"
        >
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="flex items-center gap-2 text-sm font-bold text-black mb-2">
                <User size={18} className="text-blue-600" />
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-white border-2 ${errors.name ? 'border-red-500' : 'border-blue-600'} rounded-xl text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all`}
                placeholder="John Doe"
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-bold text-black mb-2">
                <Mail size={18} className="text-blue-600" />
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-white border-2 ${errors.email ? 'border-red-500' : 'border-blue-600'} rounded-xl text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all`}
                placeholder="john@example.com"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>
          </div>

          <div className="mb-6">
            <label className="flex items-center gap-2 text-sm font-bold text-black mb-2">
              <Phone size={18} className="text-blue-600" />
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={`w-full px-4 py-3 bg-white border-2 ${errors.phone ? 'border-red-500' : 'border-blue-600'} rounded-xl text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all`}
              placeholder="+1 (555) 123-4567"
            />
            {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
          </div>

          <div className="mb-6">
            <label className="flex items-center gap-2 text-sm font-bold text-black mb-2">
              <FileText size={18} className="text-blue-600" />
              Background & Experience
            </label>
            <textarea
              name="background"
              value={formData.background}
              onChange={handleChange}
              rows={4}
              className={`w-full px-4 py-3 bg-white border-2 ${errors.background ? 'border-red-500' : 'border-blue-600'} rounded-xl text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all resize-none`}
              placeholder="Tell us about your educational background, work experience, and technical skills..."
            />
            {errors.background && <p className="text-red-500 text-sm mt-1">{errors.background}</p>}
          </div>

          <div className="mb-6">
            <label className="flex items-center gap-2 text-sm font-bold text-black mb-2">
              <FileText size={18} className="text-blue-600" />
              Motivation Statement
            </label>
            <textarea
              name="motivation"
              value={formData.motivation}
              onChange={handleChange}
              rows={5}
              className={`w-full px-4 py-3 bg-white border-2 ${errors.motivation ? 'border-red-500' : 'border-blue-600'} rounded-xl text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all resize-none`}
              placeholder="Why do you want to join XGEN Academy? What are your career goals?"
            />
            {errors.motivation && <p className="text-red-500 text-sm mt-1">{errors.motivation}</p>}
          </div>

          <div className="mb-6">
            <label className="flex items-center gap-2 text-sm font-bold text-black mb-2">
              <Calendar size={18} className="text-blue-600" />
              Availability
            </label>
            <select
              name="availability"
              value={formData.availability}
              onChange={handleChange}
              className={`w-full px-4 py-3 bg-white border-2 ${errors.availability ? 'border-red-500' : 'border-blue-600'} rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all`}
            >
              <option value="">Select your availability</option>
              <option value="immediate">Immediate (Within 2 weeks)</option>
              <option value="1month">Within 1 month</option>
              <option value="2months">Within 2 months</option>
              <option value="3months">Within 3 months</option>
              <option value="flexible">Flexible</option>
            </select>
            {errors.availability && <p className="text-red-500 text-sm mt-1">{errors.availability}</p>}
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg py-6 rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Submitting...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <Send size={20} />
                Submit Application
              </span>
            )}
          </Button>
        </motion.form>
      </div>
    </section>
  );
};

export default ApplicationForm;