import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Glasses, TrendingUp, Users } from 'lucide-react';
const AiVrBayRh = () => {
  const platforms = [{
    icon: Brain,
    title: 'Artificial Intelligence',
    subtitle: 'AI-Powered Learning',
    description: 'Advanced diagnostic assistant and documentation coach that accelerates learning through intelligent feedback and personalized guidance.',
    color: 'blue',
    features: ['Smart Diagnostics', 'Documentation Support', 'Personalized Learning Paths']
  }, {
    icon: Glasses,
    title: 'Virtual Reality',
    subtitle: 'VR Simulation',
    description: 'Immersive training environments enabling simulation before physical execution—practice complex procedures safely and repeatedly.',
    color: 'cyan',
    features: ['Safe Practice Environment', 'Realistic Scenarios', 'Repetition Without Risk']
  }, {
    icon: TrendingUp,
    title: 'Bay Training',
    subtitle: 'Probability-Based Decisions',
    description: 'Develop hands-on mechanical skill through ASE based frameworks that mirror real-world technical problem-solving.',
    color: 'indigo',
    features: ['Tool Selection', 'Standard Operating Procedures', 'Digital Vehicle Inspections']
  }, {
    icon: Users,
    title: 'Reality Hub',
    subtitle: 'Professional Development',
    description: 'Comprehensive character development focusing on communication, professionalism, and leadership—the human skills that differentiate great technicians.',
    color: 'purple',
    features: ['Communication Skills', 'Professional Ethics', 'Leadership Development']
  }];
  const colorClasses = {
    blue: {
      bg: 'bg-blue-50',
      border: 'border-blue-600',
      icon: 'bg-blue-600',
      text: 'text-blue-600',
      hover: 'hover:border-blue-700'
    },
    cyan: {
      bg: 'bg-cyan-50',
      border: 'border-cyan-600',
      icon: 'bg-cyan-600',
      text: 'text-cyan-600',
      hover: 'hover:border-cyan-700'
    },
    indigo: {
      bg: 'bg-indigo-50',
      border: 'border-indigo-600',
      icon: 'bg-indigo-600',
      text: 'text-indigo-600',
      hover: 'hover:border-indigo-700'
    },
    purple: {
      bg: 'bg-purple-50',
      border: 'border-purple-600',
      icon: 'bg-purple-600',
      text: 'text-purple-600',
      hover: 'hover:border-purple-700'
    }
  };
  return <section id="platform" className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.6
      }} className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-black mb-6">
            The <span className="text-blue-600">AiVrBayRh</span> Platform
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">An integrated learning ecosystem combining cutting-edge technology with communication skills, financial literacy, and attitude to win every single day.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {platforms.map((platform, index) => {
          const colors = colorClasses[platform.color];
          return <motion.div key={platform.title} initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6,
            delay: index * 0.1
          }} className={`bg-white rounded-2xl border-2 ${colors.border} ${colors.hover} p-8 shadow-lg hover:shadow-2xl transition-all`}>
                <div className="flex items-start gap-4 mb-6">
                  <div className={`${colors.icon} text-white p-4 rounded-xl shrink-0`}>
                    <platform.icon size={32} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-black mb-1">{platform.title}</h3>
                    <p className={`${colors.text} font-semibold`}>{platform.subtitle}</p>
                  </div>
                </div>

                <p className="text-gray-700 leading-relaxed mb-6">
                  {platform.description}
                </p>

                <div className={`${colors.bg} rounded-xl p-4`}>
                  <h4 className="font-bold text-black mb-3 text-sm uppercase tracking-wide">Key Features</h4>
                  <ul className="space-y-2">
                    {platform.features.map(feature => <li key={feature} className="flex items-center gap-2 text-gray-700">
                        <div className={`w-1.5 h-1.5 ${colors.icon} rounded-full`} />
                        <span className="text-sm">{feature}</span>
                      </li>)}
                  </ul>
                </div>
              </motion.div>;
        })}
        </div>

        <motion.div initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.6,
        delay: 0.4
      }} className="mt-12 bg-white rounded-2xl border-2 border-blue-600 p-8 md:p-12 shadow-xl text-center">
          <h3 className="text-3xl font-bold text-black mb-4">
            Integrated <span className="text-blue-600">Learning Experience</span>
          </h3>
          <p className="text-gray-700 text-lg leading-relaxed max-w-4xl mx-auto">
            The AiVrBayRh platform seamlessly integrates artificial intelligence, virtual reality simulations, 
            probability-based reasoning, and human development to create a comprehensive training ecosystem 
            that prepares students for real-world technical challenges while developing essential professional skills.
          </p>
        </motion.div>
      </div>
    </section>;
};
export default AiVrBayRh;