import React from 'react';
import { ShieldCheck, Award, Lock, Globe } from 'lucide-react';

const PARTNERS = [
  { name: 'Ministry of Housing & Urban Affairs', abbr: 'MoHUA' },
  { name: 'Smart Cities Mission', abbr: 'SCM' },
  { name: 'National Urban Development', abbr: 'NUDM' },
  { name: 'Digital India Initiative', abbr: 'DII' },
  { name: 'ISO 27001 Certified', abbr: 'ISO' },
  { name: 'Open Government Data', abbr: 'OGD' },
];

const CERTIFICATIONS = [
  { icon: ShieldCheck, label: 'ISO 27001 Data Security', color: 'text-sky-600 bg-sky-50 border-sky-200' },
  { icon: Award, label: 'Smart City Mission Accredited', color: 'text-teal-600 bg-teal-50 border-teal-200' },
  { icon: Lock, label: 'GDPR & DPDP Compliant', color: 'text-indigo-600 bg-indigo-50 border-indigo-200' },
  { icon: Globe, label: '100% Open Public Data', color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
];

export const TrustBannerSection: React.FC = () => {
  return (
    <section className="py-12 bg-slate-50 border-y border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">
          Trusted by Government Bodies & Municipal Corporations Across India
        </p>

        {/* Partner logos strip */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 mb-10">
          {PARTNERS.map((p) => (
            <div
              key={p.abbr}
              className="flex flex-col items-center gap-1 px-4 py-3 rounded-xl bg-white border border-slate-200 shadow-sm min-w-[90px] hover:border-sky-300 hover:shadow-md transition-all"
            >
              <span className="text-sm font-black text-slate-700 tracking-tight">{p.abbr}</span>
              <span className="text-[9px] text-slate-400 font-medium text-center leading-tight max-w-[80px]">{p.name}</span>
            </div>
          ))}
        </div>

        {/* Certification badges */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {CERTIFICATIONS.map((cert) => {
            const Icon = cert.icon;
            return (
              <div
                key={cert.label}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold ${cert.color}`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cert.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
