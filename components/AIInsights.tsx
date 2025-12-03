import React, { useState, useEffect } from 'react';
import { Sparkles, AlertTriangle, TrendingUp, RefreshCw } from 'lucide-react';
import { FundData, AIInsightsData } from '../types';
import { generateAIInsights } from '../services/geminiService';

interface Props {
  fundData: FundData;
}

const AIInsights: React.FC<Props> = ({ fundData }) => {
  const [data, setData] = useState<AIInsightsData | null>(null);
  const [loading, setLoading] = useState(false);

  const loadInsights = async () => {
    setLoading(true);
    const result = await generateAIInsights(fundData);
    setData(result);
    setLoading(false);
  };

  useEffect(() => {
    loadInsights();
  }, [fundData.id]);

  return (
    <div className="bg-gradient-to-r from-indigo-900 to-slate-900 rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Sparkles className="w-32 h-32" />
      </div>

      <div className="relative z-10">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-3">
             <div className="bg-indigo-500/20 p-2 rounded-lg backdrop-blur-sm border border-indigo-500/30">
               <Sparkles className="w-5 h-5 text-indigo-300" />
             </div>
             <h2 className="text-xl font-bold">AI Portfolio Intelligence</h2>
          </div>
          <button 
            onClick={loadInsights}
            disabled={loading}
            className={`p-2 rounded-full hover:bg-white/10 transition-colors ${loading ? 'animate-spin' : ''}`}
          >
            <RefreshCw className="w-4 h-4 text-indigo-200" />
          </button>
        </div>

        {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
                <div className="h-24 bg-white/5 rounded-lg"></div>
                <div className="h-24 bg-white/5 rounded-lg"></div>
                <div className="h-24 bg-white/5 rounded-lg"></div>
            </div>
        ) : data ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Insights */}
                <div className="bg-white/5 p-4 rounded-xl border border-white/10 backdrop-blur-sm">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-300 mb-3 flex items-center gap-2">
                        <TrendingUp className="w-3 h-3" /> Performance Drivers
                    </h3>
                    <ul className="space-y-2">
                        {data.summary.map((item, i) => (
                            <li key={i} className="text-sm text-slate-200 leading-snug">• {item}</li>
                        ))}
                    </ul>
                </div>

                {/* Anomalies */}
                <div className="bg-rose-500/10 p-4 rounded-xl border border-rose-500/20 backdrop-blur-sm">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-rose-300 mb-3 flex items-center gap-2">
                        <AlertTriangle className="w-3 h-3" /> Risk & Anomalies
                    </h3>
                    <ul className="space-y-2">
                        {data.anomalies.map((item, i) => (
                            <li key={i} className="text-sm text-rose-100 leading-snug">• {item}</li>
                        ))}
                    </ul>
                </div>

                {/* Forecast */}
                <div className="bg-emerald-500/10 p-4 rounded-xl border border-emerald-500/20 backdrop-blur-sm">
                     <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-300 mb-3 flex items-center gap-2">
                        <Sparkles className="w-3 h-3" /> Return Forecast
                    </h3>
                    <p className="text-2xl font-semibold text-emerald-100 mb-1">Projected Growth</p>
                    <p className="text-sm text-emerald-200/80 leading-snug">{data.forecast}</p>
                </div>
            </div>
        ) : (
            <div className="text-center py-8 text-indigo-200">Generating intelligence...</div>
        )}
      </div>
    </div>
  );
};

export default AIInsights;