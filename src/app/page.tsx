import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import PaymentGoalLeft from '@/components/PaymentGoalLeft';
import EngagementRate from '@/components/EngagementRate';
import PaymentGoalRight from '@/components/PaymentGoalRight';
import PaymentHistory from '@/components/PaymentHistory';

export default function Home() {
  return (
    <div className="h-screen bg-[#DCDCDE] p-4 overflow-hidden">
      {/* Main Container - White rounded box */}
      <div className="bg-white rounded-[40px] shadow-xl h-full flex flex-col overflow-hidden">
        {/* Header */}
        <Header />
        
        {/* Welcome Section */}
        <div className="px-8 pt-4 pb-3 flex-shrink-0">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl">
              <span className="font-bold text-black">Welcome Back, </span>
              <span className="font-normal text-gray-400">Sujon</span>
            </h1>
            
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-gray-200">
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                <span className="text-gray-700 text-xs">29 Jun, 2025 - 29 August, 2025</span>
                <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </div>
              
              <button className="flex items-center gap-1.5 text-gray-700 hover:text-black">
                <span className="text-lg">+</span>
                <span className="text-xs font-medium">Add New Wallet</span>
              </button>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="px-8 pb-6 flex gap-4 flex-1 min-h-0">
          {/* Sidebar */}
          <Sidebar />
          
          {/* Left Column - Payment Goal + Payment History */}
          <div className="w-[280px] flex flex-col gap-4">
            <PaymentGoalLeft />
            <PaymentHistory />
          </div>

          {/* Center Column - Engagement Rate */}
          <div className="flex-1 min-w-0">
            <EngagementRate />
          </div>

          {/* Right Column - Payment Goal Right */}
          <div className="w-[280px]">
            <PaymentGoalRight />
          </div>
        </div>
      </div>
    </div>
  );
}
