import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import ApplicationFlow from '@/components/ApplicationFlow';
import Footer from '@/components/Footer';

const ApplyPage = () => {
  return (
    <>
      <Helmet>
        <title>Student Application - XGEN Academy</title>
        <meta name="description" content="Apply to XGEN Academy. Complete our comprehensive student application process." />
      </Helmet>
      
      <div className="bg-gray-50 min-h-screen flex flex-col">
        <Header />
        
        {/* Page Header */}
        <section className="pt-32 pb-16 bg-gradient-to-br from-[#001F3F] to-blue-900 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              XGEN Academy Application
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
              Begin your journey to becoming a technical leader. Please provide accurate information to help us evaluate your candidacy.
            </p>
          </div>
        </section>

        {/* Form Section */}
        <main className="flex-1 py-16 px-4 sm:px-6 lg:px-8 -mt-8 z-20">
          <ApplicationFlow />
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default ApplyPage;