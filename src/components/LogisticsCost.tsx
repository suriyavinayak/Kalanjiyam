import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { TrendingDown } from 'lucide-react';

const data = [
  { date: 'Mar 1', cost: 14.2 },
  { date: 'Mar 3', cost: 14.5 },
  { date: 'Mar 5', cost: 14.1 },
  { date: 'Mar 7', cost: 13.8 },
  { date: 'Mar 9', cost: 12.4 },
  { date: 'Mar 11', cost: 12.1 },
  { date: 'Mar 13', cost: 11.8 },
];

export default function LogisticsCost() {
  return (
    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-[#1F2937] mb-2">Logistics Cost Trend</h2>
      <p className="text-sm text-[#6B7280] mb-6">Avg. Transport Cost (₹/km)</p>

      <div className="h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <XAxis 
              dataKey="date" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 12, fill: '#6B7280' }} 
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 12, fill: '#6B7280' }} 
              domain={[10, 16]}
            />
            <Tooltip 
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              formatter={(value) => `₹${value}`}
            />
            <ReferenceLine x="Mar 7" stroke="#E5E7EB" strokeDasharray="3 3" />
            <Line 
              type="monotone" 
              dataKey="cost" 
              stroke="#1F4D2E" 
              strokeWidth={3}
              dot={{ r: 4, fill: '#1F4D2E', strokeWidth: 2, stroke: '#fff' }}
              activeDot={{ r: 6, fill: '#1F4D2E', strokeWidth: 2, stroke: '#fff' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 p-3 bg-[#EFF6F0] rounded-lg border border-[#D1E7D6] flex items-start gap-3">
        <div className="p-1.5 bg-white rounded-full text-[#1F4D2E] shadow-sm">
          <TrendingDown className="w-4 h-4" />
        </div>
        <div>
          <h4 className="text-sm font-medium text-[#1F4D2E]">Reverse Auction Impact</h4>
          <p className="text-xs text-[#2E6B3E] mt-0.5">Cost reduced by 18% after implementation</p>
        </div>
      </div>
    </div>
  );
}
