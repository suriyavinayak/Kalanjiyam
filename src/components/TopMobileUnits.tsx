import React from 'react';
import { Trophy } from 'lucide-react';

const units = [
  { id: 'MV-001', mt: '342 MT', farmers: '156 farmers', rank: 1, color: 'text-yellow-500', bg: 'bg-yellow-50', border: 'border-yellow-200' },
  { id: 'MV-003', mt: '298 MT', farmers: '134 farmers', rank: 2, color: 'text-gray-400', bg: 'bg-gray-50', border: 'border-gray-200' },
  { id: 'MV-007', mt: '276 MT', farmers: '128 farmers', rank: 3, color: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-200' },
];

export default function TopMobileUnits() {
  return (
    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-[#1F2937] mb-6">Top Performing Mobile Units</h2>

      <div className="space-y-4">
        {units.map((unit) => (
          <div
            key={unit.id}
            className={`flex items-center gap-4 p-4 rounded-xl border ${unit.border} ${unit.bg} hover:scale-[1.02] transition-transform`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-white shadow-sm ${unit.color}`}>
              <Trophy className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-[#1F2937]">{unit.id}</h3>
              <div className="flex items-center gap-2 mt-1 text-xs text-[#6B7280]">
                <span className="font-medium text-[#1F2937]">{unit.mt}</span>
                <span>•</span>
                <span>{unit.farmers}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
