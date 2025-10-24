'use client';

import { motion } from 'framer-motion';
import { Video } from '@/types';
import { getAllVideos } from '@/lib/blogService';
import { useEffect, useState } from 'react';

const YouTubeVideos = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const videoData = await getAllVideos();
        // Filter for YouTube videos only
        const youtubeVideos = videoData.filter(video => video.type === 'youtube');
        setVideos(youtubeVideos);
      } catch (error) {
        console.error('Error fetching YouTube videos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  if (loading) {
    return (
      <section className="py-16 bg-gradient-to-br from-palestine-white to-palestine-black/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-title">YouTube Videos</h2>
            <p className="mt-4 text-lg text-palestine-black/80 max-w-2xl mx-auto">
              Long-form content providing in-depth analysis and stories about Palestine
            </p>
          </div>
          <div className="text-center text-palestine-black/70">Loading videos...</div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gradient-to-br from-palestine-white to-palestine-black/5">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">YouTube Videos</h2>
          <p className="mt-4 text-lg text-palestine-black/80 max-w-2xl mx-auto">
            Long-form content providing in-depth analysis and stories about Palestine
          </p>
        </motion.div>

        <div className="space-y-8">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card bg-white p-6 flex flex-col md:flex-row"
            >
              <div className="md:w-1/3 mb-4 md:mb-0 md:mr-6">
                <div className="relative pb-[56.25%] bg-palestine-red/10 rounded-lg"> {/* 16:9 aspect ratio */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-palestine-red w-16 h-16 rounded-full flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="mt-2 text-palestine-black/60 text-sm flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {video.date}
                </div>
              </div>
              <div className="md:w-2/3">
                <h3 className="text-xl font-bold text-palestine-black mb-2">{video.title}</h3>
                <div className="flex flex-wrap items-center text-palestine-black/70 text-sm mb-3">
                  <span className="mr-4">{video.author || 'Unknown Creator'}</span>
                  <span>{video.date}</span>
                </div>
                <p className="text-palestine-black/80 mb-4">{video.description}</p>
                <a 
                  href={video.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-palestine-red font-medium hover:text-palestine-green transition-colors duration-300 inline-flex items-center"
                >
                  Watch Video
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-4 w-4 ml-1" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="btn-primary">
            View All Videos
          </button>
        </div>
      </div>
    </section>
  );
};

export default YouTubeVideos;