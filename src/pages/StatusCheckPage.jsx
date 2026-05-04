import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ClipboardCheck, Clock, CheckCircle2, XCircle, AlertCircle, ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { supabase } from '@/lib/customSupabaseClient';
import { Button } from '@/components/ui/button';

const StatusCheckPage = () => {
  const [email, setEmail] = useState('');
  const [appId, setAppId] = useState('');
  const [statusData, setStatusData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleLookup = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setStatusData(null);

    try {
      const { data, error: fetchError } = await supabase
        .from('applications')
        .select('first_name, last_name, status, created_at, application_type')
        .eq('email', email.trim().toLowerCase())
        .eq('id', appId.trim())
        .single();

      if (fetchError) throw new Error('Application not found. Please check your details and try again.');
      setStatusData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusDisplay = (status) => {
    switch (status?.toLowerCase()) {
      case 'accepted':
        return { 
          icon: <CheckCircle2 className="w-12 h-12 text-green-500" />, 
          label: 'Accepted', 
          description: 'Congratulations! Your application has been approved. Check your email for next steps.',
          color: 'text-green-700 bg-green-50 border-green-200'
        };
      case 'rejected':
        return { 
          icon: <XCircle className="w-12 h-12 text-red-500" />, 
          label: 'Not Accepted', 
          description: 'Thank you for your interest. Unfortunately, we are unable to move forward with your application at this time.',
          color: 'text-red-700 bg-red-50 border-red-200'
        };
      case 'reviewing':
        return { 
          icon: <Clock className="w-12 h-12 text-blue-500" />, 
          label: 'Under Review', 
          description: 'Our admissions team is currently evaluating your materials. We appreciate your patience.',
          color: 'text-blue-700 bg-blue-50 border-blue-200'
        };
      default:
        return { 
          icon: <AlertCircle className="w-12 h-12 text-yellow-500" />, 
          label: 'Pending', 
          description: 'We have received your application and it is in the queue for initial screening.',
          color: 'text-yellow-700 bg-yellow-50 border-yellow-200'
        };
    }
  };

  const statusInfo = getStatusDisplay(statusData?.status);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Helmet>
        <title>Check Application Status - XGEN Academy</title>
      </Helmet>
      <Header />

      <main className="flex-grow pt-32 pb-16 px-4">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
              <ClipboardCheck className="text-blue-600 w-8 h-8" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Track Application</h1>
            <p className="text-gray-600 mt-2">Enter your details to see your current status</p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100"
          >
            <form onSubmit={handleLookup} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="The email used in your application"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-gray-900"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Application ID</label>
                <input
                  type="text"
                  required
                  value={appId}
                  onChange={(e) => setAppId(e.target.value)}
                  placeholder="e.g. 550e8400-e29b-..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-gray-900"
                />
                <p className="text-xs text-gray-400 mt-2">This was sent to your email after submission</p>
              </div>

              <Button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-lg rounded-xl transition-all"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Searching...
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-2">
                    Check Status <ArrowRight size={18} />
                  </div>
                )}
              </Button>
            </form>

            <AnimatePresence mode="wait">
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3 text-red-700 text-sm"
                >
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p>{error}</p>
                </motion.div>
              )}

              {statusData && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`mt-8 p-6 rounded-2xl border ${statusInfo.color} text-center`}
                >
                  <div className="flex justify-center mb-4">
                    {statusInfo.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-1">
                    {statusData.first_name} {statusData.last_name}
                  </h3>
                  <p className="text-sm opacity-80 mb-4 uppercase tracking-widest font-semibold">
                    {statusData.application_type} Application
                  </p>
                  <div className="h-px bg-current opacity-10 mb-4" />
                  <div className="text-2xl font-black mb-2 uppercase">
                    {statusInfo.label}
                  </div>
                  <p className="text-sm leading-relaxed">
                    {statusInfo.description}
                  </p>
                  <p className="mt-4 text-xs opacity-60">
                    Submitted on {new Date(statusData.created_at).toLocaleDateString()}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default StatusCheckPage;