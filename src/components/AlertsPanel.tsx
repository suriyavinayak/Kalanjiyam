import React from 'react';
import { AlertTriangle, Truck, CheckCircle, X } from 'lucide-react';

const alerts = [
  {
    id: 1,
    type: 'warning',
    title: 'Moisture Warning',
    message: 'High moisture detected in Thanjavur warehouse',
    time: '2 mins ago',
    icon: AlertTriangle,
    bg: 'bg-red-50',
    border: 'border-red-200',
    text: 'text-red-800',
    iconColor: 'text-red-600',
  },
  {
    id: 2,
    type: 'alert',
    title: 'Truck Shortage',
    message: 'Only 3 trucks available in Mayiladuthurai',
    time: '15 mins ago',
    icon: Truck,
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    text: 'text-orange-800',
    iconColor: 'text-orange-600',
  },
  {
    id: 3,
    type: 'success',
    title: 'Payment Completed',
    message: '₹5.6L disbursed to 234 farmers in Kumbakonam',
    time: '1 hour ago',
    icon: CheckCircle,
    bg: 'bg-green-50',
    border: 'border-green-200',
    text: 'text-green-800',
    iconColor: 'text-green-600',
  },
];

export default function AlertsPanel() {
  return (
    <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b border-[#E5E7EB]">
        <h2 className="text-sm font-semibold text-[#1F2937]">Real-time Alerts</h2>
        <button className="text-[#6B7280] hover:text-[#1F2937]">
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="p-4 space-y-3">
        {alerts.map((alert) => {
          const Icon = alert.icon;
          return (
            <div
              key={alert.id}
              className={`p-3 rounded-lg border ${alert.bg} ${alert.border} flex items-start gap-3`}
            >
              <div className={`mt-0.5 ${alert.iconColor}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <h4 className={`text-sm font-medium ${alert.text}`}>{alert.title}</h4>
                <p className={`text-xs mt-1 ${alert.iconColor} opacity-90`}>{alert.message}</p>
                <p className={`text-[10px] mt-2 font-medium ${alert.iconColor} opacity-70`}>{alert.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
