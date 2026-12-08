import React from 'react';
import { Link } from 'react-router-dom';
import {
  Camera,
  ClipboardCheck,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';


export const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Report an Issue',
      description:
        'Snap a photo, choose the category, and drop a location pin. Submit your civic problem in under 60 seconds.',
      icon: Camera,
      color: 'from-sky-500 to-blue-600',
      badge: 'Step 1 • Citizen',
    },
    {
      step: '02',
      title: 'Authorities Review It',
      description:
        'Automated municipal triage routes your complaint directly to the responsible division engineer and ward crew.',
      icon: ClipboardCheck,
      color: 'from-teal-500 to-emerald-600',
      badge: 'Step 2 • Municipal Desk',
    },
    {
      step: '03',
      title: 'Track Progress',
      description:
        'Watch live timeline updates as maintenance teams dispatch vehicles, repair infrastructure, and upload work photos.',
      icon: TrendingUp,
      color: 'from-blue-600 to-indigo-600',
      badge: 'Step 3 • Live Tracking',
    },
    {
      step: '04',
      title: 'Get the Problem Resolved',
      description:
        'Once repaired, inspect the resolution proof, confirm community satisfaction, and rate the municipal response.',
      icon: CheckCircle2,
      color: 'from-emerald-500 to-teal-500',
      badge: 'Step 4 • Community Verified',
    },
  ];

  return (
    <section id="about-section" className="py-20 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-semibold mb-3">
            <span>Simple 4-Step Process</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How CivicConnect Solves Neighborhood Problems
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            Eliminating bureaucratic bottlenecks through modern digital workflows, complete transparency, and citizen accountability.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-3xl p-7 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-sky-300 transition-all duration-300 flex flex-col justify-between relative group"
              >
                {/* Step Index Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${item.color} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-mono text-2xl font-black text-slate-200 group-hover:text-sky-300 transition-colors">
                    {item.step}
                  </span>
                </div>

                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-teal-600">
                    {item.badge}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 mt-1 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <span className="text-xs font-semibold text-slate-400 group-hover:text-sky-600 transition-colors flex items-center gap-1">
                    <span>Learn more</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Civic Transparency Mission Banner */}
        <div className="mt-16 bg-gradient-to-r from-sky-900 via-slate-900 to-teal-950 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-teal-500/10 to-transparent pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-400/20 text-teal-300 text-xs font-semibold border border-teal-400/30">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-300" />
              <span>Citizen-First Governance</span>
            </span>

            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Built on Open Data, Integrity & Swift Resolution
            </h3>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              CivicConnect bridges the communication divide between urban residents and municipal administrators. Every complaint receives a public ticket ID, geotagged proof, and time-stamped milestone logs to ensure no public issue is swept under the rug.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                to="/report"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm shadow-md transition-all hover:scale-102"
              >
                <span>Report an Issue Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/issues"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-all"
              >
                <span>Browse Municipal Records</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
