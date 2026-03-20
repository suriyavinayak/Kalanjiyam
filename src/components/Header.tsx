import React from 'react';
import { Search, Bell, Cloud, Calendar } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
}

export default function Header({ activeTab }: HeaderProps) {
  return (
    <header className="h-[72px] bg-white border-b border-[#E5E7EB] px-8 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-6">
        <h1 className="text-2xl font-semibold text-[#1F2937]">{activeTab}</h1>
        <div className="flex items-center gap-2 px-4 py-2 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg text-sm text-[#6B7280]">
          <Calendar className="w-4 h-4" />
          <span>Mar 1 – Mar 15, 2026</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1F4D2E] focus:border-transparent w-64"
          />
        </div>
        
        <button className="flex items-center gap-2 px-4 py-2 bg-[#1F4D2E] text-white rounded-lg text-sm font-medium hover:bg-[#163821] transition-colors">
          <Cloud className="w-4 h-4" />
          Refresh Data
        </button>

        <div className="relative ml-2">
          <img
            src="https://picsum.photos/seed/rajesh/32/32"
            alt="User"
            className="w-8 h-8 rounded-full object-cover border border-[#E5E7EB]"
            referrerPolicy="no-referrer"
          />
          <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
        </div>
      </div>
    </header>
  );
}
