export type IssueCategory =
  | 'roads'
  | 'waste'
  | 'water'
  | 'streetlights'
  | 'drainage'
  | 'infrastructure';

export type IssueStatus = 'pending' | 'in-progress' | 'resolved';

export type IssuePriority = 'low' | 'medium' | 'high' | 'urgent';

export interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  status: 'completed' | 'in-progress' | 'upcoming';
  department?: string;
  notes?: string;
}

export interface Issue {
  id: string;
  title: string;
  category: IssueCategory;
  description: string;
  location: string;
  landmark?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  imageUrl: string;
  status: IssueStatus;
  priority: IssuePriority;
  createdAt: string;
  updatedAt: string;
  upvotes: number;
  hasUpvoted?: boolean;
  reportedBy: {
    name: string;
    avatar?: string;
    isAnonymous: boolean;
  };
  assignedDepartment: string;
  assignedOfficer: string;
  estimatedResolution: string;
  timeline: TimelineEvent[];
  citizenRating?: number;
}

export interface CategoryMetadata {
  id: IssueCategory;
  name: string;
  description: string;
  icon: string;
  color: string;
  badgeBg: string;
  badgeText: string;
  activeCount: number;
  avgResolutionDays: number;
}

export interface UserProfile {
  name: string;
  email: string;
  role: 'citizen' | 'inspector' | 'admin';
  ward: string;
  avatar?: string;
}
