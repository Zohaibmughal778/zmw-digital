
import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { IMAGE_PATHS } from '../imagePaths';

const CTASection: React.FC = () => {
  return (
    <section className="relative py-32 lg:py-48 overflow-hidden group">
      {/* Background Image with Parallax-like fixed effect and Dark Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-fixed bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
        style={{ backgroundImage: `url("${IMAGE_PATHS.cta.bg}")` }}
      >
        <div className="absolute inset-0 bg-[#3D424B]/90 backdrop-blur-[2px]"></div>
      </div>

      {/* Decorative Glows */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#ED4F25]/20 rounded-full blur-[150px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        {/* Small Tagline */}
        <div className="flex items-center justify-center gap-3 mb-8 reveal reveal-scale">
          <Sparkles size={20} className="text-[#ED4F25]" />
          <span className="text-white font-black uppercase tracking-[0.5em] text-xs">Let's Work Together</span>
          <Sparkles size={20} className="text-[#ED4F25]" />
        </div>

        <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-8 leading-[1.1] max-w-5xl mx-auto reveal reveal-up delay-100">
          Ready To Take Your Digital <br />
          Marketing <span className="text-[#ED4F25] relative inline-block">
            To the Next Level!
            <div className="absolute bottom-2 left-0 w-full h-3 bg-[#ED4F25]/20 -rotate-1 -z-10"></div>
          </span>
        </h2>
        
        <p className="text-white/70 text-lg md:text-xl max-w-3xl mx-auto mb-16 leading-relaxed font-medium reveal reveal-up delay-200">
          Effective SEO strategies not only elevate a website's visibility but also drive targeted traffic, enhance user experience, and ensure long-term brand authority. Let our experts craft your roadmap to success.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-8 reveal reveal-scale delay-300">
          <a 
            href="#contact" 
            className="group/btn relative px-12 py-5 bg-[#ED4F25] text-white font-black rounded-2xl text-xl hover:bg-white hover:text-[#ED4F25] transition-all duration-500 shadow-2xl shadow-[#ED4F25]/40 hover:-translate-y-2 flex items-center gap-3"
          >
            Get Started Now
            <ArrowRight size={24} className="group-hover/btn:translate-x-2 transition-transform" strokeWidth={3} />
            <div className="absolute inset-0 rounded-2xl border-2 border-[#ED4F25] opacity-0 group-hover/btn:opacity-100 scale-110 group-hover/btn:scale-100 transition-all"></div>
          </a>
          
          <a 
            href="#contact" 
            className="px-12 py-5 bg-transparent border-2 border-white/20 text-white font-black rounded-2xl text-xl hover:bg-white/10 hover:border-white transition-all duration-500 backdrop-blur-md hover:-translate-y-2"
          >
            Request Consultation
          </a>
        </div>

        {/* Bottom decorative line */}
        <div className="mt-24 w-40 h-1 bg-gradient-to-r from-transparent via-[#ED4F25] to-transparent mx-auto reveal reveal-scale delay-400"></div>
      </div>
    </section>
  );
};

export default CTASection;
