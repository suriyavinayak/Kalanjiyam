/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './views/DashboardView';
import PredictiveAIView from './views/PredictiveAIView';
import LogisticsGridView from './views/LogisticsGridView';
import MobileUnitsView from './views/MobileUnitsView';
import PaymentLedgerView from './views/PaymentLedgerView';
import ReportsView from './views/ReportsView';
import VehiclesView from './views/VehiclesView';
import StorageView from './views/StorageView';
import TeamView from './views/TeamView';
import SettingsView from './views/SettingsView';
import { Plus } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('Dashboard');

  return (
    <div className="flex h-screen bg-[#F9FAFB] font-sans text-[#1F2937] overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header activeTab={activeTab} />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {activeTab === 'Dashboard' && <DashboardView />}
            {activeTab === 'Predictive AI' && <PredictiveAIView />}
            {activeTab === 'Logistics Grid' && <LogisticsGridView />}
            {activeTab === 'Mobile Units' && <MobileUnitsView />}
            {activeTab === 'Payment Ledger' && <PaymentLedgerView />}
            {activeTab === 'Reports' && <ReportsView />}
            {activeTab === 'Vehicles' && <VehiclesView />}
            {activeTab === 'Storage' && <StorageView />}
            {activeTab === 'Team' && <TeamView />}
            {activeTab === 'Settings' && <SettingsView />}
          </div>
        </main>
      </div>
      <button className="fixed bottom-8 right-8 w-14 h-14 bg-[#1F4D2E] text-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#163821] transition-colors z-50">
        <Plus className="w-6 h-6" />
      </button>
    </div>
  );
}
