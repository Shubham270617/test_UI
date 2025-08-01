import React, { useState } from 'react';
import ChartsSection from './ChartsSection';

const AudioPlayersSection = () => {

    const [isLive, setIsLive] = useState(false);

  return (
    <div className="space-y-2 w-full mt-2">
      {/* Audio Players and Live Stats Row */}
      <div className="flex gap-2">
        {/* Left Side - Two Audio Players */}
        <div className="flex gap-2">
          {/* Left Card - Voicemail Audio - Increased Width */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 w-[500px]">
            <div className="text-gray-500 text-sm mb-3">Voicemail Audio | Debt Resolution RVM</div>
            
            {/* Audio Player Controls */}
            <div className="flex items-center gap-3 mb-3">
              <button className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <polygon points="5,3 19,12 5,21" fill="white"/>
                </svg>
              </button>
              
              <div className="flex-1 bg-gray-200 rounded-full h-2 relative">
                <div className="bg-white rounded-full h-2 w-1/3 absolute"></div>
              </div>
              
              <span className="text-gray-500 text-sm">00:28</span>
              
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L12 6" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 18L12 22" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M4.93 4.93L7.76 7.76" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16.24 16.24L19.07 19.07" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12L6 12" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M18 12L22 12" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M4.93 19.07L7.76 16.24" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16.24 7.76L19.07 4.93" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              
              <div className="w-16 bg-purple-500 rounded-full h-2 relative">
                <div className="bg-white rounded-full h-2 w-3/4 absolute"></div>
              </div>
              
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="3" stroke="#6B7280" strokeWidth="2"/>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" stroke="#6B7280" strokeWidth="2"/>
              </svg>
            </div>
            
            <div className="text-gray-500 text-sm">Callback TFN on Audio: +1 833 515-7017</div>
          </div>

          {/* Right Card - CID Callback IVR Audio - Same Width as Left */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 w-[500px]">
            <div className="text-gray-500 text-sm mb-3">CID Callback IVR Audio | Acct Resolution IVR</div>
            
            {/* Audio Player Controls */}
            <div className="flex items-center gap-3 mb-3">
              <button className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <polygon points="5,3 19,12 5,21" fill="white"/>
                </svg>
              </button>
              
              <div className="flex-1 bg-gray-200 rounded-full h-2 relative">
                <div className="bg-white rounded-full h-2 w-1/3 absolute"></div>
              </div>
              
              <span className="text-gray-500 text-sm">00:26</span>
              
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L12 6" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 18L12 22" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M4.93 4.93L7.76 7.76" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16.24 16.24L19.07 19.07" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12L6 12" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M18 12L22 12" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M4.93 19.07L7.76 16.24" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16.24 7.76L19.07 4.93" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              
              <div className="w-16 bg-purple-500 rounded-full h-2 relative">
                <div className="bg-white rounded-full h-2 w-3/4 absolute"></div>
              </div>
              
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="3" stroke="#6B7280" strokeWidth="2"/>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" stroke="#6B7280" strokeWidth="2"/>
              </svg>
            </div>
            
            <div className="text-gray-500 text-sm mb-3">All Callbacks Transferred to: +1 949 868 4045</div>
            
            <button className="bg-green-500 text-white px-3 py-1 rounded-lg text-sm flex items-center gap-1 ml-80">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" fill="white"/>
              </svg>
              Ring Tree Active
            </button>
          </div>
        </div>

        {/* Right Side - Live Stats - Full Width to Touch Right Edge */}
        <div className="flex gap-4 flex-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex-1 text-center">
            <div className="text-4xl font-bold text-gray-800 mb-2">0</div>
            <div className="text-gray-500">Live Inbounds</div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex-1 text-center">
            <div className="text-4xl font-bold text-gray-800 mb-2">0</div>
            <div className="text-gray-500">Calls in IVR</div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex-1 text-center">
            <div className="text-4xl font-bold text-gray-800 mb-2">0</div>
            <div className="text-gray-500">Live Routing</div>
          </div>
        </div>
      </div>

      {/* Bottom Buttons Section */}
      <div className="flex justify-center gap-4 mt-4">
        {/* Left Button - Live Inbound Calls */}
        <button 
          onClick={() => setIsLive(true)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
            isLive 
              ? 'bg-purple-100 text-purple-700' 
              : 'text-gray-700 hover:text-gray-900'
          }`}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d={isLive ? "M18 15L12 9L6 15" : "M6 9L12 15L18 9"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>Live Inbound Calls</span>
        </button>

        {/* Right Button - Past 10 Days Performance */}
        <button 
          onClick={() => setIsLive(false)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
            !isLive 
              ? 'bg-purple-100 text-purple-700' 
              : 'text-gray-700 hover:text-gray-900'
          }`}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d={!isLive ? "M18 15L12 9L6 15" : "M6 9L12 15L18 9"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>Past 10 Days Performance</span>
        </button>
      </div>

      {/* Charts Section - Conditional Rendering with Smooth Transition */}
      <div className={`transition-all duration-500 ease-in-out overflow-hidden ${
        !isLive ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <ChartsSection />
      </div>
    </div>
  );
};

export default AudioPlayersSection;
