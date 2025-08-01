import React, { useState } from 'react';

const DebtResolutionCard = () => {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-2 h-[290px]">
      {/* Header with Title and Action Buttons */}
      <div className="flex justify-between items-start mb-2">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Debt Resolution</h2>
          <p className="text-sm text-gray-500">Debt Resolution</p>
        </div>
        
        {/* Top-right action buttons */}
        <div className="flex gap-2">
          <button className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <polyline points="14,2 14,8 20,8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2"/>
              <polyline points="12,6 12,12 16,14" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Metrics */}
      <div className="space-y-2 mb-6">
        <p className="text-gray-800 font-bold">Pacing: 10000 Slides/Hr</p>
        <p className="text-gray-800 font-bold">Attached CIDs: 4,000</p>
        <p className="text-gray-800 font-bold">Available Leads: 62,673</p>
      </div>

      {/* Bottom section with toggle and action buttons */}
      <div className="flex justify-between items-center">
        {/* Toggle Switch */}
        <div className="flex items-center gap-2 mt-18">
          <button
            onClick={() => setIsActive(!isActive)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              isActive ? 'bg-green-500' : 'bg-gray-300'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                isActive ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
          <span className="text-sm text-gray-500">
            {isActive ? 'Active' : 'Inactive'}
          </span>
        </div>

        {/* Bottom-right action buttons */}
        <div className="flex gap-2 mt-18">
          <button className="w-8 h-8 border border-purple-500 rounded-lg flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M18.5 2.5C18.8978 2.10217 19.4374 1.87868 20 1.87868C20.5626 1.87868 21.1022 2.10217 21.5 2.5C21.8978 2.89782 22.1213 3.43739 22.1213 4C22.1213 4.56261 21.8978 5.10217 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button className="w-8 h-8 border border-red-500 rounded-lg flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <polyline points="3,6 5,6 21,6" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M19,6V20C19,21.1 18.1,22 17,22H7C5.9,22 5,21.1 5,20V6M8,6V4C8,3.4 8.4,3 9,3H15C15.6,3 16,3.4 16,4V6" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button className="w-8 h-8 border border-green-500 rounded-lg flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M23 4V10H17" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M20.49 15C19.2214 16.3609 17.5707 17.3441 15.7267 17.8262C13.8827 18.3083 11.9301 18.2719 10.1083 17.7214C8.28655 17.1709 6.66847 16.1295 5.44463 14.7121C4.22079 13.2947 3.43807 11.5638 3.18181 9.72368C2.92555 7.88355 3.20659 6.00869 3.99853 4.28675C4.79047 2.56482 6.06027 1.06219 7.66466 0.000365456C9.26905 -1.06146 11.1389 -1.64243 13.0738 -1.66808C15.0088 -1.69373 16.8954 -1.16349 18.5308 -0.129577C20.1663 0.904332 21.4819 2.37487 22.36 4.14L23 4Z" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DebtResolutionCard; 