import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { HeroMapWidget } from './HeroMapWidget';
import {
  PlusCircle,
  Compass,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  TrendingUp,
  MapPin,
  CheckCircle,
  AlertTriangle,
  Clock3,
  Map,
} from 'lucide-react';

// Simulated live activity items
const LIVE_ACTIVITY = [
  { id: 1, text: 'Pothole on Vitthal Mandir Road — CC-2026-4412 filed', time: '2m ago', color: 'bg-amber-400' },
  { id: 2, text: 'Garbage cleared at Bhima Ghat — resolved', time: '7m ago', color: 'bg-emerald-400' },
  { id: 3, text: 'Water leak reported near Mallikarjun Chowk', time: '14m ago', color: 'bg-cyan-400' },
  { id: 4, text: 'Streetlight repaired, Ward 9 Solapur Hwy — closed', time: '21m ago', color: 'bg-teal-400' },
];

// Animated counter hook
function useCountUp(target: number, duration = 1600) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(ease * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [target, duration]);

  return { count, ref };
}

export const HeroSection: React.FC = () => {
  const [activityIdx, setActivityIdx] = useState(0);

  // Cycle through live activity
  useEffect(() => {
    const id = setInterval(() => {
      setActivityIdx((prev) => (prev + 1) % LIVE_ACTIVITY.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  const { count: reportedCount, ref: reportedRef } = useCountUp(4218);
  const { count: resolvedCount, ref: resolvedRef } = useCountUp(3462);
  const { count: citizensCount, ref: citizensRef } = useCountUp(9870);

  const current = LIVE_ACTIVITY[activityIdx];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky-50/80 via-white to-slate-50 pt-10 pb-16 lg:pt-16 lg:pb-24">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-96 bg-gradient-to-tr from-sky-300/20 via-teal-200/20 to-blue-300/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-teal-300/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left animate-fade-in-up">
            {/* Live badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100/80 border border-sky-200 text-sky-800 text-xs font-semibold shadow-sm">
              <span className="relative w-2 h-2">
                <span className="status-dot-live absolute inset-0 rounded-full bg-teal-500" />
                <span className="relative w-2 h-2 rounded-full bg-teal-500 block" />
              </span>
              <span>Smart Citizen Governance Initiative</span>
              <span className="text-sky-300 mx-0.5">·</span>
              <span className="text-teal-700 font-bold">Portal Active</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-slate-900 tracking-tight leading-[1.1]">
              Your Voice.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-teal-500 to-sky-700">
                Your City.
              </span>{' '}
              Your Impact.
            </h1>

            <p className="text-base sm:text-lg text-slate-500 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Report civic problems, track municipal response in real-time, and hold local authorities accountable — one complaint ticket at a time.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
              <Link
                to="/report"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-sky-600 via-sky-700 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white font-bold text-base shadow-lg shadow-sky-600/25 hover:shadow-xl hover:shadow-sky-600/35 transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                <PlusCircle className="w-5 h-5 text-sky-200" />
                <span>Report a Problem</span>
                <ArrowRight className="w-4 h-4 ml-0.5" />
              </Link>
              <Link
                to="/issues"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-base border border-slate-300 shadow-sm hover:border-sky-300 transition-all hover:text-sky-700"
              >
                <Compass className="w-5 h-5 text-sky-600" />
                <span>Explore Issues</span>
              </Link>
              <Link
                to="/map"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-50/80 hover:bg-emerald-100/90 text-emerald-800 font-bold text-base border border-emerald-200 shadow-sm transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                <Map className="w-5 h-5 text-emerald-600" />
                <span>Zone Map</span>
                <span className="text-[10px] bg-emerald-600 text-white font-extrabold px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                  Live
                </span>
              </Link>
            </div>

            {/* Live activity feed pill */}
            <div className="pt-1">
              <div key={current.id} className="inline-flex items-center gap-2.5 bg-white border border-slate-200 rounded-full px-4 py-2 shadow-sm text-xs text-slate-600 animate-slide-in-right">
                <span className={`w-2 h-2 rounded-full ${current.color} shrink-0`} />
                <span className="font-medium">{current.text}</span>
                <span className="text-slate-400 flex items-center gap-0.5 shrink-0">
                  <Clock3 className="w-3 h-3" />{current.time}
                </span>
              </div>
            </div>

            {/* Trust metrics */}
            <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-center lg:justify-start gap-5 text-xs text-slate-600">
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span><strong className="text-slate-900">82.1%</strong> Resolution Rate</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-sky-500" />
                <span><strong className="text-slate-900">15</strong> Wards Covered</span>
              </div>
              <div className="flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-teal-500" />
                <span>Avg <strong className="text-slate-900">5.8h</strong> First Response</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span><strong className="text-slate-900">AI</strong> Auto-Triage</span>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Glow */}
              <div className="absolute -inset-2 bg-gradient-to-r from-sky-400 to-teal-400 rounded-3xl blur-xl opacity-20 animate-pulse-subtle" />

              {/* Main live interactive map card */}
              <div className="relative rounded-3xl overflow-hidden border border-slate-200/80 shadow-2xl bg-white">
                <HeroMapWidget />

                {/* Top-left badge */}
                <div className="absolute top-4 left-4 glass rounded-xl px-3.5 py-2 flex items-center gap-2.5 shadow-lg">
                  <div className="w-7 h-7 rounded-lg bg-teal-500 flex items-center justify-center text-white">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-900 leading-none">AI Smart Triage</p>
                    <p className="text-[10px] text-teal-700 font-medium mt-0.5">Automatic Dept Routing</p>
                  </div>
                </div>

                {/* Top-right LIVE badge */}
                <div className="absolute top-4 right-4 glass-dark rounded-xl px-3 py-1.5 text-xs font-mono-civic flex items-center gap-1.5 shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                  <span className="text-white font-semibold text-[11px]">WARD-7 PANDHARPUR ONLINE</span>
                </div>

                {/* Urgent warning (if any) */}
                <div className="absolute top-12 right-4 mt-2 glass-dark rounded-xl px-3 py-1.5 text-[10px] font-semibold flex items-center gap-1.5">
                  <AlertTriangle className="w-3 h-3 text-amber-400 shrink-0" />
                  <span className="text-amber-300">3 Urgent — Crew Dispatched</span>
                </div>

                {/* Bottom floating mini-stats */}
                <div className="absolute bottom-4 left-4 right-4 glass rounded-2xl p-3.5 shadow-xl">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2.5">Live City Metrics</p>
                  <div className="grid grid-cols-3 gap-2 text-center" ref={reportedRef}>
                    <div>
                      <p className="text-lg font-extrabold text-slate-900 tabular-nums leading-none">{reportedCount.toLocaleString()}</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">Reported</p>
                    </div>
                    <div ref={resolvedRef}>
                      <p className="text-lg font-extrabold text-emerald-600 tabular-nums leading-none">{resolvedCount.toLocaleString()}</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">Resolved</p>
                    </div>
                    <div ref={citizensRef}>
                      <p className="text-lg font-extrabold text-sky-600 tabular-nums leading-none">{(citizensCount / 1000).toFixed(1)}k</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">Citizens</p>
                    </div>
                  </div>
                  <div className="mt-2.5 pt-2.5 border-t border-slate-200/80 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                      <MapPin className="w-3 h-3 text-sky-500" />
                      <span>8 new issues today in Pandharpur</span>
                    </div>
                    <Link to="/map" className="text-[10px] font-bold text-sky-600 hover:text-sky-800 bg-sky-50 hover:bg-sky-100 px-2.5 py-1 rounded-lg transition-colors">
                      View Zone Map →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
