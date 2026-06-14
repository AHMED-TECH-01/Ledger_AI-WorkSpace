export interface Client {
  id: string;
  name: string;
  industry: string;
  assignedStaff: {
    name: string;
    avatarUrl?: string;
    initials: string;
  };
  complianceRate: number;      // e.g. 92 for 92%
  complianceStatus: 'Compliant' | 'Missing Docs' | 'Overdue';
  complianceLabel: string;     // e.g. "92% COMPLIANT", "45% ACTION REQ"
  riskLevel: 'LOW' | 'MED' | 'HIGH';
  riskScore: number;           // e.g. 12, 68
  nextDeadline: string;        // e.g. "Oct 18, 2024"
  nextDeadlineLabel: string;   // e.g. "Filing", "VAT Update"
  missingDocsCount: number;    // e.g. 3, 12 etc.
  entityType: 'LLC' | 'Corp' | 'Partnership';
  vatExpiring?: boolean;       // special alert for VAT
}

export interface Staff {
  id: string;
  name: string;
  initials: string;
  clientLoad: number;          // e.g. 42
  completionRate: number;     // e.g. 94
  atRiskCount: number;        // e.g. 2
  status: 'Optimal' | 'At Capacity';
}

export interface CalendarEvent {
  id: string;
  title: string;
  type: 'VAT' | 'Payroll' | 'Annual Disclosure' | 'Hard Deadline';
  day: number;                // Day of October 2024 (e.g. 8)
  dateString: string;          // Full date
  details?: string;
  nonCompliantCount?: number;
  verifiedCount?: number;
  aiInsights?: string;
}

export interface SystemAlert {
  id: string;
  type: 'error' | 'warning' | 'success' | 'info';
  message: string;
  highlightedText?: string;
  actionText?: string;
  timeAgo: string;
}

export interface Activity {
  id: string;
  title: string;
  subtitle: string;
  timeAgo: string;
  icon: 'add' | 'check' | 'priority_high' | 'history';
  color: string;
}
