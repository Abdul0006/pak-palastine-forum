import { BlogPost, Video, User } from '@/types';

// In-memory storage for blog posts (in a real application, this would be a database)
let blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Massive Solidarity Rally Held in Karachi',
    content: 'Thousands of people gathered in Karachi to show solidarity with the Palestinian people. The rally featured speeches from prominent leaders and calls for immediate humanitarian aid to Gaza.',
    date: '2024-10-20',
    imageUrl: 'https://placehold.co/600x400/CE1126/FFFFFF?text=Solidarity+Rally+Karachi'
  },
  {
    id: '2',
    title: 'Students Organize Awareness Campaign at Universities',
    content: 'Student unions across Pakistan have launched awareness campaigns to educate their peers about the situation in Palestine. The campaign includes exhibitions, debates, and film screenings.',
    date: '2024-10-18',
    imageUrl: 'https://placehold.co/600x400/007A3D/FFFFFF?text=Student+Campaign'
  },
  {
    id: '3',
    title: 'Interfaith Solidarity Meeting in Lahore',
    content: 'Religious leaders from different communities came together in Lahore to condemn the violence in Palestine and call for peace. The meeting emphasized unity in diversity for the Palestinian cause.',
    date: '2024-10-15',
    imageUrl: 'https://placehold.co/600x400/000000/FFFFFF?text=Interfaith+Meeting'
  },
  {
    id: '4',
    title: 'Artists Create Palestine-Themed Murals',
    content: 'Local artists have created powerful murals in major cities to raise awareness about the Palestinian struggle. The murals depict the resilience and hope of the Palestinian people.',
    date: '2024-10-12',
    imageUrl: 'https://placehold.co/600x400/CE1126/FFFFFF?text=Solidarity+Art'
  },
  {
    id: '5',
    title: 'Humanitarian Aid Collection Drive',
    content: 'A nationwide drive to collect humanitarian aid for Palestinian refugees has begun. Donations of medical supplies, food, and clothing are being collected at various centers.',
    date: '2024-10-10',
    imageUrl: 'https://placehold.co/600x400/007A3D/FFFFFF?text=Aid+Drive'
  },
  {
    id: '6',
    title: 'Protests Continue Across Major Cities',
    content: 'Peaceful protests continue in Islamabad, Lahore, Karachi, and Peshawar. Demonstrators are calling for stronger government action to support Palestine at international forums.',
    date: '2024-10-08',
    imageUrl: 'https://placehold.co/600x400/000000/FFFFFF?text=City+Protests'
  }
];

// In-memory storage for videos
let videos: Video[] = [
  {
    id: 'v1',
    title: 'Children\'s Art from Gaza',
    description: 'Powerful artwork created by children in Gaza, showing their dreams and hopes for peace.',
    url: 'https://www.tiktok.com/@example/video/12345',
    date: '2024-10-22',
    type: 'tiktok',
    author: '@GazaVoices'
  },
  {
    id: 'v2',
    title: 'Documentary: Voices from Gaza',
    description: 'A comprehensive documentary featuring testimonies from Gaza residents about their experiences during the conflict.',
    url: 'https://www.youtube.com/watch?v=example',
    date: '2024-10-20',
    type: 'youtube',
    thumbnail: 'https://example.com/thumbnail.jpg',
    author: 'Palestinian Voices'
  },
  {
    id: 'v3',
    title: 'Solidarity Message from Pakistan',
    description: 'Heartfelt message of solidarity from the people of Pakistan to our brothers and sisters in Gaza.',
    url: 'https://www.tiktok.com/@example/video/67890',
    date: '2024-10-18',
    type: 'tiktok',
    author: '@PakistanStands'
  }
];

// In-memory storage for users
let users: User[] = [
  {
    id: 'u1',
    username: 'admin',
    email: 'admin@pakpalestineforum.org',
    role: 'admin',
    password: '$2b$10$8dZlR4K7y9y5Z8v9Z8v9Z.', // In a real app, this would be properly hashed
    createdAt: '2024-01-01'
  },
  {
    id: 'u2',
    username: 'editor1',
    email: 'editor@pakpalestineforum.org',
    role: 'editor',
    password: '$2b$10$8dZlR4K7y9y5Z8v9Z8v9Z.',
    createdAt: '2024-05-15'
  }
];

