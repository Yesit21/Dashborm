export default function PaymentGoalLeft() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 flex flex-col h-full">
      {/* Header */}
      <div className="flex justify-between items-start mb-3 flex-shrink-0">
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

      {/* VISA Card */}
      <div className="bg-gradient-to-br from-[#2D8B6E] to-[#1F6B52] rounded-xl p-4 mb-3 relative overflow-hidden flex-shrink-0">
        {/* Contactless Icon */}
        <div className="absolute top-3 right-3">
          <svg className="w-5 h-5 text-white opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
            <path d="M8 3C4.5 6.5 4.5 11.5 8 15" strokeLinecap="round"/>
            <path d="M12 5C9.5 7.5 9.5 12.5 12 15" strokeLinecap="round"/>
            <path d="M16 7C14.5 8.5 14.5 13.5 16 15" strokeLinecap="round"/>
          </svg>
        </div>

        {/* VISA Logo */}
        <div className="mb-1">
          <span className="text-white text-base font-bold tracking-wide">VISA</span>
        </div>

        {/* Card Type */}
        <p className="text-white text-[10px] mb-4 opacity-80">Credit Card</p>

        {/* Balance */}
        <div className="mb-3">
          <p className="text-white text-2xl font-bold tracking-tight">$78,989.09</p>
        </div>

        {/* Card Number and Expiry */}
        <div className="flex justify-between items-center">
          <p className="text-white text-xs tracking-widest">**** 90090</p>
          <p className="text-white text-xs">EXP 09/26</p>
        </div>
      </div>

      {/* Weekly Revenue */}
      <div className="flex justify-between items-center flex-shrink-0">
        <div>
          <p className="text-gray-400 text-[10px] mb-0.5">Weekly Revenue</p>
          <p className="text-black text-lg font-bold">+3,945 USD</p>
        </div>
        <div className="bg-[#2D8B6E] text-white text-[10px] font-semibold px-2.5 py-1 rounded-lg">
          +12.8%
        </div>
      </div>
    </div>
  );
}
