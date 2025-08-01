import React from 'react';
import DateRangePicker from './components/DateRangePicker';
import DebtResolutionCard from './components/DebtResolutionCard';
import HeaderTabs from './components/HeaderTabs';
import DashboardStats from './components/DashboardStats';
import AudioPlayersSection from './components/AudioPlayersSection';

function App() {
  return (
    <div className="bg-gray-50 min-h-screen p-2">
      <div className="flex flex-col space-y-4">
        {/* Top row with DateRangePicker and HeaderTabs */}
        <div className="flex gap-2">
          <DateRangePicker />
          <HeaderTabs />
        </div>
        
        {/* Bottom row with DebtResolutionCard and DashboardStats - perfectly aligned */}
        <div className="flex gap-2">
          <div className="w-[450px]">
            <DebtResolutionCard />
          </div>
          <div className="flex-1">
            <DashboardStats />
          </div>
        </div>
       
      </div>
      <div className='mb-96 '>
        <AudioPlayersSection />
        </div>
    </div>
  );
}

export default App;
