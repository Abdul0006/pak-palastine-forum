'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const Hero = () => {
  return (
    <div className="relative bg-gradient-to-r from-palestine-black via-palestine-red to-palestine-green py-20 md:py-32 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating shapes */}
        <motion.div 
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-palestine-white/10 rounded-full blur-3xl"
          animate={{ 
            x: [0, 50, 0, -50, 0],
            y: [0, -50, 0, 50, 0],
            scale: [1, 1.2, 1, 1.1, 1],
            opacity: [0.1, 0.15, 0.1, 0.12, 0.1]
          }}
          transition={{ 
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-palestine-white/10 rounded-full blur-3xl"
          animate={{ 
            x: [0, -30, 0, 30, 0],
            y: [0, 40, 0, -40, 0],
            scale: [1, 1.3, 1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1, 0.12, 0.1]
          }}
          transition={{ 
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
        <motion.div 
          className="absolute top-1/3 right-1/3 w-32 h-32 bg-palestine-white/10 rounded-full blur-3xl"
          animate={{ 
            x: [0, 40, 0, -40, 0],
            y: [0, -30, 0, 30, 0],
            scale: [1, 1.4, 1, 1.1, 1],
            opacity: [0.08, 0.12, 0.08, 0.1, 0.08]
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4
          }}
        />
        
        {/* Animated particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-palestine-white/20"
            style={{
              width: Math.random() * 10 + 2,
              height: Math.random() * 10 + 2,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0, 1, 0],
              scale: [0, 1, 0]
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center">
          <motion.h1 
            className="text-4xl md:text-6xl font-bold text-palestine-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Standing in <span className="text-palestine-white underline">Solidarity</span> with Palestine
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-palestine-white mb-8 max-w-3xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Join us in our mission to support the Palestinian people through awareness, mobilization, and peaceful protest.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              whileFocus={{ scale: 1.05 }}
              className="inline-block"
            >
              <Link 
                href="/join" 
                className="bg-palestine-white text-palestine-black font-bold py-3 px-8 rounded-lg hover:bg-palestine-red hover:text-palestine-white transition-colors duration-300 shadow-lg inline-block"
              >
                Join Our Movement
              </Link>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              whileFocus={{ scale: 1.05 }}
              className="inline-block"
            >
              <Link 
                href="/blogs" 
                className="bg-transparent border-2 border-palestine-white text-palestine-white font-bold py-3 px-8 rounded-lg hover:bg-palestine-white hover:text-palestine-black transition-colors duration-300 shadow-lg inline-block"
              >
                Latest Updates
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;