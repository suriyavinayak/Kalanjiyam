import React from 'react';
import { Users, Phone, Mail, MoreVertical, Search, Filter, Plus, CheckCircle2, Clock } from 'lucide-react';

const teamMembers = [
  { id: 'EMP-001', name: 'Rajesh Kumar', role: 'Operations Manager', department: 'Management', status: 'Active', email: 'rajesh.k@kalanjiyam.com', phone: '+91 98765 43210', avatar: 'https://picsum.photos/seed/rajesh/40/40' },
  { id: 'EMP-002', name: 'Priya Sharma', role: 'Logistics Coordinator', department: 'Logistics', status: 'Active', email: 'priya.s@kalanjiyam.com', phone: '+91 98765 43211', avatar: 'https://picsum.photos/seed/priya/40/40' },
  { id: 'EMP-003', name: 'Murugan K.', role: 'Senior Driver', department: 'Fleet', status: 'On Route', email: 'murugan.k@kalanjiyam.com', phone: '+91 98765 43212', avatar: 'https://picsum.photos/seed/murugan/40/40' },
  { id: 'EMP-004', name: 'Anita Desai', role: 'Quality Inspector', department: 'Quality Control', status: 'Off Duty', email: 'anita.d@kalanjiyam.com', phone: '+91 98765 43213', avatar: 'https://picsum.photos/seed/anita/40/40' },
  { id: 'EMP-005', name: 'Vikram Singh', role: 'Warehouse Supervisor', department: 'Storage', status: 'Active', email: 'vikram.s@kalanjiyam.com', phone: '+91 98765 43214', avatar: 'https://picsum.photos/seed/vikram/40/40' },
  { id: 'EMP-006', name: 'Selvam R.', role: 'Mobile Unit Operator', department: 'Procurement', status: 'On Route', email: 'selvam.r@kalanjiyam.com', phone: '+91 98765 43215', avatar: 'https://picsum.photos/seed/selvam/40/40' },
  { id: 'EMP-007', name: 'Kavitha N.', role: 'Finance Analyst', department: 'Finance', status: 'Active', email: 'kavitha.n@kalanjiyam.com', phone: '+91 98765 43216', avatar: 'https://picsum.photos/seed/kavitha/40/40' },
];

export default function TeamView() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#1F2937]">Team Directory</h1>
        <button className="bg-[#1F4D2E] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#163821] transition-colors flex items-center gap-2 shadow-sm">
          <Plus className="w-4 h-4" />
          Add Member
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#E5E7EB]">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#6B7280]">Total Employees</p>
              <h3 className="text-2xl font-semibold text-[#1F2937]">124</h3>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#E5E7EB]">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-[#EFF6F0] text-[#1F4D2E]">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#6B7280]">Active / On Shift</p>
              <h3 className="text-2xl font-semibold text-[#1F2937]">98</h3>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#E5E7EB]">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-orange-50 text-orange-600">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#6B7280]">Off Duty / Leave</p>
              <h3 className="text-2xl font-semibold text-[#1F2937]">26</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Team Table */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm">
        <div className="p-6 border-b border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search team members..." 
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
                <th className="px-6 py-4 font-medium">Employee</th>
                <th className="px-6 py-4 font-medium">Role & Dept</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Contact</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {teamMembers.map((member) => (
                <tr key={member.id} className="border-b border-[#E5E7EB] last:border-0 hover:bg-gray-50/50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={member.avatar} alt={member.name} className="w-10 h-10 rounded-full object-cover" referrerPolicy="no-referrer" />
                      <div>
                        <div className="font-medium text-[#1F2937]">{member.name}</div>
                        <div className="text-xs text-[#6B7280]">{member.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-[#1F2937]">{member.role}</div>
                    <div className="text-xs text-[#6B7280]">{member.department}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium w-fit ${
                      member.status === 'Active' ? 'bg-green-100 text-green-700' :
                      member.status === 'On Route' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {member.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1 text-[#6B7280]">
                      <div className="flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5" />
                        <span className="text-xs">{member.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5" />
                        <span className="text-xs">{member.phone}</span>
                      </div>
                    </div>
                  </td>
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
