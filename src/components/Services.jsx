import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Cloud, Database, Users, Megaphone, Building, Shield, Music } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Cloud,
      title: 'AI & Cloud Automation',
      description: 'Leverage cutting-edge AI and cloud technologies to automate workflows and scale your business infrastructure seamlessly.'
    },
    {
      icon: Bot,
      title: 'Intelligent Chatbots',
      description: 'Deploy AI-powered chatbots that provide 24/7 customer support, enhance engagement, and drive conversions.'
    },
    {
      icon: Database,
      title: 'CRM Solutions',
      description: 'Comprehensive customer relationship management systems that centralize data and optimize sales processes.'
    },
    {
      icon: Users,
      title: 'HR Automation',
      description: 'Streamline recruitment, onboarding, payroll, and employee management with intelligent HR automation tools.'
    },
    {
      icon: Megaphone,
      title: 'Marketing Automation',
      description: 'Advanced marketing automation platforms that personalize campaigns, track ROI, and boost customer engagement.'
    },
    {
      icon: Building,
      title: 'Industry Systems',
      description: 'Custom enterprise solutions tailored to specific industry needs, from healthcare to manufacturing.'
    },
    {
      icon: Shield,
      title: 'Security Solutions',
      description: 'Robust cybersecurity frameworks protecting your digital assets with AI-driven threat detection and prevention.'
    },
    {
      icon: Music,
      title: 'Music Services',
      description: 'Innovative music streaming, distribution, and production platforms powered by AI and cloud technology.'
    }
  ];

  return (
    <section id="services" className="py-20 relative overflow-hidden">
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
            Our <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Comprehensive technology solutions designed to accelerate your digital transformation journey
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-gradient-to-br from-slate-900/80 to-red-950/20 border border-red-900/20 rounded-xl p-6 hover:border-red-600/50 hover:shadow-xl hover:shadow-red-900/20 transition-all duration-300"
            >
              <div className="bg-gradient-to-br from-red-600 to-red-700 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-red-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;