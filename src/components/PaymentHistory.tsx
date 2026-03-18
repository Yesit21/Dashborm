export default function PaymentHistory() {
  const payments = [
    {
      id: 1,
      name: 'Dribbble Design',
      percentage: '+18.23%',
      date: '16 Jun 2025',
      time: '10:30 PM',
      status: 'Successful',
      amount: '89,345.23 USD',
      logo: (
        <div className="w-7 h-7 rounded-full bg-[#EA4C89] flex items-center justify-center flex-shrink-0">
          <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="currentColor">
            <circle cx="12" cy="12" r="10"/>
          </svg>
        </div>
      )
    },
    {
      id: 2,
      name: 'Google Pay',
      percentage: '+9.32%',
      date: '15 Jun 2025',
      time: '11:45 PM',
      status: 'Successful',
      amount: '12,345.89 USD',
      logo: (
        <div className="w-7 h-7 rounded-full bg-white border border-gray-200 flex items-center justify-center flex-shrink-0">
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
        </div>
      )
    },
    {
      id: 3,
      name: 'Amazon Shopping',
      percentage: '+12.23%',
      date: '14 Jun 2025',
      time: '10:15 PM',
      status: 'Successful',
      amount: '32,123.67 USD',
      logo: (
        <div className="w-7 h-7 rounded-full bg-white border border-gray-200 flex items-center justify-center flex-shrink-0">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="#FF9900">
            <path d="M.045 18.02c.072-.116.187-.124.348-.022 3.636 2.11 7.594 3.166 11.87 3.166 2.852 0 5.668-.533 8.447-1.595l.315-.14c.138-.06.234-.1.293-.13.226-.088.39-.046.525.13.12.174.09.336-.12.48-.256.19-.6.41-1.006.654-1.244.743-2.64 1.316-4.185 1.726-1.53.406-3.045.61-4.516.61-2.265 0-4.463-.42-6.588-1.265-2.11-.84-3.937-1.99-5.48-3.455-.11-.104-.15-.22-.11-.35l.007-.01zm23.71-3.52c-.28-.37-.85-.277-1.37-.15l-.01.005c-.53.14-1.06.28-1.59.42-.53.14-.97.26-1.32.37-.55.17-.77.36-.66.59.11.23.53.3 1.26.22.73-.08 1.45-.25 2.17-.5.72-.25 1.28-.55 1.68-.92.4-.37.44-.73.16-1.1l-.01-.01zm-1.64-3.48c-.36-.47-1.02-.33-1.64-.18l-.01.005c-.63.17-1.26.34-1.89.51-.63.17-1.15.31-1.57.44-.66.2-.92.43-.79.71.13.28.63.36 1.5.26.87-.1 1.73-.3 2.58-.6.85-.3 1.52-.66 2-1.1.48-.44.53-.88.19-1.32l-.01-.01z"/>
            <path d="M14.66 10.5c0 1.5-.4 2.7-1.2 3.6-.8.9-1.9 1.3-3.3 1.3-1.8 0-3-.9-3.6-2.6l1.7-.4c.4 1.1 1.2 1.6 2.3 1.6 1.5 0 2.2-.9 2.2-2.6v-.4c-.6.8-1.4 1.2-2.4 1.2-1 0-1.8-.3-2.4-1-.6-.7-.9-1.5-.9-2.6 0-1.1.3-2 .9-2.7.6-.7 1.4-1 2.4-1 1 0 1.8.4 2.4 1.2v-1h1.9v5.4zm-1.9-1.5v-1c0-.5-.2-.9-.5-1.2-.3-.3-.7-.5-1.2-.5s-.9.2-1.2.5c-.3.3-.5.7-.5 1.2s.2.9.5 1.2c.3.3.7.5 1.2.5s.9-.2 1.2-.5c.3-.3.5-.7.5-1.2z"/>
          </svg>
        </div>
      )
    }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 flex flex-col flex-1 min-h-0">
      {/* Header */}
      <div className="flex justify-between items-start mb-3 flex-shrink-0">
        <div>
          <h3 className="text-black font-bold text-xs mb-0.5">Payment History</h3>
          <p className="text-gray-400 text-[10px]">Recent payments history</p>
        </div>
        <button className="text-gray-300 hover:text-gray-400 transition-colors">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <circle cx="12" cy="12" r="1" fill="currentColor"/>
            <circle cx="12" cy="6" r="1" fill="currentColor"/>
            <circle cx="12" cy="18" r="1" fill="currentColor"/>
          </svg>
        </button>
      </div>

      {/* Table */}
      <div className="flex-1 min-h-0 overflow-auto">
        <table className="w-full text-[10px]">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left text-gray-400 font-normal pb-2">Name</th>
              <th className="text-left text-gray-400 font-normal pb-2">Date</th>
              <th className="text-left text-gray-400 font-normal pb-2">Time</th>
              <th className="text-left text-gray-400 font-normal pb-2">Status</th>
              <th className="text-right text-gray-400 font-normal pb-2">Amount</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment, index) => (
              <tr 
                key={payment.id} 
                className={`${index !== payments.length - 1 ? 'border-b border-gray-50' : ''}`}
              >
                {/* Name Column */}
                <td className="py-2">
                  <div className="flex items-center gap-2">
                    {payment.logo}
                    <div>
                      <p className="text-black font-medium text-[10px]">{payment.name}</p>
                      <p className="text-gray-400 text-[9px]">{payment.percentage}</p>
                    </div>
                  </div>
                </td>

                {/* Date Column */}
                <td className="py-2">
                  <span className="text-gray-500 text-[10px]">{payment.date}</span>
                </td>

                {/* Time Column */}
                <td className="py-2">
                  <span className="text-gray-500 text-[10px]">{payment.time}</span>
                </td>

                {/* Status Column */}
                <td className="py-2">
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#4CAF50]"></div>
                    <span className="text-[#4CAF50] font-medium text-[10px]">{payment.status}</span>
                  </div>
                </td>

                {/* Amount Column */}
                <td className="py-2 text-right">
                  <span className="text-black font-medium text-[10px]">{payment.amount}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
