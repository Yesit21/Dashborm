export default function PaymentGoalRight() {
  return (
    <div className="space-y-3 h-full flex flex-col">
      {/* Payment Goal Card */}
      <div className="bg-white rounded-2xl shadow-sm p-4 flex-shrink-0">
        {/* Header */}
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-black font-bold text-xs mb-0.5">Payment Goal</h3>
            <p className="text-gray-400 text-[10px]">Total amount goal</p>
          </div>
          <button className="text-gray-300 hover:text-gray-400 transition-colors">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <circle cx="12" cy="12" r="1" fill="currentColor"/>
              <circle cx="12" cy="6" r="1" fill="currentColor"/>
              <circle cx="12" cy="18" r="1" fill="currentColor"/>
            </svg>
          </button>
        </div>

        {/* Total Balance */}
        <p className="text-gray-400 text-[10px] mb-1">Total Balance</p>
        <div className="mb-2">
          <span className="text-black text-xl font-bold">$32,678</span>
          <span className="text-gray-300 text-base">.90</span>
        </div>

        {/* Chart */}
        <div className="h-16 mb-3 relative">
          <svg className="w-full h-full" viewBox="0 0 300 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#A8E6CF" stopOpacity="0.5"/>
                <stop offset="100%" stopColor="#A8E6CF" stopOpacity="0.05"/>
              </linearGradient>
            </defs>
            
            {/* Area */}
            <path
              d="M 0 60 Q 50 40, 75 50 T 150 30 Q 200 45, 225 35 T 300 50 L 300 100 L 0 100 Z"
              fill="url(#areaGradient)"
            />
            
            {/* Line */}
            <path
              d="M 0 60 Q 50 40, 75 50 T 150 30 Q 200 45, 225 35 T 300 50"
              fill="none"
              stroke="#2D8B6E"
              strokeWidth="2.5"
            />
          </svg>
        </div>

        {/* Buttons */}
        <div className="flex gap-2">
          <button className="flex-1 bg-[#2D8B6E] text-white py-1.5 rounded-lg text-[10px] font-medium flex items-center justify-center gap-1 hover:bg-[#236B54] transition-colors">
            Send
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <line x1="12" y1="19" x2="12" y2="5"/>
              <polyline points="5 12 12 5 19 12"/>
            </svg>
          </button>
          <button className="flex-1 bg-gray-100 text-gray-600 py-1.5 rounded-lg text-[10px] font-medium flex items-center justify-center gap-1 hover:bg-gray-200 transition-colors">
            Receive
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <polyline points="19 12 12 19 5 12"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Amount of Credit Card */}
      <div className="bg-white rounded-2xl shadow-sm p-4 flex-shrink-0">
        <div className="flex items-start gap-2.5 mb-2">
          <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <rect x="2" y="5" width="20" height="14" rx="2"/>
              <line x1="2" y1="10" x2="22" y2="10"/>
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="text-black font-bold text-[10px] mb-0.5">Amount of credit</h3>
            <p className="text-gray-400 text-[9px]">Total refund amount with fee</p>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <div>
            <span className="text-black text-xl font-bold">$8,945</span>
            <span className="text-gray-300 text-base">.89</span>
          </div>
          <div className="bg-[#2D8B6E] text-white text-[10px] font-semibold px-2 py-1 rounded-lg">
            +12.8%
          </div>
        </div>
      </div>

      {/* Mandatory Payments */}
      <div className="bg-white rounded-2xl shadow-sm p-4 flex-shrink-0">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-black font-bold text-[10px] mb-0.5">Mandatory Payments</h3>
            <p className="text-gray-400 text-[9px]">Recent payments</p>
          </div>
          <button className="text-gray-300 hover:text-gray-400 transition-colors">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <circle cx="12" cy="12" r="1" fill="currentColor"/>
              <circle cx="12" cy="6" r="1" fill="currentColor"/>
              <circle cx="12" cy="18" r="1" fill="currentColor"/>
            </svg>
          </button>
        </div>

        {/* Avatars */}
        <div className="flex items-center -space-x-2">
          <div className="w-8 h-8 rounded-full bg-yellow-400 border-2 border-white overflow-hidden">
            <img 
              src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%23FBBF24'/%3E%3Ccircle cx='50' cy='40' r='15' fill='%23fff'/%3E%3Cpath d='M25 85 Q25 60 50 60 Q75 60 75 85' fill='%23fff'/%3E%3C/svg%3E" 
              alt="User" 
              className="w-full h-full"
            />
          </div>
          <div className="w-8 h-8 rounded-full bg-gray-400 border-2 border-white overflow-hidden">
            <img 
              src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%239CA3AF'/%3E%3Ccircle cx='50' cy='40' r='15' fill='%23fff'/%3E%3Cpath d='M25 85 Q25 60 50 60 Q75 60 75 85' fill='%23fff'/%3E%3C/svg%3E" 
              alt="User" 
              className="w-full h-full"
            />
          </div>
          <div className="w-8 h-8 rounded-full bg-yellow-400 border-2 border-white overflow-hidden">
            <img 
              src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%23FBBF24'/%3E%3Ccircle cx='50' cy='40' r='15' fill='%23fff'/%3E%3Cpath d='M25 85 Q25 60 50 60 Q75 60 75 85' fill='%23fff'/%3E%3C/svg%3E" 
              alt="User" 
              className="w-full h-full"
            />
          </div>
          <div className="w-8 h-8 rounded-full bg-blue-500 border-2 border-white overflow-hidden">
            <img 
              src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%233B82F6'/%3E%3Ccircle cx='50' cy='40' r='15' fill='%23fff'/%3E%3Cpath d='M25 85 Q25 60 50 60 Q75 60 75 85' fill='%23fff'/%3E%3C/svg%3E" 
              alt="User" 
              className="w-full h-full"
            />
          </div>
          <div className="w-8 h-8 rounded-full bg-[#2D8B6E] border-2 border-white flex items-center justify-center">
            <span className="text-white text-[10px] font-semibold">+2</span>
          </div>
        </div>
      </div>
    </div>
  );
}
