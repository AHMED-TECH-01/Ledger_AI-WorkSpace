import { Client, Staff, CalendarEvent, SystemAlert, Activity } from './types';

export const INITIAL_CLIENTS: Client[] = [
  {
    id: 'c1',
    name: 'Vanguard Systems LLC',
    industry: 'SAAS & CLOUD INFRA',
    assignedStaff: {
      name: 'Elena Rodriguez',
      avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
      initials: 'ER'
    },
    complianceRate: 92,
    complianceStatus: 'Compliant',
    complianceLabel: '92% COMPLIANT',
    riskLevel: 'LOW',
    riskScore: 12,
    nextDeadline: 'Oct 24, 2024',
    nextDeadlineLabel: 'VAT Filing',
    missingDocsCount: 0,
    entityType: 'LLC'
  },
  {
    id: 'c2',
    name: 'BioGrowth Labs Corp',
    industry: 'PHARMACEUTICAL R&D',
    assignedStaff: {
      name: 'Marcus Chen',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      initials: 'MC'
    },
    complianceRate: 45,
    complianceStatus: 'Missing Docs',
    complianceLabel: '45% ACTION REQ',
    riskLevel: 'HIGH',
    riskScore: 68,
    nextDeadline: 'Oct 18, 2024',
    nextDeadlineLabel: 'KYC Update',
    missingDocsCount: 12,
    entityType: 'Corp',
    vatExpiring: true
  },
  {
    id: 'c3',
    name: 'Global Freight Partners',
    industry: 'LOGISTICS & SUPPLY',
    assignedStaff: {
      name: 'Elena Rodriguez',
      avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150',
      initials: 'ER'
    },
    complianceRate: 100,
    complianceStatus: 'Compliant',
    complianceLabel: '100% COMPLIANT',
    riskLevel: 'LOW',
    riskScore: 4,
    nextDeadline: 'Nov 12, 2024',
    nextDeadlineLabel: 'Annual Audit',
    missingDocsCount: 0,
    entityType: 'Partnership'
  },
  {
    id: 'c4',
    name: 'Nexus Retail Group',
    industry: 'E-COMMERCE AGGREGATOR',
    assignedStaff: {
      name: 'Sarah Jenkins',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      initials: 'SJ'
    },
    complianceRate: 75,
    complianceStatus: 'Compliant',
    complianceLabel: '75% STABLE',
    riskLevel: 'MED',
    riskScore: 31,
    nextDeadline: 'Oct 30, 2024',
    nextDeadlineLabel: 'Quarterly Tax',
    missingDocsCount: 0,
    entityType: 'LLC'
  },
  {
    id: 'c5',
    name: 'Stark Industries - Mfg',
    industry: 'MANUFACTURING',
    assignedStaff: {
      name: 'P. Jensen',
      initials: 'PJ'
    },
    complianceRate: 60,
    complianceStatus: 'Missing Docs',
    complianceLabel: '60% ACTION REQUIRED',
    riskLevel: 'HIGH',
    riskScore: 55,
    nextDeadline: 'Oct 24, 2024',
    nextDeadlineLabel: 'Corp Tax Subm',
    missingDocsCount: 3,
    entityType: 'Corp'
  },
  {
    id: 'c6',
    name: 'Blue Horizon Ltd',
    industry: 'FINTECH',
    assignedStaff: {
      name: 'A. Lee',
      initials: 'AL'
    },
    complianceRate: 98,
    complianceStatus: 'Compliant',
    complianceLabel: '98% COMPLIANT',
    riskLevel: 'LOW',
    riskScore: 2,
    nextDeadline: 'Nov 12, 2024',
    nextDeadlineLabel: 'Audit Prep',
    missingDocsCount: 0,
    entityType: 'LLC'
  },
  {
    id: 'c7',
    name: 'CyberDyne Systems',
    industry: 'HIGH-TECH & DEFENSE',
    assignedStaff: {
      name: 'M. King',
      initials: 'MK'
    },
    complianceRate: 20,
    complianceStatus: 'Overdue',
    complianceLabel: '20% HEAVY RISK',
    riskLevel: 'HIGH',
    riskScore: 90,
    nextDeadline: 'Oct 12, 2024',
    nextDeadlineLabel: 'Annual Disclosure',
    missingDocsCount: 12,
    entityType: 'Corp'
  },
  {
    id: 'c8',
    name: 'Apex Systems',
    industry: 'FINTECH',
    assignedStaff: {
      name: 'Sarah Kaine',
      initials: 'SK'
    },
    complianceRate: 80,
    complianceStatus: 'Missing Docs',
    complianceLabel: '80% UNRESOLVED',
    riskLevel: 'MED',
    riskScore: 40,
    nextDeadline: 'Oct 18, 2024',
    nextDeadlineLabel: 'Corporate Tax',
    missingDocsCount: 1,
    entityType: 'LLC'
  },
  {
    id: 'c9',
    name: 'Global Logistics',
    industry: 'LOGISTICS & SUPPLY',
    assignedStaff: {
      name: 'Sarah Kaine',
      initials: 'SK'
    },
    complianceRate: 82,
    complianceStatus: 'Missing Docs',
    complianceLabel: '82% INCOMPLETE',
    riskLevel: 'MED',
    riskScore: 35,
    nextDeadline: 'Oct 18, 2024',
    nextDeadlineLabel: 'Corporate Tax',
    missingDocsCount: 2,
    entityType: 'LLC'
  },
  {
    id: 'c10',
    name: 'Starlight Media',
    industry: 'ENTERTAINMENT',
    assignedStaff: {
      name: 'James Wilson',
      initials: 'JW'
    },
    complianceRate: 88,
    complianceStatus: 'Missing Docs',
    complianceLabel: '88% PENDING REVIEW',
    riskLevel: 'LOW',
    riskScore: 15,
    nextDeadline: 'Oct 18, 2024',
    nextDeadlineLabel: 'Corporate Tax',
    missingDocsCount: 2,
    entityType: 'Corp'
  }
];

