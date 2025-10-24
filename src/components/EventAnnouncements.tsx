'use client';

import { motion } from 'framer-motion';

const EventAnnouncements = () => {
  const events = [
    {
      id: 1,
      title: "National Day of Action for Palestine",
      date: "Nov 15, 2024",
      location: "Lahore, Pakistan",
      description: "Join us for a coordinated day of action across Pakistan in solidarity with the Palestinian people. Various activities including protests, vigils, and educational events."
    },
    {
      id: 2,
      title: "Humanitarian Aid Drive",
      date: "Nov 20, 2024",
      location: "Karachi, Pakistan",
      description: "Collection point for humanitarian aid to be sent to Gaza. We need medical supplies, food, and clothing for displaced families."
    },
    {
      id: 3,
      title: "Interfaith Solidarity Gathering",
      date: "Nov 25, 2024",
      location: "Islamabad, Pakistan",
      description: "An interfaith gathering to show unity and support for the Palestinian cause. All religious communities are welcome to participate."
    },
    {
      id: 4,
      title: "Film Screening: Voices from Gaza",
      date: "Dec 5, 2024",
      location: "Multan, Pakistan",
      description: "Documentary film screening featuring testimonies from Gaza residents, followed by a discussion on media representation."
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-palestine-white to-palestine-green/5">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Events & Announcements</h2>
          <p className="mt-4 text-lg text-palestine-black/80 max-w-2xl mx-auto">
            Upcoming events and important announcements related to Palestinian solidarity
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card bg-white overflow-hidden"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-palestine-red text-palestine-white text-sm font-bold px-3 py-1 rounded">
                    {event.date}
                  </span>
                  <span className="text-palestine-black/70 text-sm flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {event.location}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-palestine-black mb-3">{event.title}</h3>
                <p className="text-palestine-black/80 mb-4">{event.description}</p>
                <button className="btn-secondary text-sm">
                  Learn More
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="btn-primary">
            View All Events
          </button>
        </div>
      </div>
    </section>
  );
};

export default EventAnnouncements;