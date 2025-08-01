import React, { useState, useEffect } from 'react';

const ChartsSection = () => {
  const [chartData, setChartData] = useState({
    rvmData: [
      { date: '20/7', attempted: 24000, sent: 0 },
      { date: '21/7', attempted: 24000, sent: 0 },
      { date: '22/7', attempted: 24000, sent: 0 },
      { date: '23/7', attempted: 24000, sent: 0 },
      { date: '24/7', attempted: 24000, sent: 0 },
      { date: '25/7', attempted: 24000, sent: 9000 },
      { date: '26/7', attempted: 3000, sent: 500 },
      { date: '27/7', attempted: 24000, sent: 0 },
      { date: '28/7', attempted: 4000, sent: 1500 },
      { date: '29/7', attempted: 24000, sent: 0 }
    ],
    inboundsData: [
      { date: '20/7', inbounds: 50, routed: 10 },
      { date: '21/7', inbounds: 100, routed: 20 },
      { date: '22/7', inbounds: 200, routed: 40 },
      { date: '23/7', inbounds: 300, routed: 60 },
      { date: '24/7', inbounds: 400, routed: 80 },
      { date: '25/7', inbounds: 1100, routed: 150 },
      { date: '26/7', inbounds: 200, routed: 30 },
      { date: '27/7', inbounds: 150, routed: 25 },
      { date: '28/7', inbounds: 500, routed: 70 },
      { date: '29/7', inbounds: 50, routed: 10 }
    ]
  });

  const [currentTime, setCurrentTime] = useState(new Date());

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Simulate real-time data updates
  useEffect(() => {
    const dataTimer = setInterval(() => {
      setChartData(prevData => ({
        rvmData: prevData.rvmData.map(item => ({
          ...item,
          attempted: item.attempted + Math.floor(Math.random() * 10),
          sent: item.sent + Math.floor(Math.random() * 5)
        })),
        inboundsData: prevData.inboundsData.map(item => ({
          ...item,
          inbounds: item.inbounds + Math.floor(Math.random() * 3),
          routed: item.routed + Math.floor(Math.random() * 2)
        }))
      }));
    }, 3000); // Update every 3 seconds

    return () => clearInterval(dataTimer);
  }, []);

  const maxRVM = Math.max(...chartData.rvmData.map(d => d.attempted));
  const maxInbounds = Math.max(...chartData.inboundsData.map(d => d.inbounds + d.routed));

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mt-4">
      {/* Real-time indicator */}
      <div className="flex items-center gap-2 mb-4 text-sm">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        <span className="text-green-600 font-medium">Live Data</span>
        <span className="text-gray-500">•</span>
        <span className="text-gray-600">
          Last updated: {currentTime.toLocaleTimeString()}
        </span>
      </div>

      <div className="flex gap-6">
        {/* Left Chart - RVM Attempted vs Sent */}
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">RVM Attempted vs Sent</h3>
          
          {/* Chart Container */}
          <div className="relative h-64 bg-gray-50 rounded-lg p-4">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-500">
              <span>{Math.round(maxRVM * 1.2).toLocaleString()}</span>
              <span>{Math.round(maxRVM * 0.9).toLocaleString()}</span>
              <span>{Math.round(maxRVM * 0.6).toLocaleString()}</span>
              <span>{Math.round(maxRVM * 0.3).toLocaleString()}</span>
              <span>0</span>
            </div>
            
            {/* Chart Bars */}
            <div className="ml-8 h-full flex items-end gap-2">
              {chartData.rvmData.map((item, index) => (
                <div key={index} className="flex-1 flex flex-col">
                  <div className="relative h-full">
                    {/* Sent bar (bottom) */}
                    {item.sent > 0 && (
                      <div 
                        className="bg-purple-600 rounded-t transition-all duration-500"
                        style={{ 
                          height: `${(item.sent / maxRVM) * 100}%`,
                          position: 'absolute',
                          bottom: 0,
                          left: 0,
                          right: 0
                        }}
                      ></div>
                    )}
                    {/* Attempted bar (top) */}
                    <div 
                      className="bg-purple-300 rounded-t transition-all duration-500"
                      style={{ 
                        height: `${(item.attempted / maxRVM) * 100}%`,
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0
                      }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-600 mt-1 text-center">{item.date}</div>
                </div>
              ))}
            </div>
            
            {/* Legend */}
            <div className="flex gap-4 mt-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-purple-600 rounded"></div>
                <span className="text-gray-700">Sent</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-purple-300 rounded"></div>
                <span className="text-gray-700">Attempted</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Chart - Inbounds vs Routed */}
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Inbounds vs Routed</h3>
          
          {/* Chart Container */}
          <div className="relative h-64 bg-gray-50 rounded-lg p-4">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-500">
              <span>{Math.round(maxInbounds * 1.2)}</span>
              <span>{Math.round(maxInbounds * 0.9)}</span>
              <span>{Math.round(maxInbounds * 0.6)}</span>
              <span>{Math.round(maxInbounds * 0.3)}</span>
              <span>0</span>
            </div>
            
            {/* Chart Area */}
            <div className="ml-8 h-full relative">
              {/* Area chart representation */}
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                {/* Generate dynamic paths based on data */}
                <path 
                  d={`M0,100 ${chartData.inboundsData.map((item, index) => {
                    const x = (index / (chartData.inboundsData.length - 1)) * 100;
                    const y = 100 - ((item.routed / maxInbounds) * 80);
                    return `L${x},${y}`;
                  }).join(' ')} L100,100 Z`}
                  fill="#8B5CF6" 
                  opacity="0.7"
                  className="transition-all duration-500"
                />
                
                <path 
                  d={`M0,100 ${chartData.inboundsData.map((item, index) => {
                    const x = (index / (chartData.inboundsData.length - 1)) * 100;
                    const y = 100 - (((item.inbounds + item.routed) / maxInbounds) * 80);
                    return `L${x},${y}`;
                  }).join(' ')} L100,100 Z`}
                  fill="#10B981" 
                  opacity="0.7"
                  className="transition-all duration-500"
                />
              </svg>
              
              {/* X-axis labels */}
              <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-600">
                {chartData.inboundsData.map((item, index) => (
                  <span key={index}>{item.date}</span>
                ))}
              </div>
            </div>
            
            {/* Legend */}
            <div className="flex gap-4 mt-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded"></div>
                <span className="text-gray-700">Inbounds</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-purple-600 rounded"></div>
                <span className="text-gray-700">Routed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChartsSection; 