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
    // {
    //   name: 'Tax Practitioners Board',
    //   component: (
    //     <div className="flex flex-col items-center justify-center h-20">
    //       <div className="relative">
    //         <div className="w-16 h-16 bg-green-100 border-4 border-green-700 rounded-full flex items-center justify-center">
    //           <svg
    //             className="w-8 h-8 text-green-700"
    //             fill="none"
    //             stroke="currentColor"
    //             viewBox="0 0 24 24"
    //           >
    //             <path
    //               strokeLinecap="round"
    //               strokeLinejoin="round"
    //               strokeWidth={3}
    //               d="M5 13l4 4L19 7"
    //             />
    //           </svg>
    //         </div>
    //         <div className="absolute -top-2 -left-2 w-20 h-20 border-2 border-green-700 rounded-full"></div>
    //       </div>
    //       <div className="text-center mt-2">
    //         <p className="text-xs font-semibold text-green-700">TAX PRACTITIONERS BOARD</p>
    //         <p className="text-xs text-green-700">REGISTERED</p>
    //         <p className="text-xs text-gray-600 mt-1">BAS agent</p>
    //         <p className="text-xs text-gray-500">26115927</p>
    //       </div>
    //     </div>
    //   ),
    // },
    {
      name: 'Xero',
      imagePath: '/images/tex.png',
    },
    {
      name: 'Xero',
      imagePath: '/images/xero.png',
    },
    {
      name: 'Intuit QuickBooks',
      imagePath: '/images/quick.png',
    },
    {
      name: 'Hubdoc',
      imagePath: '/images/hubdoc.png',
    },
    {
      name: 'Zoho Books',
      imagePath: '/images/zoho.png',
    },
    {
      name: 'NetSuite',
      imagePath: '/images/net.png',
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
              {logo.imagePath ? (
                <img
                  src={logo.imagePath}
                  alt={logo.name}
                  className="h-16 w-auto max-w-[120px] object-contain"
                />
              ) : (
                logo.component
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Logos;
