import React, { useState } from 'react';
import { Download, Users, FileText, Search, Calculator } from 'lucide-react';
import { FundData, LP } from '../types';
import { formatINR, formatPercentage } from '../utils';

interface Props {
  fundData: FundData;
}

const LPPortal: React.FC<Props> = ({ fundData }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLP, setSelectedLP] = useState<LP | null>(null);

  const filteredLPs = fundData.lps.filter(lp => 
    lp.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleExport = () => {
    alert("Generating institutional-grade PDF report...");
  };

  return (
    <div className="space-y-6">
      
      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
                <p className="text-slate-500 text-sm font-medium">Total LPs</p>
                <p className="text-3xl font-bold text-slate-900">{fundData.lps.length}</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
                <Users className="w-6 h-6 text-blue-600" />
            </div>
         </div>
         <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
                <p className="text-slate-500 text-sm font-medium">Avg. Commitment</p>
                <p className="text-3xl font-bold text-slate-900">
                    {formatINR(fundData.lps.reduce((a,b) => a + b.committed, 0) / fundData.lps.length)}
                </p>
            </div>
            <div className="p-3 bg-emerald-50 rounded-lg">
                <DollarSignIcon className="w-6 h-6 text-emerald-600" />
            </div>
         </div>
         <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
                <p className="text-slate-500 text-sm font-medium">Reporting Status</p>
                <p className="text-3xl font-bold text-slate-900">Q3 Ready</p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
                <FileText className="w-6 h-6 text-purple-600" />
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LP List */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
             <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <h3 className="font-bold text-slate-800">Limited Partners</h3>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input 
                        type="text" 
                        placeholder="Search LPs..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                    />
                </div>
             </div>
             <table className="min-w-full divide-y divide-slate-100 text-sm">
                 <thead className="bg-white">
                     <tr>
                         <th className="px-6 py-3 text-left font-semibold text-slate-600">Name</th>
                         <th className="px-6 py-3 text-left font-semibold text-slate-600">Type</th>
                         <th className="px-6 py-3 text-right font-semibold text-slate-600">Commitment</th>
                         <th className="px-6 py-3 text-right font-semibold text-slate-600">IRR</th>
                         <th className="px-6 py-3"></th>
                     </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100">
                     {filteredLPs.map(lp => (
                         <tr key={lp.id} className="hover:bg-slate-50 cursor-pointer" onClick={() => setSelectedLP(lp)}>
                             <td className="px-6 py-4 font-medium text-slate-900">{lp.name}</td>
                             <td className="px-6 py-4 text-slate-500">{lp.type}</td>
                             <td className="px-6 py-4 text-right text-slate-700 font-mono">{formatINR(lp.committed)}</td>
                             <td className="px-6 py-4 text-right text-emerald-600 font-bold">{formatPercentage(lp.irr)}</td>
                             <td className="px-6 py-4 text-right">
                                 <button className="text-indigo-600 hover:text-indigo-800 font-medium text-xs">View</button>
                             </td>
                         </tr>
                     ))}
                 </tbody>
             </table>
        </div>

        {/* Selected LP Detail Panel */}
        <div className="bg-slate-900 text-white rounded-xl shadow-lg p-6 flex flex-col h-full">
            {selectedLP ? (
                <>
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h3 className="text-xl font-bold">{selectedLP.name}</h3>
                            <span className="text-slate-400 text-sm">{selectedLP.type}</span>
                        </div>
                        <div className="bg-white/10 p-2 rounded-lg">
                            <Users className="w-5 h-5 text-indigo-300" />
                        </div>
                    </div>

                    <div className="space-y-6 flex-1">
                        <div>
                            <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Total Commitment</p>
                            <p className="text-2xl font-mono font-bold">{formatINR(selectedLP.committed)}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white/5 p-3 rounded-lg border border-white/10">
                                <p className="text-slate-400 text-xs mb-1">Contributed</p>
                                <p className="font-mono font-semibold">{formatINR(selectedLP.contributed)}</p>
                            </div>
                            <div className="bg-white/5 p-3 rounded-lg border border-white/10">
                                <p className="text-slate-400 text-xs mb-1">Distributed</p>
                                <p className="font-mono font-semibold text-emerald-400">{formatINR(selectedLP.distributed)}</p>
                            </div>
                        </div>

                        <div>
                            <p className="text-slate-400 text-xs uppercase tracking-wider mb-2">Net Performance</p>
                            <div className="flex justify-between items-end border-b border-white/10 pb-2 mb-2">
                                <span className="text-sm">Net IRR</span>
                                <span className="font-bold text-lg text-emerald-400">{formatPercentage(selectedLP.irr)}</span>
                            </div>
                            <div className="flex justify-between items-end border-b border-white/10 pb-2">
                                <span className="text-sm">TVPI</span>
                                <span className="font-bold text-lg">
                                    {((selectedLP.nav + selectedLP.distributed) / selectedLP.contributed).toFixed(2)}x
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
                        <button className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 rounded-lg font-medium transition-colors flex items-center justify-center gap-2" onClick={handleExport}>
                            <Download className="w-4 h-4" /> Export Statement
                        </button>
                        <button className="w-full py-3 bg-white/5 hover:bg-white/10 rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                            <Calculator className="w-4 h-4" /> Recalculate Fees
                        </button>
                    </div>
                </>
            ) : (
                <div className="flex flex-col items-center justify-center h-full text-slate-400 text-center">
                    <Users className="w-12 h-12 mb-4 opacity-20" />
                    <p>Select an LP from the list to view detailed attribution analysis.</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

// Helper icon
const DollarSignIcon = ({ className }: {className: string}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
);

export default LPPortal;