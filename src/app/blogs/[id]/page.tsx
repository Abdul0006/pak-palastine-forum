import { notFound } from 'next/navigation';
import { getBlogPostById, getAllBlogPosts } from '@/lib/blogService';
import { BlogPost } from '@/types';

interface BlogPostPageProps {
  params: {
    id: string;
  };
}

// Switch to dynamic rendering to ensure fresh data
export const dynamic = 'force-dynamic';

// For static generation, fetch all possible params
export async function generateStaticParams() {
  // Fetch all blog posts to generate static routes
  const posts = await getAllBlogPosts();
  return posts.map((post) => ({
    id: post.id,
  }));
}

const BlogPostPage = async ({ params }: BlogPostPageProps) => {
  const post = await getBlogPostById(params.id);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen py-12 bg-palestine-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-palestine-red/20">
          {post.imageUrl && (
            <div className="h-64 md:h-96 overflow-hidden">
              <img 
                src={post.imageUrl} 
                alt={post.title} 
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <div className="p-8">
            <div className="flex justify-between items-center mb-6">
              <span className="text-sm text-palestine-red font-medium">{post.date}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-palestine-black mb-6">{post.title}</h1>
            <div className="prose prose-lg max-w-none text-palestine-black/90">
              <p className="whitespace-pre-line">{post.content}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPostPage;