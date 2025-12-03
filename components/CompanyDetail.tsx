import React from 'react';
import { X, TrendingUp, DollarSign, Activity, PieChart } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { PortfolioCompany } from '../types';
import { formatINR } from '../utils';

interface Props {
  company: PortfolioCompany;
  onClose: () => void;
}

const CompanyDetail: React.FC<Props> = ({ company, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-5xl h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold text-slate-900">{company.name}</h2>
              <span className={`px-2 py-1 text-xs font-bold rounded uppercase tracking-wide
                ${company.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'}`}>
                {company.status}
              </span>
            </div>
            <p className="text-slate-500 text-sm mt-1">{company.sector} • {company.stage}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
            <X className="w-6 h-6 text-slate-500" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
          
          {/* Top Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100">
               <div className="text-indigo-600 text-sm font-medium mb-1">Current Value</div>
               <div className="text-2xl font-bold text-slate-900">{formatINR(company.currentValue)}</div>
               <div className="text-xs text-indigo-400 mt-1">{company.ownership.toFixed(1)}% Ownership</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
               <div className="text-slate-500 text-sm font-medium mb-1">Invested Capital</div>
               <div className="text-2xl font-bold text-slate-900">{formatINR(company.investedAmount)}</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
               <div className="text-slate-500 text-sm font-medium mb-1">MoIC</div>
               <div className={`text-2xl font-bold ${company.moic >= 3 ? 'text-emerald-600' : 'text-slate-900'}`}>
                 {company.moic.toFixed(2)}x
               </div>
            </div>
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-100">
               <div className="text-rose-600 text-sm font-medium mb-1 flex items-center gap-1">
                 <Activity className="w-3 h-3" /> Monthly Burn
               </div>
               <div className="text-2xl font-bold text-slate-900">{formatINR(company.burnRate)}</div>
               <div className="text-xs text-rose-400 mt-1">
                 {company.burnTrend > 0 ? '↑' : '↓'} {Math.abs(company.burnTrend * 100).toFixed(1)}% vs Last Month
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Valuation History */}
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-indigo-500" /> Valuation Trend
              </h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={company.valuationHistory}>
                    <defs>
                      <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="date" tick={{fontSize: 12}} stroke="#94a3b8" />
                    <YAxis tickFormatter={(val) => `${(val/10000000).toFixed(0)}Cr`} tick={{fontSize: 12}} stroke="#94a3b8" />
                    <Tooltip formatter={(val: number) => formatINR(val)} />
                    <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorVal)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Revenue History */}
             <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-emerald-500" /> Revenue Growth
              </h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={company.revenueHistory}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="date" tick={{fontSize: 12}} stroke="#94a3b8" />
                    <YAxis tickFormatter={(val) => `${(val/100000).toFixed(0)}L`} tick={{fontSize: 12}} stroke="#94a3b8" />
                    <Tooltip formatter={(val: number) => formatINR(val)} />
                    <Bar dataKey="value" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Funding Rounds */}
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden mb-8">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
              <PieChart className="w-5 h-5 text-indigo-500" />
              <h3 className="text-lg font-bold text-slate-800">Funding Rounds & Dilution</h3>
            </div>
            <table className="min-w-full divide-y divide-slate-100 text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left font-semibold text-slate-600">Round</th>
                  <th className="px-6 py-3 text-left font-semibold text-slate-600">Date</th>
                  <th className="px-6 py-3 text-right font-semibold text-slate-600">Amount Raised</th>
                  <th className="px-6 py-3 text-right font-semibold text-slate-600">Post-Money Val</th>
                  <th className="px-6 py-3 text-left font-semibold text-slate-600 pl-8">Key Investors</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {company.fundingRounds.map((round, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-medium text-slate-900">{round.name}</td>
                    <td className="px-6 py-4 text-slate-500">{round.date}</td>
                    <td className="px-6 py-4 text-right text-slate-700">{formatINR(round.amount)}</td>
                    <td className="px-6 py-4 text-right text-slate-900 font-medium">{formatINR(round.valuation)}</td>
                    <td className="px-6 py-4 text-slate-500 pl-8">
                      <div className="flex gap-2">
                        {round.investors.map(inv => (
                          <span key={inv} className="px-2 py-1 bg-slate-100 rounded text-xs">{inv}</span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CompanyDetail;