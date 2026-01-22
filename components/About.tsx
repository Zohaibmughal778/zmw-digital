
import React from 'react';
import { Check } from 'lucide-react';
import { IMAGE_PATHS } from '../imagePaths';

const About: React.FC = () => {
  const features = [
    "Innovative Solutions",
    "User-Friendly Interface",
    "Secure Transactions",
    "Real-Time Analytics"
  ];

  return (
    <section id="about" className="bg-white py-12 lg:py-24 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Side: Professional Imagery */}
          <div className="lg:w-1/2 w-full reveal reveal-right">
            <div className="relative rounded-[48px] overflow-hidden shadow-[0_32px_80px_-20px_rgba(0,0,0,0.15)] group">
              <img 
                src={IMAGE_PATHS.about.main} 
                alt="Digital Marketing Workspace" 
                className="w-full h-auto object-cover transform transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-[48px]"></div>
              
              {/* Image Floating Element */}
              <div className="absolute bottom-10 right-10 bg-white p-6 rounded-2xl shadow-2xl animate-bounce hidden md:block">
                 <p className="font-black text-[#ED4F25] text-xl">10+ Years</p>
                 <p className="text-[#3D424B] text-xs font-bold uppercase tracking-widest">Experience</p>
              </div>
            </div>
          </div>

          {/* Right Side: Content & Feature Grid */}
          <div className="lg:w-1/2 w-full reveal reveal-left">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[2px] bg-[#ED4F25]"></div>
              <span className="text-[#3D424B] font-extrabold text-sm uppercase tracking-[0.25em]">Know About us</span>
              <div className="w-8 h-[2px] bg-[#ED4F25]"></div>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-black text-[#3D424B] leading-[1.1] mb-8">
              We Optimize Your <br />
              <span className="text-[#ED4F25]">Higher Conversions</span>
            </h2>
            
            <div className="space-y-6 mb-12 text-[#3D424B]/80 text-lg leading-relaxed font-medium">
              <p>
                Founded with a passion for design and technology, we specialize in delivering innovative solutions across graphic design, digital marketing, web development, and WordPress development.
              </p>
              
              <p>
                At ZMW Digital, we are more than just a digital agency. We are your creative and strategic partner in building impactful online experiences that drive measurable growth.
              </p>
            </div>

            {/* Feature Grid Box */}
            <div className="bg-[#FEF2F2] p-10 rounded-[40px] border border-[#ED4F25]/5 shadow-sm vip-card">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-12">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-4 group cursor-default">
                    <div className="flex-shrink-0 w-8 h-8 bg-white border border-[#ED4F25]/20 rounded-xl flex items-center justify-center text-[#ED4F25] group-hover:bg-[#ED4F25] group-hover:text-white group-hover:rotate-12 transition-all duration-500 shadow-sm">
                      <Check size={18} strokeWidth={4} />
                    </div>
                    <span className="font-black text-[#3D424B] text-base group-hover:text-[#ED4F25] transition-colors duration-300">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
