'use client';

import { motion } from 'framer-motion';
import { Video } from '@/types';
import { getAllVideos } from '@/lib/blogService';
import { useEffect, useState } from 'react';

const TikTokVideos = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const videoData = await getAllVideos();
        // Filter for TikTok videos only
        const tiktokVideos = videoData.filter(video => video.type === 'tiktok');
        setVideos(tiktokVideos);
      } catch (error) {
        console.error('Error fetching TikTok videos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  if (loading) {
    return (
      <section className="py-16 bg-gradient-to-br from-palestine-white to-palestine-green/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="section-title">TikTok Size Videos</h2>
            <p className="mt-4 text-lg text-palestine-black/80 max-w-2xl mx-auto">
              Short-form videos highlighting Palestinian culture, resilience, and solidarity
            </p>
          </div>
          <div className="text-center text-palestine-black/70">Loading videos...</div>
        </div>
      </section>
    );
  }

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
          <h2 className="section-title">TikTok Size Videos</h2>
          <p className="mt-4 text-lg text-palestine-black/80 max-w-2xl mx-auto">
            Short-form videos highlighting Palestinian culture, resilience, and solidarity
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card bg-white overflow-hidden flex flex-col"
            >
              <div className="relative pb-[100%] bg-palestine-red/10"> {/* Square aspect ratio for TikTok-style videos */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-palestine-red w-16 h-16 rounded-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="p-4 flex-grow">
                <h3 className="font-bold text-palestine-black mb-1 line-clamp-2">{video.title}</h3>
                <p className="text-palestine-red text-sm mb-2">{video.author || 'Unknown Creator'}</p>
                <p className="text-palestine-black/70 text-sm mb-3">{video.description}</p>
                <div className="flex items-center text-palestine-black/60 text-xs">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  {video.date}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="btn-primary">
            View More Videos
          </button>
        </div>
      </div>
    </section>
  );
};

export default TikTokVideos;