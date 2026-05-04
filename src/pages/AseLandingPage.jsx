import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Wrench, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const AseLandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Helmet>
        <title>ASE Module — XGEN Academy</title>
        <meta name="description" content="ASE-aligned training module from XGEN Academy. Coming soon." />
      </Helmet>

      <Header />

      <main className="flex-1 flex items-center justify-center px-6 py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-8">
            <Wrench className="w-10 h-10 text-blue-600" />
          </div>
          <p className="uppercase tracking-[0.3em] text-blue-600 text-sm font-semibold mb-4">
            Coming Soon
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            ASE Module
          </h1>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed">
            We're building out a dedicated ASE-aligned training module.
            In the meantime, get the full XGEN Academy experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/apply">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 rounded-full text-lg">
                Apply to XGEN <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/">
              <Button variant="outline" size="lg" className="px-8 py-6 rounded-full text-lg">
                Back to Home
              </Button>
            </Link>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default AseLandingPage;
