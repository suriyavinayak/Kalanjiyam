import React from 'react';
import { User, Bell, Shield, Sliders, Save, Globe, Lock, Smartphone, Clock } from 'lucide-react';

export default function SettingsView() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#1F2937]">Settings</h1>
        <button className="bg-[#1F4D2E] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#163821] transition-colors flex items-center gap-2 shadow-sm">
          <Save className="w-4 h-4" />
          Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Navigation Sidebar */}
        <div className="col-span-1 space-y-1">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium bg-[#EFF6F0] text-[#1F4D2E] transition-colors">
            <User className="w-5 h-5" />
            Profile Settings
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-[#6B7280] hover:bg-gray-50 hover:text-[#1F2937] transition-colors">
            <Bell className="w-5 h-5" />
            Notifications
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-[#6B7280] hover:bg-gray-50 hover:text-[#1F2937] transition-colors">
            <Shield className="w-5 h-5" />
            Security & Privacy
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-[#6B7280] hover:bg-gray-50 hover:text-[#1F2937] transition-colors">
            <Sliders className="w-5 h-5" />
            System Preferences
          </button>
        </div>

        {/* Content Area */}
        <div className="col-span-1 md:col-span-2 space-y-6">
          {/* Profile Section */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
            <div className="p-6 border-b border-[#E5E7EB]">
              <h2 className="text-lg font-semibold text-[#1F2937]">Profile Information</h2>
              <p className="text-sm text-[#6B7280] mt-1">Update your account details and public profile.</p>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-center gap-6">
                <img src="https://picsum.photos/seed/rajesh/80/80" alt="Profile" className="w-20 h-20 rounded-full object-cover border border-[#E5E7EB]" referrerPolicy="no-referrer" />
                <div>
                  <button className="bg-white border border-[#E5E7EB] text-[#1F2937] px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors shadow-sm">
                    Change Avatar
                  </button>
                  <p className="text-xs text-[#6B7280] mt-2">JPG, GIF or PNG. Max size of 800K</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#1F2937]">First Name</label>
                  <input type="text" defaultValue="Rajesh" className="w-full px-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F4D2E]/20 text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#1F2937]">Last Name</label>
                  <input type="text" defaultValue="Kumar" className="w-full px-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F4D2E]/20 text-sm" />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <label className="text-sm font-medium text-[#1F2937]">Email Address</label>
                  <input type="email" defaultValue="rajesh.k@kalanjiyam.com" className="w-full px-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F4D2E]/20 text-sm" />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <label className="text-sm font-medium text-[#1F2937]">Role / Title</label>
                  <input type="text" defaultValue="Administrator" disabled className="w-full px-4 py-2 border border-[#E5E7EB] rounded-lg bg-gray-50 text-gray-500 text-sm cursor-not-allowed" />
                </div>
              </div>
            </div>
          </div>

          {/* Regional Settings */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
            <div className="p-6 border-b border-[#E5E7EB]">
              <h2 className="text-lg font-semibold text-[#1F2937]">Regional Settings</h2>
              <p className="text-sm text-[#6B7280] mt-1">Set your language and timezone preferences.</p>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#1F2937] flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#6B7280]" /> Language
                  </label>
                  <select className="w-full px-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F4D2E]/20 text-sm">
                    <option>English (UK)</option>
                    <option>English (US)</option>
                    <option>Tamil</option>
                    <option>Hindi</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#1F2937] flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#6B7280]" /> Timezone
                  </label>
                  <select className="w-full px-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F4D2E]/20 text-sm">
                    <option>(GMT+05:30) Chennai, Kolkata, Mumbai, New Delhi</option>
                    <option>(GMT+00:00) London</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Security Summary */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
            <div className="p-6 border-b border-[#E5E7EB]">
              <h2 className="text-lg font-semibold text-[#1F2937]">Security</h2>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-[#E5E7EB] last:border-0">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gray-100 rounded-lg text-[#6B7280]">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#1F2937]">Password</p>
                    <p className="text-xs text-[#6B7280]">Last changed 3 months ago</p>
                  </div>
                </div>
                <button className="text-sm font-medium text-[#1F4D2E] hover:underline">Update</button>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-[#E5E7EB] last:border-0">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#EFF6F0] text-[#1F4D2E] rounded-lg">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#1F2937]">Two-Factor Authentication</p>
                    <p className="text-xs text-green-600 font-medium">Enabled</p>
                  </div>
                </div>
                <button className="text-sm font-medium text-[#1F4D2E] hover:underline">Manage</button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
