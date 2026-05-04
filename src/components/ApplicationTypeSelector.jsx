import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, ChevronRight } from 'lucide-react';

const ApplicationTypeSelector = ({ onSelect }) => {
  const options = [
    {
      type: 'student',
      icon: GraduationCap,
      title: 'Apply as a Prospective Student',
      description: 'Apply to attend XGEN Academy for yourself to develop technical and leadership skills.',
      gradient: 'from-blue-500 to-blue-600',
      hoverGradient: 'hover:from-blue-600 hover:to-blue-700'
    },
    {
      type: 'employer',
      icon: Briefcase,
      title: 'Apply as an Employer',
      description: "Enroll your employee in XGEN Academy's morning program while they continue working for your business.",
      gradient: 'from-purple-500 to-purple-600',
      hoverGradient: 'hover:from-purple-600 hover:to-purple-700'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-8">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Choose Your Application Path
        </h2>
        <p className="text-lg text-gray-600">
          Select the option that best describes how you are applying to XGEN Academy
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {options.map((option, index) => {
          const Icon = option.icon;
          return (
            <motion.button
              key={option.type}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onSelect(option.type)}
              className="relative group bg-white rounded-2xl shadow-lg border-2 border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-300 overflow-hidden text-left p-8 w-full"
              whileHover={{ scale: 1.02, y: -5 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${option.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              
              <div className="relative z-10">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${option.gradient} flex items-center justify-center mb-6 group-hover:bg-white transition-all duration-300 shadow-md`}>
                  <Icon className="w-8 h-8 text-white group-hover:text-blue-600 transition-colors duration-300" />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-white transition-colors duration-300">
                  {option.title}
                </h3>

                <p className="text-gray-600 leading-relaxed mb-6 group-hover:text-white/90 transition-colors duration-300 min-h-[4rem]">
                  {option.description}
                </p>

                <div className="flex items-center text-blue-600 font-semibold group-hover:text-white transition-colors duration-300 mt-auto">
                  <span className="mr-2">Select Path</span>
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default ApplicationTypeSelector;