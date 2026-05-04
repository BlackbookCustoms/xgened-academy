import React from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ProgramOverview from '@/components/ProgramOverview';
import AiVrBayRh from '@/components/AiVrBayRh';
import ContactForm from '@/components/ContactForm';
import TrainingCarousel from '@/components/TrainingCarousel';
import Footer from '@/components/Footer';

const HomePage = () => {
  return (
    <div className="bg-white">
      <Header />
      <HeroSection />
      <ProgramOverview />
      <AiVrBayRh />
      
      {/* XG Hub Link Section */}
      <section className="w-full bg-white py-16 md:py-24 flex justify-center items-center px-4 sm:px-6 lg:px-8">
        <motion.a
          href="https://hub.xgened.email"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="group relative inline-flex flex-col items-center justify-center p-4 transition-all duration-300"
          aria-label="Access XG Hub"
        >
          <div className="relative z-10 flex flex-col items-center gap-6 md:gap-8">
            <img 
              src="https://i.imgur.com/6PSyHjk.png" 
              alt="XG Hub Logo" 
              className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 object-contain drop-shadow-md group-hover:drop-shadow-xl transition-all duration-300"
            />
            <span className="text-sm sm:text-base md:text-lg font-bold text-gray-500 group-hover:text-blue-600 tracking-[0.2em] uppercase transition-colors duration-300">
              Access XG Hub
            </span>
          </div>
        </motion.a>
      </section>

      <TrainingCarousel />
      <ContactForm />
      <Footer />
    </div>
  );
};

export default HomePage;