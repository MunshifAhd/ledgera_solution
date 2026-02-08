const Logos = () => {
  const logos = [
    {
      name: 'CPA Australia',
      component: (
        <div className="flex items-center justify-center h-40">
          <div className="flex border-2 border-blue-800 rounded overflow-hidden">
            <div className="bg-blue-800 text-white px-4 py-2 flex flex-col justify-center">
              <span className="text-2xl font-bold">CPA</span>
              <span className="text-xs">AUSTRALIA</span>
            </div>
            <div className="bg-yellow-400 px-4 py-2 flex items-center justify-center">
              <div className="w-8 h-8 bg-blue-800 rounded-full"></div>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: 'Tax Practitioners Board',
      component: (
        <div className="flex flex-col items-center justify-center h-20">
          <div className="relative">
            <div className="w-16 h-16 bg-green-100 border-4 border-green-700 rounded-full flex items-center justify-center">
              <svg
                className="w-8 h-8 text-green-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <div className="absolute -top-2 -left-2 w-20 h-20 border-2 border-green-700 rounded-full"></div>
          </div>
          <div className="text-center mt-2">
            <p className="text-xs font-semibold text-green-700">TAX PRACTITIONERS BOARD</p>
            <p className="text-xs text-green-700">REGISTERED</p>
            <p className="text-xs text-gray-600 mt-1">BAS agent</p>
            <p className="text-xs text-gray-500">26115927</p>
          </div>
        </div>
      ),
    },
    {
      name: 'Xero',
      component: (
        <div className="flex items-center justify-center h-20">
          <div className="w-20 h-20 bg-blue-400 rounded-full flex items-center justify-center">
            <span className="text-white text-2xl font-semibold">xero</span>
          </div>
        </div>
      ),
    },
    {
      name: 'Intuit QuickBooks',
      component: (
        <div className="flex flex-col items-center justify-center h-20">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">qb</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-green-600 font-semibold">intuit</span>
              <span className="text-lg text-green-700 font-semibold">quickbooks</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: 'Hubdoc',
      component: (
        <div className="flex items-center justify-center h-20 gap-2">
          <div className="flex gap-1">
            <div className="w-3 h-12 bg-blue-400 rounded"></div>
            <div className="w-3 h-10 bg-teal-500 rounded mt-2"></div>
          </div>
          <span className="text-2xl font-bold text-blue-700">Hubdoc</span>
        </div>
      ),
    },
    {
      name: 'Zoho Books',
      component: (
        <div className="flex items-center justify-center h-20">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {/* Z - Red */}
              <div className="relative w-8 h-8 bg-red-500 transform rotate-[-5deg] shadow-md">
                <div className="absolute inset-0 bg-gradient-to-br from-red-400 to-red-600"></div>
                <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-lg">Z</span>
              </div>
              {/* O - Green */}
              <div className="relative w-8 h-8 bg-green-500 transform rotate-[3deg] shadow-md">
                <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-green-600"></div>
                <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-lg">O</span>
              </div>
              {/* H - Blue */}
              <div className="relative w-8 h-8 bg-blue-500 transform rotate-[-2deg] shadow-md">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600"></div>
                <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-lg">H</span>
              </div>
              {/* O - Yellow/Orange */}
              <div className="relative w-8 h-8 bg-yellow-500 transform rotate-[4deg] shadow-md">
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-orange-500"></div>
                <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-lg">O</span>
              </div>
            </div>
            <span className="text-xl font-bold text-black">Books</span>
          </div>
        </div>
      ),
    },
    {
      name: 'NetSuite',
      component: (
        <div className="flex flex-col items-center justify-center h-20 gap-2">
          {/* N Icon - Two overlapping blue shapes */}
          <div className="relative w-14 h-14">
            <svg width="56" height="56" viewBox="0 0 56 56" className="absolute">
              {/* Left portion - light blue-grey */}
              <path
                d="M 8 8 L 8 48 L 20 28 L 20 8 Z"
                fill="#93C5FD"
              />
              {/* Right portion - darker blue/teal */}
              <path
                d="M 20 28 L 20 48 L 48 48 L 48 8 L 36 8 L 36 28 Z"
                fill="#2563EB"
              />
            </svg>
          </div>
          <span className="text-sm font-bold text-gray-800 tracking-wide">NETSUITE</span>
        </div>
      ),
    },
  ];

  return (
    <section className="py-12 bg-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-12">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 hover:opacity-80 transition-opacity duration-200"
              title={logo.name}
            >
              {logo.component}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Logos;
