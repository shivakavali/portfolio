import React, { useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import { ArrowRight, Eye, Download } from 'lucide-react';

const Home: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);

  const highlightVariants: Variants = {
    initial: { 
      backgroundPosition: "200% 0",
      color: "#e5e7eb"
    },
    animate: { 
      backgroundPosition: "0% 0",
      color: "#ffffff",
      transition: {
        duration: 0.8,
        ease: "easeInOut"
      }
    }
  };

  const roleVariants: Variants = {
    initial: { 
      rotateX: 0,
      scale: 1,
      y: 0
    },
    animate: {
      rotateX: [0, -15, 15, 0],
      scale: [1, 1.05, 1],
      y: [0, -5, 0],
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "reverse" as const,
        ease: "easeInOut"
      }
    }
  };


  const sparkleVariants = {
    animate: {
      scale: [0, 1, 0],
      rotate: [0, 180, 360],
      opacity: [0, 1, 0],
      transition: {
        duration: 2,
        repeat: Infinity,
        delay: Math.random() * 2
      }
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-12 py-20 relative overflow-hidden bg-black">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            variants={sparkleVariants}
            animate="animate"
            className="absolute w-2 h-2 bg-blue-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div 
          className="mb-12"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div 
            className="inline-block bg-blue-500/10 border border-blue-500/20 rounded-full px-6 py-3 mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-blue-300 text-lg font-semibold">
              Hello{' '}
              <motion.span
                animate={{
                  rotate: [0, 20, -10, 20, 0],
                  scale: [1, 1.2, 1, 1.1, 1]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatDelay: 2,
                  ease: "easeInOut"
                }}
                className="inline-block origin-bottom-right"
              >
                👋
              </motion.span>
              , Amigo
            </span>
          </motion.div>
           
          <motion.p 
            className="text-xl text-gray-200 mb-12 max-w-3xl leading-relaxed cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            I'm{' '}
            <motion.span
              variants={highlightVariants}
              initial="initial"
              animate={isHovered ? "animate" : "initial"}
              className="font-bold relative"
              style={{
                background: "linear-gradient(90deg, #3b82f6, #8b5cf6, #3b82f6)",
                backgroundSize: "200% 100%",
                backgroundClip: "text",
                WebkitBackgroundClip: "text"
              }}
            >
              Shiva Kavali
            </motion.span>
            , a passionate{' '}
            <motion.span
              variants={roleVariants}
              animate={isHovered ? "animate" : "initial"}
              className="inline-block font-semibold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent"
            >
              Developer
            </motion.span>
            {' '}and{' '}
            <motion.span
              variants={roleVariants}
              animate={isHovered ? "animate" : "initial"}
              className="inline-block font-semibold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent"
            >
              Data Science & AI
            </motion.span>
            {' '}enthusiast from{' '}
            <motion.span
              variants={highlightVariants}
              initial="initial"
              animate={isHovered ? "animate" : "initial"}
              className="font-bold relative"
              style={{
                background: "linear-gradient(90deg, #f59e0b, #ef4444, #f59e0b)",
                backgroundSize: "200% 100%",
                backgroundClip: "text",
                WebkitBackgroundClip: "text"
              }}
            >
              Hyderabad, India
            </motion.span>
            . I specialize in building scalable web applications and solving complex problems with modern technologies.
          </motion.p>
        </motion.div>
                
        <motion.div 
          className="flex flex-wrap gap-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <motion.a 
            href="/work" 
            className="bg-white hover:bg-gray-100 text-gray-900 px-8 py-4 rounded-xl transition-all duration-300 font-semibold flex items-center gap-2 group"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Eye size={20} />
            View My Work
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
          
          <motion.a 
            href="/about" 
            className="border border-gray-600 hover:border-gray-500 text-white hover:bg-gray-800 px-8 py-4 rounded-xl transition-all duration-300 font-semibold"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            About Me
          </motion.a>
          
          <motion.a 
            href="/resume" 
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl transition-all duration-300 font-semibold inline-flex items-center gap-2"
            whileHover={{ 
              scale: 1.05, 
              y: -2,
              boxShadow: "0 10px 25px rgba(59, 130, 246, 0.3)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            <Download size={20} />
            Resume
          </motion.a>
        </motion.div>

        <motion.div 
          className="grid grid-cols-3 gap-8 max-w-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.div 
            className="text-center group cursor-pointer"
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.div 
              className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2"
              whileHover={{ 
                rotateY: 360,
                transition: { duration: 0.8 }
              }}
            >
              15+
            </motion.div>
            <div className="text-sm text-gray-400">Projects Completed</div>
          </motion.div>
          
          <motion.div 
            className="text-center group cursor-pointer"
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.div 
              className="text-4xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent mb-2"
              whileHover={{ 
                rotateY: 360,
                transition: { duration: 0.8, delay: 0.1 }
              }}
            >
              3+
            </motion.div>
            <div className="text-sm text-gray-400">Years Learning</div>
          </motion.div>
          
          <motion.div 
            className="text-center group cursor-pointer"
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.div 
              className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2"
              whileHover={{ 
                rotateY: 360,
                transition: { duration: 0.8, delay: 0.2 }
              }}
            >
              30+
            </motion.div>
            <div className="text-sm text-gray-400">Technologies</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Home;