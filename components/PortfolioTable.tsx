import React, { useState } from 'react';
import { FundData, PortfolioCompany } from '../types';
import { formatINR } from '../utils';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';

interface Props {
  portfolio: FundData['portfolio'];
  onCompanyClick?: (company: PortfolioCompany) => void;
}

type SortField = keyof PortfolioCompany | 'moic';
type SortDirection = 'asc' | 'desc';

const PortfolioTable: React.FC<Props> = ({ portfolio, onCompanyClick }) => {
  const [sortField, setSortField] = useState<SortField>('currentValue');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const sortedPortfolio = [...portfolio].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];
    
    // @ts-ignore
    if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
    // @ts-ignore
    if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  const renderSortIcon = (field: SortField) => {
    if (sortField !== field) return <ArrowUpDown className="w-3 h-3 text-slate-300 ml-1" />;
    return sortDirection === 'asc' 
      ? <ArrowUp className="w-3 h-3 text-indigo-500 ml-1" />
      : <ArrowDown className="w-3 h-3 text-indigo-500 ml-1" />;
  };

  const HeaderCell = ({ field, label, align = 'left' }: { field: SortField, label: string, align?: string }) => (
    <th 
      className={`px-6 py-4 text-${align} font-semibold text-slate-600 cursor-pointer hover:bg-slate-100 transition-colors select-none`}
      onClick={() => handleSort(field)}
    >
      <div className={`flex items-center ${align === 'right' ? 'justify-end' : align === 'center' ? 'justify-center' : 'justify-start'}`}>
        {label}
        {renderSortIcon(field)}
      </div>
    </th>
  );

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-100 shadow-sm bg-white">
      <table className="min-w-full divide-y divide-slate-100 bg-white text-sm">
        <thead className="bg-slate-50">
          <tr>
            <HeaderCell field="name" label="Company" />
            <HeaderCell field="sector" label="Sector" />
            <HeaderCell field="stage" label="Stage" />
            <HeaderCell field="investedAmount" label="Invested" align="right" />
            <HeaderCell field="currentValue" label="Current Value" align="right" />
            <HeaderCell field="moic" label="MoIC" align="right" />
            <HeaderCell field="status" label="Status" align="center" />
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {sortedPortfolio.map((company) => {
            const moicColor = company.moic >= 3 ? 'text-emerald-600 font-bold' : company.moic < 1 ? 'text-rose-500' : 'text-slate-900';
            
            return (
              <tr 
                key={company.id} 
                className="hover:bg-slate-50 transition-colors cursor-pointer"
                onClick={() => onCompanyClick && onCompanyClick(company)}
              >
                <td className="px-6 py-4 font-medium text-slate-900">{company.name}</td>
                <td className="px-6 py-4 text-slate-500">{company.sector}</td>
                <td className="px-6 py-4 text-slate-500">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                    {company.stage}
                  </span>
                </td>
                <td className="px-6 py-4 text-right text-slate-700 font-mono">{formatINR(company.investedAmount)}</td>
                <td className="px-6 py-4 text-right text-slate-700 font-mono">{formatINR(company.currentValue)}</td>
                <td className={`px-6 py-4 text-right ${moicColor} font-mono`}>
                  {company.moic.toFixed(2)}x
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border
                    ${company.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 
                      company.status === 'Exited' ? 'bg-purple-50 text-purple-700 border-purple-100' : 
                      'bg-slate-100 text-slate-500 border-slate-200'}`}>
                    {company.status}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default PortfolioTable;