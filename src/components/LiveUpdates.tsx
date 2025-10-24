'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const LiveUpdates = () => {
  const [updates] = useState([
    { id: 1, message: "Breaking: International solidarity march scheduled for tomorrow in Karachi", time: "2 mins ago" },
    { id: 2, message: "Gaza humanitarian aid shipment departed from Karachi port", time: "15 mins ago" },
    { id: 3, message: "New ceasefire proposal under review by international mediators", time: "30 mins ago" },
    { id: 4, message: "Palestinian solidarity rally attended by 10,000+ people in Lahore", time: "1 hour ago" },
  ]);

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % updates.length);
    }, 5000); // Change update every 5 seconds

    return () => clearInterval(interval);
  }, [updates.length]);

  return (
    <div className="bg-palestine-green text-palestine-white py-3 overflow-hidden">
      <div className="container mx-auto px-4 flex justify-center">
        <div className="flex items-center">
          <span className="bg-palestine-black text-palestine-white text-xs font-bold px-3 py-1 rounded mr-4 animate-pulse">
            LIVE
          </span>
          <div className="flex-1 overflow-hidden">
            <motion.div
              key={currentIndex}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="text-sm font-medium"
            >
              {updates[currentIndex].message}
              <span className="ml-4 text-palestine-white/80 text-xs">{updates[currentIndex].time}</span>
            </motion.div>
          </div>
          <div className="flex space-x-2 ml-4">
            {updates.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full ${
                  index === currentIndex ? 'bg-palestine-white' : 'bg-palestine-white/40'
                }`}
                aria-label={`Go to update ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveUpdates;