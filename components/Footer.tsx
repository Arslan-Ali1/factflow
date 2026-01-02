
import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, Mail, Zap } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Zap className="text-indigo-500 w-6 h-6" />
              <h3 className="text-white text-xl font-bold tracking-tighter">FACTFLOW</h3>
            </div>
            <p className="max-w-xs mb-6 text-slate-400">
              The world's most trusted source for verified facts and deep-dive technical insights. Empowering readers through data-driven storytelling.
            </p>
            <div className="flex space-x-4">
              <Twitter className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
              <Github className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
              <Linkedin className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
              <Mail className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="hover:text-white transition-colors">Our Mission</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Support</Link></li>
              <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">Terms</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Fact Briefings</h4>
            <p className="text-sm text-slate-400 mb-4">Get weekly verified data directly to your inbox.</p>
            <form className="flex flex-col space-y-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-slate-800 border-slate-700 rounded-xl py-2 px-4 focus:ring-indigo-500 focus:ring-2 outline-none"
              />
              <button className="bg-indigo-600 text-white rounded-xl py-2 font-bold hover:bg-indigo-700 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} FactFlow Media Group. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
