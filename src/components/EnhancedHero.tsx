'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1); // 1 for forward, -1 for backward
  const [particles, setParticles] = useState<Array<{id: number, width: number, height: number, top: string, left: string}>>([]);

  // Sample slide data with placeholder images
  const slides = [
    {
      id: 1,
      title: "Standing in Solidarity with Palestine",
      subtitle: "Join us in our mission to support the Palestinian people",
      image: "/humanitarianaid.png",
      ctaText: "Join Our Movement"
    },
    {
      id: 2,
      title: "Massive Protests Across Pakistan",
      subtitle: "Thousands gather to show support for Palestinian rights",
      image: "/interfaith.png",
      ctaText: "See Updates"
    },
    {
      id: 3,
      title: "Humanitarian Aid Drive",
      subtitle: "Providing essential supplies to families in need",
      image: "/humanitarianaid.png",
      ctaText: "Donate Now"
    },
    {
      id: 4,
      title: "Students United for Justice",
      subtitle: "Campus protests and awareness campaigns nationwide",
      image: "/justiceforpal.png",
      ctaText: "Learn More"
    },
    {
      id: 5,
      title: "Art for Palestine",
      subtitle: "Creative expressions of solidarity from Pakistani artists",
      image: "/standing.png",
      ctaText: "View Gallery"
    },
    {
      id: 6,
      title: "Interfaith Unity Gathering",
      subtitle: "Religious leaders unite for peace and justice",
      image: "/interfaith.png",
      ctaText: "Attend Event"
    },
  ];

  // Initialize particles with fixed values to prevent hydration mismatch
  useEffect(() => {
    const initialParticles = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      width: Math.random() * 20 + 5,
      height: Math.random() * 20 + 5,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
    }));
    setParticles(initialParticles);
  }, []);

  // Auto-advance slides every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setDirection(1);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const goToSlide = (index: number) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Variants for slide transitions
  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
      transition: { duration: 0.5 }
    })
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  return (
    <div className="relative h-[70vh] md:h-[80vh] overflow-hidden">
      {/* Animated watermark elements */}
      <div className="absolute inset-0 z-0">
        {/* Animated circles for watermark effect */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-palestine-red/10 blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full bg-palestine-green/10 blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/3 right-1/3 w-32 h-32 rounded-full bg-palestine-black/10 blur-3xl animate-pulse delay-2000"></div>
        
        {/* Moving particles for dynamic effect */}
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full bg-palestine-white/20"
            style={{
              width: particle.width,
              height: particle.height,
              top: particle.top,
              left: particle.left,
            }}
          >
            <motion.div
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.5, 0.2],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 2
              }}
              className="w-full h-full"
            />
          </div>
        ))}
      </div>

      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.5 }
          }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={1}
          onDragEnd={(e, { offset, velocity }) => {
            const swipe = swipePower(offset.x, velocity.x);

            if (swipe < -swipeConfidenceThreshold) {
              nextSlide();
            } else if (swipe > swipeConfidenceThreshold) {
              prevSlide();
            }
          }}
          className="absolute inset-0"
        >
          {/* Background image with overlay */}
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-palestine-black via-palestine-red/70 to-palestine-green/70"></div>
          </div>

          {/* Content - Centered vertically and horizontally */}
          <div className="relative z-10 h-full flex items-center justify-center">
            <div className="container mx-auto px-6 text-center">
              <div className="max-w-3xl mx-auto">
                <motion.h1 
                  className="text-4xl md:text-5xl lg:text-6xl font-bold text-palestine-white mb-6 leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  {slides[currentSlide].title}
                </motion.h1>
                
                <motion.p 
                  className="text-xl md:text-2xl text-palestine-white mb-8 max-w-2xl mx-auto"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  {slides[currentSlide].subtitle}
                </motion.p>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                  <button className="bg-palestine-white text-palestine-black font-bold py-3 px-8 rounded-lg hover:bg-palestine-red hover:text-palestine-white transition-colors duration-300 shadow-lg mx-auto sm:mx-0">
                    {slides[currentSlide].ctaText}
                  </button>
                  <button className="bg-transparent border-2 border-palestine-white text-palestine-white font-bold py-3 px-8 rounded-lg hover:bg-palestine-white hover:text-palestine-black transition-colors duration-300 shadow-lg mx-auto sm:mx-0">
                    Learn More
                  </button>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Slide indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-palestine-white w-8' 
                  : 'bg-palestine-white/50 hover:bg-palestine-white'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-palestine-black/30 text-palestine-white p-3 rounded-full hover:bg-palestine-black/50 transition-colors duration-300"
        aria-label="Previous slide"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-palestine-black/30 text-palestine-white p-3 rounded-full hover:bg-palestine-black/50 transition-colors duration-300"
        aria-label="Next slide"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-palestine-white/20 z-20">
        <motion.div 
          className="h-full bg-palestine-white"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 5, ease: "linear" }}
          key={currentSlide}
        />
      </div>
    </div>
  );
};

export default Hero;