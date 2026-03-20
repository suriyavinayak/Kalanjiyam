import React from 'react';
import { FileText, Download, Calendar, Filter, PieChart, TrendingUp, FileSpreadsheet, ChevronRight } from 'lucide-react';
import { ComposedChart, Line, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';

const monthlyData = [
  { month: 'Oct', procured: 4200, target: 4000 },
  { month: 'Nov', procured: 4800, target: 4500 },
  { month: 'Dec', procured: 5100, target: 5000 },
  { month: 'Jan', procured: 4900, target: 5200 },
  { month: 'Feb', procured: 5600, target: 5500 },
  { month: 'Mar', procured: 6100, target: 5800 },
];

const reportTypes = [
  { title: 'Procurement Summary', desc: 'Daily, weekly, and monthly volume analysis', icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50' },
  { title: 'Financial Audit', desc: 'Detailed ledger of all farmer payouts', icon: FileText, color: 'text-green-600', bg: 'bg-green-50' },
  { title: 'Logistics Efficiency', desc: 'Fleet utilization and transit times', icon: PieChart, color: 'text-orange-600', bg: 'bg-orange-50' },
  { title: 'Farmer Demographics', desc: 'Active farmers and regional distribution', icon: FileSpreadsheet, color: 'text-purple-600', bg: 'bg-purple-50' },
];

const recentExports = [
  { name: 'Q1_Financial_Audit.xlsx', date: 'Today, 10:45 AM', size: '2.4 MB' },
  { name: 'March_Procurement_Summary.pdf', date: 'Yesterday, 04:20 PM', size: '1.1 MB' },
  { name: 'Fleet_Utilization_Feb.csv', date: 'Mar 18, 09:15 AM', size: '845 KB' },
];

export default function ReportsView() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#1F2937]">Reports & Analytics</h1>
        <div className="flex gap-3">
          <button className="bg-white border border-[#E5E7EB] text-[#1F2937] px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2 shadow-sm">
            <Calendar className="w-4 h-4" />
            Last 30 Days
          </button>
          <button className="bg-[#1F4D2E] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#163821] transition-colors flex items-center gap-2 shadow-sm">
            <FileText className="w-4 h-4" />
            Generate Report
          </button>
        </div>
      </div>

      {/* Report Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {reportTypes.map((report, index) => {
          const Icon = report.icon;
          return (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-[#E5E7EB] hover:border-[#1F4D2E]/30 transition-colors cursor-pointer group">
              <div className={`w-12 h-12 rounded-xl ${report.bg} ${report.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-base font-semibold text-[#1F2937] mb-1">{report.title}</h3>
              <p className="text-sm text-[#6B7280]">{report.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-[#1F2937]">Procurement vs Target (6 Months)</h2>
              <p className="text-sm text-[#6B7280]">Monthly analysis of collected volume against set targets</p>
            </div>
            <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors border border-[#E5E7EB]">
              <Filter className="w-4 h-4 text-[#6B7280]" />
            </button>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '20px' }} />
                <Bar dataKey="procured" name="Procured (MT)" fill="#1F4D2E" radius={[4, 4, 0, 0]} barSize={32} />
                <Line type="monotone" dataKey="target" name="Target (MT)" stroke="#F59E0B" strokeWidth={3} dot={{ r: 4, fill: '#F59E0B', strokeWidth: 2, stroke: '#fff' }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Exports */}
        <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm flex flex-col">
          <h2 className="text-lg font-semibold text-[#1F2937] mb-4">Recent Exports</h2>
          <div className="space-y-3 flex-1">
            {recentExports.map((file, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-[#E5E7EB] hover:bg-gray-50 transition-colors group cursor-pointer">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="p-2 bg-gray-100 text-gray-600 rounded-lg shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#1F2937] truncate">{file.name}</p>
                    <div className="flex items-center gap-2 text-xs text-[#6B7280] mt-0.5">
                      <span>{file.date}</span>
                      <span>•</span>
                      <span>{file.size}</span>
                    </div>
                  </div>
                </div>
                <button className="p-2 text-[#6B7280] hover:text-[#1F4D2E] hover:bg-[#EFF6F0] rounded-lg transition-colors opacity-0 group-hover:opacity-100 shrink-0">
                  <Download className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-2 text-sm font-medium text-[#1F4D2E] hover:underline flex items-center justify-center gap-1">
            View All Files <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
