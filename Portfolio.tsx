import React, { useState, useMemo } from 'react';
import { portfolioItems, portfolioCategories } from '../portfolioData';
import './Portfolio.css'; // We will create this file for styling

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') {
      return portfolioItems;
    }
    return portfolioItems.filter(item => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="portfolio-section">
      <div className="portfolio-header">
        <h2>Our Works</h2>
        <p>Showcasing Excellence</p>
      </div>
      
      <div className="portfolio-filters">
        {portfolioCategories.map(category => (
          <button 
            key={category} 
            onClick={() => setActiveCategory(category)}
            className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="portfolio-grid">
        {filteredItems.map(item => (
          <div key={item.id} className="portfolio-item">
            <div className="portfolio-image-container">
              <img src={item.image} alt={item.title} className="portfolio-image" />
            </div>
            <div className="portfolio-item-info">
              <h3>{item.title}</h3>
              <p>{item.category}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;