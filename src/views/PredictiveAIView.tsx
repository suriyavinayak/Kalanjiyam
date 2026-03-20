import React from 'react';
import { BrainCircuit, Target, TrendingUp, AlertTriangle, Zap, MapPin, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine } from 'recharts';

const forecastData = [
  { date: 'Mar 15', actual: 3200, predicted: 3150 },
  { date: 'Mar 16', actual: 3400, predicted: 3500 },
  { date: 'Mar 17', actual: 3800, predicted: 3750 },
  { date: 'Mar 18', actual: 4100, predicted: 4200 },
  { date: 'Mar 19', actual: 4500, predicted: 4600 },
  { date: 'Mar 20', actual: 5100, predicted: 5200 },
  { date: 'Mar 21', predicted: 5800 },
  { date: 'Mar 22', predicted: 6500 },
  { date: 'Mar 23', predicted: 6100 },
  { date: 'Mar 24', predicted: 5400 },
];

const featureData = [
  { name: 'NDVI (Crop Health)', impact: 85 },
  { name: 'Historical Volume', impact: 72 },
  { name: 'Rainfall Forecast', impact: 64 },
  { name: 'Market Price Delta', impact: 45 },
  { name: 'Temperature', impact: 28 },
];

const regionalRisk = [
  { region: 'Thanjavur', expected: '14,500 MT', trend: '+24%', status: 'Critical Surge', confidence: '92%' },
  { region: 'Tiruvarur', expected: '11,200 MT', trend: '+18%', status: 'High Risk', confidence: '88%' },
  { region: 'Nagapattinam', expected: '8,400 MT', trend: '+5%', status: 'Stable', confidence: '85%' },
  { region: 'Mayiladuthurai', expected: '6,100 MT', trend: '-2%', status: 'Stable', confidence: '90%' },
];

export default function PredictiveAIView() {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#E5E7EB]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-[#6B7280] mb-2">Model Accuracy</p>
              <h3 className="text-3xl font-semibold text-[#1F2937]">94.2%</h3>
              <div className="flex items-center gap-1 mt-2 text-sm text-green-600 font-medium">
                <ArrowUpRight className="w-4 h-4" />
                <span>+1.2% from last week</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#EFF6F0] text-[#1F4D2E]">
              <Target className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#E5E7EB]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-[#6B7280] mb-2">10-Day Forecast Vol.</p>
              <h3 className="text-3xl font-semibold text-[#1F2937]">45,200 <span className="text-lg text-[#6B7280] font-medium">MT</span></h3>
              <div className="flex items-center gap-1 mt-2 text-sm text-orange-600 font-medium">
                <TrendingUp className="w-4 h-4" />
                <span>Peak expected Mar 22</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-orange-50 text-orange-600">
              <BrainCircuit className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#E5E7EB]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-[#6B7280] mb-2">Surge Risk Centers</p>
              <h3 className="text-3xl font-semibold text-[#1F2937]">3</h3>
              <div className="flex items-center gap-1 mt-2 text-sm text-red-600 font-medium">
                <AlertTriangle className="w-4 h-4" />
                <span>Action required</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-red-50 text-red-600">
              <Zap className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Forecast Chart & AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-[#1F2937]">Volume Forecast (Actual vs Predicted)</h2>
              <p className="text-sm text-[#6B7280]">10-day forward projection based on current NDVI and weather</p>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#1F4D2E]"></span>
                <span className="text-[#6B7280]">Actual</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#F59E0B]"></span>
                <span className="text-[#6B7280]">Predicted</span>
              </div>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={forecastData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value) => [`${value} MT`, '']}
                />
                <ReferenceLine x="Mar 20" stroke="#9CA3AF" strokeDasharray="3 3" label={{ position: 'top', value: 'Today', fill: '#6B7280', fontSize: 12 }} />
                <Line type="monotone" dataKey="actual" stroke="#1F4D2E" strokeWidth={3} dot={{ r: 4, fill: '#1F4D2E', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="predicted" stroke="#F59E0B" strokeWidth={3} strokeDasharray="5 5" dot={{ r: 4, fill: '#F59E0B', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm flex flex-col">
          <h2 className="text-lg font-semibold text-[#1F2937] mb-4">AI Insights</h2>
          <div className="space-y-4 flex-1 overflow-y-auto">
            <div className="p-4 rounded-xl bg-red-50 border border-red-100">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-red-900">Surge Imminent</h4>
                  <p className="text-sm text-red-700 mt-1">Thanjavur cluster showing 24% week-over-week growth in NDVI. Expect 14,500 MT by Mar 22.</p>
                  <button className="mt-2 text-xs font-medium text-red-700 hover:text-red-800 underline">Deploy Mobile Units</button>
                </div>
              </div>
            </div>
            
            <div className="p-4 rounded-xl bg-blue-50 border border-blue-100">
              <div className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-blue-900">Weather Impact</h4>
                  <p className="text-sm text-blue-700 mt-1">Light showers forecasted in Tiruvarur may delay harvest by 24-48 hours. Predictions adjusted.</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#EFF6F0] border border-[#D1E7D6]">
              <div className="flex items-start gap-3">
                <BrainCircuit className="w-5 h-5 text-[#1F4D2E] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-[#1F4D2E]">Model Retrained</h4>
                  <p className="text-sm text-[#2E6B3E] mt-1">TFT model successfully retrained with latest MSP data. Accuracy improved by 1.2%.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Regional Risk & Feature Importance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[#1F2937]">Regional Surge Risk</h2>
            <button className="text-sm font-medium text-[#1F4D2E] hover:underline">View Map</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-[#6B7280] uppercase border-b border-[#E5E7EB]">
                <tr>
                  <th className="px-4 py-3 font-medium">Region</th>
                  <th className="px-4 py-3 font-medium text-right">Expected Vol</th>
                  <th className="px-4 py-3 font-medium text-center">Status</th>
                  <th className="px-4 py-3 font-medium text-right">Confidence</th>
                </tr>
              </thead>
              <tbody>
                {regionalRisk.map((row, idx) => (
                  <tr key={idx} className="border-b border-[#E5E7EB] last:border-0 hover:bg-gray-50">
                    <td className="px-4 py-4 font-medium text-[#1F2937] flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#6B7280]" />
                      {row.region}
                    </td>
                    <td className="px-4 py-4 text-right">
                      <div className="font-medium text-[#1F2937]">{row.expected}</div>
                      <div className={`text-xs ${row.trend.startsWith('+') ? 'text-red-500' : 'text-green-500'}`}>{row.trend}</div>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        row.status === 'Critical Surge' ? 'bg-red-100 text-red-700' :
                        row.status === 'High Risk' ? 'bg-orange-100 text-orange-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right text-[#6B7280]">{row.confidence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-[#1F2937] mb-2">Model Feature Importance</h2>
          <p className="text-sm text-[#6B7280] mb-6">Key drivers influencing the current 10-day forecast</p>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={featureData} layout="vertical" margin={{ top: 0, right: 20, left: 40, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#1F2937', fontWeight: 500 }} width={120} />
                <Tooltip 
                  cursor={{ fill: '#F3F4F6' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value) => [`${value}% Impact`, '']}
                />
                <Bar dataKey="impact" fill="#1F4D2E" radius={[0, 4, 4, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
