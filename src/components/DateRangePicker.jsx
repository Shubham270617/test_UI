import React, { useState } from 'react';

const DateRangePicker = () => {
  const [dateRange, setDateRange] = useState('2025-07-21 to 2025-07-26');

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 flex items-center gap-3 max-w-md">
      {/* Calendar Icon */}
      <div className="text-purple-600">
        <svg 
          width="20" 
          height="20" 
          viewBox="0 0 24 24" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            d="M8 2V6M16 2V6M3 10H21M5 4H19C20.1046 4 21 4.89543 21 6V20C21 21.1046 20.1046 22 19 22H5C3.89543 22 3 21.1046 3 20V6C3 4.89543 3.89543 4 5 4Z" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Date Range Text */}
      <span className="text-gray-700 font-medium flex">Date Range</span>

      {/* Input Field */}
      <div className="flex-1">
        <input
          type="text"
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
          className="w-[300px] px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          placeholder="Select date range"
        />
      </div>
    </div>
  );
};

export default DateRangePicker; 