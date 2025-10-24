'use client';

import { motion } from 'framer-motion';

const SupporterOrganizations = () => {
  const organizations = [
    {
      id: 1,
      name: "Palestinian Red Crescent Society",
      description: "Provides emergency medical and humanitarian aid to Palestinians in need.",
      logo: "PRCS",
      website: "www.palestinercs.org"
    },
    {
      id: 2,
      name: "UNRWA",
      description: "United Nations agency supporting Palestinian refugees with education, health, and social services.",
      logo: "UNRWA",
      website: "www.unrwa.org"
    },
    {
      id: 3,
      name: "OIC (Organization of Islamic Cooperation)",
      description: "International organization uniting Muslim-majority countries to support Palestine.",
      logo: "OIC",
      website: "www.oic-oci.org"
    },
    {
      id: 4,
      name: "Al-Quds Committee",
      description: "Dedicated to preserving the Islamic and Christian holy sites in Jerusalem.",
      logo: "AQC",
      website: "www.alquds-committee.org"
    },
    {
      id: 5,
      name: "Palestinian Medical Relief Society",
      description: "Provides healthcare services and medical relief to Palestinian communities.",
      logo: "PMRS",
      website: "www.pmrs.org"
    },
    {
      id: 6,
      name: "Palestinian Boycott, Divestment and Sanctions (BDS) Movement",
      description: "Global movement promoting nonviolent pressure for Palestinian rights.",
      logo: "BDS",
      website: "www.bdsmovement.net"
    }
  ];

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
          <h2 className="section-title">Supporter Organizations & Affiliations</h2>
          <p className="mt-4 text-lg text-palestine-black/80 max-w-2xl mx-auto">
            Organizations working in solidarity with the Palestinian cause
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {organizations.map((org, index) => (
            <motion.div
              key={org.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card bg-white p-6 text-center"
            >
              <div className="bg-palestine-red text-palestine-white w-16 h-16 rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-4">
                {org.logo}
              </div>
              <h3 className="text-xl font-bold text-palestine-black mb-3">{org.name}</h3>
              <p className="text-palestine-black/70 mb-4">{org.description}</p>
              <a 
                href={`https://${org.website}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-palestine-red font-medium hover:text-palestine-green transition-colors duration-300 inline-flex items-center"
              >
                Visit Website
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-4 w-4 ml-1" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 bg-palestine-black text-palestine-white rounded-2xl p-8 text-center"
        >
          <h3 className="text-2xl font-bold mb-4">Want to Partner With Us?</h3>
          <p className="text-palestine-white/90 mb-6 max-w-2xl mx-auto">
            Join our network of organizations supporting the Palestinian cause. Together, we can amplify our impact and create meaningful change.
          </p>
          <button className="bg-palestine-red text-palestine-white font-bold py-3 px-8 rounded-lg hover:bg-palestine-green transition-colors duration-300">
            Contact Us to Partner
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default SupporterOrganizations;