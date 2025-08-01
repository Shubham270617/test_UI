import React from 'react';

const HeaderTabs = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm border-b border-gray-200 p-4 flex justify-between items-center w-[1450px] min-w-[400px]">
      {/* Left side - Tabs */}
      <div className="flex gap-2">
        <button className="px-4 py-2 bg-purple-100 text-gray-800 rounded-lg font-medium">
          Data Lists
        </button>
        <button className="px-4 py-2 bg-green-100 text-gray-800 rounded-lg font-medium">
          Inbound Logs
        </button>
        <button className="px-4 py-2 bg-blue-100 text-gray-800 rounded-lg font-medium">
          Drilldowns
        </button>
      </div>

      {/* Right side - Status Button */}
      <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg ml-auto">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="6" y="4" width="4" height="16" fill="#374151"/>
          <rect x="14" y="4" width="4" height="16" fill="#374151"/>
        </svg>
        <span className="text-gray-800 text-sm">Paused: Low Wallet Balance</span>
      </div>
    </div>
  );
};

export default HeaderTabs; 