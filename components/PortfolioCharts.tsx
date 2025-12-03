import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { FundData } from '../types';
import { formatINR } from '../utils';

interface Props {
  data: FundData;
}

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

export const CashFlowChart: React.FC<Props> = ({ data }) => {
  return (
    <div className="h-[350px] w-full">
      <h3 className="text-slate-800 font-semibold mb-4">Cash Flow J-Curve (Cumulative)</h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data.cashFlows} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorNav" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2}/>
              <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorDist" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis dataKey="date" tick={{fontSize: 12}} stroke="#94a3b8" />
          <YAxis 
            tickFormatter={(val) => `₹${val/10000000}Cr`} 
            tick={{fontSize: 12}} 
            stroke="#94a3b8" 
          />
          <Tooltip 
            formatter={(value: number) => formatINR(value)}
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Area 
            type="monotone" 
            dataKey="nav" 
            name="Net Asset Value"
            stroke="#4f46e5" 
            fillOpacity={1} 
            fill="url(#colorNav)" 
            strokeWidth={2}
          />
          <Area 
            type="monotone" 
            dataKey="distributed" 
            name="Distributed"
            stroke="#10b981" 
            fillOpacity={1} 
            fill="url(#colorDist)" 
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export const SectorAllocationChart: React.FC<Props> = ({ data }) => {
  const sectorData = data.portfolio.reduce((acc, curr) => {
    const existing = acc.find(item => item.name === curr.sector);
    if (existing) {
      existing.value += curr.investedAmount;
    } else {
      acc.push({ name: curr.sector, value: curr.investedAmount });
    }
    return acc;
  }, [] as { name: string; value: number }[])
  .sort((a, b) => b.value - a.value);

  return (
    <div className="h-[350px] w-full">
      <h3 className="text-slate-800 font-semibold mb-4">Capital Deployed by Sector</h3>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={sectorData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={5}
            dataKey="value"
          >
            {sectorData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
             formatter={(value: number) => formatINR(value)}
             contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Legend layout="vertical" verticalAlign="middle" align="right" />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};