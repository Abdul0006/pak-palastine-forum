'use client';

import { motion } from 'framer-motion';

const AboutSection = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-palestine-white to-palestine-red/5">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title text-center">About Us</h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="card bg-white p-8 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="prose prose-lg mx-auto">
              <p className="text-palestine-black text-lg mb-8 text-center leading-relaxed">
                Pak Palestine Forum is the most prominent platform in Pakistan for organizing large-scale protests, public mobilizations, and awareness drives in solidarity with Palestine. We stand as one of the largest solidarity movements in the world, bringing together diverse communities under one banner of support and justice.
              </p>
            </div>
          </motion.div>

          {/* Message of the Patron */}
          <motion.div 
            className="card bg-white p-8 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-palestine-red mx-auto">
                  <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-full" />
                </div>
              </div>
              <div className="text-center md:text-left flex-1">
                <h3 className="text-2xl font-bold text-palestine-red mb-4">Message of the Patron</h3>
                <p className="text-palestine-black text-lg mb-4 italic leading-relaxed">
                  "The struggle of the Palestinian people is not just their own fight, but the fight of every human being who believes in justice and dignity. We stand with them today, tomorrow, and always. Our solidarity is unwavering, and our commitment to their cause knows no bounds. Together, we shall prevail in the name of humanity and justice."
                </p>
                <p className="text-palestine-black font-bold">Senator Mushtaq Ahmed Khan</p>
                <p className="text-palestine-black/80">Patron, Pak Palestine Forum</p>
              </div>
            </div>
          </motion.div>

          {/* Message of the Founder */}
          <motion.div 
            className="card bg-white p-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="flex flex-col md:flex-row-reverse items-center gap-8">
              <div className="flex-shrink-0">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-palestine-green mx-auto">
                  <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-full" />
                </div>
              </div>
              <div className="text-center md:text-left flex-1">
                <h3 className="text-2xl font-bold text-palestine-red mb-4">Message of the Founder</h3>
                <p className="text-palestine-black text-lg mb-4 italic leading-relaxed">
                  "When I founded the Pak Palestine Forum, I envisioned a movement that would bridge the gap between two nations united in spirit. Our work is not just about raising voices, but about building bridges of compassion and solidarity. Every action we take, every voice we raise, brings us closer to our shared dream of peace and justice for Palestine."
                </p>
                <p className="text-palestine-black font-bold">Humaira Tayyaba</p>
                <p className="text-palestine-black/80">Founder, Pak Palestine Forum</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;