import React from 'react';
import Button from '../components/Button';
import CollectionCard from '../components/CollectionCard';

/* ─── Data ─────────────────────────────────────────────────────────────── */

const COLLECTIONS = [
  {
    name: 'Bridal',
    count: '24 pieces',
    image: 'images/maison-hero-03.jpg',
    alt: 'Bridal jewelry collection',
    href: '#collections',
  },
  {
    name: 'Everyday Elegance',
    count: '36 pieces',
    image: 'images/maison-doree-01.jpg',
    alt: 'Everyday gold jewelry',
    href: '#collections',
  },
  {
    name: 'Statement',
    count: '18 pieces',
    image: 'images/maison-doree-02.jpg',
    alt: 'Statement gold pieces',
    href: '#collections',
  },
  {
    name: 'Heritage',
    count: '12 pieces',
    image: 'images/maison-doree-03.jpg',
    alt: 'Heritage collection',
    href: '#collections',
  },
  {
    name: "Men's Collection",
    count: '15 pieces',
    image: 'images/maison-doree-04.jpg',
    alt: "Men's gold collection",
    href: '#collections',
  },
];

const TESTIMONIALS = [
  {
    name: 'Catherine W.',
    detail: 'Bridal Collection',
    avatar: 'images/avatar-01.jpg',
    text: "The attention to detail is extraordinary. My wedding set from Maison Dorée isn't just jewelry — it's a work of art that I'll cherish forever.",
  },
  {
    name: 'Michael T.',
    detail: 'Custom Design',
    avatar: 'images/avatar-02.jpg',
    text: 'Working with the design team to create a custom anniversary gift was seamless. They understood my vision and exceeded expectations.',
  },
  {
    name: 'Eleanor M.',
    detail: 'Heritage Collection',
    avatar: 'images/avatar-03.jpg',
    text: 'Three generations of my family have now worn pieces from Maison Dorée. The quality is unmatched and each piece tells our story.',
  },
];

/* ─── Component ─────────────────────────────────────────────────────────── */

