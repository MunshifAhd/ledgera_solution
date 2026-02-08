const About = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image/Illustration */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl p-8 aspect-square flex items-center justify-center">
                {/* Finance Illustration */}
                <div className="grid grid-cols-2 gap-4 w-full max-w-md">
                  <div className="bg-white rounded-lg p-6 shadow-lg flex flex-col items-center justify-center">
                    <svg
                      className="w-12 h-12 text-blue-600 mb-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    <span className="text-sm font-semibold text-gray-700">
                      Bookkeeping
                    </span>
                  </div>
                  <div className="bg-white rounded-lg p-6 shadow-lg flex flex-col items-center justify-center">
                    <svg
                      className="w-12 h-12 text-blue-600 mb-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span className="text-sm font-semibold text-gray-700">
                      Tax Services
                    </span>
                  </div>
                  <div className="bg-white rounded-lg p-6 shadow-lg flex flex-col items-center justify-center">
                    <svg
                      className="w-12 h-12 text-blue-600 mb-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                    <span className="text-sm font-semibold text-gray-700">
                      Teamwork
                    </span>
                  </div>
                  <div className="bg-white rounded-lg p-6 shadow-lg flex flex-col items-center justify-center">
                    <svg
                      className="w-12 h-12 text-blue-600 mb-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                    <span className="text-sm font-semibold text-gray-700">
                      Growth
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              About Ledgera
            </h2>

            <div className="mb-6">
              <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-semibold mb-4">
                Over 4+ Years of Experience
              </div>
            </div>

            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              We provide reliable accounting, bookkeeping, and tax solutions to small businesses, startups, and individuals. We currently serve clients from UAE, Qatar, Saudi Arabia, Australia, and New Zealand, offering remote and confidential financial support tailored to each region.
            </p>

            {/* <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Our mission is to help businesses thrive by taking care of their
              financial needs, ensuring compliance, and providing valuable
              insights that drive growth. We believe in building long-term
              relationships based on trust, transparency, and mutual success.
            </p> */}

            {/* <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <svg
                  className="w-6 h-6 text-green-500 mt-1 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <p className="text-gray-700">
                  <strong>Trust:</strong> We handle your financial data with the
                  utmost care and confidentiality.
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <svg
                  className="w-6 h-6 text-green-500 mt-1 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <p className="text-gray-700">
                  <strong>Accuracy:</strong> Every transaction is recorded with
                  precision and attention to detail.
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <svg
                  className="w-6 h-6 text-green-500 mt-1 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <p className="text-gray-700">
                  <strong>Long-term Relationships:</strong> We're committed to
                  your success, today and tomorrow.
                </p>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

