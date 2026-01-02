
import React, { useEffect, useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apiService } from '../services/api';
import { Post } from '../types';
import { getAISummary } from '../services/geminiService';
import { Clock, User, ArrowLeft, Share2, Sparkles, MessageCircle, Loader2, Bookmark, CheckCircle2 } from 'lucide-react';

const SinglePost: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState<string | null>(null);
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState<{author: string, text: string, date: string}[]>([]);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      setScrollProgress(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const fetchPost = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const found = await apiService.getBlog(id);
        setPost(found);
      } catch (err) {
        console.error("Post fetch failed", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
    window.scrollTo(0, 0);
  }, [id]);

  const readingTime = useMemo(() => {
    if (!post) return 0;
    const words = post.content.replace(/<[^>]*>/g, '').split(/\s+/).length;
    return Math.max(1, Math.ceil(words / 200));
  }, [post]);

  const handleGenerateSummary = async () => {
    if (!post) return;
    setLoadingSummary(true);
    const res = await getAISummary(post.content);
    setSummary(res);
    setLoadingSummary(false);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setComments(prev => [{
      author: 'Guest Reader',
      text: comment,
      date: 'Just now'
    }, ...prev]);
    setComment('');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-4 bg-slate-50">
        <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
        <p className="text-[10px] font-black text-slate-400 tracking-[0.3em] uppercase">Decrypting Report...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center animate-in fade-in duration-500">
        <div className="bg-slate-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 text-slate-300">
          <Clock size={48} />
        </div>
        <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter uppercase">Entry Expired</h1>
        <p className="text-slate-500 mb-10 text-lg">This analysis has been archived or retracted from the network.</p>
        <Link to="/" className="inline-flex items-center bg-indigo-600 text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-100">
          <ArrowLeft size={18} className="mr-3" /> Return to Feed
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-in fade-in duration-700">
      {/* Progress Bar */}
      <div className="fixed top-16 left-0 w-full h-1 bg-slate-100 z-[60]">
        <div 
          className="h-full bg-indigo-600 transition-all duration-100" 
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <Link to="/" className="inline-flex items-center text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-indigo-600 mb-12 transition-all">
        <ArrowLeft size={14} className="mr-2" /> Back to Intelligence Feed
      </Link>

      <article className="relative">
        <header className="mb-12">
          <div className="flex items-center space-x-4 mb-6">
            <span className="bg-indigo-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-indigo-100">
              {post.category}
            </span>
            <div className="flex items-center text-slate-400 text-[10px] font-black uppercase tracking-widest">
              <Clock size={14} className="mr-1.5 text-indigo-400" /> {readingTime} MIN READ
            </div>
            <div className="flex items-center text-slate-400 text-[10px] font-black uppercase tracking-widest">
              • {new Date(post.createdAt || post.date).toLocaleDateString()}
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 leading-[1.1] tracking-tighter">
            {post.title}
          </h1>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-y border-slate-100 py-10">
            <div className="flex items-center space-x-5">
              <div className="w-16 h-16 rounded-[1.5rem] bg-slate-900 text-white flex items-center justify-center font-black text-2xl shadow-xl">
                {post.author.charAt(0)}
              </div>
              <div>
                <div className="font-black text-slate-900 text-lg flex items-center">
                  {post.author} <CheckCircle2 size={16} className="ml-2 text-indigo-500" />
                </div>
                <div className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">Verified Contributor</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button className="flex items-center space-x-2 bg-slate-50 text-slate-600 px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all">
                <Share2 size={16} /> <span>Distribute</span>
              </button>
              <button className="p-3 bg-slate-50 text-slate-400 rounded-2xl hover:text-indigo-600 transition-all">
                <Bookmark size={20} />
              </button>
            </div>
          </div>
        </header>

        <div className="mb-16 group rounded-[3.5rem] overflow-hidden shadow-2xl shadow-indigo-100/50">
          <img src={post.image} alt={post.title} className="w-full object-cover h-[400px] md:h-[650px] transition-transform duration-[2s] group-hover:scale-105" />
        </div>

        <div className="flex flex-col gap-12 max-w-4xl mx-auto">
          {/* AI SUMMARY BOX */}
          <div className="bg-slate-900 rounded-[2.5rem] p-10 border border-slate-800 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-6 relative z-10">
              <div>
                <h3 className="text-white text-xl font-black flex items-center uppercase tracking-tight">
                  <Sparkles size={24} className="mr-3 text-indigo-400" /> Intelligence Summary
                </h3>
                <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-1">Processed by FactFlow AI Engine</p>
              </div>
              {!summary && (
                <button 
                  onClick={handleGenerateSummary}
                  disabled={loadingSummary}
                  className="bg-indigo-600 text-white text-[10px] px-8 py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-white hover:text-indigo-600 transition-all disabled:opacity-50 flex items-center shadow-xl shadow-indigo-900/50"
                >
                  {loadingSummary ? (
                    <><Loader2 size={16} className="mr-2 animate-spin" /> Analyzing...</>
                  ) : (
                    'Generate Briefing'
                  )}
                </button>
              )}
            </div>
            {summary ? (
              <div className="text-slate-300 text-lg leading-relaxed italic border-l-4 border-indigo-500 pl-8 animate-in slide-in-from-left duration-700 relative z-10">
                {summary}
              </div>
            ) : (
              <div className="p-6 border border-slate-800 rounded-2xl bg-white/5 flex items-center justify-center">
                <p className="text-slate-500 text-[10px] uppercase tracking-[0.3em] font-black">AI Processor Idle</p>
              </div>
            )}
          </div>

          {/* DYNAMIC CONTENT AREA */}
          <div className="factflow-article-content text-slate-700 text-xl leading-relaxed space-y-12">
            <div dangerouslySetInnerHTML={{ __html: post.content }} className="modular-content" />
          </div>
          
          <div className="mt-20 pt-12 border-t border-slate-100 flex flex-wrap gap-3">
            {post.tags && Array.isArray(post.tags) && post.tags.map(tag => (
              <span key={tag} className="bg-slate-50 text-slate-400 px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 hover:text-white cursor-pointer transition-all border border-slate-100">
                #{tag}
              </span>
            ))}
          </div>

          {/* Comments Section */}
          <section className="mt-32">
            <div className="flex items-center justify-between mb-12">
               <h3 className="text-3xl font-black text-slate-900 flex items-center tracking-tighter uppercase">
                 Personnel <span className="text-indigo-600 ml-2">Perspectives</span>
               </h3>
               <span className="bg-indigo-50 text-indigo-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">{comments.length + 1} Responses</span>
            </div>
            
            <form onSubmit={handleCommentSubmit} className="mb-20">
              <div className="bg-white p-2 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-indigo-50 flex flex-col">
                <textarea 
                  className="w-full bg-transparent border-none rounded-[2rem] p-10 focus:ring-0 outline-none transition-all h-40 text-slate-700 text-lg placeholder:text-slate-200"
                  placeholder="Contribute your verification data or insights..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
                <div className="flex justify-end p-4">
                  <button type="submit" className="bg-slate-900 text-white px-12 py-5 rounded-3xl font-black text-xs uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-2xl">
                    Publish Perspective
                  </button>
                </div>
              </div>
            </form>

            <div className="space-y-10">
              {comments.map((c, i) => (
                <div key={i} className="flex space-x-8 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm animate-in fade-in slide-in-from-bottom-8 duration-700">
                  <div className="w-16 h-16 rounded-[1.5rem] bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-2xl shrink-0">
                    {c.author.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-4 mb-4">
                      <span className="font-black text-slate-900 text-lg tracking-tight">{c.author}</span>
                      <span className="text-slate-300 text-[10px] font-black uppercase tracking-widest">• {c.date}</span>
                    </div>
                    <p className="text-slate-600 text-lg leading-relaxed">{c.text}</p>
                  </div>
                </div>
              ))}
              
              <div className="flex space-x-8 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
                <div className="w-16 h-16 rounded-[1.5rem] bg-slate-900 text-white flex items-center justify-center font-black text-2xl shrink-0">A</div>
                <div>
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="font-black text-slate-900 text-lg tracking-tight">Alex Thompson</span>
                    <span className="text-slate-300 text-[10px] font-black uppercase tracking-widest">• 2 days ago</span>
                  </div>
                  <p className="text-slate-600 text-lg leading-relaxed">This modular breakdown clarifies the core hypothesis. The integration of real-time data metrics alongside the qualitative analysis sets a new benchmark for FactFlow reporting.</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </article>
      
      {/* Article CSS Extensions */}
      <style>{`
        .modular-content .block-heading { scroll-margin-top: 100px; }
        .modular-content .block-text { color: #334155; }
        .modular-content .block-image img { width: 100%; border-radius: 2rem; }
        .modular-content .block-quote { position: relative; }
        .modular-content .block-quote::before { content: '"'; position: absolute; left: 1rem; top: 0; font-size: 5rem; color: rgba(79, 70, 229, 0.1); font-family: serif; }
        .modular-content .block-toc a { text-decoration: none; }
        .modular-content .block-toc a:hover { color: #818cf8; }
        .modular-content .block-list li { margin-bottom: 0.75rem; }
      `}</style>
    </div>
  );
};

export default SinglePost;
