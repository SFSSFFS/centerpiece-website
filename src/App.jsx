
import { useState } from 'react'
import './App.css'
import PaperScene from './PaperScene'
function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <main>
     
     <header className="site-header">
  <a href="#" className="brand">
    CENTERPIECE<span>.</span>
  </a>

  <button
    className="menu-toggle"
    onClick={() => setMenuOpen(!menuOpen)}
    aria-label="Toggle navigation"
    aria-expanded={menuOpen}
  >
    {menuOpen ? '✕' : '☰'}
  </button>

  <nav className={`main-nav ${menuOpen ? 'menu-open' : ''}`}>
    <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
    <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
    <a href="#portfolio" onClick={() => setMenuOpen(false)}>Portfolio</a>
    <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
    <a href="#contact" className="nav-cta" onClick={() => setMenuOpen(false)}>
      Let's Talk
    </a>
  </nav>
</header>
      <section className="hero-section" id="home">
       <div className="hero-content" data-aos="fade-up">
          <div className="hero-eyebrow">
            Events · Design · Experiences
          </div>

          <h1 className="hero-title">
            We Create
            <br />
            Moments That
            <br />
            <span>Matter.</span>
          </h1>

          <p className="hero-description">
            From unforgettable celebrations to extraordinary
            experiences, we bring your vision to life through
            thoughtful design and exceptional execution.
          </p>

          <div className="hero-actions">
            <a href="#portfolio" className="primary-link">
              Explore Our Work
            </a>
            <a href="#contact" className="secondary-link">
              Start Your Event ↗
            </a>
          </div>
        </div>
<div
  className="hero-visual"
  data-aos="fade-left"
  data-aos-delay="200"
>
  <PaperScene />
</div>
        <div className="hero-index" data-aos="fade-left" data-aos-delay="400">
  01 / 04
</div>
      </section>

      <section className="portfolio-section" id="portfolio">
        <div className="section-heading">
          <span className="hero-eyebrow">A Collection of Moments</span>
          <h2>Our Selected <span>Work</span></h2>
          <p>Every detail tells a story. Every celebration leaves a memory.</p>
        </div>

        <div className="portfolio-grid">
        <article className="portfolio-card portfolio-card-large" data-aos="fade-up">
            <img src="/images/event-01.jpg" alt="Event decoration by Centerpiece Group" />
            <div className="portfolio-overlay">
              <span>01</span>
              <h3>Unforgettable Celebrations</h3>
            </div>
          </article>

          <article className="portfolio-card" data-aos="fade-up" data-aos-delay="150">
            <img src="/images/event-02.jpg" alt="Event styling by Centerpiece Group" />
            <div className="portfolio-overlay">
              <span>02</span>
              <h3>Thoughtful Details</h3>
            </div>
          </article>

          <article className="portfolio-card" data-aos="fade-up" data-aos-delay="300">
            <img src="/images/event-03.jpg" alt="Event design by Centerpiece Group" />
            <div className="portfolio-overlay">
              <span>03</span>
              <h3>Moments to Remember</h3>
            </div>
          </article>
        </div>
      </section>


      <section className="services-section" id="services">
        <div className="section-heading">
          <span className="hero-eyebrow">What We Do</span>
          <h2>Turning Vision Into <span>Experience</span></h2>
          <p>
            Transforming ordinary spaces into extraordinary experiences.
          </p>
        </div>

        <div className="services-grid">
          <article className="service-card" data-aos="fade-up">
            <span className="service-number">01</span>
            <h3>Events</h3>
            <p>
              Creating memorable events with thoughtful details
              and seamless execution.
            </p>
            <span className="service-arrow">↗</span>
          </article>

          <article className="service-card" data-aos="fade-up" data-aos-delay="100">
            <span className="service-number">02</span>
            <h3>Weddings</h3>
            <p>
              Bringing wedding visions to life through beautiful
              spaces and meaningful moments.
            </p>
            <span className="service-arrow">↗</span>
          </article>

          <article className="service-card" data-aos="fade-up" data-aos-delay="200">
            <span className="service-number">03</span>
            <h3>Rentals</h3>
            <p>
              Providing event essentials and carefully selected
              elements for your occasion.
            </p>
            <span className="service-arrow">↗</span>
          </article>

          <article className="service-card" data-aos="fade-up" data-aos-delay="300">
            <span className="service-number">04</span>
            <h3>Production & Planning</h3>
            <p>
              Coordinating the planning and production behind
              extraordinary experiences.
            </p>
            <span className="service-arrow">↗</span>
          </article>
        </div>
      </section>


      <section className="about-section" id="about">
        <div className="about-image" data-aos="fade-right">
          <img
            src="/images/event-03.jpg"
            alt="Creative event design by Centerpiece Group"
          />
        </div>

       <div className="about-content" data-aos="fade-left" data-aos-delay="200">
          <span className="hero-eyebrow">The Centerpiece Experience</span>

          <h2>
            More Than Events.
            <br />
            <span>Creating Experiences.</span>
          </h2>

          <p>
            Transforming ordinary spaces into extraordinary
            experiences. From weddings and special events to
            production and planning, every detail contributes
            to creating moments worth remembering.
          </p>

          <a href="#contact" className="primary-link">
            Let's Create Together
          </a>
        </div>
      </section>


      <section className="contact-section" id="contact">
        <div className="contact-content" data-aos="fade-up">
          <span className="hero-eyebrow">Let's Make It Happen</span>

          <h2>
            Have an Event
            <br />
            in <span>Mind?</span>
          </h2>

          <p>
            Tell us about your vision. Let's create something
            extraordinary together.
          </p>

          <a
            href="https://wa.me/250783107768"
            target="_blank"
            rel="noreferrer"
            className="primary-link"
          >
            Discuss Your Event ↗
          </a>
        </div>

        <div className="contact-note" data-aos="fade-left" data-aos-delay="200">
          <span>EVENTS · WEDDINGS · RENTALS</span>
          <p>Every great experience starts with a conversation.</p>
        </div>
      </section>

      <footer className="site-footer" data-aos="fade-up">
        <a href="#" className="brand">
          CENTERPIECE<span>.</span>
        </a>

        <p>Creating experiences worth remembering.</p>

        <span>© 2026 Centerpiece Group. All rights reserved.</span>
      </footer>


    </main>
  )
}

export default App

