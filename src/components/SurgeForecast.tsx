import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Day 1', volume: 1200 },
  { name: 'Day 2', volume: 1450 },
  { name: 'Day 3', volume: 1800 },
  { name: 'Day 4', volume: 1600 },
  { name: 'Day 5', volume: 1400 },
  { name: 'Day 6', volume: 1300 },
  { name: 'Day 7', volume: 1500 },
];

export default function SurgeForecast() {
  return (
    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-[#1F2937]">7-Day Surge Forecast</h2>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500"></span>
            <span className="text-[#6B7280]">High Risk</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-orange-500"></span>
            <span className="text-[#6B7280]">Medium</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
            <span className="text-[#6B7280]">Stable</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Map Placeholder */}
        <div className="relative aspect-square bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] overflow-hidden flex items-center justify-center">
          <div className="absolute top-4 left-4 px-3 py-1 bg-white rounded-md shadow-sm text-xs font-medium text-[#6B7280]">
            Cauvery Delta Region
          </div>
          
          {/* Simple SVG Map Representation */}
          <div className="relative w-full h-full p-8">
            <div className="absolute inset-0 border-2 border-green-200 m-12 bg-green-50/50"></div>
            
            {/* Zones */}
            <div className="absolute top-1/4 left-1/4 group cursor-pointer">
              <div className="w-16 h-16 bg-red-400/80 rounded-full flex items-center justify-center text-white text-xs font-medium shadow-sm hover:scale-110 transition-transform">
                Thanjavur
              </div>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none">
                Surge expected in 2 days
                <br />
                Vol: 4,500 MT
              </div>
            </div>

            <div className="absolute top-1/3 right-1/4 group cursor-pointer">
              <div className="w-14 h-14 bg-orange-400/80 rounded-full flex items-center justify-center text-white text-xs font-medium shadow-sm hover:scale-110 transition-transform">
                Trichy
              </div>
            </div>

            <div className="absolute bottom-1/4 left-1/3 group cursor-pointer">
              <div className="w-12 h-12 bg-green-400/80 rounded-full flex items-center justify-center text-white text-xs font-medium shadow-sm hover:scale-110 transition-transform">
                Nagapattinam
              </div>
            </div>
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 group cursor-pointer">
              <div className="w-14 h-14 bg-green-400/80 rounded-full flex items-center justify-center text-white text-xs font-medium shadow-sm hover:scale-110 transition-transform">
                Kumbakonam
              </div>
            </div>

            <div className="absolute bottom-1/3 right-1/3 group cursor-pointer">
              <div className="w-16 h-16 bg-green-400/80 rounded-full flex items-center justify-center text-white text-[10px] font-medium shadow-sm hover:scale-110 transition-transform text-center leading-tight">
                Mayiladuthurai
              </div>
            </div>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="flex flex-col">
          <h3 className="text-sm font-medium text-[#6B7280] mb-4">Forecasted Procurement Volume</h3>
          <div className="flex-1 min-h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#6B7280' }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#6B7280' }} 
                />
                <Tooltip 
                  cursor={{ fill: '#F3F4F6' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="volume" fill="#1F4D2E" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
