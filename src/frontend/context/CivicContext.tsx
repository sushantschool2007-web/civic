import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Issue, IssueCategory, IssuePriority, UserProfile } from '../types/issue';
import { INITIAL_ISSUES, MOCK_USER } from '../data/mockData';

interface AddIssueInput {
  title: string;
  category: IssueCategory;
  description: string;
  location: string;
  landmark?: string;
  coordinates?: { lat: number; lng: number };
  imageUrl: string;
  priority: IssuePriority;
  isAnonymous?: boolean;
}

interface CivicContextType {
  issues: Issue[];
  user: UserProfile | null;
  addIssue: (input: AddIssueInput) => Issue;
  upvoteIssue: (id: string) => void;
  deleteIssue: (id: string) => void;
  selectedIssueForModal: Issue | null;
  setSelectedIssueForModal: (issue: Issue | null) => void;
  loginUser: (user: UserProfile) => void;
  logoutUser: () => void;
  userComplaints: Issue[];
  resetDemoData: () => void;
}

const CivicContext = createContext<CivicContextType | undefined>(undefined);

const STORAGE_KEY = 'civicconnect_issues_v1';
const USER_STORAGE_KEY = 'civicconnect_user_v1';

export const CivicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [issues, setIssues] = useState<Issue[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Error loading saved issues from localStorage', e);
    }
    return INITIAL_ISSUES;
  });

  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const savedUser = localStorage.getItem(USER_STORAGE_KEY);
      if (savedUser) {
        return JSON.parse(savedUser);
      }
    } catch (e) {
      console.error('Error loading user from localStorage', e);
    }
    return MOCK_USER;
  });

  const [selectedIssueForModal, setSelectedIssueForModal] = useState<Issue | null>(null);

  // Keep localStorage updated
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(issues));
    } catch (e) {
      console.error('Error writing issues to localStorage', e);
    }
  }, [issues]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch (e) {
      console.error('Error writing user to localStorage', e);
    }
  }, [user]);

  const addIssue = (input: AddIssueInput): Issue => {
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

    // Map department by category
    const deptMap: Record<IssueCategory, { dept: string; officer: string }> = {
      roads: { dept: 'Roads & Highway Maintenance Division', officer: 'Duty Inspector Sharma (Ward 14)' },
      waste: { dept: 'Solid Waste Management Cell', officer: 'Supervisor Patel (Ward 14)' },
      water: { dept: 'City Water Works & Jal Board', officer: 'Eng. K. Nair (Distribution Desk)' },
      streetlights: { dept: 'Electrical & Smart Lighting Directorate', officer: 'Linesman Amit Yadav' },
      drainage: { dept: 'Storm Water Drainage & Flood Control', officer: 'Inspector H. Rawat' },
      infrastructure: { dept: 'Urban Infrastructure & Public Safety', officer: 'Officer S. Dasgupta' },
    };

    const assigned = deptMap[input.category];

    const newIssue: Issue = {
      id: complaintId,
      title: input.title,
      category: input.category,
      description: input.description,
      location: input.location,
      landmark: input.landmark,
      coordinates: input.coordinates || { lat: 28.6139, lng: 77.2090 },
      imageUrl: input.imageUrl,
      status: 'pending',
      priority: input.priority,
      createdAt: nowISO,
      updatedAt: nowISO,
      upvotes: 1,
      hasUpvoted: true,
      reportedBy: {
        name: input.isAnonymous ? 'Anonymous Citizen' : (user?.name || 'Jane Doe'),
        avatar: input.isAnonymous ? undefined : user?.avatar,
        isAnonymous: !!input.isAnonymous,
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

    setIssues((prev) => [newIssue, ...prev]);
    return newIssue;
  };

  const upvoteIssue = (id: string) => {
    setIssues((prev) =>
      prev.map((issue) => {
        if (issue.id === id) {
          const currentlyUpvoted = !!issue.hasUpvoted;
          return {
            ...issue,
            hasUpvoted: !currentlyUpvoted,
            upvotes: currentlyUpvoted ? Math.max(0, issue.upvotes - 1) : issue.upvotes + 1,
          };
        }
        return issue;
      })
    );
  };

  const deleteIssue = (id: string) => {
    setIssues((prev) => prev.filter((i) => i.id !== id));
    if (selectedIssueForModal?.id === id) {
      setSelectedIssueForModal(null);
    }
  };

  const loginUser = (newUser: UserProfile) => {
    setUser(newUser);
  };

  const logoutUser = () => {
    setUser(null);
  };

  const resetDemoData = () => {
    setIssues(INITIAL_ISSUES);
    setUser(MOCK_USER);
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
  };

  // User's own complaints for the Citizen Dashboard
  const userComplaints = issues.filter(
    (issue) =>
      issue.reportedBy.name === (user?.name || 'Jane Doe') ||
      issue.reportedBy.name === 'Jane Doe' ||
      issue.reportedBy.name === 'Anonymous Citizen'
  );

  return (
    <CivicContext.Provider
      value={{
        issues,
        user,
        addIssue,
        upvoteIssue,
        deleteIssue,
        selectedIssueForModal,
        setSelectedIssueForModal,
        loginUser,
        logoutUser,
        userComplaints,
        resetDemoData,
      }}
    >
      {children}
    </CivicContext.Provider>
  );
};

export const useCivic = (): CivicContextType => {
  const context = useContext(CivicContext);
  if (!context) {
    throw new Error('useCivic must be used within a CivicProvider');
  }
  return context;
};
