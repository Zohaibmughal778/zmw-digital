import React, { useEffect } from 'react';
import { Users, Heart, Zap, Coffee, ArrowRight, Target, Shield } from 'lucide-react';
import Team from './Team';

const TeamPage: React.FC = () => {
  useEffect(() => {
    const revealCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    };

    const observer = new IntersectionObserver(revealCallback, {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    });

    const revealElements = document.querySelectorAll('#team-page .reveal');
    revealElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const cultureValues = [
    { icon: Target, title: "Visionary Thinking", desc: "We don't just follow trends; we set them. Our team is constantly pushing boundaries." },
    { icon: Heart, title: "Passion First", desc: "We love what we do, and it shows in every pixel, line of code, and strategy we create." },
    { icon: Zap, title: "Fast Execution", desc: "Speed matters. We deliver premium quality at a pace that keeps you ahead of the curve." },
    { icon: Shield, title: "Uncompromised Quality", desc: "Excellence is our habit. We don't settle for 'good enough'we aim for perfection." },
  ];

  return (
    <div id="team-page" className="bg-white">
      {/* 1. VIP Hero Section */}
      <section className="relative pt-40 pb-20 bg-[#FFF9F8] overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#FEF2F2] -skew-x-12 translate-x-1/4 -z-0"></div>
        <div className="container mx-auto px-6 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white rounded-full shadow-sm border border-[#ED4F25]/10 reveal reveal-up">
              <Users size={14} className="text-[#ED4F25]" />
              <span className="font-extrabold text-[#3D424B] uppercase tracking-wider text-[11px]">Meet The Squad</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-[#3D424B] mb-8 leading-tight reveal reveal-up delay-100">
              The Minds Behind <br /> <span className="text-[#ED4F25]">The Magic</span>
            </h1>
            <p className="text-lg text-[#3D424B]/70 max-w-3xl mx-auto leading-relaxed mb-10 reveal reveal-up delay-200">
              We are a collective of dreamers, doers, and digital architects. United by a passion for innovation, we build brands that leave a legacy.
            </p>
        </div>
      </section>

      {/* 2. Culture Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 reveal reveal-up">
            <h2 className="text-4xl font-black text-[#3D424B] mb-4">Our Culture Code</h2>
            <p className="text-[#3D424B]/60 max-w-2xl mx-auto">The values that drive our daily work and long-term success.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {cultureValues.map((val, idx) => (
              <div key={idx} className="bg-[#F8FAFC] p-8 rounded-[30px] hover:bg-[#ED4F25] group transition-all duration-500 hover:-translate-y-2 hover:shadow-xl reveal reveal-scale" style={{ animationDelay: `${idx * 100}ms` }}>
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:rotate-12 transition-transform duration-500">
                  <val.icon size={28} className="text-[#ED4F25]" />
                </div>
                <h3 className="text-xl font-bold text-[#3D424B] mb-3 group-hover:text-white transition-colors">{val.title}</h3>
                <p className="text-[#3D424B]/60 leading-relaxed group-hover:text-white/90 transition-colors">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. The Team Grid (Reusing existing component) */}
      <div className="reveal reveal-up">
        <Team />
      </div>

      {/* 4. Join Us CTA */}
      <section className="py-24 bg-[#FFF9F8] relative overflow-hidden">
         <div className="container mx-auto px-6 relative z-10 text-center reveal reveal-up">
            <div className="inline-block p-4 rounded-full bg-white mb-6 shadow-md">
               <Coffee size={32} className="text-[#ED4F25]" />
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-[#3D424B] mb-8">Want to Join the League?</h2>
            <p className="text-[#3D424B]/70 max-w-2xl mx-auto text-lg mb-10">
               We are always looking for talented individuals who are passionate about digital innovation. If you think you have what it takes, let's talk.
            </p>
            <a href="/contact" className="inline-flex items-center gap-3 bg-[#ED4F25] text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-[#3D424B] transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
               Apply Now <ArrowRight size={24} />
            </a>
         </div>
      </section>
    </div>
  );
};

export default TeamPage;