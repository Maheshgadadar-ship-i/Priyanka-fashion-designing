import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiStar, FiChevronRight } from 'react-icons/fi';
import { features, testimonials, stats, galleryImages } from '../data/sampleData';
import './Home.css';

const Home = () => {
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.reveal').forEach((el) => {
      observerRef.current.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <div className="home" id="home-page">
      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="hero__bg-elements">
          <div className="hero__orb hero__orb--1"></div>
          <div className="hero__orb hero__orb--2"></div>
          <div className="hero__orb hero__orb--3"></div>
          <div className="hero__grid-pattern"></div>
        </div>

        <div className="hero__content container">
          <div className="hero__text">
            <span className="hero__badge animate-fade-in-down">
              ✦ Priyanka Fashion Designing
            </span>
            <h1 className="hero__title animate-fade-in-up delay-1">
              Crafting Your
              <span className="hero__title-accent"> Dream </span>
              Fashion
            </h1>
            <p className="hero__subtitle animate-fade-in-up delay-2">
              From bespoke bridal wear to stunning evening gowns — we bring your
              fashion vision to life with impeccable craftsmanship and attention
              to every detail.
            </p>
            <div className="hero__actions animate-fade-in-up delay-3">
              <Link to="/request" className="btn btn-primary btn-lg" id="hero-cta-request">
                Request a Design <FiArrowRight />
              </Link>
              <Link to="/gallery" className="btn btn-outline btn-lg" id="hero-cta-gallery">
                View Gallery
              </Link>
            </div>
            <div className="hero__stats-row animate-fade-in-up delay-4">
              {stats.map((stat, i) => (
                <div key={i} className="hero__stat">
                  <span className="hero__stat-number">{stat.number}</span>
                  <span className="hero__stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero__visual animate-scale-in delay-3">
            <div className="hero__card-stack">
              <div className="hero__fashion-card hero__fashion-card--1" style={{ backgroundImage: "url('/images/hero/bridal_model.png')" }}>
                <div className="hero__fashion-card-inner">
                  <span className="hero__fashion-icon">✨</span>
                  <span className="hero__fashion-label">Bridal Collection</span>
                </div>
              </div>
              <div className="hero__fashion-card hero__fashion-card--2" style={{ backgroundImage: "url('/images/hero/custom_tailoring.png')" }}>
                <div className="hero__fashion-card-inner">
                  <span className="hero__fashion-icon">✂️</span>
                  <span className="hero__fashion-label">Custom Tailoring</span>
                </div>
              </div>
              <div className="hero__fashion-card hero__fashion-card--3" style={{ backgroundImage: "url('/images/hero/premium_fabrics.png')" }}>
                <div className="hero__fashion-card-inner">
                  <span className="hero__fashion-icon">🧵</span>
                  <span className="hero__fashion-label">Premium Fabrics</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero__scroll-indicator">
          <span>Scroll to explore</span>
          <div className="hero__scroll-line"></div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="features section" id="features-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-subtitle">What We Offer</span>
            <div className="accent-line"></div>
            <h2 className="section-title">Our Premium Services</h2>
          </div>

          <div className="features__grid">
            {features.map((feature, i) => (
              <div key={i} className={`features__card glass-card reveal`} style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="features__icon">{feature.icon}</div>
                <h3 className="features__title">{feature.title}</h3>
                <p className="features__desc">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="how-it-works section" id="how-it-works-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-subtitle">Simple Process</span>
            <div className="accent-line"></div>
            <h2 className="section-title">How It Works</h2>
          </div>

          <div className="how-it-works__steps">
            <div className="how-it-works__step reveal">
              <div className="how-it-works__number">01</div>
              <div className="how-it-works__step-content">
                <h3>Submit Your Request</h3>
                <p>Fill out our design request form with your vision, fabric preferences, and style inspiration.</p>
              </div>
            </div>
            <div className="how-it-works__connector">
              <FiChevronRight />
            </div>
            <div className="how-it-works__step reveal">
              <div className="how-it-works__number">02</div>
              <div className="how-it-works__step-content">
                <h3>Design Consultation</h3>
                <p>Our expert designers review your request and schedule a personalized consultation.</p>
              </div>
            </div>
            <div className="how-it-works__connector">
              <FiChevronRight />
            </div>
            <div className="how-it-works__step reveal">
              <div className="how-it-works__number">03</div>
              <div className="how-it-works__step-content">
                <h3>Creation & Delivery</h3>
                <p>We craft your custom piece with premium materials and deliver it right to your doorstep.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== GALLERY PREVIEW ===== */}
      <section className="gallery-preview section" id="gallery-preview-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-subtitle">Our Creations</span>
            <div className="accent-line"></div>
            <h2 className="section-title">Featured Collection</h2>
          </div>

          <div className="gallery-preview__grid">
            {galleryImages.slice(0, 4).map((img, i) => (
              <div
                key={img.id}
                className="gallery-preview__item reveal"
                style={{ animationDelay: `${i * 0.15}s`, '--card-color': img.color }}
              >
                <div className="gallery-preview__image">
                  <div className="gallery-preview__placeholder" style={{ 
                    background: img.image ? `url(${img.image}) center/cover no-repeat` : `linear-gradient(135deg, ${img.color}33 0%, ${img.color}11 100%)` 
                  }}>
                    {!img.image && (
                      <span className="gallery-preview__category-icon">
                        {img.category === 'Bridal' ? '👗' : img.category === 'Evening' ? '✨' : img.category === 'Traditional' ? '🪷' : '🤵'}
                      </span>
                    )}
                  </div>
                </div>
                <div className="gallery-preview__info">
                  <span className="gallery-preview__category">{img.category}</span>
                  <h3 className="gallery-preview__title">{img.title}</h3>
                </div>
              </div>
            ))}
          </div>

          <div className="gallery-preview__cta reveal">
            <Link to="/gallery" className="btn btn-outline btn-lg">
              View Full Gallery <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="testimonials section" id="testimonials-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-subtitle">Client Love</span>
            <div className="accent-line"></div>
            <h2 className="section-title">What Our Clients Say</h2>
          </div>

          <div className="testimonials__grid">
            {testimonials.map((t, i) => (
              <div key={t.id} className="testimonials__card glass-card reveal" style={{ animationDelay: `${i * 0.12}s` }}>
                <div className="testimonials__stars">
                  {[...Array(5)].map((_, j) => (
                    <FiStar
                      key={j}
                      className={`testimonials__star ${j < t.rating ? 'testimonials__star--filled' : ''}`}
                    />
                  ))}
                </div>
                <p className="testimonials__text">&ldquo;{t.text}&rdquo;</p>
                <div className="testimonials__author">
                  <span className="testimonials__avatar">{t.avatar}</span>
                  <div>
                    <span className="testimonials__name">{t.name}</span>
                    <span className="testimonials__role">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="cta-banner section" id="cta-section">
        <div className="container">
          <div className="cta-banner__inner glass-card reveal">
            <div className="cta-banner__glow"></div>
            <div className="cta-banner__content">
              <span className="section-subtitle">Ready to Create Something Beautiful?</span>
              <h2 className="section-title">Let&apos;s Design Your Dream Outfit</h2>
              <p className="cta-banner__desc">
                Submit your design request today and our expert designers will bring
                your vision to life.
              </p>
              <Link to="/request" className="btn btn-primary btn-lg" id="cta-design-request">
                Start Your Design Journey <FiArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
