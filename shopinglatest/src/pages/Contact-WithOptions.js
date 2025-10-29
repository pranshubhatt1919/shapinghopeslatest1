import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear status when user starts typing
    if (submitStatus.message) {
      setSubmitStatus({ type: '', message: '' });
    }
  };

  // OPTION 1: Using backend server (original method - requires deployed backend)
  const handleSubmitWithBackend = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: '', message: '' });

    try {
      // Use environment variable for API URL, fallback to relative path for development
      const apiUrl = process.env.REACT_APP_API_URL || '';
      const response = await fetch(`${apiUrl}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitStatus({ 
          type: 'success', 
          message: data.message || 'Thank you for your message! We will contact you soon.' 
        });
        setFormData({ name: '', email: '', phone: '', message: '' });
        
        // Clear success message after 5 seconds
        setTimeout(() => {
          setSubmitStatus({ type: '', message: '' });
        }, 5000);
      } else {
        setSubmitStatus({ 
          type: 'error', 
          message: data.message || 'Something went wrong. Please try again.' 
        });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus({ 
        type: 'error', 
        message: 'Failed to send message. Please check your connection and try again.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // OPTION 2: Using Web3Forms (no backend needed - FREE)
  // Sign up at https://web3forms.com to get your access key
  const handleSubmitWithWeb3Forms = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: '', message: '' });

    try {
      const formPayload = {
        access_key: process.env.REACT_APP_WEB3FORMS_KEY || 'YOUR_WEB3FORMS_ACCESS_KEY_HERE',
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
        subject: 'New Contact Form Submission from Shaping Hopes'
      };

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formPayload),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitStatus({ 
          type: 'success', 
          message: 'Thank you for your message! We will contact you soon.' 
        });
        setFormData({ name: '', email: '', phone: '', message: '' });
        
        // Clear success message after 5 seconds
        setTimeout(() => {
          setSubmitStatus({ type: '', message: '' });
        }, 5000);
      } else {
        setSubmitStatus({ 
          type: 'error', 
          message: 'Something went wrong. Please try again.' 
        });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus({ 
        type: 'error', 
        message: 'Failed to send message. Please check your connection and try again.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Choose which submit handler to use
  const handleSubmit = handleSubmitWithBackend; // or handleSubmitWithWeb3Forms

  return (
    <div className="contact">
      {/* Page Header */}
      <section className="hero" style={{ minHeight: '40vh', position: 'relative', overflow: 'hidden' }}>
        <div className="hero-pattern"></div>
        <div className="hero-content" style={{ position: 'relative', zIndex: '1' }}>
          <div className="hero-icon" style={{ fontSize: '4rem', marginBottom: '1rem', color: '#fff' }}>
            <i className="fas fa-paper-plane"></i>
          </div>
          <h1 style={{ marginBottom: '1rem' }}>Contact Us</h1>
          <p style={{ fontSize: '1.2rem' }}>Get in touch. We're here to help you on your journey to wellness.</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section" style={{ background: 'linear-gradient(to bottom, #f8fafc 0%, #ffffff 50%)', minHeight: '60vh' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', marginTop: '2rem', alignItems: 'start' }}>
            <div className="contact-info-panel">
              <div className="contact-info-header">
                <i className="fas fa-envelope-open-text"></i>
                <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#1e293b', fontWeight: '700' }}>Get in Touch</h2>
              </div>
              <p style={{ color: '#64748b', marginBottom: '2.5rem', lineHeight: '1.8', fontSize: '1.05rem' }}>
                Ready to start your occupational therapy journey? We're here to answer any questions and help you get started with the best care possible.
              </p>
              
              <div className="contact-info-list">
                <div className="info-item">
                  <div className="info-icon">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div className="info-content">
                    <h4>Our Address</h4>
                    <p>123 Wellness Way<br />Health City, ST 12345</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">
                    <i className="fas fa-phone"></i>
                  </div>
                  <div className="info-content">
                    <h4>Phone</h4>
                    <p>Tel: (555) 123-4567<br />Fax: (555) 123-4568</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div className="info-content">
                    <h4>Email</h4>
                    <p>info@drwellness.com<br />appointments@drwellness.com</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">
                    <i className="fas fa-clock"></i>
                  </div>
                  <div className="info-content">
                    <h4>Office Hours</h4>
                    <p>
                      Monday - Friday: 8:00 AM - 6:00 PM<br />
                      Saturday: 9:00 AM - 2:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <h3 style={{ marginBottom: '1.5rem', color: '#1e293b' }}>Send us a Message</h3>
              
              {submitStatus.message && (
                <div className={`status-message ${submitStatus.type}`}>
                  {submitStatus.type === 'success' && <i className="fas fa-check-circle"></i>}
                  {submitStatus.type === 'error' && <i className="fas fa-exclamation-circle"></i>}
                  <span>{submitStatus.message}</span>
                </div>
              )}

              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell us how we can help you..."
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Sending...
                  </>
                ) : (
                  <>
                    <i className="fas fa-paper-plane"></i>
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
