import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

const fleetData = [
  { name: 'Active', value: 68 },
  { name: 'Idle', value: 32 },
];

const storageData = [
  { name: 'Govt Warehouses', value: 65, fill: '#1F4D2E' },
  { name: 'Private Hired', value: 25, fill: '#F59E0B' },
  { name: 'Mobile Units', value: 10, fill: '#3B82F6' },
];

const COLORS = ['#1F4D2E', '#E5E7EB'];

export default function LogisticsUtilization() {
  return (
    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-[#1F2937] mb-6">Logistics Utilization</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Fleet Usage Donut */}
        <div className="flex flex-col items-center">
          <h3 className="text-sm font-medium text-[#6B7280] self-start w-full mb-4">Fleet Usage</h3>
          <div className="relative w-full h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={fleetData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {fleetData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value) => `${value}%`}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-semibold text-[#1F2937]">68%</span>
              <span className="text-sm text-[#6B7280]">Active</span>
            </div>
            
            {/* Custom Legend to match design */}
            <div className="absolute top-1/2 -left-4 -translate-y-1/2 text-xs text-[#6B7280] text-right">
              Idle<br/>32%
            </div>
            <div className="absolute top-1/2 -right-4 -translate-y-1/2 text-xs text-[#6B7280]">
              Active<br/>68%
            </div>
          </div>
        </div>

        {/* Storage Occupancy Bar */}
        <div className="flex flex-col">
          <h3 className="text-sm font-medium text-[#6B7280] mb-4">Storage Occupancy</h3>
          <div className="flex-1 min-h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={storageData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 11, fill: '#6B7280' }} 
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
                  formatter={(value) => `${value}%`}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {storageData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
