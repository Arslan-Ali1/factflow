
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-6">Get in touch</h1>
          <p className="text-lg text-slate-500 mb-10 leading-relaxed">
            Have questions about our reports or interested in partnership? We'd love to hear from you. Our team typically responds within 24 hours.
          </p>

          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-indigo-100 text-indigo-600 rounded-lg">
                <div className="bg-indigo-600 p-1 rounded">
                  <Mail size={20} className="text-white" />
                </div>
              </div>
              <div>
                <h4 className="font-bold text-slate-900">Email Us</h4>
                <p className="text-slate-500">support@factflow.com</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-emerald-100 text-emerald-600 rounded-lg">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-bold text-slate-900">Call Us</h4>
                <p className="text-slate-500">+1 (555) 000-0000</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold text-slate-900">Visit Us</h4>
                <p className="text-slate-500">123 Media Ave, San Francisco, CA 94103</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50">
          {submitted ? (
            <div className="text-center py-12 animate-in zoom-in duration-500">
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Send size={40} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Message Sent!</h3>
              <p className="text-slate-500">Thank you for reaching out. We'll get back to you soon.</p>
              <button onClick={() => setSubmitted(false)} className="mt-8 text-indigo-600 font-bold hover:underline">Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Name</label>
                  <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Email</label>
                  <input required type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Subject</label>
                <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
                <textarea required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 h-40 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
              </div>
              <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
