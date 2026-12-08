import React, { useEffect, useRef, useState } from 'react';
import {
  FileText,
  CheckCircle2,
  Clock,
  Users,
  ArrowUpRight,
  Activity,
} from 'lucide-react';
import { MOCK_STATS } from '../../data/mockData';

interface StatConfig {
  label: string;
  rawValue: number;
  displayValue: string;
  subtext: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  borderColor: string;
  trend: string;
  trendUp: boolean;
  barWidth: string;
}

function useCountUp(target: number, duration = 1400) {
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
            const p = Math.min((now - start) / duration, 1);
            const ease = 1 - Math.pow(1 - p, 3);
            setCount(Math.round(ease * target));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [target, duration]);
  return { count, ref };
}

export const StatsSection: React.FC = () => {
  const stats: StatConfig[] = [
    {
      label: 'Total Issues Reported',
      rawValue: 14892,
      displayValue: MOCK_STATS.totalReported,
      subtext: '+342 new complaints this week',
      icon: FileText,
      color: 'text-sky-600',
      bgColor: 'bg-sky-50',
      borderColor: 'border-sky-200',
      trend: '+12.4% vs last month',
      trendUp: true,
      barWidth: 'w-full',
    },
    {
      label: 'Issues Resolved',
      rawValue: 11624,
      displayValue: MOCK_STATS.resolved,
      subtext: '87.4% overall resolution rate',
      icon: CheckCircle2,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
      trend: '+18.1% improvement',
      trendUp: true,
      barWidth: 'w-[87%]',
    },
    {
      label: 'In Progress',
      rawValue: 2418,
      displayValue: MOCK_STATS.inProgress,
      subtext: 'Under active municipal repair',
      icon: Clock,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-200',
      trend: 'Avg 4.2h first response',
      trendUp: true,
      barWidth: 'w-[16%]',
    },
    {
      label: 'Active Citizens',
      rawValue: 38750,
      displayValue: MOCK_STATS.activeCitizens,
      subtext: '48 City Wards registered',
      icon: Users,
      color: 'text-teal-600',
      bgColor: 'bg-teal-50',
      borderColor: 'border-teal-200',
      trend: '+2,100 new this month',
      trendUp: true,
      barWidth: 'w-[78%]',
    },
  ];

  const c0 = useCountUp(14892);
  const c1 = useCountUp(11624);
  const c2 = useCountUp(2418);
  const c3 = useCountUp(38750);
  const counters = [c0, c1, c2, c3];

  // Simulated live ticker counter
  const [liveNew, setLiveNew] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setLiveNew((n) => n + Math.floor(Math.random() * 2));
    }, 8000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="py-14 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest font-bold text-teal-600 mb-1.5">
              Real-Time Civic Transparency
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              City-Wide Civic Impact by the Numbers
            </h2>
            <p className="text-slate-500 text-sm mt-1 max-w-lg">
              Live telemetry from municipal maintenance desks and citizen reports across all 48 wards.
            </p>
          </div>
          {liveNew > 0 && (
            <div className="flex items-center gap-2 px-3.5 py-2 bg-sky-50 border border-sky-200 rounded-xl text-xs font-semibold text-sky-700 animate-slide-in-right">
              <Activity className="w-3.5 h-3.5 text-sky-500 animate-pulse" />
              <span>+{liveNew} new reports since you arrived</span>
            </div>
          )}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            const { count, ref } = counters[idx];
            const display =
              idx === 3
                ? `${(count / 1000).toFixed(count >= 1000 ? 1 : 0)}k`
                : count.toLocaleString();

            return (
              <div
                key={idx}
                ref={ref}
                className="card-hover bg-white rounded-2xl p-6 border border-slate-200 shadow-sm group"
              >
                {/* Icon + trend */}
                <div className="flex items-start justify-between mb-5">
                  <div className={`w-11 h-11 rounded-xl ${item.bgColor} border ${item.borderColor} flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                    <ArrowUpRight className="w-3 h-3" />
                    {item.trendUp ? 'Up' : 'Stable'}
                  </span>
                </div>

                {/* Counter */}
                <div className="tabular-nums">
                  <span className="text-3xl font-extrabold text-slate-900 tracking-tight">{display}</span>
                </div>
                <p className="text-sm font-semibold text-slate-700 mt-1">{item.label}</p>
                <p className="text-xs text-slate-400 mt-0.5">{item.subtext}</p>

                {/* Progress bar */}
                <div className="mt-4 h-1 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${item.bgColor.replace('50', '400').replace('bg-', 'bg-')} ${item.barWidth} rounded-full transition-all duration-1000 group-hover:opacity-80`} style={{ backgroundColor: item.color.replace('text-', '').replace('-600', '') === 'sky' ? '#0ea5e9' : item.color.includes('emerald') ? '#10b981' : item.color.includes('amber') ? '#f59e0b' : '#14b8a6' }} />
                </div>

                <p className="text-[11px] text-slate-400 mt-2">{item.trend}</p>
              </div>
            );
          })}
        </div>

        {/* Bottom strip */}
        <div className="mt-8 bg-gradient-to-r from-sky-50 to-teal-50 border border-sky-200/60 rounded-2xl px-5 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Data refreshed every 60 seconds from Municipal Operations Centre</span>
          </div>
          <div className="flex items-center gap-4 font-semibold">
            <span className="text-sky-700">Avg SLA: <strong>48 hrs</strong></span>
            <span className="text-slate-300">|</span>
            <span className="text-teal-700">Satisfaction: <strong>4.3 / 5.0 ⭐</strong></span>
          </div>
        </div>
      </div>
    </section>
  );
};
