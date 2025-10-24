'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BlogPost, Video, User } from '@/types';
import { addBlogPost, addVideo, getAllUsers, addUser, deleteUser, getAllBlogPosts, deleteBlogPost, getAllVideos, deleteVideo } from '@/lib/blogService';
import { useRouter } from 'next/navigation';

type TabType = 'blog' | 'video' | 'users';

const AdminDashboard = () => {
  const router = useRouter();
  
  // State for blog form
  const [blogForm, setBlogForm] = useState({
    title: '',
    content: '',
    date: new Date().toISOString().split('T')[0], // Today's date in YYYY-MM-DD format
    imageUrl: ''
  });
  
  // State for video form
  const [videoForm, setVideoForm] = useState({
    title: '',
    description: '',
    url: '',
    date: new Date().toISOString().split('T')[0],
    type: 'tiktok' as 'tiktok' | 'youtube',
    thumbnail: '',
    author: ''
  });
  
  // State for user form
  const [userForm, setUserForm] = useState({
    username: '',
    email: '',
    password: '',
    role: 'editor' as 'admin' | 'editor' | 'moderator'
  });
  
  const [activeTab, setActiveTab] = useState<TabType>('blog');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [users, setUsers] = useState<User[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [videos, setVideos] = useState<Video[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [loadingBlogPosts, setLoadingBlogPosts] = useState(true);
  const [loadingVideos, setLoadingVideos] = useState(true);

  // Load data based on active tab
  useEffect(() => {
    if (activeTab === 'users') {
      loadUsers();
    } else if (activeTab === 'blog') {
      loadBlogPosts();
    } else if (activeTab === 'video') {
      loadVideos();
    }
  }, [activeTab]);

  const loadUsers = async () => {
    try {
      setLoadingUsers(true);
      const userData = await getAllUsers();
      setUsers(userData);
    } catch (error) {
      setSubmitError('Error loading users. Please try again.');
    } finally {
      setLoadingUsers(false);
    }
  };

  const loadBlogPosts = async () => {
    try {
      setLoadingBlogPosts(true);
      const blogData = await getAllBlogPosts();
      setBlogPosts(blogData);
    } catch (error) {
      setSubmitError('Error loading blog posts. Please try again.');
    } finally {
      setLoadingBlogPosts(false);
    }
  };

  const loadVideos = async () => {
    try {
      setLoadingVideos(true);
      const videoData = await getAllVideos();
      setVideos(videoData);
    } catch (error) {
      setSubmitError('Error loading videos. Please try again.');
    } finally {
      setLoadingVideos(false);
    }
  };

  const handleBlogChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setBlogForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setVideoForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUserChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setUserForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleVideoTypeChange = (type: 'tiktok' | 'youtube') => {
    setVideoForm(prev => ({
      ...prev,
      type
    }));
  };

  const handleBlogSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');
    
    try {
      // Create the new blog post using our service
      const newPost = await addBlogPost({
        title: blogForm.title,
        content: blogForm.content,
        date: blogForm.date,
        imageUrl: blogForm.imageUrl || undefined
      });
      
      // Reset form and show success message
      setBlogForm({
        title: '',
        content: '',
        date: new Date().toISOString().split('T')[0],
        imageUrl: ''
      });
      setSubmitSuccess(true);
      
      // Refresh the posts list
      loadBlogPosts();
      
      // Hide success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      setSubmitError('There was an error creating the blog post. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVideoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');
    
    try {
      // Create the new video using our service
      const newVideo = await addVideo({
        title: videoForm.title,
        description: videoForm.description,
        url: videoForm.url,
        date: videoForm.date,
        type: videoForm.type,
        thumbnail: videoForm.thumbnail || undefined,
        author: videoForm.author || undefined
      });
      
      // Reset form and show success message
      setVideoForm({
        title: '',
        description: '',
        url: '',
        date: new Date().toISOString().split('T')[0],
        type: 'tiktok',
        thumbnail: '',
        author: ''
      });
      setSubmitSuccess(true);
      
      // Refresh the videos list
      loadVideos();
      
      // Hide success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      setSubmitError('There was an error creating the video. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUserSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');
    
    try {
      // Create the new user using our service
      const newUser = await addUser({
        username: userForm.username,
        email: userForm.email,
        password: userForm.password, // In a real app, this would be hashed
        role: userForm.role,
        createdAt: new Date().toISOString().split('T')[0]
      });
      
      // Reset form and show success message
      setUserForm({
        username: '',
        email: '',
        password: '',
        role: 'editor'
      });
      setSubmitSuccess(true);
      
      // Refresh the users list
      loadUsers();
      
      // Hide success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      setSubmitError('There was an error creating the user. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUserDelete = async (userId: string) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    
    try {
      const result = await deleteUser(userId);
      if (result) {
        setSubmitSuccess(true);
        // Refresh the users list
        loadUsers();
        // Hide success message after 5 seconds
        setTimeout(() => setSubmitSuccess(false), 5000);
      } else {
        setSubmitError('Error deleting user. Please try again.');
      }
    } catch (error) {
      setSubmitError('There was an error deleting the user. Please try again.');
    }
  };

  const handleBlogDelete = async (postId: string) => {
    if (!window.confirm('Are you sure you want to delete this blog post?')) return;
    
    try {
      const result = await deleteBlogPost(postId);
      if (result) {
        setSubmitSuccess(true);
        // Refresh the blog posts list
        loadBlogPosts();
        // Hide success message after 5 seconds
        setTimeout(() => setSubmitSuccess(false), 5000);
      } else {
        setSubmitError('Error deleting blog post. Please try again.');
      }
    } catch (error) {
      setSubmitError('There was an error deleting the blog post. Please try again.');
    }
  };

  const handleVideoDelete = async (videoId: string) => {
    if (!window.confirm('Are you sure you want to delete this video?')) return;
    
    try {
      const result = await deleteVideo(videoId);
      if (result) {
        setSubmitSuccess(true);
        // Refresh the videos list
        loadVideos();
        // Hide success message after 5 seconds
        setTimeout(() => setSubmitSuccess(false), 5000);
      } else {
        setSubmitError('Error deleting video. Please try again.');
      }
    } catch (error) {
      setSubmitError('There was an error deleting the video. Please try again.');
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', {
        method: 'POST',
      });
      // Clear the cookie from the browser as well
      document.cookie = 'admin_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
      router.push('/admin/login');
      router.refresh();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <div className="min-h-screen py-12 bg-palestine-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-between items-center mb-12"
        >
          <div>
            <h1 className="text-4xl font-bold text-palestine-black">Admin Dashboard</h1>
            <p className="mt-2 text-palestine-black/80">
              Manage content and users for the Pak Palestine Forum
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center bg-palestine-black text-palestine-white font-medium py-2 px-4 rounded-lg hover:bg-palestine-red transition-colors duration-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout
          </button>
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex border-b border-palestine-black/20 mb-8">
          <button
            className={`py-3 px-6 font-medium text-lg ${
              activeTab === 'blog'
                ? 'text-palestine-red border-b-2 border-palestine-red'
                : 'text-palestine-black/70 hover:text-palestine-red'
            }`}
            onClick={() => setActiveTab('blog')}
          >
            Blog Posts
          </button>
          <button
            className={`py-3 px-6 font-medium text-lg ${
              activeTab === 'video'
                ? 'text-palestine-red border-b-2 border-palestine-red'
                : 'text-palestine-black/70 hover:text-palestine-red'
            }`}
            onClick={() => setActiveTab('video')}
          >
            Video Content
          </button>
          <button
            className={`py-3 px-6 font-medium text-lg ${
              activeTab === 'users'
                ? 'text-palestine-red border-b-2 border-palestine-red'
                : 'text-palestine-black/70 hover:text-palestine-red'
            }`}
            onClick={() => setActiveTab('users')}
          >
            User Management
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white p-8 rounded-xl shadow-lg border border-palestine-red/20"
        >
          {submitSuccess && (
            <div className="mb-6 p-4 bg-palestine-green/10 text-palestine-green rounded-lg border border-palestine-green">
              Operation completed successfully!
            </div>
          )}
          
          {submitError && (
            <div className="mb-6 p-4 bg-palestine-red/10 text-palestine-red rounded-lg border border-palestine-red">
              {submitError}
            </div>
          )}

          {/* Blog Management */}
          {activeTab === 'blog' && (
            <div>
              <h2 className="text-2xl font-bold text-palestine-black mb-6">Manage Blog Posts</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Add Blog Form */}
                <div>
                  <h3 className="text-xl font-bold text-palestine-black mb-4">Create New Blog Post</h3>
                  <form onSubmit={handleBlogSubmit}>
                    <div className="mb-4">
                      <label htmlFor="blog-title" className="block text-palestine-black font-medium mb-2">Title</label>
                      <input
                        type="text"
                        id="blog-title"
                        name="title"
                        value={blogForm.title}
                        onChange={handleBlogChange}
                        required
                        className="w-full px-4 py-3 border border-palestine-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-palestine-red focus:border-transparent"
                        placeholder="Enter blog post title"
                      />
                    </div>
                    
                    <div className="mb-4">
                      <label htmlFor="blog-date" className="block text-palestine-black font-medium mb-2">Date</label>
                      <input
                        type="date"
                        id="blog-date"
                        name="date"
                        value={blogForm.date}
                        onChange={handleBlogChange}
                        required
                        className="w-full px-4 py-3 border border-palestine-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-palestine-red focus:border-transparent"
                      />
                    </div>
                    
                    <div className="mb-4">
                      <label htmlFor="blog-imageUrl" className="block text-palestine-black font-medium mb-2">Image URL (Optional)</label>
                      <input
                        type="text"
                        id="blog-imageUrl"
                        name="imageUrl"
                        value={blogForm.imageUrl}
                        onChange={handleBlogChange}
                        className="w-full px-4 py-3 border border-palestine-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-palestine-red focus:border-transparent"
                        placeholder="https://example.com/image.jpg"
                      />
                    </div>
                    
                    <div className="mb-6">
                      <label htmlFor="blog-content" className="block text-palestine-black font-medium mb-2">Content</label>
                      <textarea
                        id="blog-content"
                        name="content"
                        value={blogForm.content}
                        onChange={handleBlogChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 border border-palestine-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-palestine-red focus:border-transparent"
                        placeholder="Write your blog post content here..."
                      ></textarea>
                    </div>
                    
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full py-3 px-6 bg-palestine-red text-palestine-white font-bold rounded-lg hover:bg-palestine-green transition-colors duration-300 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                    >
                      {isSubmitting ? 'Creating Blog Post...' : 'Create Blog Post'}
                    </button>
                  </form>
                </div>
                
                {/* Blog Posts List */}
                <div>
                  <h3 className="text-xl font-bold text-palestine-black mb-4">Existing Blog Posts</h3>
                  {loadingBlogPosts ? (
                    <p className="text-palestine-black/70">Loading blog posts...</p>
                  ) : (
                    <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                      {blogPosts.map((post) => (
                        <div 
                          key={post.id} 
                          className="flex justify-between items-start p-4 border border-palestine-black/20 rounded-lg"
                        >
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-palestine-black truncate">{post.title}</p>
                            <p className="text-sm text-palestine-black/70 truncate">{post.content.substring(0, 80)}...</p>
                            <span className="text-xs text-palestine-black/60">{post.date}</span>
                          </div>
                          <button
                            onClick={() => handleBlogDelete(post.id)}
                            className="text-palestine-red hover:text-palestine-black ml-4 flex-shrink-0"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Video Management */}
          {activeTab === 'video' && (
            <div>
              <h2 className="text-2xl font-bold text-palestine-black mb-6">Manage Videos</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Add Video Form */}
                <div>
                  <h3 className="text-xl font-bold text-palestine-black mb-4">Add New Video</h3>
                  <form onSubmit={handleVideoSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label htmlFor="video-title" className="block text-palestine-black font-medium mb-2">Title</label>
                        <input
                          type="text"
                          id="video-title"
                          name="title"
                          value={videoForm.title}
                          onChange={handleVideoChange}
                          required
                          className="w-full px-4 py-3 border border-palestine-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-palestine-red focus:border-transparent"
                          placeholder="Enter video title"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-palestine-black font-medium mb-2">Video Type</label>
                        <div className="flex space-x-4">
                          <button
                            type="button"
                            className={`px-4 py-2 rounded-lg ${
                              videoForm.type === 'tiktok'
                                ? 'bg-palestine-red text-palestine-white'
                                : 'bg-palestine-black/10 text-palestine-black'
                            }`}
                            onClick={() => handleVideoTypeChange('tiktok')}
                          >
                            TikTok
                          </button>
                          <button
                            type="button"
                            className={`px-4 py-2 rounded-lg ${
                              videoForm.type === 'youtube'
                                ? 'bg-palestine-red text-palestine-white'
                                : 'bg-palestine-black/10 text-palestine-black'
                            }`}
                            onClick={() => handleVideoTypeChange('youtube')}
                          >
                            YouTube
                          </button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <label htmlFor="video-url" className="block text-palestine-black font-medium mb-2">Video URL</label>
                      <input
                        type="url"
                        id="video-url"
                        name="url"
                        value={videoForm.url}
                        onChange={handleVideoChange}
                        required
                        className="w-full px-4 py-3 border border-palestine-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-palestine-red focus:border-transparent"
                        placeholder="Paste TikTok or YouTube URL"
                      />
                    </div>
                    
                    <div className="mb-4">
                      <label htmlFor="video-author" className="block text-palestine-black font-medium mb-2">Author/Creator (Optional)</label>
                      <input
                        type="text"
                        id="video-author"
                        name="author"
                        value={videoForm.author}
                        onChange={handleVideoChange}
                        className="w-full px-4 py-3 border border-palestine-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-palestine-red focus:border-transparent"
                        placeholder="Video creator name"
                      />
                    </div>
                    
                    <div className="mb-4">
                      <label htmlFor="video-thumbnail" className="block text-palestine-black font-medium mb-2">Thumbnail URL (Optional)</label>
                      <input
                        type="text"
                        id="video-thumbnail"
                        name="thumbnail"
                        value={videoForm.thumbnail}
                        onChange={handleVideoChange}
                        className="w-full px-4 py-3 border border-palestine-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-palestine-red focus:border-transparent"
                        placeholder="https://example.com/thumbnail.jpg"
                      />
                    </div>
                    
                    <div className="mb-4">
                      <label htmlFor="video-date" className="block text-palestine-black font-medium mb-2">Date</label>
                      <input
                        type="date"
                        id="video-date"
                        name="date"
                        value={videoForm.date}
                        onChange={handleVideoChange}
                        required
                        className="w-full px-4 py-3 border border-palestine-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-palestine-red focus:border-transparent"
                      />
                    </div>
                    
                    <div className="mb-6">
                      <label htmlFor="video-description" className="block text-palestine-black font-medium mb-2">Description</label>
                      <textarea
                        id="video-description"
                        name="description"
                        value={videoForm.description}
                        onChange={handleVideoChange}
                        required
                        rows={3}
                        className="w-full px-4 py-3 border border-palestine-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-palestine-red focus:border-transparent"
                        placeholder="Describe the video content..."
                      ></textarea>
                    </div>
                    
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full py-3 px-6 bg-palestine-red text-palestine-white font-bold rounded-lg hover:bg-palestine-green transition-colors duration-300 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                    >
                      {isSubmitting ? 'Adding Video...' : 'Add Video'}
                    </button>
                  </form>
                </div>
                
                {/* Videos List */}
                <div>
                  <h3 className="text-xl font-bold text-palestine-black mb-4">Existing Videos</h3>
                  {loadingVideos ? (
                    <p className="text-palestine-black/70">Loading videos...</p>
                  ) : (
                    <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                      {videos.map((video) => (
                        <div 
                          key={video.id} 
                          className="flex justify-between items-start p-4 border border-palestine-black/20 rounded-lg"
                        >
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-palestine-black truncate">{video.title}</p>
                            <p className="text-sm text-palestine-black/70 truncate">{video.description.substring(0, 80)}...</p>
                            <div className="flex items-center text-xs text-palestine-black/60 mt-1">
                              <span>{video.type === 'tiktok' ? 'TikTok' : 'YouTube'}</span>
                              <span className="mx-2">•</span>
                              <span>{video.date}</span>
                              {video.author && (
                                <>
                                  <span className="mx-2">•</span>
                                  <span>By {video.author}</span>
                                </>
                              )}
                            </div>
                          </div>
                          <button
                            onClick={() => handleVideoDelete(video.id)}
                            className="text-palestine-red hover:text-palestine-black ml-4 flex-shrink-0"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* User Management */}
          {activeTab === 'users' && (
            <div>
              <h2 className="text-2xl font-bold text-palestine-black mb-6">Manage Users</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Add User Form */}
                <div>
                  <h3 className="text-xl font-bold text-palestine-black mb-4">Add New User</h3>
                  <form onSubmit={handleUserSubmit}>
                    <div className="mb-4">
                      <label htmlFor="username" className="block text-palestine-black font-medium mb-2">Username</label>
                      <input
                        type="text"
                        id="username"
                        name="username"
                        value={userForm.username}
                        onChange={handleUserChange}
                        required
                        className="w-full px-4 py-3 border border-palestine-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-palestine-red focus:border-transparent"
                        placeholder="Enter username"
                      />
                    </div>
                    
                    <div className="mb-4">
                      <label htmlFor="email" className="block text-palestine-black font-medium mb-2">Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={userForm.email}
                        onChange={handleUserChange}
                        required
                        className="w-full px-4 py-3 border border-palestine-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-palestine-red focus:border-transparent"
                        placeholder="Enter email"
                      />
                    </div>
                    
                    <div className="mb-4">
                      <label htmlFor="password" className="block text-palestine-black font-medium mb-2">Password</label>
                      <input
                        type="password"
                        id="password"
                        name="password"
                        value={userForm.password}
                        onChange={handleUserChange}
                        required
                        className="w-full px-4 py-3 border border-palestine-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-palestine-red focus:border-transparent"
                        placeholder="Enter password"
                      />
                    </div>
                    
                    <div className="mb-6">
                      <label htmlFor="role" className="block text-palestine-black font-medium mb-2">Role</label>
                      <select
                        id="role"
                        name="role"
                        value={userForm.role}
                        onChange={handleUserChange}
                        className="w-full px-4 py-3 border border-palestine-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-palestine-red focus:border-transparent"
                      >
                        <option value="editor">Editor</option>
                        <option value="moderator">Moderator</option>
                        <option value="admin">Admin</option>
                      </select>
                    </div>
                    
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full py-3 px-6 bg-palestine-red text-palestine-white font-bold rounded-lg hover:bg-palestine-green transition-colors duration-300 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                    >
                      {isSubmitting ? 'Adding User...' : 'Add User'}
                    </button>
                  </form>
                </div>
                
                {/* Users List */}
                <div>
                  <h3 className="text-xl font-bold text-palestine-black mb-4">Existing Users</h3>
                  {loadingUsers ? (
                    <p className="text-palestine-black/70">Loading users...</p>
                  ) : (
                    <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                      {users.map((user) => (
                        <div 
                          key={user.id} 
                          className="flex justify-between items-center p-4 border border-palestine-black/20 rounded-lg"
                        >
                          <div>
                            <p className="font-medium text-palestine-black">{user.username}</p>
                            <p className="text-sm text-palestine-black/70">{user.email}</p>
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              user.role === 'admin' ? 'bg-palestine-red text-palestine-white' :
                              user.role === 'moderator' ? 'bg-palestine-green text-palestine-white' :
                              'bg-palestine-black text-palestine-white'
                            }`}>
                              {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                            </span>
                          </div>
                          {user.role !== 'admin' && ( // Don't allow deletion of admin users
                            <button
                              onClick={() => handleUserDelete(user.id)}
                              className="text-palestine-red hover:text-palestine-black"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;