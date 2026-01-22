
import React from 'react';
import { ArrowRight, LineChart, Lightbulb, Users, UserCheck } from 'lucide-react';

const WhyChooseUs: React.FC = () => {
  const features = [
    {
      title: 'Digital Growths',
      desc: 'We empower your business with data-driven digital strategies that enhance visibility, engagement, and long-term success.',
      icon: LineChart
    },
    {
      title: 'Digital Solutions',
      desc: 'From website design to digital marketing, we craft customized solutions that help your brand grow in the digital world.',
      icon: Lightbulb
    },
    {
      title: 'Best Consultancy',
      desc: 'Our expert advisors guide you with result-oriented strategies that ensure your business stays ahead of the competition.',
      icon: Users
    },
    {
      title: 'Expert Developers',
      desc: 'Our development team turns your ideas into functional, scalable, and high-performance digital products.',
      icon: UserCheck
    }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Content */}
          <div className="lg:w-1/2 reveal reveal-right">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-1 bg-[#ED4F25] rounded-full"></div>
              <span className="text-[#3D424B] font-black text-xs uppercase tracking-[0.4em]">Why Choose us</span>
            </div>
            
            <h2 className="text-5xl lg:text-7xl font-black text-[#3D424B] mb-10 leading-[1] tracking-tighter">
              Creative <br />
              <span className="text-[#ED4F25]">Intelligence</span>
            </h2>
            
            <p className="text-[#3D424B]/80 text-lg leading-relaxed mb-10 max-w-xl font-medium">
              At ZMW Digital, we don't just design we create experiences that drive measurable growth. Our expertise combines creative innovation, technical precision, and marketing intelligence to deliver exceptional results.
            </p>
            
            <p className="text-[#3D424B] font-black text-2xl mb-12 italic border-l-4 border-[#ED4F25] pl-6">
              Elevating brands through strategic design and digital excellence.
            </p>
            
            <a 
              href="#contact" 
              className="inline-flex items-center gap-4 bg-[#ED4F25] text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-[#3D424B] transition-all group shadow-2xl shadow-[#ED4F25]/30 hover:-translate-y-2 active:scale-95"
            >
              Start Your Project 
              <ArrowRight className="group-hover:translate-x-2 transition-transform" strokeWidth={3} />
            </a>
          </div>

          {/* Right Cards Grid */}
          <div className="lg:w-1/2 grid sm:grid-cols-2 gap-8">
            {features.map((item, idx) => (
              <div 
                key={idx} 
                className={`bg-[#FEF2F2] p-10 rounded-[45px] border-2 border-transparent hover:border-[#ED4F25]/10 hover:bg-[#ED4F25] hover:shadow-[0_40px_80px_rgba(237,79,37,0.2)] transition-all duration-700 group transform hover:-translate-y-4 cursor-default vip-card reveal reveal-up delay-${idx * 100}`}
              >
                <div className="mb-10 w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg transform group-hover:rotate-[-12deg] transition-all duration-500">
                  <item.icon size={36} className="text-[#ED4F25]" strokeWidth={2} />
                </div>
                <h4 className="text-2xl font-black text-[#3D424B] mb-4 group-hover:text-white transition-colors duration-500">
                  {item.title}
                </h4>
                <p className="text-[#3D424B]/70 leading-relaxed font-medium group-hover:text-white/90 transition-colors duration-500">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
