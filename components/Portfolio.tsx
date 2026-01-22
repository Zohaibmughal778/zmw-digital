
import React, { useState, useMemo, useEffect } from 'react';
import { PORTFOLIO } from '../constants';

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [visibleCount, setVisibleCount] = useState(6);
  const categories = ['All', 'Web Design', 'Graphic Design', 'App Development', 'UI/UX', 'Marketing'];

  const filteredProjects = useMemo(
    () =>
      filter === 'All'
        ? PORTFOLIO
        : PORTFOLIO.filter(p => p.category === filter),
    [filter]
  );

  useEffect(() => {
    // Reset visible count when filter changes
    setVisibleCount(6);
  }, [filter]);

  useEffect(() => {
    const revealCallback = (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    };

    const observer = new IntersectionObserver(revealCallback, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    const revealElements = document.querySelectorAll('#portfolio .reveal');
    revealElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [filteredProjects, visibleCount]);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 12);
  };

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="container mx-auto px-6 text-center mb-16 reveal reveal-up">
        <h3 className="text-[#ED4F25] font-black tracking-[0.4em] uppercase mb-4 text-xs">Our Works</h3>
        <h2 className="text-4xl md:text-6xl font-black text-[#3D424B] tracking-tight">Showcasing Excellence</h2>
        
        <div className="flex flex-wrap justify-center gap-4 mt-16">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-8 py-3 rounded-full font-black text-sm uppercase tracking-widest transition-all duration-500 ${
                filter === cat 
                ? 'bg-[#ED4F25] text-white shadow-2xl scale-110' 
                : 'bg-white text-[#3D424B] border-2 border-[#3D424B]/10 hover:border-[#ED4F25] hover:text-[#ED4F25]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredProjects.slice(0, visibleCount).map((project, idx) => (
          <div 
            key={project.id} 
            className={`group relative overflow-hidden rounded-[40px] bg-[#3D424B] aspect-[4/3] reveal reveal-scale delay-${(idx % 3) * 100} vip-card shadow-lg hover:shadow-2xl transition-all duration-500`}
          >
            {/* Project Image - Loads from public/images/portfolio/ */}
            <div className="w-full h-full overflow-hidden">
              <img 
                src={project.image} 
                alt={project.title} 
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                onError={(e) => {
                  // Fallback if user hasn't added the image to the folder yet
                  (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${project.id}/800/600`;
                }}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#ED4F25] via-[#ED4F25]/80 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8 md:p-10 transform translate-y-4 group-hover:translate-y-0">
              <span className="text-white/80 font-black text-xs uppercase tracking-[0.3em] mb-3">{project.category}</span>
              <h4 className="text-white text-2xl md:text-3xl font-black leading-tight mb-6">{project.title}</h4>
              <button className="w-fit text-white flex items-center gap-3 font-black text-sm uppercase tracking-widest border-b-2 border-white pb-2 hover:gap-6 transition-all duration-300">
                View Project 
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {visibleCount < filteredProjects.length && (
        <div className="text-center mt-16 reveal reveal-up">
          <button 
            onClick={handleLoadMore}
            className="bg-[#ED4F25] text-white px-10 py-4 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-[#3D424B] transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1"
          >
            View More Projects
          </button>
        </div>
      )}
    </section>
  );
};

export default Portfolio;
