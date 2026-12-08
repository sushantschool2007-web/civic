import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCivic } from '../../context/CivicContext';
import { IssueCard } from '../common/IssueCard';
import type { IssueStatus } from '../../types/issue';
import { ArrowRight, Radio, Filter } from 'lucide-react';

const STATUS_TABS: { value: IssueStatus | 'all'; label: string; color: string }[] = [
  { value: 'all', label: 'All Issues', color: 'bg-slate-700 text-white' },
  { value: 'in-progress', label: 'In Progress', color: 'bg-amber-500 text-white' },
  { value: 'pending', label: 'Pending Review', color: 'bg-sky-600 text-white' },
  { value: 'resolved', label: 'Resolved', color: 'bg-emerald-600 text-white' },
];

export const RecentIssuesSection: React.FC = () => {
  const { issues, setSelectedIssueForModal } = useCivic();
  const [filter, setFilter] = useState<IssueStatus | 'all'>('all');

  const filteredIssues = issues
    .filter((issue) => filter === 'all' || issue.status === filter)
    .slice(0, 6);

  const counts = {
    all: issues.length,
    'in-progress': issues.filter((i) => i.status === 'in-progress').length,
    pending: issues.filter((i) => i.status === 'pending').length,
    resolved: issues.filter((i) => i.status === 'resolved').length,
  };

  return (
    <section className="py-20 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold mb-3">
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              <span>Live Citizen Feed</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Recent Civic Issues
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-2 max-w-2xl">
              Browse complaints filed by residents across the city. Upvote issues near you to push them up the municipal priority queue.
            </p>
          </div>

          {/* Filter tabs */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs font-semibold shrink-0">
            <Filter className="w-3.5 h-3.5 text-slate-400 ml-1" />
            {STATUS_TABS.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setFilter(tab.value)}
                className={`px-3 py-1.5 rounded-lg capitalize transition-all flex items-center gap-1.5 ${
                  filter === tab.value
                    ? 'bg-white text-slate-900 shadow-sm font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.value !== 'all' && filter === tab.value && (
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    tab.value === 'in-progress' ? 'bg-amber-500' :
                    tab.value === 'pending' ? 'bg-sky-500' : 'bg-emerald-500'
                  }`} />
                )}
                {tab.label}
                <span className="text-[10px] bg-slate-200 text-slate-600 rounded-full px-1.5 py-0.5">
                  {counts[tab.value]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Issue Cards */}
        {filteredIssues.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredIssues.map((issue) => (
              <div
                key={issue.id}
                onClick={() => setSelectedIssueForModal(issue)}
                className="cursor-pointer"
              >
                <IssueCard issue={issue} />
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center text-slate-400">
            <p className="text-lg font-semibold mb-1">No issues found</p>
            <p className="text-sm">Try selecting a different filter category.</p>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/issues"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm shadow-md transition-all hover:-translate-y-0.5"
          >
            <span>Explore All {issues.length} Civic Issues</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/report"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-sky-50 hover:bg-sky-100 text-sky-700 font-semibold text-sm border border-sky-200 transition-all"
          >
            + Report a New Problem
          </Link>
        </div>
      </div>
    </section>
  );
};
