import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code, Brain, Rocket, Calendar, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';

const TechTraining = () => {
  const courses = [
    {
      title: 'AI & Machine Learning Fundamentals',
      duration: '12 weeks',
      level: 'Beginner to Intermediate',
      description: 'Master the fundamentals of artificial intelligence and machine learning with hands-on projects.',
      topics: ['Python Programming', 'Neural Networks', 'Deep Learning', 'AI Ethics']
    },
    {
      title: 'Cloud Architecture & DevOps',
      duration: '10 weeks',
      level: 'Intermediate',
      description: 'Learn to design, deploy, and manage scalable cloud infrastructure with modern DevOps practices.',
      topics: ['AWS/Azure/GCP', 'Docker & Kubernetes', 'CI/CD Pipelines', 'Infrastructure as Code']
    },
    {
      title: 'Full-Stack Web Development',
      duration: '16 weeks',
      level: 'Beginner to Advanced',
      description: 'Comprehensive training in modern web development from frontend to backend technologies.',
      topics: ['React & Node.js', 'Database Design', 'API Development', 'Security Best Practices']
    },
    {
      title: 'Data Science & Analytics',
      duration: '14 weeks',
      level: 'Intermediate',
      description: 'Transform raw data into actionable insights using advanced analytics and visualization tools.',
      topics: ['Statistics', 'Data Visualization', 'Big Data Tools', 'Predictive Analytics']
    },
    {
      title: 'Cybersecurity Professional',
      duration: '12 weeks',
      level: 'Intermediate to Advanced',
      description: 'Comprehensive security training covering threat detection, penetration testing, and defense strategies.',
      topics: ['Network Security', 'Ethical Hacking', 'Security Auditing', 'Compliance']
    },
    {
      title: 'Mobile App Development',
      duration: '10 weeks',
      level: 'Beginner to Intermediate',
      description: 'Build native and cross-platform mobile applications for iOS and Android platforms.',
      topics: ['React Native', 'Flutter', 'Mobile UI/UX', 'App Store Deployment']
    }
  ];

  const features = [
    { icon: GraduationCap, text: 'Industry-Expert Instructors' },
    { icon: Code, text: 'Hands-on Projects' },
    { icon: Brain, text: 'Real-World Case Studies' },
    { icon: Award, text: 'Certification Programs' }
  ];

  return (
    <section id="training" className="py-20 relative overflow-hidden">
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
            Tech <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">Training Programs</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Transform your career with industry-leading technology training programs designed by experts
          </p>
        </motion.div>

        {/* Training Features */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-center gap-3 bg-gradient-to-br from-red-900/20 to-slate-900/50 border border-red-800/30 rounded-lg p-4"
            >
              <feature.icon className="w-6 h-6 text-red-500 flex-shrink-0" />
              <span className="text-gray-300 text-sm font-medium">{feature.text}</span>
            </motion.div>
          ))}
        </div>

        {/* Course Listings */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gradient-to-br from-slate-900/90 to-red-950/20 border border-red-900/30 rounded-xl p-6 hover:border-red-600/50 hover:shadow-xl hover:shadow-red-900/20 transition-all duration-300 flex flex-col"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="bg-gradient-to-br from-red-600 to-red-700 w-12 h-12 rounded-lg flex items-center justify-center">
                  <Rocket className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs bg-red-900/30 text-red-400 px-3 py-1 rounded-full border border-red-700/30">
                  {course.level}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-2">{course.title}</h3>
              
              <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
                <Calendar className="w-4 h-4 text-red-500" />
                <span>{course.duration}</span>
              </div>

              <p className="text-gray-400 mb-4 leading-relaxed flex-grow">
                {course.description}
              </p>

              <div className="mb-4">
                <h4 className="text-sm font-semibold text-red-400 mb-2">Key Topics:</h4>
                <div className="flex flex-wrap gap-2">
                  {course.topics.map((topic, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-slate-800/50 text-gray-300 px-2 py-1 rounded border border-red-900/20"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <Button className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white">
                Enroll Now
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechTraining;