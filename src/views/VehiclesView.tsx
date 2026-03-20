import React from 'react';
import { Truck, Wrench, CheckCircle2, AlertTriangle, Plus, Search, Filter, MoreVertical } from 'lucide-react';

const vehicles = [
  { id: 'TN-49-AW-1234', type: 'Heavy Truck', capacity: '15 MT', status: 'Active', lastService: '2026-02-15', driver: 'Murugan K.', location: 'Thanjavur Hub' },
  { id: 'TN-49-AW-5678', type: 'Medium Truck', capacity: '8 MT', status: 'In Maintenance', lastService: '2025-11-20', driver: 'Unassigned', location: 'Trichy Workshop' },
  { id: 'TN-68-B-9012', type: 'Mobile Unit', capacity: '2 MT', status: 'Active', lastService: '2026-03-01', driver: 'Selvam R.', location: 'Kumbakonam Route' },
  { id: 'TN-68-B-3456', type: 'Heavy Truck', capacity: '15 MT', status: 'Active', lastService: '2026-01-10', driver: 'Karthik M.', location: 'Nagapattinam' },
  { id: 'TN-45-C-7890', type: 'Mobile Unit', capacity: '2 MT', status: 'Idle', lastService: '2026-02-28', driver: 'Ramesh P.', location: 'Tiruvarur DPC' },
  { id: 'TN-45-C-1122', type: 'Medium Truck', capacity: '8 MT', status: 'Active', lastService: '2026-01-05', driver: 'Suresh V.', location: 'Mayiladuthurai' },
];

export default function VehiclesView() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#1F2937]">Fleet Management</h1>
        <button className="bg-[#1F4D2E] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#163821] transition-colors flex items-center gap-2 shadow-sm">
          <Plus className="w-4 h-4" />
          Add Vehicle
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#E5E7EB]">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#6B7280]">Total Vehicles</p>
              <h3 className="text-2xl font-semibold text-[#1F2937]">142</h3>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#E5E7EB]">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-[#EFF6F0] text-[#1F4D2E]">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#6B7280]">Active / On Route</p>
              <h3 className="text-2xl font-semibold text-[#1F2937]">118</h3>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#E5E7EB]">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-orange-50 text-orange-600">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#6B7280]">Idle</p>
              <h3 className="text-2xl font-semibold text-[#1F2937]">12</h3>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#E5E7EB]">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-red-50 text-red-600">
              <Wrench className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#6B7280]">In Maintenance</p>
              <h3 className="text-2xl font-semibold text-[#1F2937]">12</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Vehicles Table */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm">
        <div className="p-6 border-b border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-[#1F2937]">Vehicle Directory</h2>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search vehicles..." 
                className="pl-9 pr-4 py-2 text-sm border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F4D2E]/20 w-full sm:w-64"
              />
            </div>
            <button className="p-2 border border-[#E5E7EB] rounded-lg text-[#6B7280] hover:bg-gray-50 transition-colors">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-[#6B7280] uppercase bg-gray-50 border-b border-[#E5E7EB]">
              <tr>
                <th className="px-6 py-4 font-medium">Registration No.</th>
                <th className="px-6 py-4 font-medium">Type & Capacity</th>
                <th className="px-6 py-4 font-medium">Current Status</th>
                <th className="px-6 py-4 font-medium">Location</th>
                <th className="px-6 py-4 font-medium">Driver</th>
                <th className="px-6 py-4 font-medium">Last Service</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map((vehicle) => (
                <tr key={vehicle.id} className="border-b border-[#E5E7EB] last:border-0 hover:bg-gray-50/50">
                  <td className="px-6 py-4 font-semibold text-[#1F2937]">{vehicle.id}</td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-[#1F2937]">{vehicle.type}</div>
                    <div className="text-xs text-[#6B7280]">{vehicle.capacity}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 w-fit ${
                      vehicle.status === 'Active' ? 'bg-green-100 text-green-700' :
                      vehicle.status === 'Idle' ? 'bg-gray-100 text-gray-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {vehicle.status === 'Active' && <CheckCircle2 className="w-3 h-3" />}
                      {vehicle.status === 'Idle' && <AlertTriangle className="w-3 h-3" />}
                      {vehicle.status === 'In Maintenance' && <Wrench className="w-3 h-3" />}
                      {vehicle.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[#6B7280]">{vehicle.location}</td>
                  <td className="px-6 py-4">
                    <span className={vehicle.driver === 'Unassigned' ? 'text-red-500 font-medium' : 'text-[#1F2937]'}>
                      {vehicle.driver}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[#6B7280]">{vehicle.lastService}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1 text-[#6B7280] hover:text-[#1F2937] rounded transition-colors">
                      <MoreVertical className="w-5 h-5" />
                    </button>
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
