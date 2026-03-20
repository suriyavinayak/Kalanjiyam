import React from 'react';
import { IndianRupee, CheckCircle2, Clock, AlertCircle, Download, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const disbursementData = [
  { date: 'Mon', amount: 4.5 },
  { date: 'Tue', amount: 5.2 },
  { date: 'Wed', amount: 3.8 },
  { date: 'Thu', amount: 6.1 },
  { date: 'Fri', amount: 5.9 },
  { date: 'Sat', amount: 4.8 },
  { date: 'Sun', amount: 2.1 },
];

const transactions = [
  { id: 'TXN-001', farmer: 'Ramasamy K.', village: 'Kannanur', amount: 12500, date: '2026-03-20 14:30', status: 'Completed', method: 'Bank Transfer' },
  { id: 'TXN-002', farmer: 'Lakshmi M.', village: 'Ayyampettai', amount: 8400, date: '2026-03-20 13:15', status: 'Completed', method: 'UPI' },
  { id: 'TXN-003', farmer: 'Velu P.', village: 'Madukkur', amount: 15600, date: '2026-03-20 11:45', status: 'Pending', method: 'Bank Transfer' },
  { id: 'TXN-004', farmer: 'Saraswathi T.', village: 'Kandiyur', amount: 9200, date: '2026-03-20 10:20', status: 'Failed', method: 'UPI' },
  { id: 'TXN-005', farmer: 'Krishnan R.', village: 'Swamimalai', amount: 21000, date: '2026-03-20 09:05', status: 'Completed', method: 'Bank Transfer' },
];

export default function PaymentLedgerView() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#1F2937]">Payment Ledger</h1>
        <button className="bg-white border border-[#E5E7EB] text-[#1F2937] px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2 shadow-sm">
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#E5E7EB]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-[#6B7280] mb-2">Total Disbursed (Today)</p>
              <h3 className="text-3xl font-semibold text-[#1F2937]">₹ 4.2L</h3>
              <div className="flex items-center gap-1 mt-2 text-sm text-green-600 font-medium">
                <ArrowUpRight className="w-4 h-4" />
                <span>+8% vs yesterday</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#EFF6F0] text-[#1F4D2E]">
              <IndianRupee className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#E5E7EB]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-[#6B7280] mb-2">Pending Payments</p>
              <h3 className="text-3xl font-semibold text-[#1F2937]">₹ 85K</h3>
              <div className="flex items-center gap-1 mt-2 text-sm text-orange-600 font-medium">
                <Clock className="w-4 h-4" />
                <span>12 transactions</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-orange-50 text-orange-600">
              <Clock className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#E5E7EB]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-[#6B7280] mb-2">Failed Transactions</p>
              <h3 className="text-3xl font-semibold text-[#1F2937]">3</h3>
              <div className="flex items-center gap-1 mt-2 text-sm text-red-600 font-medium">
                <ArrowDownRight className="w-4 h-4" />
                <span>Requires attention</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-red-50 text-red-600">
              <AlertCircle className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-[#1F2937]">Weekly Disbursement Trend</h2>
              <p className="text-sm text-[#6B7280]">Total payments processed in Lakhs (₹)</p>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={disbursementData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                <Tooltip 
                  cursor={{ fill: '#F3F4F6' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value) => [`₹ ${value}L`, 'Amount']}
                />
                <Bar dataKey="amount" fill="#1F4D2E" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm flex flex-col">
          <h2 className="text-lg font-semibold text-[#1F2937] mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-4 rounded-xl border border-[#E5E7EB] hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-[#1F2937]">Approve Pending</p>
                  <p className="text-xs text-[#6B7280]">12 transactions waiting</p>
                </div>
              </div>
            </button>
            <button className="w-full flex items-center justify-between p-4 rounded-xl border border-[#E5E7EB] hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-50 text-red-600 rounded-lg">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-[#1F2937]">Review Failed</p>
                  <p className="text-xs text-[#6B7280]">3 transactions failed</p>
                </div>
              </div>
            </button>
            <button className="w-full flex items-center justify-between p-4 rounded-xl border border-[#E5E7EB] hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#EFF6F0] text-[#1F4D2E] rounded-lg">
                  <IndianRupee className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-[#1F2937]">Manual Transfer</p>
                  <p className="text-xs text-[#6B7280]">Initiate custom payment</p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-[#1F2937]">Recent Transactions</h2>
          <div className="flex gap-2">
            <select className="text-sm border border-[#E5E7EB] rounded-lg px-3 py-2 text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#1F4D2E]/20">
              <option>All Status</option>
              <option>Completed</option>
              <option>Pending</option>
              <option>Failed</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-[#6B7280] uppercase border-b border-[#E5E7EB]">
              <tr>
                <th className="px-4 py-3 font-medium">Transaction ID</th>
                <th className="px-4 py-3 font-medium">Farmer</th>
                <th className="px-4 py-3 font-medium">Amount</th>
                <th className="px-4 py-3 font-medium">Date & Time</th>
                <th className="px-4 py-3 font-medium">Method</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn) => (
                <tr key={txn.id} className="border-b border-[#E5E7EB] last:border-0 hover:bg-gray-50">
                  <td className="px-4 py-4 font-medium text-[#1F2937]">{txn.id}</td>
                  <td className="px-4 py-4">
                    <div className="font-medium text-[#1F2937]">{txn.farmer}</div>
                    <div className="text-xs text-[#6B7280]">{txn.village}</div>
                  </td>
                  <td className="px-4 py-4 font-semibold text-[#1F2937]">₹ {txn.amount.toLocaleString()}</td>
                  <td className="px-4 py-4 text-[#6B7280]">{txn.date}</td>
                  <td className="px-4 py-4 text-[#6B7280]">{txn.method}</td>
                  <td className="px-4 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 w-fit ${
                      txn.status === 'Completed' ? 'bg-green-100 text-green-700' :
                      txn.status === 'Pending' ? 'bg-orange-100 text-orange-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {txn.status === 'Completed' && <CheckCircle2 className="w-3 h-3" />}
                      {txn.status === 'Pending' && <Clock className="w-3 h-3" />}
                      {txn.status === 'Failed' && <AlertCircle className="w-3 h-3" />}
                      {txn.status}
                    </span>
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
