import React, { useState } from 'react';
import { Sparkles, RefreshCw, AlertCircle } from 'lucide-react';
import { FundData, AnalysisStatus } from '../types';
import { analyzeFundPerformance } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';

interface AIAnalystProps {
  fundData: FundData;
}

const AIAnalyst: React.FC<AIAnalystProps> = ({ fundData }) => {
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [analysis, setAnalysis] = useState<string>("");

  const handleAnalyze = async () => {
    setStatus(AnalysisStatus.LOADING);
    const result = await analyzeFundPerformance(fundData);
    setAnalysis(result);
    setStatus(AnalysisStatus.SUCCESS);
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-white rounded-xl border border-indigo-100 p-6 h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-indigo-600 rounded-lg">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">Gemini Investment Analyst</h2>
        </div>
        {status === AnalysisStatus.SUCCESS && (
          <button 
            onClick={handleAnalyze} 
            className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500"
            title="Regenerate Analysis"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar pr-2">
        {status === AnalysisStatus.IDLE && (
          <div className="flex flex-col items-center justify-center h-full text-center text-slate-500 space-y-4">
            <p>Generate a comprehensive analysis of {fundData.name}'s performance using Gemini AI.</p>
            <button 
              onClick={handleAnalyze}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Generate Insights
            </button>
          </div>
        )}

        {status === AnalysisStatus.LOADING && (
          <div className="flex flex-col items-center justify-center h-full space-y-4 animate-pulse">
            <div className="h-4 bg-slate-200 rounded w-3/4"></div>
            <div className="h-4 bg-slate-200 rounded w-5/6"></div>
            <div className="h-4 bg-slate-200 rounded w-2/3"></div>
            <span className="text-sm text-indigo-600 font-medium">Crunching the numbers...</span>
          </div>
        )}

        {status === AnalysisStatus.SUCCESS && (
          <div className="prose prose-sm prose-indigo text-slate-700">
            <ReactMarkdown>{analysis}</ReactMarkdown>
          </div>
        )}

        {status === AnalysisStatus.ERROR && (
          <div className="flex flex-col items-center justify-center h-full text-rose-500">
            <AlertCircle className="w-8 h-8 mb-2" />
            <p>Failed to analyze data.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAnalyst;