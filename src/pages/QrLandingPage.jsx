import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import { useSiteContent } from '@/hooks/useSiteContent';

const HERO_POSTER_URL = 'https://images.unsplash.com/photo-1596986952526-3be237187071?w=1920&q=80';

const QrLandingPage = () => {
  const { get } = useSiteContent();
  const heroTitle = get('qr_hero_title', 'Your Future Starts Here');
  const heroVideoUrl = get('qr_video_url', '');
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Helmet>
        <title>XGEN Academy — Your Future Starts Here</title>
        <meta name="description" content="Scanned a QR code? You're in the right place. Apply to XGEN Academy or get in touch." />
      </Helmet>

      <Header />

      <section className="relative w-full h-screen overflow-hidden flex items-center justify-center">
        {heroVideoUrl ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={HERO_POSTER_URL}
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={heroVideoUrl} type="video/mp4" />
          </video>
        ) : (
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${HERO_POSTER_URL})` }}
          />
        )}

        <div className="absolute inset-0 bg-black/55" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-6 max-w-4xl"
        >
          <p className="uppercase tracking-[0.3em] text-blue-300 text-sm md:text-base mb-4 font-semibold">
            XGEN Academy
          </p>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            {heroTitle}
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-12 leading-relaxed">
            Sixteen weeks. ASE-aligned curriculum. Real bay training.
            Apply now and start a career you'll be proud of.
          </p>
          <Link to="/apply">
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white text-lg md:text-xl px-10 md:px-12 py-7 md:py-8 rounded-full shadow-2xl"
            >
              Apply Now <ArrowRight className="ml-3 w-5 h-5" />
            </Button>
          </Link>
        </motion.div>
      </section>

      <ContactForm />

      <Footer />
    </div>
  );
};

export default QrLandingPage;
