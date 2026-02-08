import { useState, useEffect } from 'react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const cardsPerView = 3;

  const testimonials = [
    {
      name: 'Nick',
      rating: 5,
      text: 'Monthly email from Sam with an analysis of my profit and loss really helps me me to better understand how the business performs. Highly recommend Loyalty!',
    },
    {
      name: 'Mal',
      rating: 4,
      text: ' Professional, reliable, and always available when we need them. Ledgera is an essential part of our business operations. Highly recommend!',
    },
    {
      name: 'Sarah Johnson',
      rating: 5,
      text: 'Ledgera has been instrumental in managing our finances. Their attention to detail and professional service has given us complete peace of mind.',
    },
    {
      name: 'Michael Chen',
      rating: 3,
      text: 'The team at Ledgera saved us countless hours and helped us maximize our tax deductions. Highly recommend their services!',
    },
    {
      name: 'Emily Rodriguez',
      rating: 4,
      text: 'Outstanding bookkeeping services! They keep our books accurate and up-to-date, allowing us to focus on what we do best - serving great food.',
    },
    {
      name: 'David Thompson',
      rating: 2,
      text: 'Professional, reliable, and always available when we need them. Ledgera is an essential part of our business operations.',
    },
  ];

  const totalSlides = Math.ceil(testimonials.length / cardsPerView);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, 5000);

    return () => clearInterval(interval);
  }, [totalSlides]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  // Get the testimonials to display for current slide
  const getVisibleTestimonials = () => {
    const startIndex = currentIndex * cardsPerView;
    return testimonials.slice(startIndex, startIndex + cardsPerView);
  };

  const visibleTestimonials = getVisibleTestimonials();

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our Testimonials
          </h2>
        </div>

        <div className="relative max-w-7xl mx-auto">
          {/* Navigation Arrows */}
          <button
            onClick={goToPrevious}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 z-10 text-black hover:text-gray-600 transition-colors"
            aria-label="Previous testimonials"
          >
            <svg
              className="w-8 h-8 md:w-10 md:h-10"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Testimonial Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-8">
            {visibleTestimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gray-100 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                {/* Profile Placeholder */}
                <div className="flex items-start mb-4">
                  <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                    <svg
                      className="w-10 h-10 text-gray-500"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      {testimonial.name}
                    </h4>
                    {/* Stars */}
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-5 h-5 text-yellow-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-700 text-sm leading-relaxed">
                  {testimonial.text}
                </p>
              </div>
            ))}
          </div>

          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 z-10 text-black hover:text-gray-600 transition-colors"
            aria-label="Next testimonials"
          >
            <svg
              className="w-8 h-8 md:w-10 md:h-10"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {/* Pagination Dots */}
          <div className="flex justify-center items-center mt-8 space-x-2">
            {[...Array(totalSlides)].map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-black w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

