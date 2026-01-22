
import React, { useState, useEffect } from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex + 2 >= TESTIMONIALS.length ? 0 : prevIndex + 2
      );
    }, 4000); // Slightly slower for better readability with 20 items

    return () => clearInterval(interval);
  }, []);

  const visibleTestimonials = [
    TESTIMONIALS[currentIndex],
    TESTIMONIALS[(currentIndex + 1) % TESTIMONIALS.length]
  ];

  return (
    <section id="testimonials" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20 reveal reveal-up">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-10 h-0.5 bg-[#ED4F25]"></div>
            <span className="text-[#3D424B] font-bold text-sm uppercase tracking-[0.3em]">200+ Satisfied Clients</span>
            <div className="w-10 h-0.5 bg-[#ED4F25]"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-[#3D424B]">
            Hear What Our Clients <br />
            <span className="text-[#ED4F25]">Have to Say</span>
          </h2>
        </div>

        {/* Testimonials Grid/Slider */}
        <div className="relative">
          <div className="grid md:grid-cols-2 gap-8 transition-all duration-700 ease-in-out">
            {visibleTestimonials.map((testimonial, idx) => (
              <div 
                key={`${testimonial.id}-${currentIndex}`}
                className={`relative bg-[#F8FAFC] p-10 lg:p-14 rounded-3xl border border-gray-100 flex flex-col items-center text-center animate-fadeIn group hover:shadow-2xl transition-all duration-500 reveal reveal-up ${idx === 0 ? 'delay-100' : 'delay-200'}`}
              >
                {/* Quote Badge */}
                <div className="absolute top-0 right-0 bg-[#ED4F25] text-white p-5 rounded-bl-[40px] rounded-tr-3xl shadow-lg transform group-hover:scale-110 transition-transform duration-500">
                  <Quote size={32} strokeWidth={3} />
                </div>

                {/* Profile Image */}
                <div className="w-24 h-24 rounded-full border-4 border-white shadow-xl overflow-hidden mb-6 bg-white ring-4 ring-[#ED4F25]/5">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Client Info */}
                <h4 className="text-2xl font-black text-[#3D424B] mb-1">{testimonial.name}</h4>
                <p className="text-[#3D424B]/50 font-bold text-sm uppercase tracking-wider mb-6">
                  {testimonial.role}
                </p>

                {/* Star Rating */}
                <div className="flex gap-1 mb-8">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={18} className="fill-[#ED4F25] text-[#ED4F25] animate-pulse" style={{ animationDelay: `${s * 200}ms` }} />
                  ))}
                </div>

                {/* Content */}
                <p className="text-[#3D424B]/70 leading-relaxed text-lg font-medium italic">
                  "{testimonial.content}"
                </p>
              </div>
            ))}
          </div>

          {/* Pagination Indicators for 20 items */}
          <div className="flex justify-center flex-wrap gap-2 mt-12 reveal reveal-scale delay-300 px-4">
            {Array.from({ length: Math.ceil(TESTIMONIALS.length / 2) }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i * 2)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  Math.floor(currentIndex / 2) === i 
                  ? 'w-10 bg-[#ED4F25]' 
                  : 'w-2 bg-[#3D424B]/20 hover:bg-[#ED4F25]/40'
                }`}
                aria-label={`Go to page ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Testimonials;
