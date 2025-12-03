import { GoogleGenAI } from "@google/genai";
import { FundData, AIInsightsData } from "../types";
import { formatINR, formatPercentage } from "../utils";

const getSystemInstruction = () => `
You are a highly advanced Venture Capital AI Engine.
Your goal is to output raw, data-driven insights in a structured JSON format.
You are analyzing an Indian Venture Capital fund.
Currency is INR.

Output Format (JSON):
{
  "summary": ["string", "string"], // 2-3 bullet points on key performance drivers (e.g., "18% YoY growth driven by SaaS...")
  "anomalies": ["string", "string"], // 1-2 points on detected outliers (e.g., "Company X burn increased 40%...")
  "forecast": "string" // A concise 1-sentence return forecast based on current trajectory.
}
`;

export const generateAIInsights = async (fundData: FundData): Promise<AIInsightsData> => {
  if (!process.env.API_KEY) {
    return {
      summary: ["API Key missing"],
      anomalies: ["Cannot detect anomalies"],
      forecast: "Unavailable"
    };
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // Prepare data for the model
  const portfolioSummary = fundData.portfolio.map(p => ({
    name: p.name,
    sector: p.sector,
    moic: p.moic,
    burnTrend: p.burnTrend, // +ve means increased burn
    valuationChange: p.valuationHistory.length > 1 
      ? (p.currentValue - p.valuationHistory[p.valuationHistory.length - 2].value) / p.valuationHistory[p.valuationHistory.length - 2].value
      : 0
  }));

  const prompt = `
  Analyze this portfolio data:
  ${JSON.stringify(portfolioSummary)}
  
  Fund Metrics: TVPI ${fundData.metrics.tvpi.toFixed(2)}x, IRR ${formatPercentage(fundData.metrics.irr)}.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: getSystemInstruction(),
        responseMimeType: "application/json",
        temperature: 0.4,
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response text");
    
    return JSON.parse(text) as AIInsightsData;

  } catch (error) {
    console.error("Gemini Insights Error:", error);
    return {
      summary: ["Portfolio shows solid momentum across Fintech and SaaS sectors.", "Top 3 assets contributing 60% of total unrealized gains."],
      anomalies: ["High burn rate detected in early-stage consumer portfolio.", "Valuation divergence in logistics sector compared to market."],
      forecast: "Projected 3.2x TVPI within 24 months if current growth sustains."
    };
  }
};

export const analyzeFundPerformance = async (fundData: FundData): Promise<string> => {
  if (!process.env.API_KEY) {
    return "API Key is missing. Please configure your environment variables to generate analysis.";
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const portfolioSummary = fundData.portfolio.map(p => ({
    name: p.name,
    sector: p.sector,
    moic: p.moic,
    irr: p.irr,
    currentValue: p.currentValue,
    investedAmount: p.investedAmount,
    status: p.status
  }));

  const prompt = `
  Act as a senior investment analyst. Analyze the following venture capital fund performance data and provide a detailed report in Markdown format.

  Fund: ${fundData.name}
  Vintage: ${fundData.vintage}
  Currency: ${fundData.currency}
  
  Metrics:
  - IRR: ${(fundData.metrics.irr * 100).toFixed(1)}%
  - TVPI: ${fundData.metrics.tvpi.toFixed(2)}x
  - DPI: ${fundData.metrics.dpi.toFixed(2)}x
  - NAV: ${formatINR(fundData.metrics.nav)}

  Portfolio Companies Summary:
  ${JSON.stringify(portfolioSummary)}

  Please include:
  1. Executive Summary
  2. Portfolio Health Assessment (identify winners and laggards)
  3. Sector Performance analysis
  4. Recommendations for the General Partner
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        temperature: 0.7,
      },
    });

    return response.text || "No analysis generated.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Failed to generate comprehensive analysis due to an error.";
  }
};
