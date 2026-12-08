import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  PhoneCall,
  ShieldCheck,
  CheckCircle,
  Send,
} from 'lucide-react';


const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 4000);
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Emergency Civic Helplines Row */}
        <div className="bg-slate-800/80 rounded-2xl p-6 border border-slate-700 mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 shrink-0">
              <PhoneCall className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-base">City Emergency Civic Helplines</h4>
              <p className="text-slate-400 text-xs">
                Available 24/7 for urgent gas leaks, severe road collapses, and electrical fires.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <div className="bg-slate-900/90 px-4 py-2 rounded-xl border border-slate-700 text-xs flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
              <span className="text-slate-400">Police/Fire:</span>
              <strong className="text-white font-mono">112</strong>
            </div>
            <div className="bg-slate-900/90 px-4 py-2 rounded-xl border border-slate-700 text-xs flex items-center gap-2">
              <span className="text-slate-400">Water Emergency:</span>
              <strong className="text-teal-400 font-mono">1916</strong>
            </div>
            <div className="bg-slate-900/90 px-4 py-2 rounded-xl border border-slate-700 text-xs flex items-center gap-2">
              <span className="text-slate-400">Power Grid:</span>
              <strong className="text-amber-400 font-mono">1912</strong>
            </div>
          </div>
        </div>

        {/* 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Info (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-teal-400 flex items-center justify-center shadow-md">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white">
                Civic<span className="text-teal-400">Connect</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Empowering citizens to voice everyday civic issues, track municipal maintenance in real-time, and hold local governance accountable for a cleaner, safer, smarter community.
            </p>
            <div className="flex items-center gap-2 text-xs text-teal-400 font-semibold bg-teal-950/40 border border-teal-800/60 rounded-xl px-3 py-2 w-fit">
              <ShieldCheck className="w-4 h-4 text-teal-400" />
              <span>Smart City Certified Platform • 100% Open Data Transparency</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase text-slate-200">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-slate-400 hover:text-white transition-colors">
                  Home Landing
                </Link>
              </li>
              <li>
                <Link to="/issues" className="text-slate-400 hover:text-white transition-colors">
                  Explore Civic Issues
                </Link>
              </li>
              <li>
                <Link to="/map" className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors flex items-center gap-1.5">
                  <span>Civic Zone Map</span>
                  <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-1 py-0.2 rounded border border-emerald-500/30 uppercase">Live</span>
                </Link>
              </li>
              <li>
                <Link to="/report" className="text-slate-400 hover:text-teal-400 transition-colors">
                  Report a Problem
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-slate-400 hover:text-white transition-colors">
                  Citizen Dashboard
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-slate-400 hover:text-white transition-colors">
                  Login & Signup
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase text-slate-200">
              Categories
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/issues?category=roads" className="hover:text-white transition-colors">
                  Roads & Potholes
                </Link>
              </li>
              <li>
                <Link to="/issues?category=waste" className="hover:text-white transition-colors">
                  Garbage & Waste
                </Link>
              </li>
              <li>
                <Link to="/issues?category=water" className="hover:text-white transition-colors">
                  Water Supply
                </Link>
              </li>
              <li>
                <Link to="/issues?category=streetlights" className="hover:text-white transition-colors">
                  Streetlights
                </Link>
              </li>
              <li>
                <Link to="/issues?category=drainage" className="hover:text-white transition-colors">
                  Drainage & Sewage
                </Link>
              </li>
              <li>
                <Link to="/issues?category=infrastructure" className="hover:text-white transition-colors">
                  Public Infrastructure
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase text-slate-200">
              Ward Bulletin
            </h4>
            <p className="text-xs text-slate-400">
              Receive weekly civic resolution summaries and ward maintenance alerts.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full bg-slate-800 text-white placeholder-slate-500 text-xs rounded-xl px-3.5 py-2.5 border border-slate-700 focus:outline-hidden focus:border-teal-400 focus:ring-1 focus:ring-teal-400 transition-all"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-500 hover:to-teal-500 text-white font-semibold text-xs py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Subscribe for Alerts</span>
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-teal-400 font-medium flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> Subscribed successfully!
              </p>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {CURRENT_YEAR} CivicConnect Platform. All citizen reports are public record under Municipal Open Transparency Act.</p>
          <div className="flex items-center gap-4">
            <span className="text-slate-400">Built for Smart City Demonstration</span>
            <span className="text-slate-600">•</span>
            <span>React + TypeScript + Tailwind</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
