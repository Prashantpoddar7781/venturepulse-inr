import { FundData, PortfolioCompany, CashFlowPoint, LP, FundingRound, HistoryPoint } from './types';

// Format INR to Crores (Cr) or Lakhs (L)
export const formatINR = (amount: number): string => {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  } else if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} L`;
  }
  return `₹${amount.toLocaleString('en-IN')}`;
};

export const formatPercentage = (val: number): string => {
  return `${(val * 100).toFixed(1)}%`;
};

// Mock Data Generators
const SECTORS = ['Fintech', 'SaaS', 'Consumer', 'Healthtech', 'Logistics', 'Deeptech', 'Agritech', 'Edtech'];
const STAGES = ['Seed', 'Series A', 'Series B', 'Growth'] as const;

const COMPANY_NAMES = [
  "Razorpay", "Cred", "Digit Insurance", "OfBusiness", "Mamaearth", 
  "Urban Company", "Lenskart", "Groww", "Unacademy", "Postman",
  "Zetwerk", "Cars24", "Meesho", "Pine Labs", "PharmEasy",
  "Swiggy", "Zomato", "Nykaa", "PolicyBazaar", "Delhivery"
];

const generateHistory = (startVal: number, points: number, volatility: number, trend: number): HistoryPoint[] => {
  const history: HistoryPoint[] = [];
  let current = startVal;
  const now = new Date();
  
  for (let i = points; i >= 0; i--) {
    const d = new Date(now);
    d.setMonth(d.getMonth() - i * 3); // Quarterly points
    
    history.push({
      date: `202${d.getFullYear() % 10}-Q${Math.floor(d.getMonth() / 3) + 1}`,
      value: current
    });

    const change = (Math.random() - 0.5) * volatility + trend;
    current = current * (1 + change);
  }
  return history;
};

const generateFundingRounds = (companyName: string, startYear: number): FundingRound[] => {
  const rounds: FundingRound[] = [];
  const roundNames = ['Seed', 'Series A', 'Series B', 'Series C'];
  let val = 250000000; // 25Cr start

  for (let i = 0; i < Math.floor(Math.random() * 3) + 1; i++) {
    val = val * (2 + Math.random());
    rounds.push({
      name: roundNames[i],
      date: `${startYear + i}-0${Math.floor(Math.random()*8)+1}`,
      amount: val * 0.2, // Raise 20%
      valuation: val,
      investors: [`Fund ${i+1}`, 'Global VC', 'Angel Syndicate']
    });
  }
  return rounds;
};

const generatePortfolio = (count: number): PortfolioCompany[] => {
  const companies: PortfolioCompany[] = [];
  const usedNames = new Set<string>();

  for (let i = 0; i < count; i++) {
    let name = COMPANY_NAMES[Math.floor(Math.random() * COMPANY_NAMES.length)];
    while (usedNames.has(name)) {
      name = COMPANY_NAMES[Math.floor(Math.random() * COMPANY_NAMES.length)];
    }
    usedNames.add(name);

    const invested = Math.floor(Math.random() * 450000000) + 50000000; 
    
    const rand = Math.random();
    let moic;
    if (rand > 0.85) moic = 8 + Math.random() * 12; 
    else if (rand > 0.6) moic = 2 + Math.random() * 4; 
    else if (rand > 0.3) moic = 0.8 + Math.random() * 0.4; 
    else moic = 0; 

    const currentVal = invested * moic;
    const vintage = 2021;
    
    // Anomaly data
    const burnRate = 5000000 + Math.random() * 20000000;
    const burnTrend = (Math.random() - 0.3); // Bias slightly towards reducing burn, but some increase

    companies.push({
      id: `comp-${i}`,
      name: name,
      sector: SECTORS[Math.floor(Math.random() * SECTORS.length)],
      stage: STAGES[Math.floor(Math.random() * STAGES.length)],
      investmentDate: `${vintage}-0${Math.floor(Math.random() * 9) + 1}`,
      investedAmount: invested,
      currentValue: currentVal,
      ownership: 5 + Math.random() * 15,
      moic: moic,
      irr: moic > 1 ? (Math.random() * 0.4 + 0.15) : (moic === 0 ? -1 : -0.1), 
      status: moic === 0 ? 'Write-off' : (moic > 6 && Math.random() > 0.8 ? 'Exited' : 'Active'),
      valuationHistory: generateHistory(invested, 8, 0.2, moic > 1 ? 0.15 : -0.05),
      revenueHistory: generateHistory(10000000, 8, 0.1, 0.2), // Revenue usually grows
      fundingRounds: generateFundingRounds(name, vintage),
      burnRate: burnRate,
      burnTrend: burnTrend
    });
  }
  return companies.sort((a, b) => b.currentValue - a.currentValue);
};

const generateLPs = (totalCommitment: number): LP[] => {
  const lps: LP[] = [];
  const types = ['Institutional', 'Family Office', 'HNWI'] as const;
  const count = 12;
  
  for(let i=0; i<count; i++) {
    const share = (Math.random() * 0.5) / (count * 0.5); // Randomish distribution
    const committed = Math.floor((totalCommitment / count) * (0.5 + Math.random()));
    const contributed = committed * 0.65;
    const distributed = contributed * 0.25;
    
    lps.push({
      id: `lp-${i}`,
      name: `LP Partner ${String.fromCharCode(65+i)}`,
      type: types[Math.floor(Math.random()*3)],
      committed,
      contributed,
      distributed,
      nav: contributed * 1.4,
      irr: 0.22 + (Math.random() * 0.05)
    });
  }
  return lps;
};

const generateCashFlows = (months: number): CashFlowPoint[] => {
  const points: CashFlowPoint[] = [];
  let cumulativeCalled = 0;
  let cumulativeDistributed = 0;
  let nav = 0;

  for (let i = 0; i < months; i++) {
    const isCallMonth = Math.random() > 0.65;
    const isDistMonth = i > 12 && Math.random() > 0.8;

    const called = isCallMonth ? Math.floor(Math.random() * 80000000) + 10000000 : 0;
    const distributed = isDistMonth ? Math.floor(Math.random() * 40000000) : 0;

    cumulativeCalled += called;
    cumulativeDistributed += distributed;
    
    const jCurveDip = i < 18 ? 0.9 : 1.3; 
    nav = (cumulativeCalled * jCurveDip) + (i * 8000000) - cumulativeDistributed; 
    if (nav < 0) nav = 0;

    points.push({
      date: `202${1 + Math.floor(i/12)}-${String((i % 12) + 1).padStart(2, '0')}`,
      called: cumulativeCalled,
      distributed: cumulativeDistributed,
      nav: nav
    });
  }
  return points;
};

export const generateMockFund = (): FundData => {
  const portfolio = generatePortfolio(10); 
  const investedCapital = portfolio.reduce((sum, c) => sum + c.investedAmount, 0);
  const nav = portfolio.reduce((sum, c) => sum + c.currentValue, 0);
  
  const committedCapital = 5000000000; 
  const paidInCapital = investedCapital * 1.15; 
  const distributions = 850000000; 

  const tvpi = (nav + distributions) / paidInCapital;
  const dpi = distributions / paidInCapital;
  const rvpi = nav / paidInCapital;

  return {
    id: 'fund-1',
    name: 'India Vision Fund II',
    vintage: 2021,
    currency: 'INR',
    metrics: {
      committedCapital,
      paidInCapital,
      investedCapital,
      distributions,
      nav,
      tvpi,
      dpi,
      rvpi,
      irr: 0.285, 
      moic: (nav + distributions) / investedCapital
    },
    portfolio,
    cashFlows: generateCashFlows(36),
    lps: generateLPs(committedCapital)
  };
};