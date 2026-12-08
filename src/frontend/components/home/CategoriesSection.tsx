import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES_CONFIG } from '../../data/mockData';
import {
  Car, Trash2, Droplets, Lightbulb, Waves, Building2, ArrowRight, Clock, TrendingUp,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ElementType> = {
  Car, Trash2, Droplets, Lightbulb, Waves, Building2,
};

// Simulated resolution percentage per category for realism
const RESOLUTION_RATES: Record<string, number> = {
  roads: 82,
  waste: 94,
  water: 88,
  streetlights: 91,
  drainage: 76,
  infrastructure: 70,
};

export const CategoriesSection: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50 border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold mb-3">
              <span>6 Civic Problem Categories</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              What Would You Like to Report?
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-2 max-w-2xl">
              Select a category to see active ward reports or file a new complaint directly to the responsible municipal department.
            </p>
          </div>
          <Link
            to="/issues"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 hover:text-sky-900 shrink-0 transition-colors"
          >
            <span>View all reports</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORIES_CONFIG.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || Building2;
            const rate = RESOLUTION_RATES[cat.id] || 80;
            return (
              <div
                key={cat.id}
                className="card-hover bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between group"
              >
                <div>
                  {/* Icon + active count */}
                  <div className="flex items-start justify-between mb-5">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${cat.color} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="text-right">
                      <span className="block text-xl font-extrabold text-slate-900">{cat.activeCount}</span>
                      <span className="text-[10px] text-slate-400 font-medium">active reports</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm mt-1.5 leading-relaxed">
                    {cat.description}
                  </p>

                  {/* Resolution rate bar */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                      <span className="flex items-center gap-1"><TrendingUp className="w-3 h-3 text-emerald-500" /> Resolution Rate</span>
                      <span className="font-bold text-slate-700">{rate}%</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full transition-all duration-700"
                        style={{ width: `${rate}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 text-slate-500">
                    <Clock className="w-3.5 h-3.5 text-teal-500" />
                    <span>Avg {cat.avgResolutionDays}d resolution</span>
                  </div>
                  <Link
                    to={`/issues?category=${cat.id}`}
                    className="font-bold text-sky-600 hover:text-sky-800 flex items-center gap-1 group-hover:gap-2 transition-all"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick report CTA row */}
        <div className="mt-10 bg-gradient-to-r from-sky-600 to-teal-600 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg shadow-sky-600/15">
          <div className="text-white">
            <p className="font-bold text-base">Can't find your category?</p>
            <p className="text-sky-100 text-xs mt-0.5">Use our general "Public Infrastructure" report for any other civic concern.</p>
          </div>
          <Link
            to="/report"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-sky-700 font-bold text-sm hover:bg-sky-50 transition-colors shadow-md"
          >
            File a Report <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
