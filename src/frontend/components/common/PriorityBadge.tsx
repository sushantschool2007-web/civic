import React from 'react';
import type { IssuePriority } from '../../types/issue';

import { AlertCircle, AlertTriangle, Info, Flame } from 'lucide-react';

interface PriorityBadgeProps {
  priority: IssuePriority;
  size?: 'sm' | 'md';
}

export const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority, size = 'sm' }) => {
  const getPriorityConfig = (p: IssuePriority) => {
    switch (p) {
      case 'urgent':
        return {
          label: 'Urgent',
          icon: Flame,
          classes: 'bg-rose-50 text-rose-700 border-rose-200 font-semibold',
        };
      case 'high':
        return {
          label: 'High',
          icon: AlertCircle,
          classes: 'bg-orange-50 text-orange-700 border-orange-200',
        };
      case 'medium':
        return {
          label: 'Medium',
          icon: AlertTriangle,
          classes: 'bg-sky-50 text-sky-700 border-sky-200',
        };
      case 'low':
      default:
        return {
          label: 'Low',
          icon: Info,
          classes: 'bg-slate-50 text-slate-600 border-slate-200',
        };
    }
  };

  const config = getPriorityConfig(priority);
  const Icon = config.icon;
  const paddingClass = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md border ${config.classes} ${paddingClass}`}
    >
      <Icon className="w-3 h-3 shrink-0" />
      <span>{config.label}</span>
    </span>
  );
};
