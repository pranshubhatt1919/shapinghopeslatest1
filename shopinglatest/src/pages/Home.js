import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Expert Occupational Therapy Services</h1>
          <p>Restoring independence, enhancing lives. Your journey to better health starts here.</p>
          <div className="hero-buttons">
            <Link to="/contact" className="btn btn-primary">Book Appointment</Link>
            <Link to="/about" className="btn btn-secondary">Learn More</Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section" id="services">
        <div className="section-header">
          <h2>Our Services</h2>
          <p>Comprehensive occupational therapy solutions tailored to your needs</p>
        </div>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">
              <i className="fas fa-hand-holding-heart"></i>
            </div>
            <h3>Rehabilitation Therapy</h3>
            <p>Specialized interventions to help patients regain daily living skills after injury or illness.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">
              <i className="fas fa-child"></i>
            </div>
            <h3>Pediatric Therapy</h3>
            <p>Supporting children to develop motor skills, sensory processing, and social capabilities.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">
              <i className="fas fa-brain"></i>
            </div>
            <h3>Cognitive Rehabilitation</h3>
            <p>Improve memory, attention, and executive functions through targeted therapeutic exercises.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">
              <i className="fas fa-wheelchair"></i>
            </div>
            <h3>Assistive Technology</h3>
            <p>Adaptive devices and technology solutions to enhance independence and quality of life.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">
              <i className="fas fa-hands-helping"></i>
            </div>
            <h3>Hand & Upper Extremity</h3>
            <p>Specialized treatment for hand injuries, arthritis, and repetitive strain disorders.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">
              <i className="fas fa-user-friends"></i>
            </div>
            <h3>Mental Health Support</h3>
            <p>Therapeutic approaches to improve emotional well-being and functional performance.</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose section">
        <div className="content-wrapper">
          <div className="image-section">
            <div className="image-placeholder-large">
              <i className="fas fa-stethoscope"></i>
              <p>Therapy in Progress</p>
            </div>
            <div className="stats-overlay">
              <div className="stat-item">
                <h3>15+</h3>
                <p>Years Experience</p>
              </div>
              <div className="stat-item">
                <h3>5000+</h3>
                <p>Happy Patients</p>
              </div>
            </div>
          </div>
          <div className="text-section">
            <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: '#1e293b' }}>Why Choose Us?</h2>
            <div className="feature-list">
              <div className="feature-item">
                <i className="fas fa-check-circle"></i>
                <div>
                  <h4>Licensed Professionals</h4>
                  <p>Board-certified therapists with extensive training and experience</p>
                </div>
              </div>
              <div className="feature-item">
                <i className="fas fa-check-circle"></i>
                <div>
                  <h4>Personalized Care</h4>
                  <p>Individualized treatment plans designed for your specific goals</p>
                </div>
              </div>
              <div className="feature-item">
                <i className="fas fa-check-circle"></i>
                <div>
                  <h4>State-of-the-Art Facility</h4>
                  <p>Modern equipment and evidence-based therapeutic approaches</p>
                </div>
              </div>
              <div className="feature-item">
                <i className="fas fa-check-circle"></i>
                <div>
                  <h4>Compassionate Support</h4>
                  <p>Dedicated team committed to your recovery and well-being</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery section">
        <div className="section-header">
          <h2>Our Facility</h2>
          <p>Take a look at our modern, welcoming therapy center</p>
        </div>
        <div className="gallery-grid">
          <div className="gallery-item">
            <div className="gallery-image">
              <i className="fas fa-spa"></i>
              <p>Therapy Room</p>
            </div>
          </div>
          <div className="gallery-item">
            <div className="gallery-image">
              <i className="fas fa-dumbbell"></i>
              <p>Rehabilitation Gym</p>
            </div>
          </div>
          <div className="gallery-item">
            <div className="gallery-image">
              <i className="fas fa-puzzle-piece"></i>
              <p>Pediatric Play Area</p>
            </div>
          </div>
          <div className="gallery-item">
            <div className="gallery-image">
              <i className="fas fa-clipboard"></i>
              <p>Consultation Room</p>
            </div>
          </div>
          <div className="gallery-item">
            <div className="gallery-image">
              <i className="fas fa-couch"></i>
              <p>Relaxation Space</p>
            </div>
          </div>
          <div className="gallery-item">
            <div className="gallery-image">
              <i className="fas fa-tree"></i>
              <p>Outdoor Space</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <h2>Ready to Begin Your Journey?</h2>
        <p>Take the first step towards improved function and independence</p>
        <Link to="/contact" className="btn btn-primary">Schedule Your Appointment Today</Link>
      </section>
    </div>
  );
};

export default Home;

