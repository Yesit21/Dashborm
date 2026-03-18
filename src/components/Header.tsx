export default function Header() {
  return (
    <header className="px-8 py-4 border-b border-gray-100">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#2D8B6E] rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-base">Q</span>
          </div>
          <span className="text-lg font-bold text-[#2D8B6E]">Quixotic</span>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-8">
          <a href="#" className="text-gray-900 hover:text-gray-700 text-xs font-semibold">Dashboard</a>
          <a href="#" className="text-gray-400 hover:text-gray-600 text-xs">Reports</a>
          <a href="#" className="text-gray-400 hover:text-gray-600 text-xs">Documents</a>
          <a href="#" className="text-gray-400 hover:text-gray-600 text-xs">History</a>
          <a href="#" className="text-gray-400 hover:text-gray-600 text-xs">Contacts</a>
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          {/* Search Icon */}
          <button className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200">
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35"/>
            </svg>
          </button>

          {/* Notification Icon */}
          <button className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200">
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
          </button>

          {/* Profile Picture */}
          <div className="w-8 h-8 rounded-full bg-gray-400 overflow-hidden">
            <img 
              src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%23666'/%3E%3Ccircle cx='50' cy='40' r='15' fill='%23fff'/%3E%3Cpath d='M25 85 Q25 60 50 60 Q75 60 75 85' fill='%23fff'/%3E%3C/svg%3E" 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
