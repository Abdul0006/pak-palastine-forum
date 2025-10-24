import BlogCard from '@/components/BlogCard';
import { getAllBlogPosts } from '@/lib/blogService';
import { BlogPost } from '@/types';

// Switch to dynamic rendering to ensure fresh data
export const dynamic = 'force-dynamic';

const BlogsPage = async () => {
  const posts = await getAllBlogPosts();
  
  return (
    <div className="min-h-screen py-12 bg-palestine-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-palestine-black mb-4">Blogs & Updates</h1>
          <div className="w-20 h-1 bg-palestine-red mx-auto"></div>
          <p className="mt-4 text-lg text-palestine-black/80 max-w-2xl mx-auto">
            Stay updated with the latest news, events, and activities related to the Palestinian solidarity movement in Pakistan
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post: BlogPost) => (
            <BlogCard 
              key={post.id} 
              post={post} 
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogsPage;