import React from 'react';

const pendingVillages = [
  { name: 'Kumbakonam', amount: '₹2,34,500 pending' },
  { name: 'Aduthurai', amount: '₹1,87,200 pending' },
  { name: 'Needamangalam', amount: '₹1,45,800 pending' },
];

export default function PaymentStatus() {
  return (
    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-[#1F2937] mb-6">Payment Status</h2>

      <div className="space-y-6">
        <div>
          <div className="flex justify-between text-sm font-medium mb-2">
            <span className="text-[#6B7280]">24-hour payments</span>
            <span className="text-[#1F4D2E]">92%</span>
          </div>
          <div className="h-2.5 bg-[#E5E7EB] rounded-full overflow-hidden">
            <div className="h-full bg-[#1F4D2E] rounded-full" style={{ width: '92%' }}></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm font-medium mb-2">
            <span className="text-[#6B7280]">Pending (bank issues)</span>
            <span className="text-red-600">8%</span>
          </div>
          <div className="h-2.5 bg-[#E5E7EB] rounded-full overflow-hidden">
            <div className="h-full bg-red-500 rounded-full" style={{ width: '8%' }}></div>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-sm font-medium text-[#6B7280] mb-4">Top Pending Villages</h3>
        <div className="space-y-4">
          {pendingVillages.map((village, index) => (
            <div key={index} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-[#1F2937]">{village.name}</p>
                <p className="text-xs text-[#6B7280] mt-0.5">{village.amount}</p>
              </div>
              <button className="text-xs font-medium text-[#1F4D2E] hover:underline">
                Resolve
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
