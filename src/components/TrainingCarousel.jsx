import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const TrainingCarousel = () => {
  const images = [
    {
      url: 'https://imgur.com/oxmc4hF.jpg',
      alt: 'XGEN Academy training facility view 1'
    },
    {
      url: 'https://imgur.com/9aevKQe.jpg',
      alt: 'XGEN Academy training facility view 2'
    },
    {
      url: 'https://imgur.com/vmIm5pq.jpg',
      alt: 'XGEN Academy training facility view 3'
    },
    {
      url: 'https://imgur.com/BhIiQIy.jpg',
      alt: 'XGEN Academy training facility view 4'
    },
    {
      url: 'https://imgur.com/f38TvNR.jpg',
      alt: 'XGEN Academy training facility view 5'
    },
    {
      url: 'https://imgur.com/nonPsGn.jpg',
      alt: 'XGEN Academy training facility view 6'
    },
    {
      url: 'https://imgur.com/4JUxRei.jpg',
      alt: 'XGEN Academy training facility view 7'
    },
    {
      url: 'https://imgur.com/XIlM00k.jpg',
      alt: 'XGEN Academy training facility view 8'
    },
    {
      url: 'https://imgur.com/fmxjopB.jpg',
      alt: 'XGEN Academy training facility view 9'
    },
    {
      url: 'https://imgur.com/vnG8x6O.jpg',
      alt: 'XGEN Academy training facility view 10'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Task 1: Doubled interval from 5000ms to 10000ms
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 10000);

    return () => clearInterval(timer);
  }, [images.length]);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-black mb-6">
            Our <span className="text-blue-600">Facilities</span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            Experience world-class training environments equipped with cutting-edge technology
          </p>
        </motion.div>

        <div className="relative max-w-6xl mx-auto">
          {/* Carousel Container */}
          <div className="relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[700px] rounded-2xl overflow-hidden shadow-2xl bg-gray-100">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                // Task 1: Doubled transition duration from 0.5s to 1.0s
                transition={{ duration: 1.0, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full"
              >
                <img
                  src={images[currentIndex].url}
                  alt={images[currentIndex].alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-blue-600 text-black hover:text-white p-3 sm:p-4 rounded-full transition-all shadow-lg hover:scale-110 z-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Previous image"
            >
              <ChevronLeft size={28} />
            </button>

            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-blue-600 text-black hover:text-white p-3 sm:p-4 rounded-full transition-all shadow-lg hover:scale-110 z-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Next image"
            >
              <ChevronRight size={28} />
            </button>

            {/* Image Counter */}
            <div className="absolute bottom-6 right-6 z-10">
              <div className="bg-black/70 backdrop-blur-sm text-white px-4 py-2 rounded-full font-medium text-sm tracking-wide shadow-lg border border-white/20">
                {currentIndex + 1} / {images.length}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrainingCarousel;