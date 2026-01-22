
import React from 'react';
import * as Icons from 'lucide-react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#ED4F25]/5 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#3D424B]/5 rounded-full blur-[120px] -z-10"></div>

      <div className="container mx-auto px-6 text-center mb-20">
        <div className="flex items-center justify-center gap-4 mb-6 reveal reveal-scale">
           <div className="w-12 h-1 bg-[#ED4F25] rounded-full origin-right transition-transform duration-1000"></div>
           <span className="text-[#ED4F25] font-black tracking-[0.4em] uppercase text-xs px-2">Our Expertise</span>
           <div className="w-12 h-1 bg-[#ED4F25] rounded-full origin-left transition-transform duration-1000"></div>
        </div>
        <h2 className="text-4xl md:text-6xl font-black text-[#3D424B] leading-tight reveal reveal-up delay-100">
          Excellence in <br className="sm:hidden" /> Every Detail
        </h2>
        <div className="w-24 h-2 bg-[#ED4F25] mx-auto mt-8 rounded-full reveal reveal-scale delay-200"></div>
      </div>

      <div className="container mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {SERVICES.map((service, index) => {
          const IconComponent = (Icons as any)[service.icon.charAt(0).toUpperCase() + service.icon.slice(1)];
          // Calculate stagger delay based on index
          const staggerDelay = (index % 3) * 150;
          
          return (
            <div 
              key={service.id} 
              style={{ animationDelay: `${staggerDelay}ms` }}
              className={`group p-12 rounded-[50px] transition-all duration-700 bg-[#FEF2F2] hover:bg-[#ED4F25] hover:shadow-[0_40px_100px_-10px_rgba(237,79,37,0.3)] cursor-default transform hover:-translate-y-5 vip-card reveal reveal-up relative overflow-hidden`}
            >
              {/* Animated Background Decoration inside Card */}
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all duration-700"></div>
              
              {/* Icon Container with VIP effects */}
              <div className="relative z-10 w-24 h-24 bg-white text-[#ED4F25] rounded-[32px] flex items-center justify-center mb-10 shadow-2xl border-4 border-white group-hover:rotate-[360deg] group-hover:scale-110 transition-all duration-1000">
                <div className="transform transition-transform duration-500 group-hover:scale-125 group-hover:rotate-[-12deg]">
                  {IconComponent && <IconComponent size={40} strokeWidth={2.5} />}
                </div>
                {/* Pulse Effect when hovered */}
                <div className="absolute inset-0 rounded-[32px] bg-[#ED4F25] opacity-0 group-hover:animate-ping group-hover:opacity-20 transition-opacity"></div>
              </div>

              <div className="relative z-10">
                <h4 className="text-2xl font-black text-[#3D424B] mb-5 transition-colors duration-300 group-hover:text-white flex items-center gap-3">
                  {service.title}
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-10px] group-hover:translate-x-0 duration-500">
                    <Icons.ChevronRight size={24} />
                  </span>
                </h4>
                <p className="text-[#3D424B]/70 leading-relaxed font-bold text-lg transition-colors duration-300 group-hover:text-white/90">
                  {service.description}
                </p>
              </div>
              
              {/* Bottom Progress Bar Decoration */}
              <div className="absolute bottom-0 left-0 h-2 bg-white/20 w-0 group-hover:w-full transition-all duration-1000 ease-in-out"></div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Services;
