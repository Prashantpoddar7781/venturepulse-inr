import React from 'react';

interface MetricCardProps {
  title: string;
  value: string;
  subValue?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  icon?: React.ReactNode;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, subValue, trend, trendValue, icon }) => {
  const trendColor = trend === 'up' ? 'text-emerald-600' : trend === 'down' ? 'text-rose-600' : 'text-slate-500';
  
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-slate-500 text-sm font-medium uppercase tracking-wider">{title}</h3>
        {icon && <div className="text-slate-400">{icon}</div>}
      </div>
      <div>
        <div className="text-2xl font-bold text-slate-900">{value}</div>
        {subValue && <div className="text-sm text-slate-500 mt-1">{subValue}</div>}
      </div>
      {trendValue && (
        <div className={`text-sm font-medium mt-3 flex items-center ${trendColor}`}>
          {trend === 'up' && '↑'}
          {trend === 'down' && '↓'}
          <span className="ml-1">{trendValue}</span>
        </div>
      )}
    </div>
  );
};

export default MetricCard;