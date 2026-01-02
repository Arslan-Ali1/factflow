
export interface Post {
  id: string;
  _id?: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  createdAt?: string;
  image: string;
  tags: string[];
  status: 'Published' | 'Draft';
}

export interface CategoryDetail {
  id: string;
  name: string;
  count: number;
}

export interface User {
  id: string;
  username: string;
  email: string;
  role: 'Admin' | 'Author' | 'Reader';
  dateJoined: string;
}

export interface SiteConfig {
  siteName: string;
  logoText: string;
  contactEmail: string;
  seoDescription: string;
  briefings: string[]; // Managed live briefings
}

export type Category = 'Technology' | 'Lifestyle' | 'Travel' | 'Finance' | 'Health' | 'Food' | 'AI';
