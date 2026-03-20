import React from 'react';

const deliveries = [
  { id: 1, village: 'Mannargudi', paddy: 145, truck: 'TN-31-AB-1234', eta: '2h 30m', status: 'Assign Now' },
  { id: 2, village: 'Thiruvarur', paddy: 98, truck: 'TN-31-CD-5678', eta: '1h 45m', status: 'On Track' },
  { id: 3, village: 'Vedaranyam', paddy: 234, truck: 'Unassigned', eta: 'Urgent', status: 'Assign Now' },
  { id: 4, village: 'Papanasam', paddy: 167, truck: 'TN-31-EF-9012', eta: '3h 15m', status: 'On Track' },
  { id: 5, village: 'Pattukkottai', paddy: 189, truck: 'TN-31-GH-3456', eta: '2h 00m', status: 'On Track' },
];

export default function PendingDeliveries() {
  return (
    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-[#1F2937]">Pending Deliveries</h2>
        <button className="text-sm font-medium text-[#1F4D2E] hover:underline">View All</button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-[#6B7280] uppercase border-b border-[#E5E7EB]">
            <tr>
              <th className="px-4 py-3 font-medium">Village</th>
              <th className="px-4 py-3 font-medium text-center">Paddy (MT)</th>
              <th className="px-4 py-3 font-medium text-center">Assigned Truck</th>
              <th className="px-4 py-3 font-medium text-center">ETA</th>
              <th className="px-4 py-3 font-medium text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {deliveries.map((delivery) => (
              <tr key={delivery.id} className="border-b border-[#E5E7EB] last:border-0 hover:bg-gray-50 transition-colors">
                <td className="px-4 py-4 font-medium text-[#1F2937]">{delivery.village}</td>
                <td className="px-4 py-4 text-center text-[#1F2937]">{delivery.paddy}</td>
                <td className="px-4 py-4 text-center text-[#6B7280]">{delivery.truck}</td>
                <td className={`px-4 py-4 text-center ${delivery.eta === 'Urgent' ? 'text-red-600 font-medium' : 'text-[#6B7280]'}`}>
                  {delivery.eta}
                </td>
                <td className="px-4 py-4 text-center">
                  {delivery.status === 'Assign Now' ? (
                    <button className="px-3 py-1.5 bg-[#F59E0B] text-white text-xs font-medium rounded-md hover:bg-[#D97706] transition-colors">
                      Assign Now
                    </button>
                  ) : (
                    <span className="px-3 py-1.5 bg-[#EFF6F0] text-[#1F4D2E] text-xs font-medium rounded-md border border-[#D1E7D6]">
                      On Track
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
