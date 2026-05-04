import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ChevronDown, Facebook, Instagram } from 'lucide-react';
import { Link } from 'react-scroll';
import { useSiteContent } from '@/hooks/useSiteContent';

const HeroSection = () => {
  const { get } = useSiteContent();
  const heroTitle    = get('homepage_hero_title',    'innovation starts here.');
  const heroSubtitle = get('homepage_hero_subtitle', 'Master the skills, lead the future.');
  const seoTitle     = `${heroTitle.replace(/\.$/, '')} — ${heroSubtitle.replace(/\.$/, '')}`;
  return (
    <>
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={`${heroTitle} ${heroSubtitle} XGEN Academy provides comprehensive technical training and professional development.`} />
      </Helmet>

      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 md:pt-32">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1596986952526-3be237187071" 
            alt="XGEN Academy technical training environment" 
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/70 to-blue-950/80" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pb-16 mt-8 md:mt-12">
          <motion.div 
            initial={{ opacity: 0, y: 40 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 0.1 }} 
            className="py-4 md:py-8 flex flex-col items-center"
          >
            <img 
              src="https://horizons-cdn.hostinger.com/602d15e0-cb37-4edd-8704-8301471c23c7/xgen22222-OQvPs.png" 
              alt="XGEN Academy Logo" 
              className="h-20 sm:h-28 md:h-36 lg:h-48 w-auto object-contain drop-shadow-2xl brightness-110 mb-8 md:mb-12" 
            />
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold text-white mb-8 md:mb-12 leading-tight md:leading-[1.08] tracking-tight text-balance font-['Manrope',sans-serif] drop-shadow-xl capitalize">
              {heroTitle} <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-blue-200 to-cyan-200 block mt-2 sm:mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
                {heroSubtitle}
              </span>
            </h1>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 0.5 }} 
            className="flex items-center justify-center gap-10 md:gap-16 mt-4 md:mt-8"
          >
            {/* Facebook Icon - Standard Size */}
            <a 
              href="https://www.facebook.com/p/XGen-Academy-61575094842200/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-white/60 hover:text-blue-500 transition-all duration-300 hover:scale-110 flex items-center justify-center" 
              aria-label="Visit XGen Academy Facebook page"
            >
              <Facebook className="w-8 h-8 md:w-10 md:h-10" strokeWidth={1.5} />
            </a>

            {/* XGEN Hub Logo - Clean, Minimal Focal Point */}
            <a
              href="/hub"
              className="text-white transition-all duration-300 hover:scale-110 flex items-center justify-center"
              aria-label="Visit XGEN Hub"
            >
              <img 
                src="https://imgur.com/lvvjeTp.png" 
                alt="XGEN Hub Logo" 
                className="w-20 h-20 md:w-32 md:h-32 object-contain"
              />
            </a>

            {/* Instagram Icon - Standard Size */}
            <a 
              href="https://www.instagram.com/xgenacademy/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-white/60 hover:text-pink-500 transition-all duration-300 hover:scale-110 flex items-center justify-center" 
              aria-label="Visit XGen Academy Instagram page"
            >
              <Instagram className="w-8 h-8 md:w-10 md:h-10" strokeWidth={1.5} />
            </a>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ duration: 1, delay: 1.2 }} 
          className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <Link to="programs" smooth={true} duration={500} offset={-112} className="cursor-pointer">
            <motion.div 
              animate={{ y: [0, 15, 0] }} 
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} 
              className="text-white/50 hover:text-white transition-colors p-3 md:p-4 rounded-full bg-black/20 backdrop-blur-sm border border-white/10 hover:bg-white/10"
            >
              <ChevronDown className="w-8 h-8 md:w-10 md:h-10" />
            </motion.div>
          </Link>
        </motion.div>
      </section>
    </>
  );
};

export default HeroSection;