import React from 'react';
import { Building2, Truck, Users, ArrowUp } from 'lucide-react';

const kpis = [
  {
    title: 'Active Procurement Centres',
    value: '34',
    trend: '+3 from yesterday',
    icon: Building2,
    highlight: true,
  },
  {
    title: 'Trucks En Route',
    value: '128',
    icon: Truck,
  },
  {
    title: 'Farmers Served (Today)',
    value: '2,347',
    icon: Users,
  },
];

export default function KPICards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {kpis.map((kpi, index) => {
        const Icon = kpi.icon;
        return (
          <div
            key={index}
            className={`bg-white rounded-xl p-6 shadow-sm border ${
              kpi.highlight ? 'border-[#1F4D2E]' : 'border-[#E5E7EB]'
            } hover:scale-[1.02] hover:shadow-md transition-all duration-200`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-[#6B7280] mb-2">
                  {kpi.title}
                </p>
                <h3 className="text-3xl font-semibold text-[#1F2937]">
                  {kpi.value}
                </h3>
                {kpi.trend && (
                  <div className="flex items-center gap-1 mt-2 text-sm text-green-600 font-medium">
                    <ArrowUp className="w-4 h-4" />
                    <span>{kpi.trend}</span>
                  </div>
                )}
              </div>
              <div
                className={`p-3 rounded-xl ${
                  kpi.highlight ? 'bg-[#EFF6F0] text-[#1F4D2E]' : 'bg-gray-50 text-[#6B7280]'
                }`}
              >
                <Icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
