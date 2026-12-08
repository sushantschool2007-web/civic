import React from 'react';
import type { IssueCategory } from '../../types/issue';

import {
  Car,
  Trash2,
  Droplets,
  Lightbulb,
  Waves,
  Building2,
  HelpCircle,
} from 'lucide-react';

interface CategoryBadgeProps {
  category: IssueCategory;
  showIcon?: boolean;
  size?: 'sm' | 'md';
}

export const CategoryBadge: React.FC<CategoryBadgeProps> = ({
  category,
  showIcon = true,
  size = 'md',
}) => {
  const getCategoryDetails = (cat: IssueCategory) => {
    switch (cat) {
      case 'roads':
        return {
          label: 'Roads & Potholes',
          icon: Car,
          bg: 'bg-amber-50 text-amber-900 border-amber-200',
          iconColor: 'text-amber-700',
        };
      case 'waste':
        return {
          label: 'Garbage & Waste',
          icon: Trash2,
          bg: 'bg-emerald-50 text-emerald-900 border-emerald-200',
          iconColor: 'text-emerald-700',
        };
      case 'water':
        return {
          label: 'Water Supply',
          icon: Droplets,
          bg: 'bg-cyan-50 text-cyan-900 border-cyan-200',
          iconColor: 'text-cyan-700',
        };
      case 'streetlights':
        return {
          label: 'Streetlights',
          icon: Lightbulb,
          bg: 'bg-yellow-50 text-yellow-900 border-yellow-200',
          iconColor: 'text-yellow-700',
        };
      case 'drainage':
        return {
          label: 'Drainage',
          icon: Waves,
          bg: 'bg-indigo-50 text-indigo-900 border-indigo-200',
          iconColor: 'text-indigo-700',
        };
      case 'infrastructure':
        return {
          label: 'Public Infra',
          icon: Building2,
          bg: 'bg-violet-50 text-violet-900 border-violet-200',
          iconColor: 'text-violet-700',
        };
      default:
        return {
          label: 'General Civic',
          icon: HelpCircle,
          bg: 'bg-slate-50 text-slate-800 border-slate-200',
          iconColor: 'text-slate-600',
        };
    }
  };

  const details = getCategoryDetails(category);
  const IconComponent = details.icon;
  const paddingClass = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs font-medium';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border ${details.bg} ${paddingClass}`}
    >
      {showIcon && <IconComponent className={`w-3.5 h-3.5 ${details.iconColor} shrink-0`} />}
      <span>{details.label}</span>
    </span>
  );
};
