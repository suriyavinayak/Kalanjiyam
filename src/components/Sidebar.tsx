import React from 'react';
import {
  LayoutDashboard,
  BrainCircuit,
  Grid,
  Truck,
  FileText,
  BarChart2,
  Car,
  Database,
  Users,
  Settings,
} from 'lucide-react';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: BrainCircuit, label: 'Predictive AI' },
  { icon: Grid, label: 'Logistics Grid' },
  { icon: Truck, label: 'Mobile Units' },
  { icon: FileText, label: 'Payment Ledger' },
  { icon: BarChart2, label: 'Reports' },
  { icon: Car, label: 'Vehicles' },
  { icon: Database, label: 'Storage' },
  { icon: Users, label: 'Team' },
  { icon: Settings, label: 'Settings' },
];

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  return (
    <aside className="w-[260px] bg-white border-r border-[#E5E7EB] flex flex-col h-full shrink-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-[#1F4D2E] rounded-lg flex items-center justify-center">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
          </svg>
        </div>
        <span className="font-semibold text-lg tracking-wide text-[#1F4D2E]">
          KALANJIYAM
        </span>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.label;
          return (
            <button
              key={item.label}
              onClick={() => setActiveTab(item.label)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-[#EFF6F0] text-[#1F4D2E]'
                  : 'text-[#6B7280] hover:bg-gray-50 hover:text-[#1F2937]'
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#E5E7EB]">
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors">
          <img
            src="https://picsum.photos/seed/rajesh/40/40"
            alt="Rajesh Kumar"
            className="w-10 h-10 rounded-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="flex-1 min-w-0 text-left">
            <p className="text-sm font-medium text-[#1F2937] truncate">
              Rajesh Kumar
            </p>
            <p className="text-xs text-[#6B7280] truncate">Administrator</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
