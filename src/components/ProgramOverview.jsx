import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Wrench, Zap, TrendingUp, Target, Cog } from 'lucide-react';

const ProgramOverview = () => {
  const foundationModules = [
    { icon: Wrench, title: 'Safety Systems', description: 'Comprehensive safety protocols and procedures' },
    { icon: Target, title: 'Tool Discipline', description: 'Precision tool usage and maintenance' },
    { icon: Zap, title: 'Electrical Systems', description: 'Core electrical theory and applications' },
    { icon: Cog, title: 'Torque & Physics', description: 'Mechanical principles and physics fundamentals' },
    { icon: TrendingUp, title: 'Wheels, Tires, Brakes', description: 'The Maintainance Modules' },
  ];

  const advancedModules = [
    { icon: Target, title: 'Foundations to Fluids', description: 'Motor Oil, Coolant, Transmission Fluid, and Gear Oil specifications' },
    { icon: Cog, title: 'System Integration', description: 'Multi-system coordination and optimization' },
    { icon: Zap, title: 'Emerging Technologies', description: 'Latest industry innovations and techniques' },
  ];

  return (
    <section id="programs" className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 flex flex-col items-center"
        >
          <img 
            src="https://imgur.com/w4Yi8fh.jpg" 
            alt="XGEN Academy Logo" 
            className="h-24 sm:h-32 md:h-40 w-auto object-contain mb-8 md:mb-10"
          />
          <h2 className="text-5xl md:text-6xl font-bold text-black mb-6">
            Our <span className="text-blue-600">Programs</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            A comprehensive, accelerated training framework designed around ASE standards to build technical excellence and professional leadership
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Foundation Phase */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl border-2 border-blue-600 p-8 shadow-xl hover:shadow-2xl transition-shadow"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xl">
                1
              </div>
              <h3 className="text-3xl font-bold text-black">Foundations in Automotive</h3>
            </div>
            
            <p className="text-blue-600 font-semibold text-lg mb-6">Setting the Standard while Building the Skills</p>
            
            <div className="space-y-4">
              {foundationModules.map((module, index) => (
                <motion.div
                  key={module.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl hover:bg-blue-50 transition-colors"
                >
                  <div className="bg-blue-100 text-blue-600 p-3 rounded-lg shrink-0">
                    <module.icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-black text-lg mb-1">{module.title}</h4>
                    <p className="text-gray-600 text-sm">{module.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Advanced Framework */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl border-2 border-blue-600 p-8 shadow-xl hover:shadow-2xl transition-shadow"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xl">
                2
              </div>
              <h3 className="text-3xl font-bold text-black">Foundations in Ethics</h3>
            </div>
            
            <p className="text-blue-600 font-semibold text-lg mb-6">Setting the Tone by Challenging the Approach</p>
            
            <div className="space-y-4">
              {advancedModules.map((module, index) => (
                <motion.div
                  key={module.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl hover:bg-blue-50 transition-colors"
                >
                  <div className="bg-blue-100 text-blue-600 p-3 rounded-lg shrink-0">
                    <module.icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-black text-lg mb-1">{module.title}</h4>
                    <p className="text-gray-600 text-sm">{module.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-200">
              <p className="text-gray-700 leading-relaxed">
                XGen Academy delivers a sixteen-week, accelerated program with the candidate's success and longevity as the primary target.
                Facilitation of CDX Curriculum, TransfrVR, ASE Standards, and XGen's Reality Hub are the ingredients behind reframing what success looks like.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProgramOverview;