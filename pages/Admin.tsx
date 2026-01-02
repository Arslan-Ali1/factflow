
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiService } from '../services/api';
import { updateSiteConfig, getSiteConfig } from '../mockData';
import { generateBlockContent, getSEOInsights } from '../services/geminiService';
import { Post, CategoryDetail, User, SiteConfig } from '../types';
import { 
  Plus, Trash2, Save, Search, LogOut, FileText, CheckCircle2, AlertCircle, 
  Loader2, Upload, ArrowUp, ArrowDown, ArrowLeft, Type, List, 
  Quote, AlignLeft, Eye, Edit2, Sparkles, Wand2, Monitor, Globe, ShieldCheck,
  ChevronRight, Activity, Layers, PenTool, Database, Mail, HardDrive, RefreshCcw,
  ExternalLink, Bell, Bold, Image as ImageIcon, User as UserIcon, Clock, TrendingUp
} from 'lucide-react';

interface ContentBlock {
  id: string;
  type: 'paragraph' | 'heading' | 'image' | 'quote' | 'list';
  value: string;
  level?: 'h1' | 'h2' | 'h3';
  caption?: string;
}

const Admin: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [activeTab, setActiveTab] = useState<'dashboard' | 'posts' | 'settings'>('dashboard');
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'edit' | 'preview'>('edit');
  const [isAiGenerating, setIsAiGenerating] = useState<string | null>(null);
  const [isAnalyzingSEO, setIsAnalyzingSEO] = useState(false);
  const [seoResult, setSeoResult] = useState<{score: number, suggestions: string[]} | null>(null);
  const [isSavingConfig, setIsSavingConfig] = useState(false);
  
  const [posts, setPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<CategoryDetail[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [config, setConfig] = useState<SiteConfig>(getSiteConfig());

  const [editingPost, setEditingPost] = useState<Partial<Post> | null>(null);
  const [blocks, setBlocks] = useState<ContentBlock[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  useEffect(() => {
    const checkAuth = () => {
      if (!localStorage.getItem('factflow_admin_auth')) {
        navigate('/admin/login');
        return false;
      }
      return true;
    };

    if (checkAuth()) {
      const loadAllData = async () => {
        setLoading(true);
        try {
          const [p, c, u] = await Promise.all([
            apiService.getBlogs(),
            apiService.getCategories(),
            apiService.getUsers()
          ]);
          setPosts(Array.isArray(p) ? p : []);
          setCategories(Array.isArray(c) ? c : []);
          setUsers(Array.isArray(u) ? u : []);
        } finally {
          setLoading(false);
        }
      };
      loadAllData();
    }
  }, [navigate]);

  const handleAiMagic = async (blockId: string, prompt: string, type: string) => {
    if (!prompt) return;
    setIsAiGenerating(blockId);
    try {
      const generated = await generateBlockContent(prompt, type);
      updateBlock(blockId, { value: generated });
    } finally {
      setIsAiGenerating(null);
    }
  };

  const runSEOAnalysis = async () => {
    if (!editingPost?.title) return;
    setIsAnalyzingSEO(true);
    const content = blocks.map(b => b.value).join(' ');
    const result = await getSEOInsights(editingPost.title, content);
    setSeoResult(result);
    setIsAnalyzingSEO(false);
  };

  const handleConfigSave = async () => {
    setIsSavingConfig(true);
    try {
      updateSiteConfig(config);
      await new Promise(r => setTimeout(r, 800));
    } finally {
      setIsSavingConfig(false);
    }
  };

  const addBlock = (type: ContentBlock['type']) => {
    const newBlock: ContentBlock = {
      id: `block-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      type,
      value: '',
      level: type === 'heading' ? 'h2' : undefined
    };
    setBlocks([...blocks, newBlock]);
  };

  const updateBlock = (id: string, updates: Partial<ContentBlock>) => {
    setBlocks(blocks.map(b => b.id === id ? { ...b, ...updates } : b));
  };

  const removeBlock = (id: string) => {
    setBlocks(blocks.filter(b => b.id !== id));
  };

  const moveBlock = (index: number, direction: 'up' | 'down') => {
    const newBlocks = [...blocks];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newBlocks.length) return;
    [newBlocks[index], newBlocks[targetIndex]] = [newBlocks[targetIndex], newBlocks[index]];
    setBlocks(newBlocks);
  };

  const handleBold = (blockId: string) => {
    const textarea = document.getElementById(`textarea-${blockId}`) as HTMLTextAreaElement;
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const before = text.substring(0, start);
    const selection = text.substring(start, end);
    const after = text.substring(end);
    
    if (selection) {
      updateBlock(blockId, { value: `${before}**${selection}**${after}` });
    } else {
      updateBlock(blockId, { value: `${text}**bold text**` });
    }
  };

  const parseRichText = (text: string) => {
    return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  };

  const serializeToHTML = () => {
    return blocks.map(b => {
      if (b.type === 'heading') return `<${b.level} class="text-3xl font-black mt-12 mb-6 tracking-tight text-slate-900">${b.value}</${b.level}>`;
      if (b.type === 'paragraph') return `<p class="text-lg leading-relaxed mb-8 text-slate-700">${parseRichText(b.value)}</p>`;
      if (b.type === 'quote') return `<blockquote class="bg-indigo-50 border-l-4 border-indigo-600 p-10 my-12 italic text-2xl text-indigo-900 rounded-r-[2.5rem] shadow-sm">"${b.value}"</blockquote>`;
      if (b.type === 'image') return `
        <figure class="my-12">
          <img src="${b.value}" class="w-full rounded-[3rem] shadow-2xl" loading="lazy" />
          ${b.caption ? `<figcaption class="mt-6 text-center text-sm font-black uppercase tracking-widest text-slate-400">${b.caption}</figcaption>` : ''}
        </figure>`;
      if (b.type === 'list') return `<ul class="list-disc pl-10 mb-8 space-y-4 text-slate-700 text-lg">${b.value.split('\n').filter(i => i.trim()).map(i => `<li>${i}</li>`).join('')}</ul>`;
      return '';
    }).join('');
  };

  const handlePostSave = async (status: 'Published' | 'Draft' = 'Published') => {
    if (!editingPost?.title) return;
    const finalHTML = serializeToHTML();
    try {
      const payload: Partial<Post> = { 
        ...editingPost, 
        content: finalHTML,
        status: status,
        excerpt: editingPost.excerpt || (blocks.find(b => b.type === 'paragraph')?.value.substring(0, 150) || ''),
        image: editingPost.image || 'https://picsum.photos/seed/default/1200/800'
      };
      
      if (isAdding) {
        const created = await apiService.createBlog(payload);
        setPosts([created, ...posts]);
      } else {
        const id = (editingPost.id || editingPost._id) as string;
        await apiService.updateBlog(id, payload);
        setPosts(posts.map(p => (p.id === id || p._id === id) ? { ...p, ...payload } as Post : p));
      }
      setEditingPost(null);
      setIsAdding(false);
      setBlocks([]);
    } catch {
      alert("Deployment failure in the Nexus cluster.");
    }
  };

  const handleBriefingUpdate = (index: number, val: string) => {
    const newBriefings = [...config.briefings];
    newBriefings[index] = val;
    setConfig({...config, briefings: newBriefings});
  };

  const removeBriefing = (index: number) => {
    setConfig({...config, briefings: config.briefings.filter((_, i) => i !== index)});
  };

  const addBriefing = () => {
    setConfig({...config, briefings: [...config.briefings, "New intelligence report available..."]});
  };

  const filteredPosts = useMemo(() => {
    return (posts || [])
      .filter(p => p.title?.toLowerCase().includes(searchTerm.toLowerCase()))
      .sort((a, b) => {
        const tA = new Date(a.createdAt || a.date).getTime();
        const tB = new Date(b.createdAt || b.date).getTime();
        return sortOrder === 'newest' ? tB - tA : tA - tB;
      });
  }, [posts, searchTerm, sortOrder]);

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0F172A] gap-8">
      <div className="relative">
        <div className="w-24 h-24 border-2 border-slate-800 border-t-indigo-500 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <Layers className="text-indigo-400 w-10 h-10 animate-pulse" />
        </div>
      </div>
      <p className="text-[10px] font-black uppercase tracking-[0.5em] text-indigo-400">Authenticating Cluster</p>
    </div>
  );

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-slate-50">
      {/* Sidebar Navigation */}
      <aside className="w-full lg:w-24 xl:w-80 bg-white border-r border-slate-200 flex flex-col items-center xl:items-stretch p-8 sticky top-0 lg:h-screen z-50">
        <div className="mb-12 flex items-center justify-center xl:justify-start space-x-4">
          <div className="bg-slate-950 p-4 rounded-3xl text-white shadow-2xl shadow-indigo-200/20">
            <Layers size={22} className="text-indigo-400" />
          </div>
          <span className="hidden xl:block font-black tracking-tighter text-slate-900 text-3xl uppercase italic">Nexus<span className="text-indigo-600">.</span></span>
        </div>

        <nav className="flex-grow space-y-4">
          {[
            { id: 'dashboard', icon: <Activity size={20}/>, label: 'Overview' },
            { id: 'posts', icon: <PenTool size={20}/>, label: 'Intelligence' },
            { id: 'settings', icon: <Database size={20}/>, label: 'Config' }
          ].map((item) => (
            <button 
              key={item.id}
              onClick={() => {setActiveTab(item.id as any); setEditingPost(null); setIsAdding(false);}} 
              className={`flex items-center space-x-5 w-full p-5 rounded-[1.5rem] font-black text-sm transition-all duration-500 ${activeTab === item.id ? 'bg-slate-950 text-white shadow-2xl' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-900'}`}
            >
              <div className={activeTab === item.id ? 'text-indigo-400' : ''}>{item.icon}</div>
              <span className="hidden xl:block uppercase tracking-widest text-[10px]">{item.label}</span>
            </button>
          ))}
        </nav>
        
        <div className="pt-8 border-t border-slate-100">
          <button onClick={() => { localStorage.removeItem('factflow_admin_auth'); navigate('/'); }} className="flex items-center space-x-5 w-full p-5 rounded-[1.5rem] font-black text-[10px] uppercase tracking-widest text-red-500 hover:bg-red-50 transition-all">
            <LogOut size={20} />
            <span className="hidden xl:block">Disconnect</span>
          </button>
        </div>
      </aside>

      {/* Main Experience */}
      <main className="flex-grow p-6 lg:p-14 overflow-x-hidden">
        <header className="max-w-7xl mx-auto mb-16 flex flex-col md:flex-row justify-between items-center gap-8 animate-fade-in-up">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic">Terminal <span className="text-indigo-600">Access</span></h1>
            <div className="flex items-center mt-3 text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 mr-3 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></span> Cluster Synchronized
            </div>
          </div>
          <div className="flex items-center space-x-4">
             <button onClick={() => navigate('/')} className="p-4 bg-white border border-slate-200 rounded-3xl text-slate-400 hover:text-indigo-600 transition-all flex items-center space-x-3 shadow-sm hover:shadow-xl">
                <ExternalLink size={20}/>
                <span className="text-[10px] font-black uppercase tracking-widest px-2">Live Interface</span>
             </button>
             <div className="p-4 bg-white border border-slate-200 rounded-3xl text-slate-400 shadow-sm"><Bell size={20}/></div>
          </div>
        </header>

        {activeTab === 'dashboard' && (
          <div className="max-w-7xl mx-auto space-y-12 animate-zoom-in-soft">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { label: 'Intelligence Count', val: posts.length, icon: <FileText/>, col: 'indigo' },
                { label: 'Reach Scope', val: '124.8K', icon: <Eye/>, col: 'emerald' },
                { label: 'Cluster Latency', val: '18ms', icon: <Activity/>, col: 'blue' },
                { label: 'System Health', val: '99.9%', icon: <Globe/>, col: 'purple' }
              ].map((s, i) => (
                <div key={i} className={`bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-700 animate-fade-in-up stagger-${i+1}`}>
                   <div className={`p-4 bg-${s.col}-50 text-${s.col}-600 rounded-2xl w-fit mb-6`}>{s.icon}</div>
                   <h3 className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em] mb-2">{s.label}</h3>
                   <p className="text-4xl font-black text-slate-900 tracking-tighter">{s.val}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
               <div className="lg:col-span-2 bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm animate-fade-in-up stagger-2">
                  <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-12">Archive Injection Volume</h3>
                  <div className="h-80 flex items-end justify-between gap-4">
                    {[35, 65, 45, 85, 70, 95, 60, 40, 80, 50, 75, 90].map((h, i) => (
                      <div key={i} className="flex-grow bg-slate-50 rounded-2xl hover:bg-indigo-600 transition-all duration-700 cursor-crosshair group relative" style={{ height: `${h}%` }}>
                         <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-[8px] px-2 py-1 rounded-lg">{(i+1)*5}k</div>
                      </div>
                    ))}
                  </div>
               </div>
               <div className="bg-slate-950 rounded-[4rem] p-12 text-white shadow-2xl relative overflow-hidden flex flex-col justify-between group animate-fade-in-up stagger-3">
                  <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-600/10 rounded-full -mr-40 -mt-40 blur-3xl group-hover:bg-indigo-600/20 transition-all duration-1000"></div>
                  <h2 className="text-3xl font-black uppercase tracking-tight italic relative z-10">Deploy <span className="text-indigo-400">Intelligence</span></h2>
                  <p className="text-slate-400 text-sm font-medium relative z-10 mb-8">Initialize a new factual briefing for the global network archive.</p>
                  <button 
                    onClick={() => { setActiveTab('posts'); setEditingPost({ category: 'AI', author: 'Nexus', status: 'Draft' }); setIsAdding(true); setBlocks([{id:'1', type:'paragraph', value:''}]); }} 
                    className="w-full bg-indigo-600 py-6 rounded-3xl font-black uppercase tracking-[0.2em] text-[11px] hover:bg-white hover:text-indigo-600 transition-all duration-500 flex items-center justify-center relative z-10 shadow-xl"
                  >
                    Start Injection <ChevronRight size={18} className="ml-3 group-hover:translate-x-2 transition-all" />
                  </button>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'posts' && (
          <div className="max-w-7xl mx-auto animate-zoom-in-soft">
             {!editingPost ? (
               <>
                 <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
                    <div className="relative w-full md:w-[450px]">
                      <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                      <input 
                        type="text" 
                        placeholder="Filter cluster reports..." 
                        className="w-full bg-white border border-slate-200 rounded-[2.5rem] pl-16 pr-8 py-5 outline-none focus:ring-4 focus:ring-indigo-100 font-bold transition-all shadow-sm"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                      />
                    </div>
                    <button 
                      onClick={() => { setEditingPost({ category: 'AI', author: 'Nexus', status: 'Draft' }); setIsAdding(true); setBlocks([{ id: '1', type: 'paragraph', value: '' }]); }}
                      className="bg-slate-950 text-white px-10 py-5 rounded-3xl font-black uppercase tracking-widest text-[11px] hover:bg-indigo-600 transition-all duration-500 flex items-center shadow-2xl shadow-slate-200"
                    >
                      <Plus size={20} className="mr-3" /> New Intelligence
                    </button>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
                    {filteredPosts.map((p, i) => (
                      <div key={p.id || p._id} className={`bg-white rounded-[3.5rem] border border-slate-100 overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-700 group animate-fade-in-up stagger-${(i%4)+1}`}>
                         <div className="h-56 overflow-hidden relative bg-slate-50">
                            <img src={p.image} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" />
                            <div className="absolute top-6 left-6 flex gap-2">
                               <div className="bg-white/95 px-5 py-2 rounded-2xl text-[9px] font-black uppercase tracking-widest text-indigo-600 shadow-xl">{p.category}</div>
                               {p.status === 'Draft' && (
                                   <div className="bg-amber-500 text-white px-5 py-2 rounded-2xl text-[9px] font-black uppercase tracking-widest shadow-xl">Draft</div>
                               )}
                            </div>
                            <div className="absolute top-6 right-6 flex gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                               <button onClick={() => { setEditingPost(p); setBlocks([{id:'1', type:'paragraph', value: p.excerpt}]); }} className="p-3 bg-white rounded-xl shadow-2xl text-slate-900 hover:text-indigo-600 border border-slate-100"><Edit2 size={16}/></button>
                               <button onClick={() => { if(confirm('Purge intelligence?')) apiService.deleteBlog((p.id || p._id) as string).then(() => setPosts(posts.filter(x => (x.id || x._id) !== (p.id || p._id)))); }} className="p-3 bg-white rounded-xl shadow-2xl text-red-500 hover:bg-red-50 border border-slate-100"><Trash2 size={16}/></button>
                            </div>
                         </div>
                         <div className="p-10">
                            <h3 className="text-xl font-black text-slate-900 line-clamp-2 mb-6 leading-tight group-hover:text-indigo-600 transition-colors duration-500">{p.title}</h3>
                            <div className="flex items-center justify-between text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pt-8 border-t border-slate-50">
                               <span className="flex items-center"><UserIcon size={12} className="mr-2"/> {p.author}</span>
                               <span className="flex items-center"><Clock size={12} className="mr-2"/> {new Date(p.createdAt || p.date).toLocaleDateString()}</span>
                            </div>
                         </div>
                      </div>
                    ))}
                 </div>
               </>
             ) : (
               <div className="flex flex-col xl:flex-row gap-12 animate-slide-in-right">
                  <div className="flex-grow bg-white rounded-[4rem] border border-slate-100 shadow-2xl overflow-hidden flex flex-col min-h-[90vh]">
                     <header className="px-12 py-10 bg-white border-b border-slate-50 flex flex-wrap justify-between items-center gap-8 sticky top-0 z-20">
                        <div className="flex items-center space-x-8">
                           <button onClick={() => {setEditingPost(null); setIsAdding(false);}} className="p-4 text-slate-300 hover:text-slate-900 hover:bg-slate-50 rounded-2xl transition-all duration-500"><ArrowLeft size={24}/></button>
                           <div>
                              <div className="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-500 mb-2">Module Assembly</div>
                              <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter italic">{isAdding ? 'Intelligence Injection' : 'Updating Archive'}</h2>
                           </div>
                        </div>
                        <div className="flex items-center space-x-6">
                           <div className="bg-slate-50 p-1.5 rounded-3xl flex">
                              <button onClick={() => setViewMode('edit')} className={`px-8 py-3 rounded-[1.25rem] text-[10px] font-black uppercase tracking-widest transition-all duration-500 ${viewMode === 'edit' ? 'bg-white text-slate-900 shadow-xl' : 'text-slate-400'}`}>Edit</button>
                              <button onClick={() => setViewMode('preview')} className={`px-8 py-3 rounded-[1.25rem] text-[10px] font-black uppercase tracking-widest transition-all duration-500 ${viewMode === 'preview' ? 'bg-white text-slate-900 shadow-xl' : 'text-slate-400'}`}>Preview</button>
                           </div>
                           <button onClick={() => handlePostSave('Draft')} className="bg-slate-100 text-slate-600 px-8 py-4 rounded-3xl font-black uppercase tracking-[0.3em] text-[11px] hover:bg-slate-200 transition-all duration-500 flex items-center">
                              <FileText size={18} className="mr-3" /> Stage Draft
                           </button>
                           <button onClick={() => handlePostSave('Published')} className="bg-slate-950 text-white px-10 py-4 rounded-3xl font-black uppercase tracking-[0.3em] text-[11px] hover:bg-indigo-600 transition-all duration-500 flex items-center shadow-2xl">
                              <Save size={18} className="mr-3 text-indigo-400" /> Deploy
                           </button>
                        </div>
                     </header>

                     <div className="flex-grow p-12 lg:p-24 overflow-y-auto no-scrollbar bg-[#FAFBFE]">
                        {viewMode === 'edit' ? (
                          <div className="max-w-4xl mx-auto space-y-16">
                             <div className="space-y-4">
                                <label className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-300 px-2">Primary Headline</label>
                                <textarea 
                                    placeholder="Enter report headline..." 
                                    className="w-full text-5xl font-black text-slate-900 border-none bg-transparent outline-none resize-none placeholder:text-slate-200 leading-[1.1] tracking-tighter min-h-[160px]"
                                    value={editingPost?.title || ''}
                                    onChange={e => setEditingPost({...editingPost, title: e.target.value})}
                                />
                             </div>

                             <div className="space-y-4">
                                <label className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-300 px-2">Featured Identity Media</label>
                                <div className="relative h-[450px] bg-white rounded-[4rem] border-4 border-dashed border-slate-100 flex flex-col items-center justify-center cursor-pointer overflow-hidden group/feat shadow-sm" onClick={() => fileInputRef.current?.click()}>
                                    {editingPost?.image ? <img src={editingPost.image} className="w-full h-full object-cover transition-transform duration-[2s] group-hover/feat:scale-110" /> : <div className="text-center"><Upload className="mx-auto text-slate-200 mb-6" size={56}/><span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300">Upload Media</span></div>}
                                    <input type="file" ref={fileInputRef} className="hidden" onChange={e => { const f = e.target.files?.[0]; if(f) { const r = new FileReader(); r.onload = () => setEditingPost({...editingPost, image: r.result as string}); r.readAsDataURL(f); }}} />
                                </div>
                             </div>

                             <div className="space-y-10">
                                <label className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-300 px-2">Modular Content Clusters</label>
                                {blocks.map((block, idx) => (
                                  <div key={block.id} className="group bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-sm relative transition-all duration-700 hover:shadow-2xl hover:border-indigo-100">
                                     <div className="absolute -left-20 top-1/2 -translate-y-1/2 flex flex-col gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 hidden xl:flex">
                                        <button onClick={() => moveBlock(idx, 'up')} className="p-3 bg-white rounded-2xl shadow-xl text-slate-300 hover:text-indigo-600 border border-slate-50"><ArrowUp size={18}/></button>
                                        <button onClick={() => removeBlock(block.id)} className="p-3 bg-white rounded-2xl shadow-xl text-red-300 hover:text-red-500 border border-slate-50"><Trash2 size={18}/></button>
                                     </div>
                                     <div className="flex items-center justify-between mb-10 text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400">
                                        <span className="flex items-center"><Layers size={14} className="mr-2"/> Sequence 0{idx+1} • {block.type}</span>
                                        <div className="flex items-center space-x-3">
                                            {block.type === 'paragraph' && (
                                              <button onClick={() => handleBold(block.id)} className="p-2.5 bg-slate-50 text-slate-400 rounded-xl hover:text-indigo-600 hover:bg-indigo-50 transition-all">
                                                <Bold size={16} />
                                              </button>
                                            )}
                                            <button onClick={() => handleAiMagic(block.id, block.value || editingPost?.title || '', block.type)} className={`p-2.5 rounded-xl transition-all duration-500 ${isAiGenerating === block.id ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-200' : 'bg-slate-50 text-indigo-500 hover:bg-indigo-100'}`}>
                                            <Wand2 size={18} className={isAiGenerating === block.id ? 'animate-pulse' : ''}/>
                                            </button>
                                        </div>
                                     </div>
                                     {block.type === 'heading' ? (
                                        <input type="text" className="w-full text-3xl font-black text-slate-900 border-none bg-transparent outline-none placeholder:text-slate-100 italic" placeholder="Cluster Heading..." value={block.value} onChange={e => updateBlock(block.id, { value: e.target.value })} />
                                     ) : block.type === 'image' ? (
                                        <div className="space-y-4">
                                            <input type="text" className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 font-bold text-sm outline-none" placeholder="Image Resource URL..." value={block.value} onChange={e => updateBlock(block.id, { value: e.target.value })} />
                                            {block.value && <img src={block.value} className="w-full h-40 object-cover rounded-3xl animate-zoom-in-soft" />}
                                            <input type="text" className="w-full bg-transparent text-[10px] font-black uppercase tracking-widest text-slate-400 border-none outline-none text-center" placeholder="Optional Caption..." value={block.caption} onChange={e => updateBlock(block.id, { caption: e.target.value })} />
                                        </div>
                                     ) : (
                                        <textarea 
                                          id={`textarea-${block.id}`}
                                          className="w-full text-xl text-slate-700 leading-relaxed border-none bg-transparent outline-none min-h-[140px] resize-none placeholder:text-slate-100 font-medium" 
                                          placeholder="Inject core intelligence data..." 
                                          value={block.value} 
                                          onChange={e => updateBlock(block.id, { value: e.target.value })} 
                                        />
                                     )}
                                  </div>
                                ))}
                             </div>
                             
                             <div className="flex flex-wrap justify-center gap-6 pb-20">
                                {[
                                    { type: 'heading', icon: <Type size={18}/>, label: 'Heading' },
                                    { type: 'paragraph', icon: <AlignLeft size={18}/>, label: 'Paragraph' },
                                    { type: 'quote', icon: <Quote size={18}/>, label: 'Quote' },
                                    { type: 'image', icon: <ImageIcon size={18}/>, label: 'Media' },
                                    { type: 'list', icon: <List size={18}/>, label: 'List' }
                                ].map(btn => (
                                    <button key={btn.type} onClick={() => addBlock(btn.type as any)} className="flex items-center gap-3 px-10 py-5 bg-white border border-slate-100 rounded-3xl text-[11px] font-black uppercase tracking-widest text-slate-400 hover:bg-indigo-600 hover:text-white hover:shadow-2xl hover:border-indigo-600 transition-all duration-500 shadow-sm">
                                        {btn.icon} {btn.label}
                                    </button>
                                ))}
                             </div>
                          </div>
                        ) : (
                          <div className="max-w-4xl mx-auto p-20 bg-white min-h-screen rounded-[4rem] shadow-sm border border-slate-50 animate-zoom-in-soft">
                             <h1 className="text-6xl font-black text-slate-900 mb-16 tracking-tighter leading-tight italic uppercase">{editingPost?.title || 'Draft Module'}</h1>
                             {editingPost?.image && <img src={editingPost.image} className="w-full h-auto rounded-[3rem] mb-16 shadow-2xl" />}
                             <div className="prose prose-indigo max-w-none modular-article" dangerouslySetInnerHTML={{ __html: serializeToHTML() }} />
                          </div>
                        )}
                     </div>
                  </div>
                  
                  {/* Metadata & SEO Diagnostic */}
                  <aside className="xl:w-96 space-y-8">
                     <div className="bg-white p-10 rounded-[4rem] border border-slate-100 shadow-sm sticky top-10 animate-slide-in-right">
                        <div className="flex items-center justify-between mb-12">
                           <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-300">SEO Diagnostic</h3>
                           <button onClick={runSEOAnalysis} className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl hover:bg-indigo-600 hover:text-white transition-all shadow-sm">
                              {isAnalyzingSEO ? <Loader2 className="animate-spin" size={20}/> : <ShieldCheck size={20}/>}
                           </button>
                        </div>
                        {seoResult && (
                          <div className="space-y-10 animate-zoom-in-soft">
                             <div className="text-6xl font-black text-center text-slate-950 tracking-tighter">{seoResult.score}%</div>
                             <div className="space-y-4">
                                {seoResult.suggestions.map((s, i) => (
                                   <div key={i} className="bg-slate-50 p-5 rounded-3xl text-[10px] font-bold text-slate-500 flex items-start border border-slate-100 shadow-sm">
                                      <Sparkles size={14} className="mr-3 text-indigo-400 shrink-0 mt-0.5" /> {s}
                                   </div>
                                ))}
                             </div>
                          </div>
                        )}
                     </div>
                  </aside>
               </div>
             )}
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-6xl mx-auto space-y-12 animate-fade-in-up pb-32">
             <header className="flex flex-wrap justify-between items-center gap-8 mb-12">
                <div>
                   <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase leading-none italic">Cluster <span className="text-indigo-600">Config</span></h1>
                </div>
                <button onClick={handleConfigSave} disabled={isSavingConfig} className="bg-slate-950 text-white px-12 py-5 rounded-3xl font-black uppercase tracking-[0.3em] text-[11px] flex items-center shadow-2xl transition-all duration-500 hover:bg-indigo-600">
                   {isSavingConfig ? <Loader2 className="animate-spin mr-3" size={18}/> : <Save className="mr-3 text-indigo-400" size={18}/>}
                   Commit Config
                </button>
             </header>

             <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 space-y-10">
                   {/* Live Briefing Manager */}
                   <section className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm space-y-10 animate-fade-in-up">
                      <div className="flex items-center justify-between">
                         <div className="flex items-center space-x-5">
                            <div className="bg-indigo-50 p-4 rounded-3xl text-indigo-600"><TrendingUp size={24}/></div>
                            <h3 className="font-black text-sm uppercase tracking-[0.2em] text-slate-900">Intelligence Feed (Marquee)</h3>
                         </div>
                         <button onClick={addBriefing} className="p-3 bg-slate-950 text-white rounded-2xl hover:bg-indigo-600 transition-all shadow-xl"><Plus size={18}/></button>
                      </div>
                      <div className="space-y-4">
                         {config.briefings.map((brief, i) => (
                            <div key={i} className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl group border border-slate-100 animate-zoom-in-soft">
                               <input 
                                 type="text" 
                                 value={brief} 
                                 onChange={(e) => handleBriefingUpdate(i, e.target.value)}
                                 className="flex-grow bg-transparent border-none outline-none font-bold text-slate-600 text-sm"
                               />
                               <button onClick={() => removeBriefing(i)} className="p-2 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"><Trash2 size={16}/></button>
                            </div>
                         ))}
                      </div>
                   </section>

                   <section className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm space-y-10 animate-fade-in-up stagger-2">
                      <div className="flex items-center space-x-5">
                         <div className="bg-indigo-50 p-4 rounded-3xl text-indigo-600"><Monitor size={24}/></div>
                         <h3 className="font-black text-sm uppercase tracking-[0.2em] text-slate-900">Identity Branding</h3>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                         <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Site Identity</label>
                            <input type="text" value={config.siteName} onChange={e => setConfig({...config, siteName: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-6 font-bold text-slate-900 outline-none focus:ring-4 focus:ring-indigo-100 transition-all shadow-sm" />
                         </div>
                         <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Logo Typography</label>
                            <input type="text" value={config.logoText} onChange={e => setConfig({...config, logoText: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-6 font-bold text-slate-900 outline-none focus:ring-4 focus:ring-indigo-100 transition-all shadow-sm" />
                         </div>
                      </div>
                   </section>
                </div>

                <div className="space-y-10">
                   <section className="bg-slate-950 rounded-[4rem] p-12 text-white shadow-2xl relative overflow-hidden group animate-fade-in-up stagger-3">
                      <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-600/10 rounded-full -mr-40 -mt-40 blur-3xl group-hover:bg-indigo-600/20 transition-all duration-1000"></div>
                      <div className="relative z-10 space-y-12">
                         <div className="flex items-center justify-between">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-400">Diagnostic Hub</h3>
                            <RefreshCcw size={18} className="text-slate-500 animate-spin-slow" />
                         </div>
                         <div className="space-y-10">
                            <div className="space-y-5">
                               <div className="flex justify-between text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                                  <span>Archive Utilization</span>
                                  <span className="text-indigo-400">Verified</span>
                               </div>
                               <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                  <div className="w-[62%] h-full bg-indigo-500 rounded-full shadow-[0_0_15px_rgba(99,102,241,0.5)] transition-all duration-1000"></div>
                               </div>
                            </div>
                            <div className="flex justify-between items-center py-6 border-t border-white/5">
                               <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Cloud Nodes</span>
                               <span className="text-[10px] font-black text-emerald-500">12 Active (Low Latency)</span>
                            </div>
                         </div>
                      </div>
                   </section>
                   <section className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm text-center animate-zoom-in-soft">
                      <div className="w-20 h-20 bg-red-50 text-red-500 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-xl shadow-red-50">
                        <AlertCircle size={36} />
                      </div>
                      <h4 className="font-black text-sm uppercase tracking-tight text-slate-900 mb-2 italic">Danger Protocol</h4>
                      <p className="text-[10px] font-bold text-slate-400 mb-10 leading-relaxed px-6">Execution of these commands results in irreversible cluster data loss.</p>
                      <button className="w-full py-5 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-red-100 text-red-500 hover:bg-red-500 hover:text-white hover:shadow-2xl transition-all duration-500">Flush Primary Archive</button>
                   </section>
                </div>
             </div>
          </div>
        )}
      </main>
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin-slow { animation: spin-slow 15s linear infinite; }
        .modular-article strong { font-weight: 900; color: #0f172a; }
      `}</style>
    </div>
  );
};

export default Admin;
