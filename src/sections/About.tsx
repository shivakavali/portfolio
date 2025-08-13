import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Calendar, Code, Brain, Database } from 'lucide-react';

interface Item {
  id: string;
  title: string;
  icon: React.ElementType;
  short: string;
  long: string;
  color: string;
}

const items: Item[] = [
  {
    id: 'journey',
    title: 'My Journey',
    icon: Calendar,
    short: "Passionate Engineer from Hyderabad specializing in AI, Data Science and Web Development.",
    long: `I'm a passionate Engineer from the vibrant city of Hyderabad, specializing in AI, Data Science and Web Development. My journey in tech began with curiosity about how digital solutions can solve real-world problems and create meaningful impact.`,
    color: 'from-blue-400 to-purple-400'
  },
  {
    id: 'drives',
    title: 'What Drives Me',
    icon: Code,
    short: 'Inspired by the history of computing and today\'s AI breakthroughs.',
    long: `I’m driven by a relentless passion for technology—transforming the flow of electrons in semiconductors into powerful, intelligent systems. From the birth of computer science to the breakthroughs of modern AI, I’m inspired by how decades of innovation have laid the foundation for the intelligent machines of today.`,
    color: 'from-purple-400 to-pink-400'
  },
  {
    id: 'beyond',
    title: 'Beyond Coding',
    icon: Brain,
    short: 'DSA practice, AI agents, and connecting with the tech community.',
    long: `When I'm not coding, you'll find me practicing Data Structures and Algorithms, learning cutting-edge technologies like building AI Agents, exploring the latest trends in Technology, or connecting with the amazing tech community here in Hyderabad.`,
    color: 'from-green-400 to-teal-400'
  }
];

const swing: Variants = {
  rest: {
    rotate: [8, -8, 6, -6, 4, -4, 2, -2, 0],
    transition: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
  },
  paused: {
    rotate: 0,
    transition: { duration: 0.3 }
  }
};

const About: React.FC = () => {
  const [active, setActive] = useState<string>('none');

  return (
    <section id="about" className="mt-20 mx-6 p-6 bg-gray-800 rounded-2xl">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            {items.map((it) => {
              const Icon = it.icon;
              const isActive = active === it.id;

              return (
                <div key={it.id} className="relative">
                  <div className="absolute -left-8 top-4 flex items-start">
                    <motion.div
                      className="origin-top"
                      variants={swing}
                      animate={isActive ? 'paused' : 'rest'}
                    >
                      <div className="flex flex-col items-center">
                        <div className="w-0.5 h-12 bg-gray-600 rounded-sm" />
                        <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${it.color} border border-gray-700 flex items-center justify-center shadow-lg`}>
                          <Icon size={18} className="text-white/90" />
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  <motion.button
                    onClick={() => isActive ? setActive("None") : setActive(it.id)}
                    layout
                    initial={false}
                    whileHover={{ y: -4 }}
                    className={`w-full text-left p-6 pl-10 rounded-2xl border ${isActive ? 'bg-gradient-to-r from-gray-900/60 to-gray-900/40 border-blue-500/40' : 'bg-gray-900 border-gray-700'}`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xl font-semibold text-white">{it.title}</h3>
                        <p className="text-gray-400 text-sm mt-1">{it.short}</p>
                      </div>
                      <div className="text-gray-400 text-sm">{isActive ? 'Selected' : 'View'}</div>
                    </div>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          key={`${it.id}-panel`}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.25 }}
                          className="mt-4 text-gray-300 leading-relaxed text-sm"
                        >
                          {it.long}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </div>
              );
            })}
          </div>

          <div className="space-y-4">
            <div className="bg-gray-900 border border-gray-700 p-6 rounded-2xl">
              <h3 className="text-xl font-semibold text-white mb-4">Education</h3>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-white">Bachelor of Technology</h4>
                  <p className="text-blue-400 text-sm">Computer Science Engineering</p>
                </div>
                <p className="text-gray-400 text-sm">2022–25</p>
              </div>
            </div>

            <div className="bg-gray-900 border border-gray-700 p-6 rounded-2xl">
              <h3 className="text-xl font-semibold text-white mb-4">Core Expertise</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                    <Code size={20} className="text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Full-Stack Development</h4>
                    <p className="text-gray-400 text-sm">MERN Stack, RESTful APIs</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                    <Brain size={20} className="text-purple-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Data Science & AI</h4>
                    <p className="text-gray-400 text-sm">Machine Learning, Python</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                    <Database size={20} className="text-green-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Database Management</h4>
                    <p className="text-gray-400 text-sm">MongoDB, MySQL</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-900/50 to-purple-900/50 border border-blue-500/30 p-6 rounded-2xl">
              <h3 className="text-xl font-semibold text-white mb-3">Current Focus</h3>
              <ul className="space-y-2 text-sm text-gray-200">
                <li className="flex items-center gap-3"><span className="w-2 h-2 bg-blue-400 rounded-full" /> Learning Advanced DSA</li>
                <li className="flex items-center gap-3"><span className="w-2 h-2 bg-purple-400 rounded-full" /> Building scalable web applications</li>
                <li className="flex items-center gap-3"><span className="w-2 h-2 bg-green-400 rounded-full" /> Exploring AI/ML integration with Development</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
