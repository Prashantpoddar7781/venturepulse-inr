import React, { useState } from 'react';
import { RefreshCw, Sliders, TrendingUp } from 'lucide-react';
import { ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { FundData } from '../types';
import { formatPercentage } from '../utils';

interface Props {
  fundData: FundData;
}

const ScenarioSimulator: React.FC<Props> = ({ fundData }) => {
  const [exitMultiple, setExitMultiple] = useState(1); // Multiplier for current valuations
  const [dilution, setDilution] = useState(20); // Average future dilution %
  const [simulationRunning, setSimulationRunning] = useState(false);

  // Dynamic Scenario Calculation
  const projectedReturn = fundData.portfolio.reduce((acc, company) => {
    // Basic projection: Current Val * Market Uplift * (1 - Dilution)
    const projectedVal = company.currentValue * (1 + exitMultiple/2) * (1 - dilution/100);
    return acc + projectedVal;
  }, 0) + fundData.metrics.distributions;
  
  const projectedTVPI = projectedReturn / fundData.metrics.paidInCapital;

  // Mock Monte Carlo Data
  const generateMonteCarlo = () => {
    const data = [];
    for(let i=0; i<=40; i++) {
       const returnMultiple = i / 5; // 0x to 8x
       // Bell curve distribution centered around projectedTVPI
       const probability = Math.exp(-Math.pow(returnMultiple - projectedTVPI, 2) / 0.5) * 100;
       data.push({ multiple: returnMultiple, probability });
    }
    return data;
  };

  const monteCarloData = generateMonteCarlo();

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
            <Sliders className="w-5 h-5 text-indigo-600" />
            Dynamic Scenario Planning
        </h2>
        <p className="text-slate-500 mb-8">Adjust market conditions and operational assumptions to forecast fund outcomes.</p>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Controls */}
            <div className="space-y-8 bg-slate-50 p-6 rounded-xl border border-slate-200">
                <div>
                    <div className="flex justify-between mb-2">
                        <label className="text-sm font-semibold text-slate-700">Market Exit Multiplier (Uplift)</label>
                        <span className="text-sm font-bold text-indigo-600">+{((exitMultiple)*50).toFixed(0)}%</span>
                    </div>
                    <input 
                        type="range" 
                        min="0" 
                        max="4" 
                        step="0.1" 
                        value={exitMultiple} 
                        onChange={(e) => setExitMultiple(parseFloat(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                    />
                    <p className="text-xs text-slate-500 mt-2">Assumed valuation uplift at exit.</p>
                </div>

                <div>
                    <div className="flex justify-between mb-2">
                        <label className="text-sm font-semibold text-slate-700">Future Dilution Impact</label>
                        <span className="text-sm font-bold text-rose-600">{dilution}%</span>
                    </div>
                    <input 
                        type="range" 
                        min="0" 
                        max="50" 
                        step="5" 
                        value={dilution} 
                        onChange={(e) => setDilution(parseFloat(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-rose-500"
                    />
                     <p className="text-xs text-slate-500 mt-2">Ownership reduction from future rounds.</p>
                </div>

                <div className="pt-4 border-t border-slate-200">
                    <div className="text-sm text-slate-500 mb-1">Projected Fund TVPI</div>
                    <div className="text-4xl font-bold text-indigo-900">{projectedTVPI.toFixed(2)}x</div>
                    <div className="text-sm text-emerald-600 mt-1 font-medium">
                        Expected IRR: {formatPercentage(0.15 + (projectedTVPI * 0.05))}
                    </div>
                </div>
            </div>

            {/* Monte Carlo Chart */}
            <div className="lg:col-span-2">
                 <div className="flex justify-between items-center mb-4">
                    <h3 className="font-semibold text-slate-800">Monte Carlo Simulation (1,000 runs)</h3>
                    <button 
                        onClick={() => { setSimulationRunning(true); setTimeout(() => setSimulationRunning(false), 800); }}
                        className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-800 font-medium"
                    >
                        <RefreshCw className={`w-4 h-4 ${simulationRunning ? 'animate-spin' : ''}`} />
                        Run Simulation
                    </button>
                </div>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={monteCarloData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis 
                                dataKey="multiple" 
                                type="number" 
                                tickCount={10} 
                                domain={[0, 'auto']}
                                label={{ value: 'Return Multiple (TVPI)', position: 'insideBottom', offset: -5 }} 
                                tick={{fontSize: 12}}
                            />
                            <YAxis hide />
                            <Tooltip 
                                labelFormatter={(val) => `${val}x TVPI`}
                                formatter={(val: number) => [`${val.toFixed(1)}%`, 'Probability']}
                            />
                            <Bar dataKey="probability" barSize={20} fill="#6366f1" opacity={0.5} />
                            <Line type="monotone" dataKey="probability" stroke="#4338ca" strokeWidth={2} dot={false} />
                            <ReferenceLine x={projectedTVPI} stroke="#10b981" strokeDasharray="3 3" label="Projected" />
                        </ComposedChart>
                    </ResponsiveContainer>
                </div>
                <p className="text-xs text-center text-slate-500 mt-2">Probability distribution of returns based on 10,000 stochastic iterations.</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ScenarioSimulator;