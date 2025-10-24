// Simple authentication utility for demo purposes
// In a real application, you should use proper authentication with a backend

import { User } from '@/types';
import { getUserByEmail } from './blogService';

const DEFAULT_ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123'; // Default password for demo

export const authenticateUser = async (email: string, password: string): Promise<User | null> => {
  // Find user by email
  let user = await getUserByEmail(email);
  
  // For demo purposes, if email is admin email, check against default password
  if (email === 'admin@pakpalestineforum.org' && password === DEFAULT_ADMIN_PASSWORD) {
    user = {
      id: 'demo-admin',
      username: 'admin',
      email: 'admin@pakpalestineforum.org',
      role: 'admin',
      password: DEFAULT_ADMIN_PASSWORD,
      createdAt: new Date().toISOString()
    };
  }
  
  // If user found and password matches (in a real app, passwords should be hashed)
  if (user && user.password === password) {
    return user;
  }
  
  return null;
};

export const getUserRoleFromCookie = (cookieHeader?: string): { authenticated: boolean; user: User | null } => {
  if (!cookieHeader) return { authenticated: false, user: null };
  
  // Parse the cookie header to find the admin_token
  const cookies = cookieHeader.split(';').map(c => c.trim());
  const tokenCookie = cookies.find(c => c.startsWith('admin_token='));
  
  if (!tokenCookie) return { authenticated: false, user: null };
  
  // In a real application, you would decode and verify the token
  // For this demo, we'll just check if it exists
  const tokenValue = tokenCookie.split('=')[1];
  
  if (tokenValue === 'authenticated') {
    // For demo purposes, assume a generic user
    return { 
      authenticated: true, 
      user: {
        id: 'demo-user',
        username: 'demo',
        email: 'demo@example.com',
        role: 'admin', // For demo purposes, assume admin role
        password: 'demo',
        createdAt: new Date().toISOString()
      }
    };
  }
  
  return { authenticated: false, user: null };
};