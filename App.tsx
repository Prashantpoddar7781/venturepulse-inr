import React, { useState, useEffect, useMemo } from 'react';
import { 
  LayoutDashboard, 
  PieChart as PieChartIcon, 
  TrendingUp, 
  Wallet, 
  ArrowUpRight,
  Menu,
  X,
  Search,
  Filter,
  Download,
  Sliders,
  Users
} from 'lucide-react';

import MetricCard from './components/MetricCard';
import { CashFlowChart, SectorAllocationChart } from './components/PortfolioCharts';
import PortfolioTable from './components/PortfolioTable';
import AIInsights from './components/AIInsights';
import ScenarioSimulator from './components/ScenarioSimulator';
import LPPortal from './components/LPPortal';
import CompanyDetail from './components/CompanyDetail';

import { generateMockFund, formatINR, formatPercentage } from './utils';
import { FundData, PortfolioCompany } from './types';

type Tab = 'dashboard' | 'portfolio' | 'cashflows' | 'simulator' | 'lps';

function App() {
  const [fundData, setFundData] = useState<FundData | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [selectedCompany, setSelectedCompany] = useState<PortfolioCompany | null>(null);
  
  // Portfolio Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [sectorFilter, setSectorFilter] = useState('All');

  useEffect(() => {
    const data = generateMockFund();
    setFundData(data);
  }, []);

  const filteredPortfolio = useMemo(() => {
    if (!fundData) return [];
    return fundData.portfolio.filter(company => {
      const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSector = sectorFilter === 'All' || company.sector === sectorFilter;
      return matchesSearch && matchesSector;
    });
  }, [fundData, searchTerm, sectorFilter]);

  if (!fundData) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
    </div>
  );

  const sectors = ['All', ...Array.from(new Set(fundData.portfolio.map(p => p.sector)))];

  const renderDashboard = () => (
    <div className="space-y-6">
      <AIInsights fundData={fundData} />

      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Net IRR" 
          value={formatPercentage(fundData.metrics.irr)} 
          subValue="Target: 25%"
          trend="up"
          trendValue="2.4% vs last qtr"
          icon={<TrendingUp className="w-5 h-5" />}
        />
        <MetricCard 
          title="TVPI (Gross)" 
          value={`${fundData.metrics.tvpi.toFixed(2)}x`} 
          subValue="Total Value to Paid-In"
          trend="up"
          trendValue="0.15x"
          icon={<ArrowUpRight className="w-5 h-5" />}
        />
        <MetricCard 
          title="DPI" 
          value={`${fundData.metrics.dpi.toFixed(2)}x`}
          subValue="Distributions to Paid-In"
          trend="neutral"
          trendValue="No change"
          icon={<Wallet className="w-5 h-5" />}
        />
        <MetricCard 
          title="NAV" 
          value={formatINR(fundData.metrics.nav)}
          subValue="Net Asset Value"
          trend="up"
          trendValue="+12%"
          icon={<PieChartIcon className="w-5 h-5" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <CashFlowChart data={fundData} />
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
           <SectorAllocationChart data={fundData} />
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-slate-900">Top Holdings</h3>
          <button 
            onClick={() => setActiveTab('portfolio')}
            className="text-sm text-indigo-600 font-medium hover:text-indigo-800"
          >
            View All
          </button>
        </div>
        <PortfolioTable 
            portfolio={fundData.portfolio.slice(0, 5)} 
            onCompanyClick={(c) => setSelectedCompany(c)} 
        />
      </div>
    </div>
  );

  const renderPortfolio = () => (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Portfolio Companies</h2>
          <p className="text-slate-500 text-sm mt-1">{filteredPortfolio.length} Active Investments</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search companies..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
          
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
            <select 
              value={sectorFilter}
              onChange={(e) => setSectorFilter(e.target.value)}
              className="pl-9 pr-8 py-2 border border-slate-200 rounded-lg text-sm appearance-none bg-white w-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {sectors.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>
      </div>

      <PortfolioTable portfolio={filteredPortfolio} onCompanyClick={(c) => setSelectedCompany(c)} />
      
      {filteredPortfolio.length === 0 && (
        <div className="text-center py-12 text-slate-500">
          No companies found matching your criteria.
        </div>
      )}
    </div>
  );

  const renderCashFlows = () => (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
        <div className="flex justify-between items-center mb-6">
           <h2 className="text-xl font-bold text-slate-900">Fund Cash Flows</h2>
           <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
             <Download className="w-4 h-4" />
             Export CSV
           </button>
        </div>
        <CashFlowChart data={fundData} />
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
          <h3 className="font-semibold text-slate-700">Transaction History</h3>
        </div>
        <div className="overflow-x-auto max-h-[500px] custom-scrollbar">
          <table className="min-w-full divide-y divide-slate-100 text-sm">
            <thead className="bg-white sticky top-0 z-10 shadow-sm">
              <tr>
                <th className="px-6 py-3 text-left font-semibold text-slate-600">Date</th>
                <th className="px-6 py-3 text-right font-semibold text-slate-600">Capital Called</th>
                <th className="px-6 py-3 text-right font-semibold text-slate-600">Distributed</th>
                <th className="px-6 py-3 text-right font-semibold text-slate-600">Net Asset Value (NAV)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {[...fundData.cashFlows].reverse().map((point, idx) => (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className="px-6 py-3 text-slate-900 font-medium">{point.date}</td>
                  <td className="px-6 py-3 text-right text-slate-600 font-mono">
                    {point.called > 0 ? formatINR(point.called) : '-'}
                  </td>
                  <td className="px-6 py-3 text-right text-emerald-600 font-mono">
                     {point.distributed > 0 ? formatINR(point.distributed) : '-'}
                  </td>
                  <td className="px-6 py-3 text-right text-slate-600 font-mono">{formatINR(point.nav)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Modals */}
      {selectedCompany && (
        <CompanyDetail company={selectedCompany} onClose={() => setSelectedCompany(null)} />
      )}

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-slate-900 text-white transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:block
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">VenturePulse</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400">
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="p-4 space-y-1">
          <button 
            onClick={() => { setActiveTab('dashboard'); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'dashboard' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </button>
          <button 
            onClick={() => { setActiveTab('portfolio'); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'portfolio' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <PieChartIcon className="w-5 h-5" />
            Portfolio
          </button>
          <button 
            onClick={() => { setActiveTab('cashflows'); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'cashflows' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Wallet className="w-5 h-5" />
            Cash Flows
          </button>
          <button 
            onClick={() => { setActiveTab('simulator'); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'simulator' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Sliders className="w-5 h-5" />
            Simulator
          </button>
          <button 
            onClick={() => { setActiveTab('lps'); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'lps' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Users className="w-5 h-5" />
            LP Portal
          </button>
        </nav>
        
        <div className="absolute bottom-0 w-full p-6 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500"></div>
            <div>
              <p className="text-sm font-medium text-white">General Partner</p>
              <p className="text-xs text-slate-400">gp@venturepulse.com</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-x-hidden h-screen flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-slate-100 flex-shrink-0">
          <div className="px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-md"
              >
                <Menu className="w-6 h-6" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">{fundData.name}</h1>
                <p className="text-sm text-slate-500">Vintage {fundData.vintage} • {fundData.currency}</p>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-4">
               <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-sm font-medium rounded-full border border-emerald-100">
                 Active Fund
               </span>
            </div>
          </div>
        </header>

        <div className="p-6 max-w-7xl mx-auto w-full flex-1 overflow-y-auto custom-scrollbar">
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'portfolio' && renderPortfolio()}
          {activeTab === 'cashflows' && renderCashFlows()}
          {activeTab === 'simulator' && <ScenarioSimulator fundData={fundData} />}
          {activeTab === 'lps' && <LPPortal fundData={fundData} />}
        </div>
      </main>
    </div>
  );
}

export default App;