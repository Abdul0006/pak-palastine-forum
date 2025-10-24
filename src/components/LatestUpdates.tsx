'use client';

import { motion } from 'framer-motion';
import { BlogPost } from '@/types';
import Link from 'next/link';

interface LatestUpdatesProps {
  posts: BlogPost[];
}

const LatestUpdates = ({ posts }: LatestUpdatesProps) => {
  // Show only the 3 most recent posts
  const recentPosts = posts.slice(0, 3);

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
          <h2 className="section-title">Latest Updates</h2>
          <p className="mt-6 text-lg text-palestine-black/80 max-w-2xl mx-auto">
            Stay informed with the latest news and updates from the Palestinian solidarity movement in Pakistan
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recentPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card bg-white overflow-hidden"
            >
              {post.imageUrl && (
                <div className="h-48 overflow-hidden">
                  <img 
                    src={post.imageUrl} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              )}
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm text-palestine-red font-medium">{post.date}</span>
                </div>
                <h3 className="text-xl font-bold text-palestine-black mb-3 line-clamp-2">{post.title}</h3>
                <p className="text-palestine-black/70 mb-4 line-clamp-3">
                  {post.content.substring(0, 120)}...
                </p>
                <Link 
                  href={`/blogs/${post.id}`} 
                  className="text-palestine-red font-medium hover:text-palestine-green transition-colors duration-300 inline-flex items-center"
                >
                  Read More
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-4 w-4 ml-1" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link 
            href="/blogs" 
            className="btn-primary inline-block"
          >
            View All Updates
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LatestUpdates;