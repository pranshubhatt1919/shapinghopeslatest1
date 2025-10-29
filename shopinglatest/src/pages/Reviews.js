import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Reviews = () => {
  const [showForm, setShowForm] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [newReview, setNewReview] = useState({
    name: '',
    rating: 5,
    text: ''
  });

  // Load reviews from localStorage or use default
  const initialReviews = [
    {
      id: 1,
      name: 'Sarah Johnson',
      initials: 'SJ',
      rating: 5,
      text: 'Dr. Wellness and her team transformed my life. After my stroke, I couldn\'t perform basic daily tasks. Through their expert occupational therapy, I regained my independence. The personalized care and compassionate approach made all the difference. Highly recommended!',
      date: '2 months ago'
    },
    {
      id: 2,
      name: 'Michael Chen',
      initials: 'MC',
      rating: 5,
      text: 'My son has made incredible progress working with the pediatric team. The therapists are patient, creative, and truly understand how to engage children. The sensory integration techniques they use are outstanding. We\'re so grateful for this practice.',
      date: '1 month ago'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      initials: 'ER',
      rating: 5,
      text: 'Hand therapy services here are top-notch! After my wrist surgery, I thought I\'d never regain full function. The personalized treatment plan and state-of-the-art equipment helped me recover completely. The staff is knowledgeable and caring.',
      date: '3 months ago'
    },
    {
      id: 4,
      name: 'David Thompson',
      initials: 'DT',
      rating: 5,
      text: 'As a senior, maintaining my independence was crucial. The occupational therapists here helped me with home safety assessments and adaptive strategies. I feel confident and safe in my home again. Excellent service and genuine care.',
      date: '4 months ago'
    },
    {
      id: 5,
      name: 'Lisa Anderson',
      initials: 'LA',
      rating: 5,
      text: 'Cognitive rehabilitation services exceeded my expectations. After my brain injury, I struggled with memory and attention. The targeted exercises and strategies have significantly improved my cognitive function. Amazing results!',
      date: '5 months ago'
    },
    {
      id: 6,
      name: 'Robert Miller',
      initials: 'RM',
      rating: 5,
      text: 'The assistive technology consultation was life-changing. They helped me find the perfect adaptive devices that make daily tasks manageable again. Professional, thorough, and truly invested in their patients\' success.',
      date: '6 months ago'
    }
  ];

  const [reviews, setReviews] = useState(() => {
    const savedReviews = localStorage.getItem('reviews');
    return savedReviews ? JSON.parse(savedReviews) : initialReviews;
  });

  useEffect(() => {
    localStorage.setItem('reviews', JSON.stringify(reviews));
  }, [reviews]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewReview({
      ...newReview,
      [name]: name === 'rating' ? parseInt(value) : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const reviewId = Date.now();
    const initials = newReview.name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
    
    const newReviewObj = {
      id: reviewId,
      name: newReview.name,
      initials: initials,
      rating: newReview.rating,
      text: newReview.text,
      date: 'Just now'
    };

    setReviews([newReviewObj, ...reviews]);
    alert('Thank you for your review! Your review has been posted.');
    setNewReview({ name: '', rating: 5, text: '' });
    setShowForm(false);
  };

  const deleteReview = (reviewId) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      setReviews(reviews.filter(review => review.id !== reviewId));
      alert('Review deleted successfully.');
    }
  };

  const handleAdminLogin = () => {
    if (adminPassword === 'admin123') {
      setIsAdmin(true);
      setShowAdminLogin(false);
      setAdminPassword('');
      alert('Admin mode activated! You can now delete reviews.');
    } else {
      alert('Incorrect password!');
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
    alert('Logged out from admin mode.');
  };

  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  return (
    <div className="reviews">
      {/* Hidden Admin Button - Top Right Corner */}
      <div style={{ position: 'fixed', top: '100px', right: '20px', zIndex: '100' }}>
        {!isAdmin ? (
          <button 
            onClick={() => setShowAdminLogin(true)}
            className="hidden-admin-btn"
            title="Admin Access"
          >
            <i className="fas fa-cog"></i>
          </button>
        ) : (
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <button 
              onClick={handleLogout}
              className="hidden-admin-btn logout-btn"
              title="Logout Admin"
            >
              <i className="fas fa-sign-out-alt"></i>
            </button>
                <span className="admin-badge">
                  <i className="fas fa-user-shield"></i> Admin Mode
                </span>
          </div>
        )}
      </div>

      {/* Page Header */}
      <section className="hero" style={{ minHeight: '40vh' }}>
        <div className="hero-content">
          <h1>Patient Reviews</h1>
          <p>See what our clients say about their journey with Shaping Hopes</p>
        </div>
      </section>

      {/* Admin Login Modal */}
      {showAdminLogin && (
        <div className="admin-modal-overlay" onClick={() => setShowAdminLogin(false)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: '1rem', color: '#1e293b' }}>Admin Login</h3>
            <p style={{ color: '#64748b', marginBottom: '1.5rem' }}>Enter password to access admin features</p>
            <input
              type="password"
              value={adminPassword}
              onChange={(e) => setAdminPassword(e.target.value)}
              placeholder="Enter admin password"
              style={{ 
                width: '100%', 
                padding: '0.75rem', 
                border: '2px solid #e2e8f0', 
                borderRadius: '8px',
                fontSize: '1rem',
                marginBottom: '1rem'
              }}
              onKeyPress={(e) => e.key === 'Enter' && handleAdminLogin()}
            />
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button onClick={handleAdminLogin} className="submit-btn">Login</button>
              <button onClick={() => setShowAdminLogin(false)} className="btn-cancel">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Stats Section */}
      <section style={{ background: '#2563eb', color: 'white', padding: '3rem 0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', padding: '0 2rem' }}>
            <div>
              <h2 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>4.9/5</h2>
              <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>Average Rating</p>
            </div>
            <div>
              <h2 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>500+</h2>
              <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>5-Star Reviews</p>
            </div>
            <div>
              <h2 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>95%</h2>
              <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>Patient Satisfaction</p>
            </div>
            <div>
              <h2 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>100%</h2>
              <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>Would Recommend</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="section">
        <div className="review-grid">
          {reviews.map((review) => (
            <div key={review.id} className="review-card">
              {isAdmin && (
                <button 
                  onClick={() => deleteReview(review.id)}
                  className="delete-review-btn"
                  title="Delete this review"
                >
                  <i className="fas fa-trash"></i>
                </button>
              )}
              <div className="review-stars">
                {renderStars(review.rating)}
              </div>
              <p className="review-text">"{review.text}"</p>
              <div className="review-author">
                <div className="author-avatar">{review.initials}</div>
                <div className="author-info">
                  <h4>{review.name}</h4>
                  <p>{review.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Review Submission Section */}
      <section className="section" style={{ background: '#f8fafc' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div className="section-header">
            <h2>Share Your Experience</h2>
            <p>Help others by sharing your journey with us</p>
          </div>
          {!showForm ? (
            <div style={{ textAlign: 'center', padding: '3rem' }}>
              <button 
                onClick={() => setShowForm(true)}
                className="btn btn-primary"
                style={{ fontSize: '1.1rem', padding: '1rem 2.5rem' }}
              >
                Write a Review
              </button>
            </div>
          ) : (
            <form className="review-form" onSubmit={handleSubmit}>
              <h3 style={{ marginBottom: '1.5rem', color: '#1e293b' }}>Your Review</h3>
              
              <div className="form-group">
                <label htmlFor="reviewName">Your Name *</label>
                <input
                  type="text"
                  id="reviewName"
                  name="name"
                  value={newReview.name}
                  onChange={handleInputChange}
                  required
                  placeholder="John Doe"
                />
              </div>

              <div className="form-group">
                <label>Rating *</label>
                <div className="rating-input">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <label key={star} className="star-label">
                      <input
                        type="radio"
                        name="rating"
                        value={star}
                        checked={newReview.rating === star}
                        onChange={handleInputChange}
                        required
                      />
                      <span className={`star ${newReview.rating >= star ? 'active' : ''}`}>★</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="reviewText">Your Review *</label>
                <textarea
                  id="reviewText"
                  name="text"
                  value={newReview.text}
                  onChange={handleInputChange}
                  required
                  placeholder="Share your experience with us..."
                  rows="5"
                ></textarea>
              </div>

              <div className="form-actions">
                <button type="submit" className="submit-btn">Submit Review</button>
                <button 
                  type="button" 
                  onClick={() => setShowForm(false)}
                  className="btn-cancel"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <h2>Join Our Success Stories</h2>
        <p>Start your journey towards improved function and independence</p>
        <Link to="/contact" className="btn btn-primary">Book Your Appointment</Link>
      </section>
    </div>
  );
};

export default Reviews;

