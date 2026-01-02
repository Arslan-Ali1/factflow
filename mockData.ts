
import { Post, CategoryDetail, User, SiteConfig } from './types';

const CATEGORIES: string[] = ['Technology', 'Lifestyle', 'Travel', 'Finance', 'Health', 'Food', 'AI'];

const generate100Posts = (): Post[] => {
  const posts: Post[] = [];
  const titles = [
    "The Evolution of High-Performance Web Architecture",
    "Data-Driven Guide to a Healthier Longevity",
    "Fact-Checking the Top Travel Destinations of 2025",
    "The Real Math Behind Decentralized Finance",
    "Nutritional Science for High-Performance Workflows",
    "Generative Intelligence: A FactFlow Deep Dive",
    "The Economics of Minimalism",
    "Verified Hardware: The Best Tech of the Year",
    "Remote Work Statistics: What the Data Shows",
    "Historical Truths of European Landmarks"
  ];

  for (let i = 1; i <= 100; i++) {
    const cat = CATEGORIES[i % CATEGORIES.length];
    const titleBase = titles[i % titles.length];
    posts.push({
      id: `post-${i}`,
      title: `${titleBase} - Report #${1000 + i}`,
      excerpt: `FactFlow analysis: Discover the raw data and verified insights behind ${titleBase}. Our team spent 40+ hours researching this ${cat} report.`,
      content: `
        <p class="mb-4 text-lg">Welcome to this <strong>FactFlow Verified Report</strong> on ${titleBase}. As part of our commitment to data integrity, we have cross-referenced multiple primary sources to bring you these findings in the ${cat} sector.</p>
        <h2 class="text-2xl font-black mt-8 mb-4">Research Findings</h2>
        <ul class="list-disc pl-6 mb-6 space-y-3">
          <li>Statistically significant trends observed in recent quarterly data.</li>
          <li>Why experts within ${cat} are shifting their focus to sustainable models.</li>
          <li>A detailed breakdown of the methodology used for this FactFlow analysis.</li>
        </ul>
        <p class="mb-6">The landscape of ${cat} is shifting rapidly, but the underlying truths remain consistent when viewed through a rigorous lens. Our analysts have spent significant time ensuring this information is current and actionable.</p>
        <blockquote class="bg-indigo-50 border-l-4 border-indigo-600 p-8 italic my-10 text-indigo-900 rounded-r-3xl">
          "At FactFlow, we believe that transparency is the ultimate currency of the modern web. This report on ${cat} exemplifies that mission."
        </blockquote>
      `,
      category: cat,
      author: i % 2 === 0 ? "Dr. Marcus Chen" : "Sarah Jenkins",
      date: new Date(Date.now() - (i * 86400000)).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      image: `https://picsum.photos/seed/factflow-${i}/1200/800`,
      tags: ['verified', cat.toLowerCase(), 'analysis'],
      status: 'Published'
    });
  }
  return posts;
};

const POSTS_KEY = 'factflow_posts_v3';
const CONFIG_KEY = 'factflow_config_v3';

export const getStoredPosts = (): Post[] => {
  const stored = localStorage.getItem(POSTS_KEY);
  if (stored) return JSON.parse(stored);
  const initial = generate100Posts();
  localStorage.setItem(POSTS_KEY, JSON.stringify(initial));
  return initial;
};

export const updateStoredPosts = (posts: Post[]) => {
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
};

export const getStoredCategories = (): CategoryDetail[] => {
  const posts = getStoredPosts();
  return CATEGORIES.map((c, i) => ({
    id: `cat-${i}`,
    name: c,
    count: posts.filter(p => p.category === c).length
  }));
};

export const getStoredUsers = (): User[] => {
  return [
    { id: 'u1', username: 'admin', email: 'admin@factflow.com', role: 'Admin', dateJoined: 'Jan 10, 2024' },
    { id: 'u2', username: 'sarah_j', email: 'sarah@factflow.com', role: 'Author', dateJoined: 'Feb 15, 2024' }
  ];
};

export const getSiteConfig = (): SiteConfig => {
  const stored = localStorage.getItem(CONFIG_KEY);
  if (stored) return JSON.parse(stored);
  const initial: SiteConfig = {
    siteName: 'FactFlow',
    logoText: 'FACTFLOW',
    contactEmail: 'support@factflow.com',
    seoDescription: 'High-performance blogging platform for verified insights.',
    briefings: [
      "Decentralized intelligence scaling by 40% in Q3.",
      "High-performance architecture reached 99.9% verified uptime.",
      "Remote work statistics show historical productivity gains.",
      "New nutritional science report published by Marcus Chen."
    ]
  };
  localStorage.setItem(CONFIG_KEY, JSON.stringify(initial));
  return initial;
};

export const updateSiteConfig = (config: SiteConfig) => {
  localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
};
