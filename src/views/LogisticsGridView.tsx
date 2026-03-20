import React from 'react';
import { Truck, Map, Package, Clock, CheckCircle2, AlertCircle, MapPin, ArrowRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from 'recharts';

const storageData = [
  { name: 'Thanjavur Hub', capacity: 10000, used: 8500 },
  { name: 'Tiruvarur Hub', capacity: 8000, used: 4200 },
  { name: 'Nagapattinam', capacity: 6000, used: 5800 },
  { name: 'Trichy Central', capacity: 15000, used: 9000 },
];

const fleetStatus = [
  { name: 'In Transit', value: 145, color: '#1F4D2E' },
  { name: 'Loading', value: 42, color: '#F59E0B' },
  { name: 'Maintenance', value: 12, color: '#EF4444' },
  { name: 'Idle', value: 28, color: '#9CA3AF' },
];

const activeRoutes = [
  { id: 'RT-842', origin: 'Thanjavur DPC', dest: 'Trichy Central', driver: 'Murugan K.', status: 'On Time', eta: '2h 15m', progress: 65 },
  { id: 'RT-843', origin: 'Tiruvarur DPC', dest: 'Nagapattinam', driver: 'Selvam R.', status: 'Delayed', eta: '4h 30m', progress: 30 },
  { id: 'RT-844', origin: 'Mayiladuthurai', dest: 'Thanjavur Hub', driver: 'Karthik M.', status: 'On Time', eta: '1h 10m', progress: 85 },
  { id: 'RT-845', origin: 'Kumbakonam', dest: 'Trichy Central', driver: 'Ramesh P.', status: 'On Time', eta: '3h 45m', progress: 40 },
];

export default function LogisticsGridView() {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#E5E7EB]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-[#6B7280] mb-2">Total Active Fleet</p>
              <h3 className="text-3xl font-semibold text-[#1F2937]">227</h3>
              <div className="flex items-center gap-1 mt-2 text-sm text-green-600 font-medium">
                <CheckCircle2 className="w-4 h-4" />
                <span>82% Utilization</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#EFF6F0] text-[#1F4D2E]">
              <Truck className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#E5E7EB]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-[#6B7280] mb-2">Avg. Transit Time</p>
              <h3 className="text-3xl font-semibold text-[#1F2937]">3h 45m</h3>
              <div className="flex items-center gap-1 mt-2 text-sm text-[#6B7280] font-medium">
                <Clock className="w-4 h-4" />
                <span>-15m vs last week</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
              <Map className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#E5E7EB]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-[#6B7280] mb-2">Network Storage</p>
              <h3 className="text-3xl font-semibold text-[#1F2937]">70.5%</h3>
              <div className="flex items-center gap-1 mt-2 text-sm text-orange-600 font-medium">
                <AlertCircle className="w-4 h-4" />
                <span>2 Hubs near capacity</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-orange-50 text-orange-600">
              <Package className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Routes Table */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[#1F2937]">Live Route Tracking</h2>
            <button className="text-sm font-medium text-[#1F4D2E] hover:underline">View All Routes</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-[#6B7280] uppercase border-b border-[#E5E7EB]">
                <tr>
                  <th className="px-4 py-3 font-medium">Route ID</th>
                  <th className="px-4 py-3 font-medium">Journey</th>
                  <th className="px-4 py-3 font-medium">Driver</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Progress</th>
                </tr>
              </thead>
              <tbody>
                {activeRoutes.map((route) => (
                  <tr key={route.id} className="border-b border-[#E5E7EB] last:border-0 hover:bg-gray-50">
                    <td className="px-4 py-4 font-medium text-[#1F2937]">{route.id}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2 text-[#1F2937]">
                        <span className="truncate max-w-[100px]">{route.origin}</span>
                        <ArrowRight className="w-3 h-3 text-[#6B7280] shrink-0" />
                        <span className="truncate max-w-[100px]">{route.dest}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-[#6B7280]">{route.driver}</td>
                    <td className="px-4 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        route.status === 'On Time' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {route.status}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-full bg-gray-200 rounded-full h-2 max-w-[80px]">
                          <div 
                            className={`h-2 rounded-full ${route.status === 'On Time' ? 'bg-[#1F4D2E]' : 'bg-red-500'}`} 
                            style={{ width: `${route.progress}%` }}
                          ></div>
                        </div>
                        <span className="text-xs text-[#6B7280] w-10">{route.eta}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Fleet Status Chart */}
        <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm flex flex-col">
          <h2 className="text-lg font-semibold text-[#1F2937] mb-6">Fleet Status</h2>
          <div className="flex-1 min-h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={fleetStatus}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {fleetStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
              <span className="text-3xl font-semibold text-[#1F2937]">227</span>
              <span className="text-xs text-[#6B7280]">Total Trucks</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {fleetStatus.map((status) => (
              <div key={status.name} className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: status.color }}></span>
                <span className="text-sm text-[#6B7280]">{status.name}</span>
                <span className="text-sm font-medium text-[#1F2937] ml-auto">{status.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Storage Capacity Bar Chart */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-[#1F2937]">Regional Storage Capacity</h2>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#1F4D2E]"></span>
              <span className="text-[#6B7280]">Used (MT)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#E5E7EB]"></span>
              <span className="text-[#6B7280]">Available (MT)</span>
            </div>
          </div>
        </div>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={storageData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
              <Tooltip 
                cursor={{ fill: '#F3F4F6' }}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="used" stackId="a" fill="#1F4D2E" radius={[0, 0, 4, 4]} barSize={40} name="Used Capacity" />
              <Bar dataKey="capacity" stackId="a" fill="#E5E7EB" radius={[4, 4, 0, 0]} barSize={40} name="Total Capacity" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