const Home = () => {
  return (
    <main>
      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-content">
          <p className="text-label hero-tagline">Artisan Gold Jewelry Since 1987</p>
          <h1 className="heading-display hero-title">
            Where Gold<br />Becomes <em>Art</em>
          </h1>
          <p className="text-body hero-description">
            Each piece in our collection is handcrafted by master artisans,
            transforming the finest gold into wearable works of art that
            tell your unique story.
          </p>
          <div className="hero-actions">
            <Button href="#collections">Explore Collections</Button>
            <Button href="#story" variant="text">Our Heritage</Button>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-slide active" data-title="Serpentine Collection" data-price="From $2,400">
            <img src="images/maison-hero-01.jpg" alt="Serpentine gold jewelry collection" />
          </div>
          <div className="hero-slide" data-title="Aurora Pendant" data-price="From $4,850">
            <img src="images/maison-hero-02.jpg" alt="Aurora gold pendant necklace" />
          </div>
          <div className="hero-slide" data-title="Heritage Rings" data-price="From $3,200">
            <img src="images/maison-hero-03.jpg" alt="Heritage gold ring collection" />
          </div>
          <div className="hero-image-overlay">
            <p className="overlay-title" id="heroTitle">Serpentine Collection</p>
            <p className="overlay-price" id="heroPrice">From $2,400</p>
          </div>
        </div>
      </section>

      {/* ── Featured Piece ─────────────────────────────────────────────── */}
      <section className="featured-piece">
        <div className="container">
          <div className="featured-grid">
            <div className="featured-image-wrapper">
              <div className="featured-image">
                <img src="images/maison-hero-02.jpg" alt="Handcrafted gold necklace" />
              </div>
              <div className="featured-badge">New Arrival</div>
            </div>
            <div className="featured-content">
              <p className="text-label featured-label">Featured Piece</p>
              <h2 className="heading-display featured-title">Aurora Pendant</h2>
              <p className="text-body featured-description">
                Inspired by the ethereal dance of northern lights, the Aurora Pendant
                captures the fluid movement of light through hand-hammered 22-karat gold.
                Each surface catches and reflects light differently, creating a mesmerizing
                display of golden hues.
              </p>
              <div className="featured-details">
                <div className="detail-row">
                  <span className="detail-label">Material</span>
                  <span className="detail-value">22K Yellow Gold</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Weight</span>
                  <span className="detail-value">18.5 grams</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Chain Length</span>
                  <span className="detail-value">18 inches (adjustable)</span>
                </div>
              </div>
              <p className="featured-price">$4,850</p>
              <Button href="#contact">Inquire About This Piece</Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Collections ────────────────────────────────────────────────── */}
      <section className="collections" id="collections">
        <div className="container">
          <div className="section-header">
            <div className="section-header-left">
              <h2 className="heading-display section-title">Our Collections</h2>
              <p className="text-body section-subtitle">
                Discover pieces crafted for every chapter of your story
              </p>
            </div>
            <Button href="#" variant="text">View All Collections</Button>
          </div>

          <div className="collections-grid">
            {COLLECTIONS.map((col) => (
              <CollectionCard key={col.name} {...col} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Story ──────────────────────────────────────────────────── */}
      <section className="story" id="story">
        <div className="container">
          <div className="story-grid">
            <div className="story-content">
              <p className="text-label story-label">Our Heritage</p>
              <h2 className="heading-display story-title">
                Three Generations of Golden Mastery
              </h2>
              <p className="text-body story-text">
                Founded in 1987 by master goldsmith Henri Beaumont, Maison Dorée has
                remained a family atelier dedicated to the art of fine gold jewelry.
                What began in a small workshop in the heart of the jewelry district has
                blossomed into a celebrated house known for impeccable craftsmanship.
              </p>
              <p className="text-body story-text">
                Today, our third-generation artisans continue the tradition, blending
                time-honored techniques with contemporary design sensibilities. Every
                piece that leaves our workshop carries the weight of this legacy.
              </p>
              <div className="story-signature">
                <p className="signature-name">Isabelle Beaumont</p>
                <p className="signature-title">Creative Director</p>
              </div>
            </div>
            <div className="story-images">
              <div className="story-image">
                <img src="images/maison-doree-05.jpg" alt="Goldsmith at work" />
              </div>
              <div className="story-image">
                <img src="images/maison-doree-06.jpg" alt="Jewelry crafting detail" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Craftsmanship ──────────────────────────────────────────────── */}
      <section className="craftsmanship" id="craftsmanship">
        <div className="container">
          <div className="craft-grid">
            <div className="craft-content">
              <p className="text-label">The Art of Creation</p>
              <h2 className="heading-display craft-title">
                Crafted by Hand, Treasured Forever
              </h2>
              <p className="text-body craft-text">
                Each Maison Dorée piece undergoes a meticulous journey from concept to
                completion. Our artisans employ traditional goldsmithing techniques passed
                down through generations, ensuring every curve, texture, and finish meets
                our exacting standards.
              </p>
              <ul className="craft-list text-body">
                <li>Hand-selected materials from ethical sources</li>
                <li>Traditional lost-wax casting and hand-forging</li>
                <li>Multiple quality inspections at every stage</li>
                <li>Personalized finishing and custom sizing</li>
              </ul>
              <Button href="#contact">Commission a Custom Piece</Button>
            </div>
            <div className="craft-image-wrapper">
              <div className="craft-image">
                <img src="images/maison-doree-07.jpg" alt="Jewelry craftsmanship workshop" />
              </div>
              <div className="craft-stats">
                <div className="stat-item">
                  <p className="stat-number">37</p>
                  <p className="stat-label">Years of Excellence</p>
                </div>
                <div className="stat-item">
                  <p className="stat-number">12</p>
                  <p className="stat-label">Master Artisans</p>
                </div>
                <div className="stat-item">
                  <p className="stat-number">8K+</p>
                  <p className="stat-label">Pieces Created</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ───────────────────────────────────────────────── */}
      <section className="testimonials">
        <div className="container">
          <div className="testimonials-header">
            <p className="text-label">Client Stories</p>
            <h2 className="heading-display testimonials-title">Treasured by Many</h2>
            <p className="text-body testimonials-subtitle">
              What our clients say about their Maison Dorée experience
            </p>
          </div>

          <div className="testimonials-grid">
            {TESTIMONIALS.map((t) => (
              <div className="testimonial-card" key={t.name}>
                <div className="testimonial-stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">
                    <img src={t.avatar} alt={t.name} />
                  </div>
                  <div className="testimonial-info">
                    <p className="testimonial-name">{t.name}</p>
                    <p className="testimonial-detail">{t.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ────────────────────────────────────────────────────── */}
      <section className="contact" id="contact">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-content">
              <p className="text-label">Visit Our Atelier</p>
              <h2 className="heading-display contact-title">
                Experience Maison Dorée
              </h2>
              <p className="text-body contact-text">
                We invite you to visit our atelier for a personal consultation.
                Discover our collections in an intimate setting and work with our
                designers to create something truly unique.
              </p>

              <div className="contact-details">
                <div className="contact-item">
                  <p className="contact-item-label">Address</p>
                  <p className="contact-item-value">
                    742 Fifth Avenue, Suite 1200<br />
                    New York, NY 10019
                  </p>
                </div>
                <div className="contact-item">
                  <p className="contact-item-label">Hours</p>
                  <p className="contact-item-value">
                    Tuesday – Saturday, 10:00 AM to 06:00 PM<br />
                    Sunday – Monday, By Appointment
                  </p>
                </div>
                <div className="contact-item">
                  <p className="contact-item-label">Contact</p>
                  <p className="contact-item-value">
                    <a href="tel:+12125551234">+1 (212) 555-1234</a><br />
                    <a href="mailto:hello@maisondoree.com">hello@maisondoree.com</a>
                  </p>
                </div>
              </div>
            </div>

            <div className="contact-form-wrapper">
              <h3 className="form-title">Request an Appointment</h3>
              <form id="appointmentForm">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Full Name</label>
                  <input type="text" id="name" name="name" className="form-input" required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="email" className="form-input" required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" name="phone" className="form-input" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="message">Tell Us About Your Visit</label>
                  <textarea
                    id="message"
                    name="message"
                    className="form-textarea"
                    placeholder="Interested in a specific collection? Planning a custom piece?"
                  />
                </div>
                <button type="submit" className="form-submit">Request Appointment</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
