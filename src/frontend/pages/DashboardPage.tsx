import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCivic } from '../context/CivicContext';
import { StatusBadge } from '../components/common/StatusBadge';
import { CategoryBadge } from '../components/common/CategoryBadge';
import type { IssueStatus } from '../types/issue';
import {
  LayoutDashboard,
  Clock,
  CheckCircle2,
  AlertCircle,
  PlusCircle,
  Eye,
  MapPin,
  ShieldCheck,
  Search,
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { userComplaints, user, setSelectedIssueForModal } = useCivic();

  const [activeTab, setActiveTab] = useState<IssueStatus | 'all'>('all');
  const [tableSearch, setTableSearch] = useState('');

  // Count metrics for current citizen
  const total = userComplaints.length;
  const pending = userComplaints.filter((c) => c.status === 'pending').length;
  const inProgress = userComplaints.filter((c) => c.status === 'in-progress').length;
  const resolved = userComplaints.filter((c) => c.status === 'resolved').length;

  const filteredComplaints = userComplaints.filter((c) => {
    if (activeTab !== 'all' && c.status !== activeTab) return false;
    if (tableSearch.trim()) {
      const q = tableSearch.toLowerCase().trim();
      return (
        c.title.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Citizen Header Bar */}
        <div className="bg-gradient-to-r from-sky-900 via-slate-900 to-teal-950 rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80'}
              alt={user?.name || 'Citizen'}
              className="w-16 h-16 rounded-2xl object-cover ring-2 ring-teal-400 shadow-md"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-white tracking-tight">
                  {user?.name || 'Jane Doe'}
                </h1>
                <span className="bg-teal-500/20 text-teal-300 text-xs px-2.5 py-0.5 rounded-full font-semibold border border-teal-500/40 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> Verified Citizen
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1">
                {user?.email || 'jane.doe@example.com'} • {user?.ward || 'Ward 14 - Metro Central'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/report"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs shadow-md transition-all hover:scale-102"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Report New Problem</span>
            </Link>
          </div>
        </div>

        {/* 4 Metric Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Total Complaints */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Total Complaints
              </span>
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                <LayoutDashboard className="w-5 h-5" />
              </div>
            </div>
            <p className="text-3xl font-extrabold text-slate-900 mt-3">{total}</p>
            <p className="text-xs text-slate-400 mt-1">Logged by your citizen profile</p>
          </div>

          {/* Pending */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                Pending Triage
              </span>
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
            </div>
            <p className="text-3xl font-extrabold text-amber-900 mt-3">{pending}</p>
            <p className="text-xs text-slate-400 mt-1">Awaiting crew allocation</p>
          </div>

          {/* In Progress */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                In Progress
              </span>
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <AlertCircle className="w-5 h-5" />
              </div>
            </div>
            <p className="text-3xl font-extrabold text-blue-900 mt-3">{inProgress}</p>
            <p className="text-xs text-slate-400 mt-1">Field repair trucks deployed</p>
          </div>

          {/* Resolved */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Resolved
              </span>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            </div>
            <p className="text-3xl font-extrabold text-emerald-900 mt-3">{resolved}</p>
            <p className="text-xs text-slate-400 mt-1">Repairs verified & closed</p>
          </div>
        </div>

        {/* Complaints Table Section */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
          {/* Table Header Bar */}
          <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                My Reported Complaints
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Track status timelines, assigned ward officers, and municipal resolution targets.
              </p>
            </div>

            {/* Filter Tabs & Search */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Search inside table */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={tableSearch}
                  onChange={(e) => setTableSearch(e.target.value)}
                  placeholder="Filter table..."
                  className="pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 text-xs focus:outline-hidden focus:border-sky-500 w-full sm:w-44"
                />
              </div>

              {/* Status Tabs */}
              <div className="flex items-center p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs">
                {(['all', 'pending', 'in-progress', 'resolved'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1.5 rounded-lg font-semibold capitalize transition-all ${
                      activeTab === tab
                        ? 'bg-white text-slate-900 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab === 'all' ? 'All' : tab.replace('-', ' ')}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Table Content */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/80 text-slate-600 uppercase font-bold text-[11px] border-b border-slate-200 tracking-wider">
                <tr>
                  <th className="py-3.5 px-6">Complaint ID</th>
                  <th className="py-3.5 px-6">Issue Title</th>
                  <th className="py-3.5 px-6">Category</th>
                  <th className="py-3.5 px-6">Submitted Date</th>
                  <th className="py-3.5 px-6">Current Status</th>
                  <th className="py-3.5 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredComplaints.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-12 text-slate-400">
                      <LayoutDashboard className="w-8 h-8 mx-auto mb-2 opacity-40" />
                      <p className="font-semibold text-slate-700">No complaints found</p>
                      <p className="text-xs text-slate-400 mt-1">
                        Try switching tabs or report a new civic problem.
                      </p>
                    </td>
                  </tr>
                ) : (
                  filteredComplaints.map((item) => {
                    const formattedDate = new Date(item.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    });

                    return (
                      <tr
                        key={item.id}
                        className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
                        onClick={() => setSelectedIssueForModal(item)}
                      >
                        {/* Complaint ID */}
                        <td className="py-4 px-6 font-mono font-bold text-sky-700">
                          {item.id}
                        </td>

                        {/* Title & Location snippet */}
                        <td className="py-4 px-6 max-w-xs">
                          <p className="font-semibold text-slate-900 truncate group-hover:text-sky-700 transition-colors">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-slate-400 truncate flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                            {item.location}
                          </p>
                        </td>

                        {/* Category */}
                        <td className="py-4 px-6">
                          <CategoryBadge category={item.category} size="sm" />
                        </td>

                        {/* Submission Date */}
                        <td className="py-4 px-6 text-slate-500 whitespace-nowrap">
                          {formattedDate}
                        </td>

                        {/* Current Status */}
                        <td className="py-4 px-6">
                          <StatusBadge status={item.status} size="sm" />
                        </td>

                        {/* View Details Action */}
                        <td className="py-4 px-6 text-right">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedIssueForModal(item);
                            }}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 font-bold text-xs transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View Details</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>
              Showing {filteredComplaints.length} of {userComplaints.length} tickets
            </span>
            <span className="text-[11px] text-slate-400">
              Click any complaint row to inspect its live status timeline & officer notes.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
