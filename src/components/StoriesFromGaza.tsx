'use client';

import { motion } from 'framer-motion';

const StoriesFromGaza = () => {
  const stories = [
    {
      id: 1,
      title: "Life Under Siege",
      author: "Ahmed Al-Masri",
      date: "Oct 22, 2024",
      excerpt: "A firsthand account of daily life in Gaza during the ongoing conflict, describing the resilience and solidarity of the people.",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "Voices of Hope",
      author: "Fatima Al-Hams",
      date: "Oct 20, 2024",
      excerpt: "Stories of hope and determination from children in Gaza, showing their dreams and aspirations despite the challenges.",
      readTime: "4 min read"
    },
    {
      id: 3,
      title: "Medical Crisis",
      author: "Dr. Omar Al-Akraa",
      date: "Oct 18, 2024",
      excerpt: "A doctor's perspective on the medical crisis in Gaza hospitals, highlighting the lack of supplies and overwhelmed staff.",
      readTime: "6 min read"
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
          <h2 className="section-title">Stories from Gaza & Palestine</h2>
          <p className="mt-4 text-lg text-palestine-black/80 max-w-2xl mx-auto">
            Real stories from people living through the conflict in Gaza and Palestine
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card bg-white overflow-hidden flex flex-col h-full"
            >
              <div className="p-6 flex-grow">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-palestine-red font-medium text-sm">{story.date}</span>
                  <span className="text-palestine-black/60 text-sm">{story.readTime}</span>
                </div>
                <h3 className="text-xl font-bold text-palestine-black mb-3">{story.title}</h3>
                <p className="text-palestine-black/70 mb-4 flex-grow">{story.excerpt}</p>
                <div className="text-palestine-black/80 text-sm">
                  By <span className="font-medium">{story.author}</span>
                </div>
              </div>
              <div className="px-6 pb-6">
                <button className="text-palestine-red font-medium hover:text-palestine-green transition-colors duration-300 inline-flex items-center">
                  Read Full Story
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-4 w-4 ml-1" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="btn-primary">
            Read All Stories
          </button>
        </div>
      </div>
    </section>
  );
};

export default StoriesFromGaza;