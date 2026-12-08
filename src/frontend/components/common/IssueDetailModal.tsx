import React, { useEffect, useState } from 'react';
import type { Issue } from '../../types/issue';
import { StatusBadge } from './StatusBadge';
import { CategoryBadge } from './CategoryBadge';
import { PriorityBadge } from './PriorityBadge';
import {
  X,
  MapPin,
  Calendar,
  User,
  Building,
  ShieldCheck,
  Clock,
  ThumbsUp,
  Share2,
  Printer,
  Star,
  Check,
} from 'lucide-react';

import { useCivic } from '../../context/CivicContext';

interface IssueDetailModalProps {
  issue: Issue | null;
  onClose: () => void;
}

export const IssueDetailModal: React.FC<IssueDetailModalProps> = ({ issue, onClose }) => {
  const { upvoteIssue } = useCivic();
  const [copied, setCopied] = useState(false);
  const [rating, setRating] = useState<number | null>(issue?.citizenRating || null);
  const [prevIssueId, setPrevIssueId] = useState(issue?.id);

  if (issue?.id !== prevIssueId) {
    setPrevIssueId(issue?.id);
    setRating(issue?.citizenRating || null);
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!issue) return null;

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(
        `CivicConnect Issue ${issue.id}: ${issue.title} - ${window.location.origin}/issues`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const formattedDate = new Date(issue.createdAt).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-in fade-in"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative bg-white rounded-3xl shadow-2xl border border-slate-200 max-w-3xl w-full max-h-[92vh] flex flex-col z-10 overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="px-6 py-4.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-bold text-slate-800 bg-slate-200/80 px-2.5 py-1 rounded-md">
              {issue.id}
            </span>
            <CategoryBadge category={issue.category} size="sm" />
            <StatusBadge status={issue.status} size="sm" />
            <PriorityBadge priority={issue.priority} size="sm" />
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
            title="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Top Title & Reported by */}
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
              {issue.title}
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mt-2">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                {formattedDate}
              </span>
              <span className="flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-slate-400" />
                Reported by {issue.reportedBy.name}
              </span>
            </div>
          </div>

          {/* Photo & Location Banner */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 h-56 relative shadow-xs">
              <img
                src={issue.imageUrl}
                alt={issue.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-2 left-2 bg-slate-900/70 text-white text-[10px] font-medium px-2 py-0.5 rounded backdrop-blur-md">
                Citizen Photo Proof
              </span>
            </div>

            {/* Location & Coordinates Card */}
            <div className="bg-sky-50/50 border border-sky-100 rounded-2xl p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-sky-800 font-semibold text-xs tracking-wider uppercase mb-1">
                  <MapPin className="w-4 h-4 text-sky-600" />
                  Civic Location
                </div>
                <p className="text-sm font-semibold text-slate-900 mt-1">{issue.location}</p>
                {issue.landmark && (
                  <p className="text-xs text-slate-600 mt-1">
                    <span className="font-medium text-slate-700">Landmark:</span> {issue.landmark}
                  </p>
                )}
                {issue.coordinates && (
                  <div className="mt-3 bg-white/80 rounded-lg p-2 border border-sky-200/60 font-mono text-xs text-sky-900 flex items-center justify-between">
                    <span>GPS: {issue.coordinates.lat.toFixed(4)}° N, {issue.coordinates.lng.toFixed(4)}° E</span>
                    <span className="text-[10px] bg-sky-100 text-sky-700 px-1.5 py-0.5 rounded font-sans">Geotagged</span>
                  </div>
                )}
              </div>

              <div className="mt-3 pt-3 border-t border-sky-100 flex items-center justify-between text-xs text-slate-600">
                <span>Resolution Target:</span>
                <span className="font-semibold text-slate-800">{issue.estimatedResolution}</span>
              </div>
            </div>
          </div>

          {/* Detailed Description */}
          <div className="bg-slate-50/80 rounded-2xl p-4 border border-slate-100">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Problem Description
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {issue.description}
            </p>
          </div>

          {/* Municipal Department & Officer Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 bg-white">
              <Building className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-slate-500 font-medium">Assigned Department</p>
                <p className="text-sm font-semibold text-slate-800 mt-0.5">
                  {issue.assignedDepartment}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 bg-white">
              <ShieldCheck className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-slate-500 font-medium">Ticket Officer In-Charge</p>
                <p className="text-sm font-semibold text-slate-800 mt-0.5">
                  {issue.assignedOfficer}
                </p>
              </div>
            </div>
          </div>

          {/* Status Timeline */}
          <div className="rounded-2xl border border-slate-200 p-5 bg-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Clock className="w-4 h-4 text-sky-600" />
                Resolution Progress Timeline
              </h3>
              <span className="text-xs text-slate-500">Live municipal tracking</span>
            </div>

            <div className="space-y-4 relative pl-3 before:absolute before:left-5 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200">
              {issue.timeline.map((event, idx) => {
                const isCompleted = event.status === 'completed';
                const isInProgress = event.status === 'in-progress';

                return (
                  <div key={event.id || idx} className="relative flex items-start gap-3.5 group">
                    {/* Circle Node */}
                    <div
                      className={`relative z-10 w-4.5 h-4.5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                        isCompleted
                          ? 'bg-emerald-500 text-white ring-4 ring-emerald-50'
                          : isInProgress
                          ? 'bg-blue-600 text-white ring-4 ring-blue-100 animate-pulse'
                          : 'bg-slate-200 text-slate-400 ring-4 ring-slate-50'
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      ) : (
                        <div className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </div>

                    {/* Timeline Text */}
                    <div className="flex-1 bg-slate-50 rounded-xl p-3 border border-slate-100">
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <p className="text-xs font-bold text-slate-900">{event.title}</p>
                        <span className="text-[11px] font-mono text-slate-500">
                          {event.timestamp}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">{event.description}</p>
                      {event.department && (
                        <span className="inline-block mt-1 text-[10px] font-semibold text-sky-700 bg-sky-100/70 px-2 py-0.5 rounded">
                          {event.department}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Citizen Feedback if Resolved */}
          {issue.status === 'resolved' && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
              <h4 className="text-xs font-bold text-emerald-900 uppercase tracking-wider mb-1">
                Citizen Resolution Satisfaction
              </h4>
              <p className="text-xs text-emerald-700 mb-3">
                Rate the quality and promptness of the municipal repair:
              </p>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-1 rounded-md hover:scale-110 transition-transform"
                    title={`Rate ${star} star`}
                  >
                    <Star
                      className={`w-6 h-6 ${
                        rating && rating >= star
                          ? 'fill-amber-400 text-amber-500'
                          : 'text-slate-300'
                      }`}
                    />
                  </button>
                ))}
                {rating && (
                  <span className="text-xs font-bold text-emerald-800 ml-2">
                    {rating} / 5 Stars Verified!
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Actions */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => upvoteIssue(issue.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                issue.hasUpvoted
                  ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <ThumbsUp className="w-4 h-4" />
              <span>{issue.upvotes} Upvotes</span>
            </button>

            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-white text-slate-600 border border-slate-200 hover:bg-slate-100 transition-colors"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{copied ? 'Copied link!' : 'Share'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-white text-slate-600 border border-slate-200 hover:bg-slate-100 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Dossier</span>
            </button>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
