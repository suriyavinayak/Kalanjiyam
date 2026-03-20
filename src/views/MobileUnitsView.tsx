import React from 'react';
import { Car, Signal, Battery, MapPin, TrendingUp, Users, Target, Clock, AlertTriangle, Package } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine } from 'recharts';

const procurementTrend = [
  { time: '06:00', volume: 12 },
  { time: '08:00', volume: 45 },
  { time: '10:00', volume: 85 },
  { time: '12:00', volume: 120 },
  { time: '14:00', volume: 165 },
  { time: '16:00', volume: 210 },
  { time: '18:00', volume: 245 },
];

const activeUnits = [
  { id: 'MU-01', location: 'Orathanadu', village: 'Kannanur', capacity: 85, battery: 92, signal: 'Strong', status: 'Procuring' },
  { id: 'MU-02', location: 'Papanasam', village: 'Ayyampettai', capacity: 100, battery: 45, signal: 'Weak', status: 'Returning' },
  { id: 'MU-03', location: 'Pattukkottai', village: 'Madukkur', capacity: 40, battery: 88, signal: 'Strong', status: 'En Route' },
  { id: 'MU-04', location: 'Thiruvaiyaru', village: 'Kandiyur', capacity: 15, battery: 95, signal: 'Strong', status: 'Procuring' },
  { id: 'MU-05', location: 'Kumbakonam', village: 'Swamimalai', capacity: 60, battery: 20, signal: 'Weak', status: 'Low Battery' },
];

export default function MobileUnitsView() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#1F2937]">Mobile Units Management</h1>
        <button className="bg-[#1F4D2E] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#163821] transition-colors flex items-center gap-2">
          <Car className="w-4 h-4" />
          Dispatch New Unit
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#E5E7EB]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-[#6B7280] mb-2">Active Mobile Units</p>
              <h3 className="text-3xl font-semibold text-[#1F2937]">24 <span className="text-lg text-[#6B7280] font-medium">/ 30</span></h3>
              <div className="flex items-center gap-1 mt-2 text-sm text-green-600 font-medium">
                <Target className="w-4 h-4" />
                <span>80% Deployment</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#EFF6F0] text-[#1F4D2E]">
              <Car className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#E5E7EB]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-[#6B7280] mb-2">Total Procured Today</p>
              <h3 className="text-3xl font-semibold text-[#1F2937]">245 <span className="text-lg text-[#6B7280] font-medium">MT</span></h3>
              <div className="flex items-center gap-1 mt-2 text-sm text-green-600 font-medium">
                <TrendingUp className="w-4 h-4" />
                <span>+12% vs yesterday</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
              <Package className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#E5E7EB]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-[#6B7280] mb-2">Farmers Reached</p>
              <h3 className="text-3xl font-semibold text-[#1F2937]">184</h3>
              <div className="flex items-center gap-1 mt-2 text-sm text-orange-600 font-medium">
                <Users className="w-4 h-4" />
                <span>Avg. 7.6 per unit</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-orange-50 text-orange-600">
              <Users className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Procurement Trend Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-[#1F2937]">Daily Procurement Trend</h2>
              <p className="text-sm text-[#6B7280]">Cumulative volume collected by mobile units today</p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="w-3 h-3 rounded-full bg-[#1F4D2E]"></span>
              <span className="text-[#6B7280]">Volume (MT)</span>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={procurementTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1F4D2E" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#1F4D2E" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value) => [`${value} MT`, 'Volume']}
                />
                <ReferenceLine y={200} stroke="#F59E0B" strokeDasharray="3 3" label={{ position: 'top', value: 'Daily Target', fill: '#F59E0B', fontSize: 12 }} />
                <Area type="monotone" dataKey="volume" stroke="#1F4D2E" strokeWidth={3} fillOpacity={1} fill="url(#colorVolume)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Alerts & Maintenance */}
        <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm flex flex-col">
          <h2 className="text-lg font-semibold text-[#1F2937] mb-4">Unit Alerts</h2>
          <div className="space-y-4 flex-1 overflow-y-auto">
            <div className="p-4 rounded-xl bg-red-50 border border-red-100">
              <div className="flex items-start gap-3">
                <Battery className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-red-900">Low Battery Alert</h4>
                  <p className="text-sm text-red-700 mt-1">Unit MU-05 (Kumbakonam) is at 20% battery. Dispatching replacement unit.</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 rounded-xl bg-orange-50 border border-orange-100">
              <div className="flex items-start gap-3">
                <Signal className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-orange-900">Weak Signal Area</h4>
                  <p className="text-sm text-orange-700 mt-1">Unit MU-02 operating in Ayyampettai experiencing intermittent connectivity. Data syncing delayed.</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#EFF6F0] border border-[#D1E7D6]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#1F4D2E] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-[#1F4D2E]">Route Optimization</h4>
                  <p className="text-sm text-[#2E6B3E] mt-1">MU-01 rerouted to Kannanur based on predictive surge data. ETA: 15 mins.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Active Units Table */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-[#1F2937]">Live Unit Tracking</h2>
          <button className="text-sm font-medium text-[#1F4D2E] hover:underline">View Map</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-[#6B7280] uppercase border-b border-[#E5E7EB]">
              <tr>
                <th className="px-4 py-3 font-medium">Unit ID</th>
                <th className="px-4 py-3 font-medium">Location</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Capacity Filled</th>
                <th className="px-4 py-3 font-medium">Battery</th>
                <th className="px-4 py-3 font-medium">Signal</th>
              </tr>
            </thead>
            <tbody>
              {activeUnits.map((unit) => (
                <tr key={unit.id} className="border-b border-[#E5E7EB] last:border-0 hover:bg-gray-50">
                  <td className="px-4 py-4 font-medium text-[#1F2937] flex items-center gap-2">
                    <Car className="w-4 h-4 text-[#6B7280]" />
                    {unit.id}
                  </td>
                  <td className="px-4 py-4">
                    <div className="font-medium text-[#1F2937]">{unit.village}</div>
                    <div className="text-xs text-[#6B7280]">{unit.location}</div>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      unit.status === 'Procuring' ? 'bg-green-100 text-green-700' :
                      unit.status === 'Returning' ? 'bg-blue-100 text-blue-700' :
                      unit.status === 'Low Battery' ? 'bg-red-100 text-red-700' :
                      'bg-orange-100 text-orange-700'
                    }`}>
                      {unit.status}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-full bg-gray-200 rounded-full h-2 max-w-[80px]">
                        <div 
                          className={`h-2 rounded-full ${unit.capacity > 90 ? 'bg-red-500' : unit.capacity > 70 ? 'bg-orange-500' : 'bg-[#1F4D2E]'}`} 
                          style={{ width: `${unit.capacity}%` }}
                        ></div>
                      </div>
                      <span className="text-xs font-medium text-[#1F2937] w-8">{unit.capacity}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-1.5">
                      <Battery className={`w-4 h-4 ${unit.battery < 30 ? 'text-red-500' : 'text-green-500'}`} />
                      <span className="text-[#1F2937]">{unit.battery}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-1.5">
                      <Signal className={`w-4 h-4 ${unit.signal === 'Weak' ? 'text-orange-500' : 'text-green-500'}`} />
                      <span className="text-[#1F2937]">{unit.signal}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
