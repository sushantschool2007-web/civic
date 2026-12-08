import { IssueService, type CreateIssueDTO, type IssueFilterParams } from '../services/issueService';

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: string;
}

/**
 * Issue Controller
 * Formats API endpoints and response contracts (useful for both in-memory client and future Express/Fastify server).
 */
export class IssueController {
  public static getIssues(params?: IssueFilterParams): ApiResponse<ReturnType<typeof IssueService.filterIssues>> {
    const data = IssueService.filterIssues(params || {});
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  public static getIssueById(id: string): ApiResponse<ReturnType<typeof IssueService.getIssueById>> {
    const data = IssueService.getIssueById(id);
    if (!data) {
      return {
        success: false,
        error: `Complaint with ID '${id}' not found.`,
        timestamp: new Date().toISOString(),
      };
    }
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  public static createIssue(dto: CreateIssueDTO): ApiResponse<ReturnType<typeof IssueService.createIssue>> {
    try {
      const data = IssueService.createIssue(dto);
      return {
        success: true,
        data,
        timestamp: new Date().toISOString(),
      };
    } catch (err: unknown) {
      return {
        success: false,
        error: err instanceof Error ? err.message : 'Failed to register issue',
        timestamp: new Date().toISOString(),
      };
    }
  }

  public static upvoteIssue(id: string): ApiResponse<ReturnType<typeof IssueService.upvoteIssue>> {
    const res = IssueService.upvoteIssue(id);
    if (!res) {
      return {
        success: false,
        error: `Complaint with ID '${id}' not found.`,
        timestamp: new Date().toISOString(),
      };
    }
    return {
      success: true,
      data: res,
      timestamp: new Date().toISOString(),
    };
  }

  public static deleteIssue(id: string): ApiResponse<{ deleted: boolean }> {
    const deleted = IssueService.deleteIssue(id);
    return {
      success: deleted,
      data: { deleted },
      timestamp: new Date().toISOString(),
    };
  }
}