// Function to get all blog posts
export const getAllBlogPosts = async (): Promise<BlogPost[]> => {
  // Simulate a database call with a small delay
  await new Promise(resolve => setTimeout(resolve, 100));
  return blogPosts;
};

// Function to get a specific blog post by ID
export const getBlogPostById = async (id: string): Promise<BlogPost | undefined> => {
  // Simulate a database call with a small delay
  await new Promise(resolve => setTimeout(resolve, 100));
  return blogPosts.find(post => post.id === id);
};

// Function to add a new blog post
export const addBlogPost = async (postData: Omit<BlogPost, 'id'>): Promise<BlogPost> => {
  // Simulate a database call with a small delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const newPost: BlogPost = {
    ...postData,
    id: Date.now().toString() // Generate a simple ID based on timestamp
  };
  
  blogPosts.unshift(newPost); // Add to the beginning of the array
  return newPost;
};

// Function to update a blog post
export const updateBlogPost = async (id: string, postData: Partial<BlogPost>): Promise<BlogPost | undefined> => {
  // Simulate a database call with a small delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const index = blogPosts.findIndex(post => post.id === id);
  if (index !== -1) {
    blogPosts[index] = { ...blogPosts[index], ...postData };
    return blogPosts[index];
  }
  return undefined;
};

// Function to delete a blog post
export const deleteBlogPost = async (id: string): Promise<boolean> => {
  // Simulate a database call with a small delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const initialLength = blogPosts.length;
  blogPosts = blogPosts.filter(post => post.id !== id);
  return blogPosts.length < initialLength;
};

// Video functions
export const getAllVideos = async (): Promise<Video[]> => {
  // Simulate a database call with a small delay
  await new Promise(resolve => setTimeout(resolve, 100));
  return videos;
};

export const getVideoById = async (id: string): Promise<Video | undefined> => {
  // Simulate a database call with a small delay
  await new Promise(resolve => setTimeout(resolve, 100));
  return videos.find(video => video.id === id);
};

export const addVideo = async (videoData: Omit<Video, 'id'>): Promise<Video> => {
  // Simulate a database call with a small delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const newVideo: Video = {
    ...videoData,
    id: `v${Date.now()}` // Generate a simple ID based on timestamp
  };
  
  videos.unshift(newVideo); // Add to the beginning of the array
  return newVideo;
};

export const updateVideo = async (id: string, videoData: Partial<Video>): Promise<Video | undefined> => {
  // Simulate a database call with a small delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const index = videos.findIndex(video => video.id === id);
  if (index !== -1) {
    videos[index] = { ...videos[index], ...videoData };
    return videos[index];
  }
  return undefined;
};

export const deleteVideo = async (id: string): Promise<boolean> => {
  // Simulate a database call with a small delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const initialLength = videos.length;
  videos = videos.filter(video => video.id !== id);
  return videos.length < initialLength;
};

// User functions
export const getAllUsers = async (): Promise<User[]> => {
  // Simulate a database call with a small delay
  await new Promise(resolve => setTimeout(resolve, 100));
  return users;
};

export const getUserById = async (id: string): Promise<User | undefined> => {
  // Simulate a database call with a small delay
  await new Promise(resolve => setTimeout(resolve, 100));
  return users.find(user => user.id === id);
};

export const getUserByEmail = async (email: string): Promise<User | undefined> => {
  // Simulate a database call with a small delay
  await new Promise(resolve => setTimeout(resolve, 100));
  return users.find(user => user.email === email);
};

export const addUser = async (userData: Omit<User, 'id'>): Promise<User> => {
  // Simulate a database call with a small delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const newUser: User = {
    ...userData,
    id: `u${Date.now()}` // Generate a simple ID based on timestamp
  };
  
  users.push(newUser);
  return newUser;
};

export const updateUser = async (id: string, userData: Partial<User>): Promise<User | undefined> => {
  // Simulate a database call with a small delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const index = users.findIndex(user => user.id === id);
  if (index !== -1) {
    users[index] = { ...users[index], ...userData };
    return users[index];
  }
  return undefined;
};

export const deleteUser = async (id: string): Promise<boolean> => {
  // Simulate a database call with a small delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const initialLength = users.length;
  users = users.filter(user => user.id !== id);
  return users.length < initialLength;
};