'use client';

import { motion } from 'framer-motion';

const MissionVisionRoadmap = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-palestine-white to-palestine-red/5">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-palestine-black mb-4">Our Foundation</h2>
          <div className="w-24 h-1 bg-palestine-red mx-auto mb-6"></div>
          <p className="text-xl text-palestine-black/80 max-w-3xl mx-auto">
            Understanding our core principles, aspirations, and path forward
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Mission Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white p-8 rounded-2xl shadow-xl border border-palestine-red/20 hover:shadow-2xl transition-all duration-300"
          >
            <div className="text-palestine-red mb-5">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-palestine-black mb-4">Our Mission</h3>
            <p className="text-palestine-black/80 leading-relaxed">
              The Pak Palestine Forum is dedicated to fostering solidarity between the Pakistani and Palestinian peoples. 
              Our mission is to create awareness, organize peaceful protests, and advocate for justice and human rights 
              for the Palestinian people. We strive to keep the Palestinian cause alive in the hearts and minds of 
              the Pakistani public through education, mobilization, and humanitarian support.
            </p>
          </motion.div>

          {/* Vision Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white p-8 rounded-2xl shadow-xl border border-palestine-green/20 hover:shadow-2xl transition-all duration-300"
          >
            <div className="text-palestine-green mb-5">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-palestine-black mb-4">Our Vision</h3>
            <p className="text-palestine-black/80 leading-relaxed">
              We envision a world where justice prevails and the Palestinian people enjoy their fundamental rights, 
              including the right to self-determination, freedom, and a sovereign state. We dream of a future where 
              the Palestinian flag flies freely over their homeland, where children can play safely in the streets, 
              and where the next generation inherits peace instead of conflict.
            </p>
          </motion.div>

          {/* Roadmap Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white p-8 rounded-2xl shadow-xl border border-palestine-black/20 hover:shadow-2xl transition-all duration-300"
          >
            <div className="text-palestine-black mb-5">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-palestine-black mb-4">Our Roadmap</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="bg-palestine-red text-palestine-white rounded-full h-6 w-6 flex items-center justify-center mr-3 flex-shrink-0">1</div>
                <p className="text-palestine-black/80">Expand awareness campaigns across all major cities of Pakistan</p>
              </div>
              <div className="flex items-start">
                <div className="bg-palestine-red text-palestine-white rounded-full h-6 w-6 flex items-center justify-center mr-3 flex-shrink-0">2</div>
                <p className="text-palestine-black/80">Strengthen partnerships with international solidarity organizations</p>
              </div>
              <div className="flex items-start">
                <div className="bg-palestine-red text-palestine-white rounded-full h-6 w-6 flex items-center justify-center mr-3 flex-shrink-0">3</div>
                <p className="text-palestine-black/80">Launch humanitarian aid initiatives directly supporting Palestinian communities</p>
              </div>
              <div className="flex items-start">
                <div className="bg-palestine-red text-palestine-white rounded-full h-6 w-6 flex items-center justify-center mr-3 flex-shrink-0">4</div>
                <p className="text-palestine-black/80">Advocate at national and international policy levels for Palestinian rights</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MissionVisionRoadmap;