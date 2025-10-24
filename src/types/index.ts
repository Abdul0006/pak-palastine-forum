export interface BlogPost {
  id: string;
  title: string;
  content: string;
  date: string;
  imageUrl?: string;
}

export interface Video {
  id: string;
  title: string;
  description: string;
  url: string; // TikTok or YouTube URL
  date: string;
  type: 'tiktok' | 'youtube'; // Short or long form video
  thumbnail?: string;
  author?: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'editor' | 'moderator';
  password: string; // In a real app, this would be hashed
  createdAt: string;
}