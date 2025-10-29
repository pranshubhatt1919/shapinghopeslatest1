import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="about">
      {/* Page Header */}
      <section className="hero" style={{ minHeight: '40vh' }}>
        <div className="hero-content">
          <h1>About Us</h1>
          <p>Expert Care. Compassionate Service. Your Trusted Occupational Therapy Partner.</p>
        </div>
      </section>

      {/* About Section */}
      <section className="section">
        <div className="about-content">
          <div className="about-image">
            <div className="image-placeholder-large">
              <i className="fas fa-user-md"></i>
              <p>Dr. Sarah Wellness</p>
            </div>
          </div>
          <div className="about-text">
            <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: '#1e293b' }}>Welcome to Dr. Wellness</h2>
            <p style={{ marginBottom: '1.5rem', color: '#64748b', lineHeight: '1.8' }}>
              At Dr. Wellness Occupational Therapy Center, we are dedicated to helping individuals of all ages overcome physical, cognitive, and emotional challenges to live their lives to the fullest.
            </p>
            <p style={{ marginBottom: '1.5rem', color: '#64748b', lineHeight: '1.8' }}>
              Founded over 15 years ago, our practice has been at the forefront of occupational therapy, combining evidence-based techniques with personalized care to achieve outstanding results for our patients.
            </p>
            <div className="about-highlights">
              <div className="feature-item">
                <i className="fas fa-graduation-cap"></i>
                <div>
                  <h4>Education & Credentials</h4>
                  <p>Master's in Occupational Therapy from premier institutions, with continuous ongoing education and certifications.</p>
                </div>
              </div>
              <div className="feature-item">
                <i className="fas fa-certificate"></i>
                <div>
                  <h4>Professional Affiliations</h4>
                  <p>Active members of the American Occupational Therapy Association (AOTA) and state regulatory boards.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section" style={{ background: '#f8fafc', padding: '5rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="mission-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div className="mission-card" style={{ background: 'white', padding: '2rem', borderRadius: '15px', textAlign: 'center' }}>
              <i className="fas fa-bullseye" style={{ fontSize: '3rem', color: '#2563eb', marginBottom: '1rem' }}></i>
              <h3>Our Mission</h3>
              <p style={{ color: '#64748b' }}>To empower individuals to achieve their maximum potential by providing exceptional occupational therapy services that enhance function, independence, and quality of life.</p>
            </div>
            <div className="mission-card" style={{ background: 'white', padding: '2rem', borderRadius: '15px', textAlign: 'center' }}>
              <i className="fas fa-eye" style={{ fontSize: '3rem', color: '#2563eb', marginBottom: '1rem' }}></i>
              <h3>Our Vision</h3>
              <p style={{ color: '#64748b' }}>To be recognized as the leading occupational therapy provider in our community, known for innovation, compassion, and transformative patient outcomes.</p>
            </div>
            <div className="mission-card" style={{ background: 'white', padding: '2rem', borderRadius: '15px', textAlign: 'center' }}>
              <i className="fas fa-heart" style={{ fontSize: '3rem', color: '#2563eb', marginBottom: '1rem' }}></i>
              <h3>Our Values</h3>
              <p style={{ color: '#64748b' }}>Compassion, integrity, excellence, and patient-centered care guide everything we do. We treat every patient with dignity and respect.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section section">
        <div className="section-header">
          <h2>Our Expert Team</h2>
          <p>Meet the dedicated professionals who make it all possible</p>
        </div>
        <div className="team-grid">
          <div className="team-member">
            <div className="member-image">
              <i className="fas fa-user-md"></i>
            </div>
            <h4>Dr. Sarah Wellness</h4>
            <p className="role">Lead Occupational Therapist</p>
            <p className="bio">15+ years of experience in pediatric and adult rehabilitation with expertise in hand therapy and assistive technology.</p>
            <div className="member-credentials">
              <span>MOT, OTR/L</span>
            </div>
          </div>
          <div className="team-member">
            <div className="member-image">
              <i className="fas fa-user-nurse"></i>
            </div>
            <h4>Dr. Michael Chen</h4>
            <p className="role">Senior Occupational Therapist</p>
            <p className="bio">Specialized in neurological rehabilitation and cognitive training with a focus on traumatic brain injury recovery.</p>
            <div className="member-credentials">
              <span>MOT, OTR/L</span>
            </div>
          </div>
          <div className="team-member">
            <div className="member-image">
              <i className="fas fa-user-graduate"></i>
            </div>
            <h4>Dr. Emily Rodriguez</h4>
            <p className="role">Pediatric Specialist</p>
            <p className="bio">Dedicated to helping children with autism spectrum disorders and developmental delays reach their full potential.</p>
            <div className="member-credentials">
              <span>MOT, OTR/L</span>
            </div>
          </div>
          <div className="team-member">
            <div className="member-image">
              <i className="fas fa-user-graduate"></i>
            </div>
            <h4>Dr. James Thompson</h4>
            <p className="role">Geriatric Specialist</p>
            <p className="bio">Expert in fall prevention, dementia care, and helping seniors maintain independence in their daily activities.</p>
            <div className="member-credentials">
              <span>MOT, OTR/L</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <h2>Let's Work Together</h2>
        <p>Begin your journey to improved function and independence today</p>
        <Link to="/contact" className="btn btn-primary">Get Started</Link>
      </section>
    </div>
  );
};

export default About;

