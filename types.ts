export interface FundMetrics {
  committedCapital: number;
  paidInCapital: number;
  investedCapital: number;
  distributions: number;
  nav: number; // Net Asset Value
  tvpi: number; // Total Value to Paid-In
  dpi: number; // Distributions to Paid-In
  rvpi: number; // Residual Value to Paid-In
  irr: number; // Internal Rate of Return (percentage)
  moic: number; // Multiple on Invested Capital
}

export interface HistoryPoint {
  date: string;
  value: number;
}

export interface FundingRound {
  name: string;
  date: string;
  amount: number;
  valuation: number;
  investors: string[];
}

export interface PortfolioCompany {
  id: string;
  name: string;
  sector: string;
  stage: 'Seed' | 'Series A' | 'Series B' | 'Growth' | 'Late Stage';
  investmentDate: string;
  investedAmount: number;
  currentValue: number;
  ownership: number; // Percentage
  moic: number;
  irr: number;
  status: 'Active' | 'Exited' | 'Write-off';
  valuationHistory: HistoryPoint[];
  revenueHistory: HistoryPoint[];
  fundingRounds: FundingRound[];
  burnRate: number; // Monthly burn in INR
  burnTrend: number; // Percentage change
}

export interface CashFlowPoint {
  date: string; // YYYY-MM
  called: number;
  distributed: number;
  nav: number;
}

export interface LP {
  id: string;
  name: string;
  committed: number;
  contributed: number;
  distributed: number;
  nav: number;
  irr: number;
  type: 'Institutional' | 'Family Office' | 'HNWI';
}

export interface FundData {
  id: string;
  name: string;
  vintage: number;
  currency: string;
  metrics: FundMetrics;
  portfolio: PortfolioCompany[];
  cashFlows: CashFlowPoint[];
  lps: LP[];
}

export interface AIInsightsData {
  summary: string[];
  anomalies: string[];
  forecast: string;
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}