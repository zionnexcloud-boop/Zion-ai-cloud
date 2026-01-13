import React from 'react';
import { motion } from 'framer-motion';
import { Store, TrendingUp, Users, BookOpen, Headphones as HeadphonesIcon, DollarSign, Award, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Franchise = () => {
  const models = [
    {
      title: 'Technology Training Center',
      investment: '$50,000 - $100,000',
      description: 'Establish a comprehensive technology training center offering ZIONNEX certification programs.',
      features: ['Full curriculum access', 'Marketing support', 'Student management system', 'Ongoing training']
    },
    {
      title: 'Service Delivery Hub',
      investment: '$75,000 - $150,000',
      description: 'Provide ZIONNEX automation and cloud services to local businesses in your region.',
      features: ['Reseller partnership', 'Technical support', 'Sales training', 'Lead generation']
    },
    {
      title: 'Master Franchise',
      investment: '$200,000 - $500,000',
      description: 'Operate multiple locations and recruit sub-franchisees in designated territories.',
      features: ['Territory rights', 'Sub-franchise support', 'Regional marketing', 'Executive training']
    }
  ];

  const benefits = [
    { icon: Award, title: 'Proven Business Model', text: 'Leverage our successful framework' },
    { icon: BookOpen, title: 'Complete Training', text: 'Comprehensive onboarding program' },
    { icon: HeadphonesIcon, title: 'Ongoing Support', text: '24/7 technical and business assistance' },
    { icon: TrendingUp, title: 'High ROI', text: 'Strong revenue potential' },
    { icon: Users, title: 'Marketing Support', text: 'National and local marketing' },
    { icon: Target, title: 'Protected Territory', text: 'Exclusive regional rights' }
  ];

  return (
    <section id="franchise" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-red-950/5 to-slate-950"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Franchise <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">Opportunities</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Join the ZIONNEX network and build a thriving technology business with our proven franchise models
          </p>
        </motion.div>

        {/* Franchise Models */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {models.map((model, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gradient-to-br from-slate-900/90 to-red-950/30 border border-red-900/30 rounded-xl p-8 hover:border-red-600/50 hover:shadow-xl hover:shadow-red-900/20 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-gradient-to-br from-red-600 to-red-700 w-14 h-14 rounded-lg flex items-center justify-center">
                  <Store className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{model.title}</h3>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <DollarSign className="w-5 h-5 text-red-500" />
                <span className="text-red-400 font-semibold">{model.investment}</span>
              </div>

              <p className="text-gray-400 mb-6 leading-relaxed">
                {model.description}
              </p>

              <div className="space-y-3 mb-6">
                {model.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <Button className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white">
                Learn More
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl font-bold text-center mb-12">
            <span className="text-white">Franchise </span>
            <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">Benefits</span>
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-red-900/20 to-slate-900/50 border border-red-800/30 rounded-xl p-6 hover:border-red-600/50 transition-all duration-300"
              >
                <benefit.icon className="w-10 h-10 text-red-500 mb-4" />
                <h4 className="text-xl font-bold text-white mb-2">{benefit.title}</h4>
                <p className="text-gray-400">{benefit.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Franchise;