export const INITIAL_STAFF: Staff[] = [
  {
    id: 's1',
    name: 'James Wilson',
    initials: 'JW',
    clientLoad: 42,
    completionRate: 94,
    atRiskCount: 2,
    status: 'Optimal'
  },
  {
    id: 's2',
    name: 'Sarah Kaine',
    initials: 'SK',
    clientLoad: 58,
    completionRate: 72,
    atRiskCount: 9,
    status: 'At Capacity'
  },
  {
    id: 's3',
    name: 'Marcus Thorne',
    initials: 'MT',
    clientLoad: 36,
    completionRate: 98,
    atRiskCount: 0,
    status: 'Optimal'
  }
];

export const INITIAL_CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: 'ev1',
    title: 'VAT Quarter End',
    type: 'VAT',
    day: 3,
    dateString: 'October 3, 2024',
    details: 'Standard quarterly filing for EMEA-based subsidiaries.',
    nonCompliantCount: 1,
    verifiedCount: 15,
    aiInsights: 'Predicting 100% submission. Automation routines successfully cached.'
  },
  {
    id: 'ev2',
    title: 'Payroll Submissions',
    type: 'Payroll',
    day: 8,
    dateString: 'October 8, 2024',
    details: 'W-2 equivalent automated wage audit files.',
    nonCompliantCount: 0,
    verifiedCount: 32,
    aiInsights: 'Zero anomalies. All staff accounts validated against central Ledger.'
  },
  {
    id: 'ev3',
    title: 'Annual Tax Disclosures',
    type: 'Annual Disclosure',
    day: 15,
    dateString: 'October 15, 2024',
    details: 'Federal compliance documentation for Enterprise Tier portfolios.',
    nonCompliantCount: 2,
    verifiedCount: 24,
    aiInsights: 'High certainty forecast. Stark Industries requires local sign-off.'
  },
  {
    id: 'ev4',
    title: 'Corporate Tax Filing',
    type: 'Hard Deadline',
    day: 18,
    dateString: 'October 18, 2024',
    details: 'Critical year-end corporate income reports.',
    nonCompliantCount: 8,
    verifiedCount: 14,
    aiInsights: "AI predicts 3 late filings based on previous patterns. Recommend early outreach for 'Apex Systems' and 'Global Logistics'."
  },
  {
    id: 'ev5',
    title: 'VAT Return',
    type: 'VAT',
    day: 30,
    dateString: 'October 30, 2024',
    details: 'End-packet declarations for manufacturing modules.',
    nonCompliantCount: 2,
    verifiedCount: 18,
    aiInsights: 'Drafts compiled. Manual approval recommended for CyberDyne Systems.'
  }
];

export const INITIAL_ALERTS: SystemAlert[] = [
  {
    id: 'al1',
    type: 'error',
    message: "Document missing page 4.",
    highlightedText: "'Bank_Statement_April.pdf'",
    actionText: "Review Draft Email",
    timeAgo: "2m ago"
  },
  {
    id: 'al2',
    type: 'success',
    message: "is ready. 98% Accuracy score calculated.",
    highlightedText: "'Blue Horizon'",
    actionText: "Open VAT Report",
    timeAgo: "15m ago"
  },
  {
    id: 'al3',
    type: 'warning',
    message: "Critical KYC warning issued for cyber infrastructure provider.",
    highlightedText: "'Vanguard Systems'",
    actionText: "Verify Identity",
    timeAgo: "1h ago"
  }
];

export const INITIAL_ACTIVITIES: Activity[] = [
  {
    id: 'act1',
    title: 'New Enterprise Client Onboarded',
    subtitle: 'Global Logistics Corp',
    timeAgo: '2 hours ago',
    icon: 'add',
    color: 'bg-secondary text-black'
  },
  {
    id: 'act2',
    title: 'Annual Audit Completed',
    subtitle: 'FinTech Solutions Ltd',
    timeAgo: '5 hours ago',
    icon: 'check',
    color: 'bg-primary text-black font-semibold'
  },
  {
    id: 'act3',
    title: 'Compliance Alert Triggered',
    subtitle: 'Venture Hub Partners',
    timeAgo: 'Yesterday',
    icon: 'priority_high',
    color: 'bg-error text-[#690005]'
  },
  {
    id: 'act4',
    title: 'Billing Batch Processed',
    subtitle: 'August Recurring Fees',
    timeAgo: 'Yesterday',
    icon: 'history',
    color: 'bg-zinc-700 text-white'
  }
];
