import React, { useState, useEffect } from 'react';
import { MapPin, Calendar, Mail } from 'lucide-react';
import { SiGithub, SiLinkedin, SiDiscord } from 'react-icons/si';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import Git_Profile from "../assets/Git_Profile.png";

const Sidebar: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  const Interests = ['Web Development', 'Data Science', 'Machine Learning', 'Agentic AI'];

  useEffect(() => {
    const VISIBLE_MS = 2000;
    const FADE_MS = 200;
    let t1: any, t2: any, mounted = true;
    const cycle = () => {
      if (!mounted) return;
      setVisible(true);
      t1 = setTimeout(() => {
        setVisible(false);
        t2 = setTimeout(() => {
          setIndex(i => (i + 1) % Interests.length);
          cycle();
        }, FADE_MS);
      }, VISIBLE_MS);
    };
    cycle();
    return () => { mounted = false; clearTimeout(t1); clearTimeout(t2); };
  }, []);

  // Animation variants
const containerVariants: Variants = {
  hidden: { x: -80, opacity: 0 },
  visible: { 
    x: 0, 
    opacity: 1, 
    transition: { 
      type: 'spring', 
      stiffness: 80, 
      damping: 15, 
      staggerChildren: 0.08 
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0 }
};


  return (
    <motion.div
      className="fixed left-0 top-0 w-80 h-screen bg-gradient-to-b from-white via-blue-50 to-purple-50 text-gray-900 shadow-2xl z-50 overflow-y-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="p-8">
        {/* Profile Section */}
        <motion.div className="text-center mb-8" variants={itemVariants}>
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            className="w-40 h-40 mx-auto rounded-full overflow-hidden mb-6 shadow-lg border-4 border-white"
          >
            {!imgError ? (
              <img
                src={Git_Profile}
                alt="Shiva Kavali"
                className="w-full h-full object-cover"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center text-white text-4xl font-bold">
                SK
              </div>
            )}
          </motion.div>

          <motion.h1
            className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-3"
            animate={{ backgroundPosition: ['0%', '200%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          >
            Shiva Kavali
          </motion.h1>
          <p className="text-lg text-blue-600 font-medium mb-4">Software Developer</p>

          {/* Interest Rotator */}
          <p className="text-sm text-gray-600 leading-relaxed mb-6">
            <span className="block mb-2 h-6 overflow-hidden">
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -8 }}
                transition={{ duration: 0.4 }}
              >
                {Interests[index]}
              </motion.span>
            </span>
            Enthusiast crafting scalable web solutions with modern technologies.  
            Currently exploring AI integration and advanced algorithms.
          </p>
        </motion.div>

        {/* Info Section */}
        <motion.div className="space-y-4 mb-8" variants={containerVariants}>
          {[
            { icon: <MapPin size={14} className="text-blue-600" />, label: 'Location', value: 'Hyderabad, Telangana, India' },
            { icon: <Calendar size={14} className="text-green-600" />, label: 'Status', value: 'Available for opportunities' },
            { icon: <Mail size={14} className="text-purple-600" />, label: 'Email', value: 'shivakavali4991@gmail.com' }
          ].map((item, idx) => (
            <motion.div key={idx} className="flex items-start gap-4 text-sm text-gray-700" variants={itemVariants}>
              <div className="w-6 h-6 bg-white shadow-sm rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                {item.icon}
              </div>
              <div>
                <p className="font-medium">{item.label}</p>
                <p className="text-gray-600">{item.value}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Skills Section */}
        <motion.div className="mb-8" variants={itemVariants}>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">Core Skills</h3>
          <motion.div className="flex flex-wrap gap-2" variants={containerVariants}>
            {['React', 'Node.js', 'MongoDB', 'Python', 'Java', 'JavaScript', 'AI/ML'].map((skill) => (
              <motion.span
                key={skill}
                className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full text-xs font-medium border border-gray-200 hover:bg-gray-200 transition-colors"
                whileHover={{ scale: 1.1 }}
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* Social Links */}
        <motion.div className="mb-8" variants={itemVariants}>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">Connect</h3>
          <div className="flex gap-3">
            {[
              { href: 'https://github.com/shivakavali', icon: <SiGithub size={20} />, color: 'hover:bg-gray-900' },
              { href: 'https://www.linkedin.com/in/shivakavali4991/', icon: <SiLinkedin size={20} />, color: 'hover:bg-blue-600' },
              { href: 'https://discord.com/users/shiva_72844', icon: <SiDiscord size={20} />, color: 'hover:bg-[#5865F2]' }
            ].map((link, idx) => (
              <motion.a
                key={idx}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-12 h-12 bg-gray-100 ${link.color} hover:text-white rounded-xl flex items-center justify-center transition-all duration-300`}
                whileHover={{ rotate: [0, 5, -5, 0], scale: 1.05 }}
              >
                {link.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Availability Banner */}
        <motion.div
          className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-xl p-4"
          variants={itemVariants}
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold text-green-800">Currently Available</span>
          </div>
          <p className="text-xs text-green-700 leading-relaxed">
            Open to internships, collaborations, and exciting opportunities in web development and data science.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Sidebar;
