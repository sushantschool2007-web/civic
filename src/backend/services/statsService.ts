import { MOCK_STATS, CATEGORIES_CONFIG } from '../data/mockData';
import { IssueService } from './issueService';

export class StatsService {
  public static getSystemStats() {
    const issues = IssueService.getAllIssues();
    const resolvedCount = issues.filter((i) => i.status === 'resolved').length;
    const inProgressCount = issues.filter((i) => i.status === 'in-progress').length;
    const pendingCount = issues.filter((i) => i.status === 'pending').length;

    return {
      ...MOCK_STATS,
      activeIssuesCount: issues.length,
      resolvedCount,
      inProgressCount,
      pendingCount,
    };
  }

  public static getCategories() {
    return CATEGORIES_CONFIG;
  }
}
