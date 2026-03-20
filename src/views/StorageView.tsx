import React from 'react';
import { Database, Thermometer, Droplets, AlertTriangle, ArrowUpRight, Package, CheckCircle2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';

const storageData = [
  { name: 'Thanjavur Hub', capacity: 10000, used: 8500 },
  { name: 'Tiruvarur Hub', capacity: 8000, used: 4200 },
  { name: 'Nagapattinam', capacity: 6000, used: 5800 },
  { name: 'Trichy Central', capacity: 15000, used: 9000 },
  { name: 'Madurai South', capacity: 12000, used: 11000 },
];

const facilities = [
  { id: 'FAC-01', name: 'Thanjavur Main Silo', type: 'Cold Storage', capacity: 5000, used: 4200, temp: '4°C', humidity: '65%', status: 'Optimal' },
  { id: 'FAC-02', name: 'Thanjavur Annex', type: 'Dry Storage', capacity: 5000, used: 4300, temp: '24°C', humidity: '45%', status: 'Warning' },
  { id: 'FAC-03', name: 'Tiruvarur Primary', type: 'Cold Storage', capacity: 8000, used: 4200, temp: '5°C', humidity: '60%', status: 'Optimal' },
  { id: 'FAC-04', name: 'Nagapattinam Port', type: 'Dry Storage', capacity: 6000, used: 5800, temp: '26°C', humidity: '55%', status: 'Critical' },
  { id: 'FAC-05', name: 'Trichy Alpha', type: 'Cold Storage', capacity: 7500, used: 4000, temp: '3°C', humidity: '62%', status: 'Optimal' },
  { id: 'FAC-06', name: 'Trichy Beta', type: 'Dry Storage', capacity: 7500, used: 5000, temp: '22°C', humidity: '40%', status: 'Optimal' },
];

export default function StorageView() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#1F2937]">Storage & Warehousing</h1>
        <button className="bg-[#1F4D2E] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#163821] transition-colors flex items-center gap-2 shadow-sm">
          <Database className="w-4 h-4" />
          Add Facility
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#E5E7EB]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-[#6B7280] mb-2">Total Network Capacity</p>
              <h3 className="text-3xl font-semibold text-[#1F2937]">51,000 <span className="text-lg text-[#6B7280] font-medium">MT</span></h3>
              <div className="flex items-center gap-1 mt-2 text-sm text-green-600 font-medium">
                <ArrowUpRight className="w-4 h-4" />
                <span>+5,000 MT added this month</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
              <Database className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#E5E7EB]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-[#6B7280] mb-2">Current Utilization</p>
              <h3 className="text-3xl font-semibold text-[#1F2937]">75.4%</h3>
              <div className="flex items-center gap-1 mt-2 text-sm text-[#6B7280] font-medium">
                <Package className="w-4 h-4" />
                <span>38,500 MT currently stored</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#EFF6F0] text-[#1F4D2E]">
              <Package className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#E5E7EB]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-[#6B7280] mb-2">Critical Alerts</p>
              <h3 className="text-3xl font-semibold text-[#1F2937]">2</h3>
              <div className="flex items-center gap-1 mt-2 text-sm text-red-600 font-medium">
                <AlertTriangle className="w-4 h-4" />
                <span>Facilities near capacity</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-red-50 text-red-600">
              <AlertTriangle className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-[#1F2937]">Storage Utilization by Hub</h2>
            <p className="text-sm text-[#6B7280]">Comparing used vs available capacity across the network</p>
          </div>
        </div>
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={storageData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
              <Tooltip 
                cursor={{ fill: '#F3F4F6' }}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '20px' }} />
              <Bar dataKey="used" stackId="a" fill="#1F4D2E" radius={[0, 0, 4, 4]} barSize={48} name="Used Capacity (MT)" />
              <Bar dataKey="capacity" stackId="a" fill="#E5E7EB" radius={[4, 4, 0, 0]} barSize={48} name="Total Capacity (MT)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Facility Directory */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-[#1F2937]">Facility Directory</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-[#6B7280] uppercase border-b border-[#E5E7EB]">
              <tr>
                <th className="px-4 py-3 font-medium">Facility ID & Name</th>
                <th className="px-4 py-3 font-medium">Type</th>
                <th className="px-4 py-3 font-medium">Capacity Utilization</th>
                <th className="px-4 py-3 font-medium">Climate Control</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {facilities.map((facility) => {
                const utilPercentage = Math.round((facility.used / facility.capacity) * 100);
                return (
                  <tr key={facility.id} className="border-b border-[#E5E7EB] last:border-0 hover:bg-gray-50">
                    <td className="px-4 py-4">
                      <div className="font-medium text-[#1F2937]">{facility.name}</div>
                      <div className="text-xs text-[#6B7280]">{facility.id}</div>
                    </td>
                    <td className="px-4 py-4 text-[#6B7280]">{facility.type}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-full bg-gray-200 rounded-full h-2 max-w-[120px]">
                          <div 
                            className={`h-2 rounded-full ${utilPercentage > 90 ? 'bg-red-500' : utilPercentage > 75 ? 'bg-orange-500' : 'bg-[#1F4D2E]'}`} 
                            style={{ width: `${utilPercentage}%` }}
                          ></div>
                        </div>
                        <span className="text-xs font-medium text-[#1F2937]">{utilPercentage}%</span>
                      </div>
                      <div className="text-xs text-[#6B7280] mt-1">{facility.used.toLocaleString()} / {facility.capacity.toLocaleString()} MT</div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1.5 text-[#1F2937]">
                          <Thermometer className="w-4 h-4 text-[#6B7280]" />
                          {facility.temp}
                        </div>
                        <div className="flex items-center gap-1.5 text-[#1F2937]">
                          <Droplets className="w-4 h-4 text-[#6B7280]" />
                          {facility.humidity}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 w-fit ${
                        facility.status === 'Optimal' ? 'bg-green-100 text-green-700' :
                        facility.status === 'Warning' ? 'bg-orange-100 text-orange-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {facility.status === 'Optimal' && <CheckCircle2 className="w-3 h-3" />}
                        {facility.status === 'Warning' && <AlertTriangle className="w-3 h-3" />}
                        {facility.status === 'Critical' && <AlertTriangle className="w-3 h-3" />}
                        {facility.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
