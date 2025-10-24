'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Blogs', path: '/blogs' },
    { name: 'Join', path: '/join' },
  ];

  return (
    <motion.nav 
      className="py-4 px-6 sticky top-0 z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-3">
          <motion.div 
            className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 bg-white prominent-logo-border"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Image 
              src="/Logo.jpg" 
              alt="Pak Palestine Forum Logo" 
              width={40} 
              height={40}
              className="w-full h-full object-contain rounded-full"
              unoptimized
            />
          </motion.div>
          
          {/* Separator line */}
          <div className="h-8 w-px bg-palestine-red/30"></div>
          
          <motion.div 
            className="text-palestine-black font-bold text-lg leading-tight"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className='text-green-950'>PAK PALASTINE</div>
            <div className='text-black'>FORUM</div>
          </motion.div>
        </Link>

        {/* Desktop Navigation - Centered in rounded container with transparent background */}
        <div className="hidden md:flex items-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-full px-2 py-2 shadow-sm border border-palestine-red/10 flex items-center">
            {navLinks.map((link, index) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="inline-block"
              >
                <Link
                  href={link.path}
                  className={`px-4 py-2 rounded-full transition-all duration-300 relative mx-2 ${
                    pathname === link.path 
                      ? 'text-palestine-red font-medium bg-palestine-red/10' 
                      : 'text-palestine-black/80 hover:text-palestine-red hover:bg-palestine-red/10'
                  }`}
                >
                  {link.name}
                  {pathname === link.path && (
                    <motion.div 
                      className="absolute bottom-0 left-1/2 w-1/2 h-0.5 bg-palestine-red rounded-full"
                      layoutId="navIndicator"
                      initial={false}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="inline-block mx-2"
            >
              <Link
                href="/admin/login"
                className="px-4 py-2 text-palestine-black/60 hover:text-palestine-red rounded-full transition-colors duration-300 hover:bg-palestine-red/10"
              >
                Admin
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            className="text-palestine-black focus:outline-none p-2 rounded-lg hover:bg-palestine-red/10 transition-colors"
            whileTap={{ scale: 0.95 }}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </motion.button>
        </div>
      </div>

      {/* Mobile Navigation - Previous version */}
      {isOpen && (
        <motion.div 
          className="md:hidden mt-4 pb-4"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex flex-col space-y-1 px-4">
            {navLinks.map((link, index) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Link
                  href={link.path}
                  className={`block px-4 py-3 rounded-lg my-1 transition-colors ${
                    pathname === link.path 
                      ? 'bg-palestine-red/10 text-palestine-red font-medium' 
                      : 'text-palestine-black/80 hover:bg-palestine-red/10 hover:text-palestine-red'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Link
                href="/admin/login"
                className="block px-4 py-3 rounded-lg my-1 text-palestine-black/60 hover:bg-palestine-red/10 hover:text-palestine-red transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Admin
              </Link>
            </motion.div>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navigation;