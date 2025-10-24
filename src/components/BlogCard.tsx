'use client';

import { motion } from 'framer-motion';
import { BlogPost } from '@/types';

interface BlogCardProps {
  post: BlogPost;
  onClick?: () => void;
}

const BlogCard = ({ post, onClick }: BlogCardProps) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden border border-palestine-red/20 hover:shadow-xl transition-all duration-300 cursor-pointer"
      onClick={onClick}
    >
      {post.imageUrl && (
        <div className="h-48 overflow-hidden">
          <motion.img 
            src={post.imageUrl} 
            alt={post.title} 
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.5 }}
          />
        </div>
      )}
      <div className="p-6">
        <motion.div 
          className="flex justify-between items-center mb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <span className="text-sm text-palestine-red font-medium">{post.date}</span>
        </motion.div>
        <motion.h3 
          className="text-xl font-bold text-palestine-black mb-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {post.title}
        </motion.h3>
        <motion.p 
          className="text-palestine-black/70 mb-4 line-clamp-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {post.content.substring(0, 150)}...
        </motion.p>
      </div>
    </motion.div>
  );
};

export default BlogCard;