import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Globe, Award, Users, Lock, Lightbulb } from 'lucide-react';

const KeyStrengths = () => {
  const strengths = [
    {
      icon: Zap,
      title: 'Rapid Implementation',
      description: 'Fast deployment of solutions with minimal disruption to your operations, ensuring quick time-to-value.'
    },
    {
      icon: Globe,
      title: 'Global Expertise',
      description: 'International team with diverse experience across industries and technologies worldwide.'
    },
    {
      icon: Award,
      title: 'Proven Track Record',
      description: 'Over 500 successful projects delivered with 98% client satisfaction rate.'
    },
    {
      icon: Users,
      title: 'Dedicated Support',
      description: '24/7 customer support and dedicated account managers for seamless service delivery.'
    },
    {
      icon: Lock,
      title: 'Enterprise Security',
      description: 'Bank-grade security protocols protecting your data with advanced encryption and compliance.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation First',
      description: 'Continuous R&D investment keeping you ahead with the latest technology advancements.'
    }
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-red-950/10 to-slate-950"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Our Key <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">Strengths</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            What sets ZIONNEX apart as your trusted technology partner
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {strengths.map((strength, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-red-700/5 rounded-xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
              <div className="relative bg-gradient-to-br from-slate-900/90 to-red-950/20 border border-red-900/30 rounded-xl p-8 hover:border-red-600/50 transition-all duration-300">
                <div className="bg-gradient-to-br from-red-600 to-red-700 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <strength.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-red-400 transition-colors">
                  {strength.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {strength.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeyStrengths;