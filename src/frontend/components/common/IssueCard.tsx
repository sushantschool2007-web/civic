import React from 'react';
import type { Issue } from '../../types/issue';
import { StatusBadge } from './StatusBadge';
import { CategoryBadge } from './CategoryBadge';
import { PriorityBadge } from './PriorityBadge';
import { MapPin, Calendar, ThumbsUp, ArrowRight } from 'lucide-react';

import { useCivic } from '../../context/CivicContext';

interface IssueCardProps {
  issue: Issue;
  onViewDetails?: (issue: Issue) => void;
  compact?: boolean;
}

export const IssueCard: React.FC<IssueCardProps> = ({ issue, onViewDetails, compact = false }) => {
  const { upvoteIssue, setSelectedIssueForModal } = useCivic();

  const handleDetailsClick = () => {
    if (onViewDetails) {
      onViewDetails(issue);
    } else {
      setSelectedIssueForModal(issue);
    }
  };

  const handleUpvote = (e: React.MouseEvent) => {
    e.stopPropagation();
    upvoteIssue(issue.id);
  };

  const formattedDate = new Date(issue.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div
      onClick={handleDetailsClick}
      className="group bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-sky-300 transition-all duration-300 flex flex-col overflow-hidden cursor-pointer transform hover:-translate-y-1"
    >
      {/* Image Banner */}
      <div className="relative h-48 w-full overflow-hidden bg-slate-100">
        <img
          src={issue.imageUrl}
          alt={issue.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-80" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
          <CategoryBadge category={issue.category} size="sm" />
          <PriorityBadge priority={issue.priority} size="sm" />
        </div>

        <div className="absolute top-3 right-3">
          <StatusBadge status={issue.status} size="sm" />
        </div>

        {/* Bottom ID Tag */}
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white/90 text-xs">
          <span className="font-mono bg-slate-900/70 backdrop-blur-md px-2 py-0.5 rounded border border-white/20">
            {issue.id}
          </span>
          <span className="flex items-center gap-1 text-slate-200 drop-shadow-sm">
            <Calendar className="w-3.5 h-3.5" />
            {formattedDate}
          </span>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-semibold text-slate-900 text-base leading-snug line-clamp-2 group-hover:text-sky-700 transition-colors">
            {issue.title}
          </h3>

          {!compact && (
            <p className="text-slate-600 text-xs line-clamp-2 mt-2 leading-relaxed">
              {issue.description}
            </p>
          )}

          {/* Location */}
          <div className="flex items-start gap-1.5 text-xs text-slate-500 mt-3">
            <MapPin className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
            <span className="line-clamp-1">{issue.location}</span>
          </div>
        </div>

        {/* Card Footer */}
        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
          {/* Upvote button */}
          <button
            type="button"
            onClick={handleUpvote}
            className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-all ${
              issue.hasUpvoted
                ? 'bg-sky-50 text-sky-700 border-sky-300 font-semibold shadow-xs'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
            title="Upvote this civic issue"
          >
            <ThumbsUp
              className={`w-3.5 h-3.5 ${
                issue.hasUpvoted ? 'fill-sky-600 text-sky-600' : 'text-slate-500'
              }`}
            />
            <span>{issue.upvotes}</span>
            <span className="hidden sm:inline text-slate-400">upvotes</span>
          </button>

          {/* View Details Action */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleDetailsClick();
            }}
            className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 hover:text-sky-800 hover:underline transition-colors"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};
