
import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { apiService } from '../services/api';
import { getSiteConfig } from '../mockData';
import { Post, Category } from '../types';
import { ChevronLeft, ChevronRight, Clock, User as UserIcon, Loader2, Sparkles, TrendingUp, Search } from 'lucide-react';

const CATEGORIES: Category[] = ['Technology', 'Lifestyle', 'Travel', 'Finance', 'Health', 'Food', 'AI'];
const POSTS_PER_PAGE = 9;

const Home: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [allPosts, setAllPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [config, setConfig] = useState(getSiteConfig());
  
  const query = searchParams.get('q') || '';
  const selectedCat = searchParams.get('cat') || '';
  const page = parseInt(searchParams.get('page') || '1');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await apiService.getBlogs();
        // Ensure data is array and filter only Published posts for Home
        const publishedOnly = (Array.isArray(data) ? data : []).filter(p => p.status === 'Published');
        setAllPosts(publishedOnly);
      } catch (err) {
        console.error("Failed to fetch posts", err);
        setAllPosts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);
  
  const filteredPosts = useMemo(() => {
    const lowerQuery = query.toLowerCase().trim();
    const postsToFilter = Array.isArray(allPosts) ? allPosts : [];
    
    return postsToFilter.filter(p => {
      const matchesSearch = !lowerQuery || 
                            p.title.toLowerCase().includes(lowerQuery) || 
                            p.excerpt.toLowerCase().includes(lowerQuery) ||
                            p.author.toLowerCase().includes(lowerQuery);
      
      const matchesCat = selectedCat ? p.category === selectedCat : true;
      return matchesSearch && matchesCat;
    });
  }, [allPosts, query, selectedCat]);

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const currentPosts = filteredPosts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);
  const featuredPost = Array.isArray(allPosts) && allPosts.length > 0 ? allPosts[0] : null;

  const handlePageChange = (newPage: number) => {
    setSearchParams(prev => {
      prev.set('page', newPage.toString());
      return prev;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const setCategory = (cat: string) => {
    setSearchParams(prev => {
      if (cat) prev.set('cat', cat);
      else prev.delete('cat');
      prev.set('page', '1');
      return prev;
    });
  };

  if (loading) return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center space-y-6">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
        <Sparkles className="absolute inset-0 m-auto text-indigo-600 animate-pulse" size={20} />
      </div>
      <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400">Syncing Intelligence...</p>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* Live Briefing Managed Marquee */}
      <div className="mb-10 bg-slate-950 py-4 px-6 rounded-[2rem] flex items-center overflow-hidden border border-slate-800 shadow-2xl shadow-indigo-200/20">
        <div className="flex items-center text-indigo-400 font-black text-[10px] uppercase tracking-[0.3em] mr-8 shrink-0 relative z-10">
          <TrendingUp size={14} className="mr-3" /> Live Feed:
        </div>
        <div className="whitespace-nowrap flex space-x-16 animate-marquee text-slate-300 text-[11px] font-bold tracking-wide">
          {config.briefings.map((brief, i) => (
            <React.Fragment key={i}>
              <span>{brief}</span>
              <span className="text-indigo-600 font-black">•</span>
            </React.Fragment>
          ))}
          {/* Duplicate for seamless loop */}
          {config.briefings.map((brief, i) => (
            <React.Fragment key={`dup-${i}`}>
              <span>{brief}</span>
              <span className="text-indigo-600 font-black">•</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Hero Section */}
      {!query && !selectedCat && page === 1 && featuredPost && (
        <section className="mb-20 animate-in zoom-in-95 duration-1000">
          <Link to={`/post/${featuredPost.id || featuredPost._id}`} className="group relative block overflow-hidden rounded-[4rem] h-[600px] shadow-2xl shadow-indigo-100/50">
            <img src={featuredPost.image} alt={featuredPost.title} className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent flex flex-col justify-end p-12 md:p-20">
              <div className="flex items-center space-x-4 mb-8">
                 <span className="bg-indigo-600 text-white text-[10px] font-black px-6 py-2.5 rounded-full uppercase tracking-widest shadow-xl shadow-indigo-900">Featured Analysis</span>
                 <span className="bg-white/10 backdrop-blur-md text-white text-[10px] font-black px-6 py-2.5 rounded-full uppercase tracking-widest border border-white/20">Verified</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-white mb-8 max-w-5xl leading-[1] tracking-tighter group-hover:text-indigo-400 transition-colors duration-500">{featuredPost.title}</h1>
              <p className="text-slate-300 text-xl mb-10 max-w-2xl line-clamp-2 font-medium leading-relaxed">{featuredPost.excerpt}</p>
              <div className="flex items-center space-x-8 text-slate-400 text-[11px] font-black uppercase tracking-[0.2em]">
                <div className="flex items-center"><UserIcon size={14} className="mr-2.5 text-indigo-500" /> {featuredPost.author}</div>
                <div className="flex items-center"><Clock size={14} className="mr-2.5 text-indigo-500" /> {new Date(featuredPost.createdAt || featuredPost.date).toLocaleDateString()}</div>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* Sector Selection */}
      <div className="flex flex-col mb-16 space-y-6">
        <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 flex items-center px-4">
          <Sparkles size={14} className="mr-3 text-indigo-500" /> Intelligence Sectors
        </h2>
        <div className="flex space-x-4 overflow-x-auto pb-6 no-scrollbar px-2">
          <button 
            onClick={() => setCategory('')}
            className={`px-10 py-5 rounded-3xl text-[11px] font-black uppercase tracking-widest whitespace-nowrap transition-all duration-500 border ${!selectedCat ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xl shadow-indigo-200' : 'bg-white text-slate-500 border-slate-100 hover:border-indigo-400'}`}
          >
            All Sectors
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-10 py-5 rounded-3xl text-[11px] font-black uppercase tracking-widest whitespace-nowrap transition-all duration-500 border ${selectedCat === cat ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xl shadow-indigo-200' : 'bg-white text-slate-500 border-slate-100 hover:border-indigo-400'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Report Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-20">
        {currentPosts.map((post, idx) => (
          <article key={post._id || post.id} 
            className="bg-white rounded-[3.5rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all duration-700 group flex flex-col"
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <Link to={`/post/${post._id || post.id}`} className="aspect-[1.5] overflow-hidden relative">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" />
              <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-md px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest text-indigo-600 shadow-xl">{post.category}</div>
            </Link>
            <div className="p-12 flex flex-col flex-grow">
              <h3 className="text-2xl font-black text-slate-900 mb-6 group-hover:text-indigo-600 transition-colors duration-500 leading-tight tracking-tight">
                <Link to={`/post/${post._id || post.id}`}>{post.title}</Link>
              </h3>
              <p className="text-slate-500 text-lg mb-10 line-clamp-3 leading-relaxed flex-grow font-medium">{post.excerpt}</p>
              <div className="flex items-center justify-between pt-10 border-t border-slate-50">
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-2xl bg-slate-950 text-white flex items-center justify-center font-black text-base mr-5 shadow-2xl">
                    {post.author.charAt(0)}
                  </div>
                  <div>
                    <span className="block text-sm font-black text-slate-900 leading-none mb-1.5 uppercase tracking-tight">{post.author}</span>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Verified Engine</span>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-4 mt-20">
          <button 
            disabled={page === 1}
            onClick={() => handlePageChange(page - 1)}
            className="p-6 rounded-[2rem] bg-white border border-slate-100 text-slate-400 hover:text-indigo-600 hover:shadow-2xl transition-all disabled:opacity-20"
          >
            <ChevronLeft size={24} />
          </button>
          <div className="bg-white rounded-[2rem] p-2 border border-slate-50 flex space-x-2 shadow-sm">
            {[...Array(totalPages)].slice(Math.max(0, page-3), Math.min(totalPages, page+2)).map((_, i) => {
              const pNum = Math.max(1, page-2) + i;
              if (pNum > totalPages) return null;
              return (
                <button
                  key={pNum}
                  onClick={() => handlePageChange(pNum)}
                  className={`w-14 h-14 rounded-2xl font-black transition-all duration-500 ${page === pNum ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-slate-400 hover:text-indigo-600'}`}
                >
                  {pNum}
                </button>
              );
            })}
          </div>
          <button 
            disabled={page === totalPages}
            onClick={() => handlePageChange(page + 1)}
            className="p-6 rounded-[2rem] bg-white border border-slate-100 text-slate-400 hover:text-indigo-600 hover:shadow-2xl transition-all disabled:opacity-20"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Home;
