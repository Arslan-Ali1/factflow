
import { Post, User, CategoryDetail } from '../types';
import { 
  getStoredPosts, updateStoredPosts, 
  getStoredCategories, 
  getStoredUsers 
} from '../mockData';

const API_URL = 'http://localhost:5000/api';

const getHeaders = () => {
  const token = localStorage.getItem('factflow_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
};

// Check if we are in localized mode (for sandbox environments)
const isLocalMode = true; 

export const apiService = {
  login: async (email: string, password: string) => {
    if (isLocalMode) {
      if (email === 'admin@factflow.com' || email === 'admin') {
        localStorage.setItem('factflow_admin_auth', 'true');
        return { name: 'Admin User', email: 'admin@factflow.com' };
      }
      throw new Error('Invalid credentials');
    }
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      if (!res.ok) throw new Error('Login failed');
      const data = await res.json();
      localStorage.setItem('factflow_token', data.token);
      localStorage.setItem('factflow_admin_auth', 'true');
      return data;
    } catch {
      // Automatic silent fallback
      if (email === 'admin@factflow.com' || email === 'admin') {
        localStorage.setItem('factflow_admin_auth', 'true');
        return { name: 'Admin User', email: 'admin@factflow.com' };
      }
      throw new Error('Intelligence service unreachable.');
    }
  },

  getBlogs: async (): Promise<Post[]> => {
    try {
      const res = await fetch(`${API_URL}/blogs`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      return Array.isArray(data) ? data : [];
    } catch {
      return getStoredPosts() || [];
    }
  },

  getBlog: async (id: string): Promise<Post | null> => {
    try {
      const res = await fetch(`${API_URL}/blogs/${id}`);
      if (!res.ok) throw new Error();
      return await res.json();
    } catch {
      const posts = getStoredPosts() || [];
      return posts.find(p => p.id === id || p._id === id) || null;
    }
  },

  createBlog: async (blogData: Partial<Post>) => {
    try {
      const res = await fetch(`${API_URL}/blogs`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ ...blogData, tags: blogData.tags || [] })
      });
      if (!res.ok) throw new Error();
      return await res.json();
    } catch {
      const posts = getStoredPosts() || [];
      const newPost = { 
        ...blogData, 
        id: `post-${Date.now()}`, 
        date: new Date().toLocaleDateString(),
        createdAt: new Date().toISOString(),
        tags: blogData.tags || []
      } as Post;
      updateStoredPosts([newPost, ...posts]);
      return newPost;
    }
  },

  updateBlog: async (id: string, blogData: Partial<Post>) => {
    try {
      const res = await fetch(`${API_URL}/blogs/${id}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(blogData)
      });
      if (!res.ok) throw new Error();
      return await res.json();
    } catch {
      const posts = getStoredPosts() || [];
      const updated = posts.map(p => (p.id === id || p._id === id) ? { ...p, ...blogData } : p) as Post[];
      updateStoredPosts(updated);
      return { ...blogData, id };
    }
  },

  deleteBlog: async (id: string) => {
    try {
      const res = await fetch(`${API_URL}/blogs/${id}`, {
        method: 'DELETE',
        headers: getHeaders()
      });
      if (!res.ok) throw new Error();
      return await res.json();
    } catch {
      const posts = getStoredPosts() || [];
      const updated = posts.filter(p => p.id !== id && p._id !== id);
      updateStoredPosts(updated);
      return { message: 'Removed locally' };
    }
  },

  getCategories: async (): Promise<CategoryDetail[]> => {
    try {
      const res = await fetch(`${API_URL}/categories`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      return Array.isArray(data) ? data : [];
    } catch {
      return getStoredCategories() || [];
    }
  },

  getUsers: async (): Promise<User[]> => {
    try {
      const res = await fetch(`${API_URL}/users`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      return Array.isArray(data) ? data : [];
    } catch {
      return getStoredUsers() || [];
    }
  }
};
