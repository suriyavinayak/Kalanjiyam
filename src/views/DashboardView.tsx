import React from 'react';
import KPICards from '../components/KPICards';
import SurgeForecast from '../components/SurgeForecast';
import LogisticsUtilization from '../components/LogisticsUtilization';
import PendingDeliveries from '../components/PendingDeliveries';
import AlertsPanel from '../components/AlertsPanel';
import LogisticsCost from '../components/LogisticsCost';
import PaymentStatus from '../components/PaymentStatus';
import TopMobileUnits from '../components/TopMobileUnits';

export default function DashboardView() {
  return (
    <>
      <KPICards />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <SurgeForecast />
          <LogisticsUtilization />
          <PendingDeliveries />
        </div>
        <div className="space-y-6">
          <AlertsPanel />
          <LogisticsCost />
          <PaymentStatus />
          <TopMobileUnits />
        </div>
      </div>
    </>
  );
}
