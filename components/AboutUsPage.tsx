import React, { useEffect } from 'react';
import { Award, Users, Briefcase, Globe, Lightbulb, Rocket, CheckCircle2 } from 'lucide-react';
import Team from './Team';
import WhyChooseUs from './WhyChooseUs';
import { IMAGE_PATHS } from '../imagePaths';

const AboutUsPage: React.FC = () => {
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

    const revealElements = document.querySelectorAll('#about-page .reveal');
    revealElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const stats = [
    { label: 'Years Experience', value: '6+', icon: Briefcase },
    { label: 'Projects Completed', value: '1200+', icon: CheckCircle2 },
    { label: 'Happy Clients', value: '1k+', icon: Users },
    { label: 'Awards Won', value: '15+', icon: Award },
  ];

  return (
    <div id="about-page" className="bg-white">
      {/* Hero Section */}
      <section className="relative pt-40 pb-20 bg-[#FFF9F8] overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white rounded-full shadow-sm border border-[#ED4F25]/10 reveal reveal-up">
              <Rocket size={14} className="text-[#ED4F25]" />
              <span className="font-extrabold text-[#3D424B] uppercase tracking-wider text-[11px]">Who We Are</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-[#3D424B] mb-8 leading-tight reveal reveal-up delay-100">
              We Are The <span className="text-[#ED4F25]">Architects</span> <br /> of Digital Future
            </h1>
            <p className="text-lg text-[#3D424B]/70 max-w-3xl mx-auto leading-relaxed mb-10 reveal reveal-up delay-200">
              ZMW Digital Agency is a full-service creative powerhouse. We combine strategy, design, and technology to build brands that matter in a connected world.
            </p>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#FEF2F2] -skew-x-12 translate-x-1/4 -z-0"></div>
      </section>

      {/* Main Content - Story & Vision */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
             <div className="lg:w-1/2 reveal reveal-right">
                <div className="relative rounded-[40px] overflow-hidden shadow-2xl border-8 border-white group">
                   <img 
                     src={IMAGE_PATHS.about.main} 
                     alt="Our Agency" 
                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                     onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"; }}
                   />
                   <div className="absolute bottom-0 left-0 bg-[#ED4F25] text-white p-5 md:p-8 rounded-tr-[30px] md:rounded-tr-[40px]">
                      <p className="font-black text-2xl md:text-4xl">10+</p>
                      <p className="text-xs md:text-sm font-bold uppercase tracking-widest">Years of Excellence</p>
                   </div>
                </div>
             </div>
             <div className="lg:w-1/2 reveal reveal-left">
                <h2 className="text-4xl font-black text-[#3D424B] mb-6">Driven by Passion, <br/><span className="text-[#ED4F25]">Defined by Results.</span></h2>
                <p className="text-lg text-[#3D424B]/80 mb-6 leading-relaxed">
                  Founded in Punjab, Pakistan, ZMW Digital Agency started with a simple mission: to help businesses navigate the complex digital landscape with ease and elegance.
                </p>
                <p className="text-lg text-[#3D424B]/80 mb-8 leading-relaxed">
                  Over the years, we have grown into a global team of innovators, designers, and developers. We don't just build websites; we build digital ecosystems that drive growth, engagement, and loyalty.
                </p>
                
                <div className="grid grid-cols-2 gap-6">
                   {stats.map((stat, i) => (
                     <div key={i} className="bg-[#F8FAFC] p-6 rounded-2xl border border-gray-100 hover:border-[#ED4F25]/30 transition-all group hover:-translate-y-1 hover:shadow-lg hover:bg-[#ED4F25]">
                        <stat.icon className="text-[#ED4F25] mb-3 group-hover:scale-110 transition-transform group-hover:text-white" size={32} />
                        <h3 className="text-3xl font-black text-[#3D424B] group-hover:text-white transition-colors">{stat.value}</h3>
                        <p className="text-sm text-[#3D424B]/60 font-bold uppercase tracking-wider group-hover:text-white/80 transition-colors">{stat.label}</p>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* VIP Values Section */}
      <section className="py-24 bg-[#3D424B] text-white relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
            <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#ED4F25] rounded-full blur-[150px]"></div>
         </div>
         
         <div className="container mx-auto px-6 relative z-10">
            <div className="text-center mb-16 reveal reveal-up">
               <h2 className="text-4xl md:text-5xl font-black mb-4">Our Core Values</h2>
               <p className="text-white/70 max-w-2xl mx-auto text-lg">The principles that guide every pixel we design and every line of code we write.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
               {[
                 { title: "Client First", desc: "Your success is our success. We treat your business like our own.", icon: Users },
                 { title: "Innovation", desc: "We stay ahead of the curve, using the latest tech to give you an edge.", icon: Lightbulb },
                 { title: "Transparency", desc: "No hidden fees, no jargon. Just honest work and clear communication.", icon: Globe }
               ].map((val, idx) => (
                 <div key={idx} className="bg-white/5 backdrop-blur-sm p-10 rounded-[30px] border border-white/10 hover:bg-[#ED4F25] transition-all duration-300 reveal reveal-scale hover:-translate-y-2 group hover:shadow-2xl" style={{ animationDelay: `${idx * 100}ms` }}>
                    <div className="w-16 h-16 bg-[#ED4F25] rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-[#ED4F25]/20 transition-colors group-hover:bg-white">
                       <val.icon size={32} className="text-white transition-colors group-hover:text-[#ED4F25]" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{val.title}</h3>
                    <p className="text-white/70 leading-relaxed group-hover:text-white transition-colors">{val.desc}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* Reuse Existing Components */}
      <WhyChooseUs />
      <Team />
      
      {/* CTA */}
      <section className="py-24 bg-white text-center">
         <div className="container mx-auto px-6 reveal reveal-up">
            <h2 className="text-4xl md:text-6xl font-black text-[#3D424B] mb-8">Ready to Elevate Your Brand?</h2>
            <a href="/contact" className="inline-flex items-center gap-3 bg-[#ED4F25] text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-[#3D424B] transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
               Start Your Project <Rocket size={24} />
            </a>
         </div>
      </section>
    </div>
  );
};

export default AboutUsPage;