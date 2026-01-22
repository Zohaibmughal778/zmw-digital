
import React from 'react';
import { Search, PenTool, Layout, BarChart3 } from 'lucide-react';

const StrategySection: React.FC = () => {
  const strategies = [
    {
      icon: Search,
      title: "Research & Strategy Development"
    },
    {
      icon: PenTool,
      title: "Creative Design & Brand Identity"
    },
    {
      icon: Layout,
      title: "Development & Digital Execution"
    },
    {
      icon: BarChart3,
      title: "Marketing & Growth Optimization"
    }
  ];

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          
          {/* Header Card */}
          <div className="bg-[#F8FAFC] rounded-[30px] p-8 flex flex-col justify-center items-center text-center shadow-sm min-h-[220px] reveal reveal-scale">
            <h2 className="text-3xl font-black text-[#3D424B] leading-tight">
              Our <br /> Marketing <br />
              <span className="text-[#ED4F25]">Strategy</span>
            </h2>
          </div>

          {/* Strategy Steps */}
          {strategies.map((item, index) => {
            const Icon = item.icon;
            const delayClasses = ["delay-100", "delay-200", "delay-300", "delay-400"];
            return (
              <div 
                key={index}
                className={`bg-[#FEF2F2] rounded-[30px] p-8 flex flex-col items-center justify-center text-center group hover:bg-[#ED4F25] transition-all duration-500 cursor-default shadow-sm min-h-[220px] reveal reveal-up ${delayClasses[index]}`}
              >
                <div className="mb-6 transform group-hover:scale-125 transition-all duration-500">
                  <Icon className="w-10 h-10 text-[#ED4F25] group-hover:text-white transition-colors duration-500" strokeWidth={1.5} />
                </div>
                <p className="text-[#3D424B] font-bold text-sm lg:text-base leading-snug group-hover:text-white transition-colors duration-500 uppercase tracking-tight">
                  {item.title}
                </p>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default StrategySection;
