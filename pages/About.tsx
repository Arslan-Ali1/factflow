
import React from 'react';
import { Target, Users, Globe, CheckCircle } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-20">
      <div className="text-center mb-20">
        <span className="text-indigo-600 font-bold tracking-widest uppercase text-sm mb-4 block">About FactFlow</span>
        <h1 className="text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Truth in a World of Noise</h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
          FactFlow was founded on a simple principle: Facts matter. We provide deep-dive analysis on the topics that shape our future.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
        <div className="text-center p-8 bg-white rounded-3xl border border-slate-200 shadow-sm">
          <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={32} />
          </div>
          <h3 className="text-xl font-bold mb-4 text-slate-900">Verification First</h3>
          <p className="text-slate-500 leading-relaxed text-sm">Every article goes through a rigorous three-step fact-checking process before publication.</p>
        </div>
        <div className="text-center p-8 bg-white rounded-3xl border border-slate-200 shadow-sm">
          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Users size={32} />
          </div>
          <h3 className="text-xl font-bold mb-4 text-slate-900">Expert Network</h3>
          <p className="text-slate-500 leading-relaxed text-sm">Our contributors are industry veterans, academics, and specialized journalists.</p>
        </div>
        <div className="text-center p-8 bg-white rounded-3xl border border-slate-200 shadow-sm">
          <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Globe size={32} />
          </div>
          <h3 className="text-xl font-bold mb-4 text-slate-900">Global Perspective</h3>
          <p className="text-slate-500 leading-relaxed text-sm">We cover stories that impact the global economy and the future of human technology.</p>
        </div>
      </div>

      <div className="bg-slate-900 rounded-[3rem] p-12 text-center text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <h2 className="text-3xl font-bold mb-4 relative z-10">Join the FactFlow movement</h2>
        <p className="text-slate-400 mb-8 max-w-lg mx-auto relative z-10">Sign up for our exclusive briefings and never miss a critical update again.</p>
        <button className="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-900/20 relative z-10">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default About;
