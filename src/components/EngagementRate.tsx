export default function EngagementRate() {
  const data = [
    { month: 'JAN', value: 2000, height: 40 },
    { month: 'FEB', value: 4500, height: 90 },
    { month: 'MAR', value: 3000, height: 60 },
    { month: 'APR', value: 5000, height: 100, highlight: true },
    { month: 'MAY', value: 4000, height: 80 },
    { month: 'JUN', value: 4500, height: 90 },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 h-full flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-4 flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <line x1="18" y1="20" x2="18" y2="10" strokeLinecap="round"/>
              <line x1="12" y1="20" x2="12" y2="4" strokeLinecap="round"/>
              <line x1="6" y1="20" x2="6" y2="14" strokeLinecap="round"/>
            </svg>
          </div>
          <h3 className="text-black font-bold text-xs">Engagement Rate</h3>
        </div>

        <div className="flex items-center gap-2">
          <button className="text-gray-400 text-[10px] hover:text-gray-600 transition-colors">Monthly</button>
          <button className="bg-[#2D8B6E] text-white text-[10px] px-3 py-1.5 rounded-full font-medium hover:bg-[#236B54] transition-colors">
            Annually
          </button>
          <button className="text-gray-300 hover:text-gray-400 transition-colors">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <circle cx="12" cy="12" r="1" fill="currentColor"/>
              <circle cx="12" cy="6" r="1" fill="currentColor"/>
              <circle cx="12" cy="18" r="1" fill="currentColor"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="relative flex-1 min-h-[250px]">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 bottom-10 flex flex-col justify-between text-gray-400 text-[10px]">
          <span>5k</span>
          <span>4k</span>
          <span>3k</span>
          <span>2k</span>
          <span>1k</span>
          <span>0</span>
        </div>

        {/* Grid lines */}
        <div className="absolute left-10 right-0 top-0 bottom-10 flex flex-col justify-between">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="border-t border-gray-100"></div>
          ))}
        </div>

        {/* Bars Container */}
        <div className="absolute left-10 right-0 top-0 bottom-10 flex items-end justify-around gap-3">
          {data.map((item, index) => (
            <div key={index} className="flex flex-col items-center flex-1 h-full justify-end">
              {/* Highlight badge */}
              {item.highlight && (
                <div className="bg-[#2D8B6E] text-white text-[10px] px-2 py-1 rounded-full font-semibold mb-1.5">
                  +47.8%
                </div>
              )}
              
              {/* Bar with stripes */}
              <div 
                className="w-12 rounded-t-xl"
                style={{ 
                  height: `${item.height}%`,
                  backgroundImage: 'repeating-linear-gradient(45deg, #2D8B6E 0px, #2D8B6E 8px, #3FA87D 8px, #3FA87D 16px)',
                  minHeight: '30px'
                }}
              ></div>
            </div>
          ))}
        </div>

        {/* Month labels */}
        <div className="absolute left-10 right-0 bottom-0 flex justify-around gap-3">
          {data.map((item, index) => (
            <div key={index} className="flex-1 text-center">
              <span className="text-gray-400 text-[10px] font-medium">{item.month}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
