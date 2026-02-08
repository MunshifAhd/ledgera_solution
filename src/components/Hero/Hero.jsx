import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section
      className="relative min-h-150 flex items-center justify-center pt-20 overflow-hidden"
      // className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        
      }}
    >
      {/* Blurred Background Overlay */}
      <div className="absolute inset-0 bg-blue-600/30 backdrop-blur-sm"></div>
      
      {/* Dark Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Navigation Arrows */}
      {/* <button
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 text-white hover:text-blue-300 transition-colors"
        aria-label="Previous slide"
      >
        <svg
          className="w-8 h-8 md:w-10 md:h-10"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M15 19l-7-7 7-7" />
        </svg>
      </button> */}
      
      {/* <button
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 text-white hover:text-blue-300 transition-colors"
        aria-label="Next slide"
      >
        <svg
          className="w-8 h-8 md:w-10 md:h-10"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button> */}

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            {/* Best Bookkeeping, Payroll Services! */}
            Ledgera Solutions
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-white mb-10 max-w-2xl mx-auto leading-relaxed">
            Best Bookkeeping, Payroll Services
            {/* <br/>Get started with a free 1 hour consultation! */}
          </p>

          {/* CTA Button */}
          {/* <div className="flex justify-center items-center">
            <Link
              to="/contact"
              className="bg-white/10 text-white px-8 py-4 rounded-full font-semibold text-lg border-2 border-white hover:bg-gray-900 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Call Us Today and Be Stress Free !
            </Link>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default Hero;

