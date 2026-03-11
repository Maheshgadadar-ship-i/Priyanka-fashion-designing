import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { galleryImages } from '../data/sampleData';
import './Gallery.css';

const categories = ['All', 'Bridal', 'Evening', 'Traditional', 'Formal', 'Casual'];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <div className="gallery-page" id="gallery-page">
      <div className="gallery-page__hero">
        <div className="gallery-page__hero-bg"></div>
        <div className="container">
          <span className="section-subtitle animate-fade-in-down">Our Portfolio</span>
          <h1 className="section-title animate-fade-in-up delay-1">Design Gallery</h1>
          <p className="gallery-page__intro animate-fade-in-up delay-2">
            Explore our collection of bespoke fashion creations — each piece tells a unique story.
          </p>
        </div>
      </div>

      <div className="container section">
        {/* Category Filter */}
        <div className="gallery-page__filters animate-fade-in-up">
          {categories.map(cat => (
            <button
              key={cat}
              className={`gallery-page__filter-btn ${activeCategory === cat ? 'gallery-page__filter-btn--active' : ''}`}
              onClick={() => setActiveCategory(cat)}
              id={`filter-${cat.toLowerCase()}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="gallery-page__grid">
          {filtered.map((img, i) => (
            <div
              key={img.id}
              className="gallery-page__item"
              style={{ animationDelay: `${i * 0.1}s`, '--item-color': img.color }}
            >
              <div className="gallery-page__card">
                <div className="gallery-page__image-wrap">
                  <div
                    className="gallery-page__image"
                    style={{
                      background: img.image 
                        ? `url(${img.image}) center/cover no-repeat`
                        : `linear-gradient(135deg, ${img.color}40 0%, ${img.color}15 50%, ${img.color}30 100%)`
                    }}
                  >
                    {!img.image && (
                      <span className="gallery-page__icon">
                        {img.category === 'Bridal' ? '👗' :
                          img.category === 'Evening' ? '✨' :
                            img.category === 'Traditional' ? '🪷' :
                              img.category === 'Formal' ? '🤵' : '👕'}
                      </span>
                    )}
                  </div>
                  <div className="gallery-page__overlay">
                    <Link to="/request" className="btn btn-primary btn-sm">
                      Request Similar <FiArrowRight />
                    </Link>
                  </div>
                </div>
                <div className="gallery-page__details">
                  <span className="gallery-page__category">{img.category}</span>
                  <h3 className="gallery-page__title">{img.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="gallery-page__empty">
            <p>No designs found in this category. Check back soon!</p>
          </div>
        )}

        {/* CTA */}
        <div className="gallery-page__bottom-cta">
          <p>Love what you see? Let us create something unique for you.</p>
          <Link to="/request" className="btn btn-primary btn-lg">
            Request a Custom Design <FiArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
