import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Building2,
  Menu,
  X,
  PlusCircle,
  Compass,
  LayoutDashboard,
  Home,
  LogOut,
  PhoneCall,
  Bell,
  ChevronDown,
  User,
  Settings,
  Map,
} from 'lucide-react';
import { useCivic } from '../../context/CivicContext';

const TICKER_ITEMS = [
  '🚨 Pothole reported near Vitthal Mandir Road — Ward 7',
  '✅ Garbage cleared at Bhima Ghat in 6 hrs — Ward 3',
  '🔧 Water pipeline repair on Mallikarjun Chowk — crew dispatched',
  '💡 Streetlights restored along Pandharpur-Solapur Hwy — Ward 9',
  '📋 8 new complaints registered today across Pandharpur',
  '🌊 Drainage cleared near Pandharpur Railway Station — Ward 1',
  '✅ Paver block work near Namdev Payatha completed',
  '🚰 Water supply normalized at Wakhare Colony — Ward 6',
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const { user, logoutUser, issues } = useCivic();
  const navigate = useNavigate();

  const urgentCount = issues.filter((i) => i.priority === 'urgent' && i.status !== 'resolved').length;
  const unresolvedCount = issues.filter((i) => i.status !== 'resolved').length;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'text-sky-700 bg-sky-50 font-semibold shadow-sm'
        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
    }`;

  const mobileNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all ${
      isActive ? 'text-sky-700 bg-sky-50 font-semibold' : 'text-slate-700 hover:bg-slate-100'
    }`;

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-lg shadow-md shadow-slate-900/5 border-b border-slate-200/80' : 'bg-white/90 backdrop-blur-md border-b border-slate-200/60'}`}>
      {/* Live News Ticker */}
      <div className="bg-gradient-to-r from-sky-900 via-slate-900 to-teal-950 text-white py-1.5 overflow-hidden relative">
        <div className="absolute inset-0 flex items-center">
          <div className="animate-ticker flex gap-16 text-[11px] text-slate-300 font-medium">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span key={i} className="flex items-center gap-2 shrink-0">
                {item}
                <span className="text-slate-600 mx-2">·</span>
              </span>
            ))}
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-2 text-[11px]">
            <span className="bg-sky-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider shrink-0">LIVE</span>
            <span className="opacity-0">spacer</span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-[11px] text-slate-300 pointer-events-auto">
            <span className="flex items-center gap-1">
              <PhoneCall className="w-3 h-3 text-teal-400" /> 1800-CIVIC-GOV
            </span>
            <span className="text-slate-600">|</span>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
              15 Pandharpur Wards Active
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group focus:outline-none shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-600 via-teal-500 to-sky-500 flex items-center justify-center shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-extrabold text-lg tracking-tight text-slate-900">
                Civic<span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-teal-600">Connect</span>
              </span>
              <span className="text-[9px] text-slate-400 font-semibold tracking-widest uppercase">Smart City Portal</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5">
            <NavLink to="/" end className={navLinkClass}>
              <Home className="w-4 h-4" />
              <span>Home</span>
            </NavLink>
            <NavLink to="/issues" className={navLinkClass}>
              <Compass className="w-4 h-4" />
              <span>Explore Issues</span>
              {unresolvedCount > 0 && (
                <span className="ml-0.5 text-[10px] bg-sky-100 text-sky-700 font-bold px-1.5 py-0.5 rounded-full tabular-nums">
                  {unresolvedCount}
                </span>
              )}
            </NavLink>
            <NavLink to="/map" className={navLinkClass}>
              <Map className="w-4 h-4 text-emerald-600" />
              <span>Civic Map</span>
              <span className="ml-0.5 text-[9px] bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 font-bold px-1.5 py-0.5 rounded-full border border-emerald-200/60 uppercase tracking-wider">
                Zones
              </span>
            </NavLink>
            <NavLink to="/report" className={navLinkClass}>
              <PlusCircle className="w-4 h-4 text-teal-600" />
              <span>Report</span>
              {urgentCount > 0 && (
                <span className="ml-0.5 text-[10px] bg-rose-100 text-rose-600 font-bold px-1.5 py-0.5 rounded-full animate-pulse">
                  {urgentCount} urgent
                </span>
              )}
            </NavLink>
            <NavLink to="/dashboard" className={navLinkClass}>
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard</span>
            </NavLink>
            <a
              href="#about-section"
              onClick={(e) => {
                if (window.location.pathname !== '/') {
                  e.preventDefault();
                  navigate('/#about-section');
                }
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100/70 transition-all"
            >
              About
            </a>
          </nav>

          {/* Desktop Right */}
          <div className="hidden lg:flex items-center gap-2">
            {/* Notification Bell */}
            <button className="relative p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors">
              <Bell className="w-4.5 h-4.5" />
              {urgentCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
              )}
            </button>

            {user ? (
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-sky-300 hover:shadow-sm transition-all"
                >
                  <img
                    src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80'}
                    alt={user.name}
                    className="w-6 h-6 rounded-full object-cover ring-1 ring-sky-400"
                  />
                  <div className="text-left leading-none">
                    <p className="text-xs font-bold text-slate-800">{user.name.split(' ')[0]}</p>
                    <p className="text-[9px] text-teal-600 font-semibold capitalize">{user.role}</p>
                  </div>
                  <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 top-full mt-1.5 w-48 bg-white border border-slate-200 rounded-2xl shadow-xl shadow-slate-900/10 py-1.5 z-50 animate-fade-in-up">
                    <div className="px-3 py-2 border-b border-slate-100 mb-1">
                      <p className="text-xs font-bold text-slate-900">{user.name}</p>
                      <p className="text-[10px] text-slate-400">{user.ward}</p>
                    </div>
                    <Link
                      to="/dashboard"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-sky-700 transition-colors"
                    >
                      <LayoutDashboard className="w-3.5 h-3.5" /> My Dashboard
                    </Link>
                    <Link
                      to="/report"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-sky-700 transition-colors"
                    >
                      <PlusCircle className="w-3.5 h-3.5" /> Report an Issue
                    </Link>
                    <Link
                      to="/login"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      <Settings className="w-3.5 h-3.5" /> Account Settings
                    </Link>
                    <div className="border-t border-slate-100 mt-1 pt-1">
                      <button
                        onClick={() => { logoutUser(); setProfileOpen(false); }}
                        className="flex items-center gap-2.5 w-full px-3 py-2 text-xs text-rose-600 hover:bg-rose-50 transition-colors"
                      >
                        <LogOut className="w-3.5 h-3.5" /> Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-sky-700 hover:bg-sky-50 transition-all"
              >
                <User className="w-4 h-4" />
                <span>Login</span>
              </Link>
            )}

            <Link
              to="/report"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white text-sm font-semibold shadow-md shadow-sky-600/20 hover:shadow-lg hover:shadow-sky-600/30 transition-all hover:-translate-y-px active:translate-y-0"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Report Issue</span>
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              to="/report"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-semibold"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Report</span>
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-1 shadow-xl animate-fade-in-up">
          <NavLink to="/" end onClick={() => setMobileMenuOpen(false)} className={mobileNavLinkClass}>
            <Home className="w-5 h-5 text-sky-600" />
            <span>Home</span>
          </NavLink>
          <NavLink to="/issues" onClick={() => setMobileMenuOpen(false)} className={mobileNavLinkClass}>
            <Compass className="w-5 h-5 text-sky-600" />
            <span>Explore Issues</span>
            <span className="ml-auto text-xs bg-sky-100 text-sky-700 font-bold px-2 py-0.5 rounded-full">{issues.length}</span>
          </NavLink>
          <NavLink to="/map" onClick={() => setMobileMenuOpen(false)} className={mobileNavLinkClass}>
            <Map className="w-5 h-5 text-emerald-600" />
            <span>Civic Zone Map (Pollution & Issue Zones)</span>
            <span className="ml-auto text-[10px] bg-emerald-100 text-emerald-700 font-bold px-1.5 py-0.5 rounded-full">LIVE</span>
          </NavLink>
          <NavLink to="/report" onClick={() => setMobileMenuOpen(false)} className={mobileNavLinkClass}>
            <PlusCircle className="w-5 h-5 text-teal-600" />
            <span>Report a Problem</span>
          </NavLink>
          <NavLink to="/dashboard" onClick={() => setMobileMenuOpen(false)} className={mobileNavLinkClass}>
            <LayoutDashboard className="w-5 h-5 text-sky-600" />
            <span>Citizen Dashboard</span>
          </NavLink>

          <div className="pt-3 border-t border-slate-100 space-y-2">
            {user ? (
              <div className="flex items-center justify-between px-3 py-2 bg-slate-50 rounded-xl">
                <div className="flex items-center gap-2">
                  <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">{user.name}</p>
                    <p className="text-[10px] text-teal-600 font-semibold capitalize">{user.role} · {user.ward}</p>
                  </div>
                </div>
                <button onClick={() => { logoutUser(); setMobileMenuOpen(false); }} className="text-xs text-rose-600 font-semibold">
                  Sign Out
                </button>
              </div>
            ) : (
              <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="block text-center py-2.5 px-4 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50">
                Login / Register
              </Link>
            )}
            <Link
              to="/report"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-center py-3 px-4 rounded-xl bg-gradient-to-r from-sky-600 to-teal-600 text-white font-semibold shadow-md"
            >
              Report a Civic Issue Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
