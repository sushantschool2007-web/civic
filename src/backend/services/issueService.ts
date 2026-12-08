import type { Issue, IssueCategory, IssuePriority } from '../types/issue';
import { INITIAL_ISSUES } from '../data/mockData';

export interface CreateIssueDTO {
  title: string;
  category: IssueCategory;
  description: string;
  location: string;
  landmark?: string;
  coordinates?: { lat: number; lng: number };
  imageUrl: string;
  priority: IssuePriority;
  isAnonymous?: boolean;
  reporterName?: string;
  reporterAvatar?: string;
}

export interface IssueFilterParams {
  category?: string;
  status?: string;
  search?: string;
  sortBy?: 'newest' | 'oldest' | 'upvotes';
}

/**
 * Backend Issue Service
 * Handles business logic, validation, ID generation, department routing, and timeline creation.
 */
export class IssueService {
  private static issues: Issue[] = [...INITIAL_ISSUES];

  public static getAllIssues(): Issue[] {
    return [...this.issues];
  }

  public static getIssueById(id: string): Issue | undefined {
    return this.issues.find((issue) => issue.id.toLowerCase() === id.toLowerCase());
  }

  public static createIssue(dto: CreateIssueDTO): Issue {
    const randomIdNumber = Math.floor(1000 + Math.random() * 9000);
    const complaintId = `CC-2026-${randomIdNumber}`;
    const nowISO = new Date().toISOString();
    const formattedNow = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const deptMap: Record<IssueCategory, { dept: string; officer: string }> = {
      roads: { dept: 'Roads & Highway Maintenance Division', officer: 'Duty Inspector Sharma (Ward 14)' },
      waste: { dept: 'Solid Waste Management Cell', officer: 'Supervisor Patel (Ward 14)' },
      water: { dept: 'City Water Works & Jal Board', officer: 'Eng. K. Nair (Distribution Desk)' },
      streetlights: { dept: 'Electrical & Smart Lighting Directorate', officer: 'Linesman Amit Yadav' },
      drainage: { dept: 'Storm Water Drainage & Flood Control', officer: 'Inspector H. Rawat' },
      infrastructure: { dept: 'Urban Infrastructure & Public Safety', officer: 'Officer S. Dasgupta' },
    };

    const assigned = deptMap[dto.category];

    const newIssue: Issue = {
      id: complaintId,
      title: dto.title,
      category: dto.category,
      description: dto.description,
      location: dto.location,
      landmark: dto.landmark,
      coordinates: dto.coordinates || { lat: 28.6139, lng: 77.2090 },
      imageUrl: dto.imageUrl,
      status: 'pending',
      priority: dto.priority,
      createdAt: nowISO,
      updatedAt: nowISO,
      upvotes: 1,
      hasUpvoted: true,
      reportedBy: {
        name: dto.isAnonymous ? 'Anonymous Citizen' : (dto.reporterName || 'Jane Doe'),
        avatar: dto.isAnonymous ? undefined : dto.reporterAvatar,
        isAnonymous: !!dto.isAnonymous,
      },
      assignedDepartment: assigned.dept,
      assignedOfficer: assigned.officer,
      estimatedResolution: 'Within 48 hours',
      timeline: [
        {
          id: `t-${Date.now()}-1`,
          title: 'Complaint Registered',
          description: 'Citizen filed problem report with verified location and image.',
          timestamp: formattedNow,
          status: 'completed',
        },
        {
          id: `t-${Date.now()}-2`,
          title: 'Automated Municipal Triage',
          description: `Assigned automatically to ${assigned.dept} based on AI category tagging.`,
          timestamp: `${formattedNow} (Immediate)`,
          status: 'completed',
          department: assigned.dept,
        },
        {
          id: `t-${Date.now()}-3`,
          title: 'Ward Officer Site Inspection',
          description: `Assigned officer ${assigned.officer} queued for physical verification.`,
          timestamp: 'Scheduled within 12h',
          status: 'in-progress',
        },
        {
          id: `t-${Date.now()}-4`,
          title: 'Remediation & Closure Verification',
          description: 'Municipal crew repair completion and citizen verification.',
          timestamp: 'Upcoming',
          status: 'upcoming',
        },
      ],
    };

    this.issues = [newIssue, ...this.issues];
    return newIssue;
  }

  public static upvoteIssue(id: string): { issue: Issue; hasUpvoted: boolean } | null {
    const issueIndex = this.issues.findIndex((i) => i.id === id);
    if (issueIndex === -1) return null;

    const issue = this.issues[issueIndex];
    const currentlyUpvoted = !!issue.hasUpvoted;
    const updated: Issue = {
      ...issue,
      hasUpvoted: !currentlyUpvoted,
      upvotes: currentlyUpvoted ? Math.max(0, issue.upvotes - 1) : issue.upvotes + 1,
      updatedAt: new Date().toISOString(),
    };

    this.issues[issueIndex] = updated;
    return { issue: updated, hasUpvoted: !!updated.hasUpvoted };
  }

  public static deleteIssue(id: string): boolean {
    const initialLen = this.issues.length;
    this.issues = this.issues.filter((i) => i.id !== id);
    return this.issues.length < initialLen;
  }

  public static filterIssues(params: IssueFilterParams): Issue[] {
    return this.issues
      .filter((issue) => {
        if (params.search?.trim()) {
          const q = params.search.toLowerCase();
          const matches =
            issue.title.toLowerCase().includes(q) ||
            issue.description.toLowerCase().includes(q) ||
            issue.location.toLowerCase().includes(q) ||
            issue.id.toLowerCase().includes(q);
          if (!matches) return false;
        }

        if (params.category && params.category !== 'all' && issue.category !== params.category) {
          return false;
        }

        if (params.status && params.status !== 'all' && issue.status !== params.status) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (params.sortBy === 'upvotes') return b.upvotes - a.upvotes;
        if (params.sortBy === 'oldest') {
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        }
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }

  public static resetData(): void {
    this.issues = [...INITIAL_ISSUES];
  }
}
