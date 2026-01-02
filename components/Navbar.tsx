
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, Menu, X, Zap, LogOut } from 'lucide-react';
import { getSiteConfig } from '../mockData';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [config, setConfig] = useState(getSiteConfig());
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setIsAdmin(!!localStorage.getItem('factflow_admin_auth'));
  }, [location]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/?q=${encodeURIComponent(search)}`);
      setSearch('');
      setIsOpen(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('factflow_admin_auth');
    setIsAdmin(false);
    navigate('/');
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-black tracking-tighter text-slate-900">
              {config.logoText.slice(0, -4)}<span className="text-indigo-600">{config.logoText.slice(-4)}</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">Home</Link>
            <Link to="/about" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">About</Link>
            <Link to="/contact" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">Contact</Link>
            {isAdmin ? (
              <div className="flex items-center space-x-4">
                <Link to="/admin" className="px-4 py-2 rounded-xl bg-slate-900 text-white font-medium hover:bg-slate-800 transition-all shadow-lg shadow-slate-200">Panel</Link>
                <button onClick={handleLogout} className="text-red-500 hover:text-red-600 transition-colors"><LogOut size={18} /></button>
              </div>
            ) : (
              <Link to="/admin/login" className="px-4 py-2 rounded-xl bg-slate-900 text-white font-medium hover:bg-slate-800 transition-all shadow-lg shadow-slate-200">Admin</Link>
            )}
          </div>

          <div className="hidden md:flex items-center">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search facts..."
                className="bg-slate-100 border-none rounded-full py-2 pl-4 pr-10 focus:ring-2 focus:ring-indigo-500 w-48 lg:w-64 transition-all"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button type="submit" className="absolute right-3 top-2.5 text-slate-400">
                <Search size={18} />
              </button>
            </form>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 pb-4 px-4 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col space-y-4 pt-2">
            <Link to="/" className="text-slate-600 font-medium" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/about" className="text-slate-600 font-medium" onClick={() => setIsOpen(false)}>About</Link>
            <Link to="/contact" className="text-slate-600 font-medium" onClick={() => setIsOpen(false)}>Contact</Link>
            {isAdmin ? (
              <>
                <Link to="/admin" className="text-indigo-600 font-bold" onClick={() => setIsOpen(false)}>Dashboard</Link>
                <button onClick={handleLogout} className="text-red-500 font-bold text-left">Logout</button>
              </>
            ) : (
              <Link to="/admin/login" className="text-slate-600 font-bold" onClick={() => setIsOpen(false)}>Login</Link>
            )}
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="w-full bg-slate-100 rounded-lg py-2 pl-4 pr-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button type="submit" className="absolute right-3 top-2.5 text-slate-400">
                <Search size={18} />
              </button>
            </form>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
