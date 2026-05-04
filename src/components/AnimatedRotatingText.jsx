import React, { useState, useEffect } from 'react';

const words = ["THINK.", "ADAPT.", "LEAD.", "GROW."];

const AnimatedRotatingText = ({ variant = 'hero' }) => {
  const [index, setIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setIndex((prevIndex) => (prevIndex + 1) % words.length);
        setIsVisible(true);
      }, 1000);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const isHeader = variant === 'header';

  return (
    <div className={isHeader ? "flex items-center justify-start overflow-visible" : "h-20 md:h-32 flex items-center justify-center overflow-visible"}>
      <p className={isHeader 
        ? "text-lg md:text-2xl font-extrabold text-gray-900 flex items-center gap-2 md:gap-3 tracking-tight drop-shadow-sm" 
        : "text-4xl md:text-6xl lg:text-7xl font-bold text-white/95 flex items-center gap-4 md:gap-8 tracking-wide font-['Capacity',sans-serif] drop-shadow-md"}>
        Capacity to 
        <span 
          className={`text-transparent bg-clip-text transition-all duration-1000 inline-block text-left transform ${
            isHeader 
              ? 'bg-gradient-to-r from-blue-600 to-cyan-500 min-w-[90px] md:min-w-[120px]' 
              : 'bg-gradient-to-r from-blue-400 to-cyan-300 min-w-[200px] md:min-w-[320px]'
          } ${isVisible ? 'opacity-100 scale-105' : 'opacity-0 scale-95'}`}
        >
          {words[index]}
        </span>
      </p>
    </div>
  );
};

export default AnimatedRotatingText;