
import React from 'react';
import { ArrowRight, Sparkles, Send, Rocket } from 'lucide-react';
import { IMAGE_PATHS } from '../imagePaths';

interface HeroProps {
  onOpenAI: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenAI }) => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-[#FFF9F8]">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#FEF2F2] -skew-x-12 translate-x-1/4 -z-10 rounded-l-[100px]"></div>
      
      {/* Soft Watercolor Splash */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] -z-10 pointer-events-none opacity-30">
        <svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <circle cx="500" cy="500" r="400" fill="#ED4F25" fillOpacity="0.1" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          
          {/* Left Content Column */}
          <div className="w-full lg:w-1/2 text-left animate-slide-up">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white rounded-full shadow-sm border border-[#ED4F25]/10">
              <Sparkles size={14} className="text-[#ED4F25]" />
              <span className="font-extrabold text-[#3D424B] uppercase tracking-wider text-[11px]">Welcome To ZMW Digital</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-[#3D424B] leading-[1.1] mb-6">
              Your Ultimate <br />
              <span className="text-[#ED4F25]">Digital Agency</span>
            </h1>
            
            <p className="text-base md:text-lg text-[#3D424B]/80 mb-8 max-w-xl leading-relaxed font-medium">
              ZMW Digital Agency helps businesses transform ideas into powerful visuals, websites, and marketing strategies. We provide creative, modern, and brand-focused services tailored to meet the unique needs of businesses.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <button 
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-[#ED4F25] text-white px-7 py-4 rounded-xl font-black text-base flex items-center justify-center gap-2 hover:bg-[#3D424B] transition-all group shadow-xl shadow-[#ED4F25]/20 active:scale-95"
              >
                Explore Services
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button 
                onClick={onOpenAI}
                className="bg-white border-2 border-[#ED4F25] text-[#ED4F25] px-7 py-4 rounded-xl font-black text-base flex items-center justify-center gap-2 hover:bg-[#ED4F25] hover:text-white transition-all shadow-sm active:scale-95"
              >
                Free Consultation
              </button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {IMAGE_PATHS.hero.clientAvatars.map((url, i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden shadow-md bg-white">
                    <img 
                      src={url} 
                      alt={`Client ${i}`} 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/avataaars/svg?seed=agent${i+50}`;
                      }}
                    />
                  </div>
                ))}
              </div>
              <div className="h-10 w-[1px] bg-[#3D424B]/10 mx-2"></div>
              <div>
                <p className="font-black text-[#3D424B] text-sm leading-none mb-1">1100+ Satisfied Clients</p>
                <div className="flex text-[#ED4F25] gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <svg key={s} xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Image Column */}
          <div className="w-full lg:w-5/12 relative animate-slide-up flex justify-center lg:justify-end" style={{ animationDelay: '0.2s' }}>
            {/* Paper Plane */}
            <div className="absolute -top-10 left-0 animate-pulse opacity-40">
              <Send className="w-16 h-16 text-[#ED4F25] -rotate-45" />
            </div>

            <div className="relative w-full max-w-sm lg:max-w-md">
              {/* Image Container - Loads from public/images/hero/main.jpg */}
              <div className="relative z-10 rounded-[50px] overflow-hidden shadow-[0_40px_80px_-15px_rgba(0,0,0,0.15)] border-[12px] border-white bg-white aspect-[4/5]">
                <img 
                  src={IMAGE_PATHS.hero.main} 
                  alt="ZMW Digital Professional" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800";
                  }}
                />
              </div>

              {/* VIP Professional Badge */}
              <div className="absolute -left-12 bottom-12 z-20 group">
                <div className="relative w-36 h-36 lg:w-44 lg:h-44 flex items-center justify-center">
                  <div className="absolute inset-0 border-4 border-dashed border-[#ED4F25]/30 rounded-full animate-[spin_20s_linear_infinite]"></div>
                  
                  <div className="w-32 h-32 lg:w-40 lg:h-40 bg-[#3D424B] rounded-full shadow-2xl flex flex-col items-center justify-center p-4 text-center border-4 border-white transition-transform duration-500 group-hover:scale-110">
                    <p className="text-[#ED4F25] font-black text-[9px] lg:text-[10px] uppercase tracking-widest mb-1">Grow Business</p>
                    <div className="h-[1px] w-8 bg-white/20 mb-2"></div>
                    <p className="text-white font-black text-xs lg:text-sm uppercase tracking-tighter">ZMW Digital</p>
                    <div className="mt-2 bg-[#ED4F25] p-2 rounded-lg shadow-lg">
                      <Rocket size={18} className="text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
