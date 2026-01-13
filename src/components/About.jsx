import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Award, TrendingUp } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Users, value: '500+', label: 'Clients Served' },
    { icon: Award, value: '98%', label: 'Success Rate' },
    { icon: TrendingUp, value: '200+', label: 'Projects Delivered' },
    { icon: Target, value: '15+', label: 'Years Experience' }
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden">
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
            About <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">ZIONNEX</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            We are a pioneering technology company specializing in AI-driven automation, cloud solutions, and professional technology training.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img alt="ZIONNEX team collaborating on innovative solutions" className="w-full h-[400px] object-cover rounded-2xl shadow-2xl" src="https://images.unsplash.com/photo-1531497684310-0f15276c39ab" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-white">Driving Digital Transformation</h3>
            <p className="text-gray-400 text-lg leading-relaxed">
              At ZIONNEX, we believe in the power of technology to transform businesses. Our comprehensive suite of services combines cutting-edge AI automation, cloud infrastructure, and hands-on training programs to help organizations thrive in the digital age.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              From intelligent chatbots to enterprise-grade CRM systems, from HR automation to advanced marketing solutions, we deliver tailored technology that drives real business results.
            </p>
            <div className="pt-4">
              <h4 className="text-xl font-semibold text-red-500 mb-3">Our Mission</h4>
              <p className="text-gray-400">
                To empower businesses and individuals with innovative technology solutions and world-class training that unlock their full potential in an AI-driven world.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gradient-to-br from-red-900/20 to-slate-900/50 border border-red-800/30 rounded-xl p-6 text-center hover:border-red-600/50 transition-all duration-300"
            >
              <stat.icon className="w-8 h-8 text-red-500 mx-auto mb-3" />
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;