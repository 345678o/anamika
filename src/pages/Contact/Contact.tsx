import React, { useState } from 'react';
import './Contact.css';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setSubmitMessage('Thank you for your message! We will get back to you within 24 hours.');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="contact-page">
      <div className="container">
        <div className="contact-header">
          <h1>Contact Us</h1>
          <p>Get in touch with the MLRIT Sports Hub team</p>
        </div>

        <div className="contact-content">
          <div className="contact-form-section">
            <div className="contact-form-card">
              <h2>Send us a Message</h2>
              <p>Have questions, suggestions, or need help? We're here to assist you!</p>

              {submitMessage && (
                <div className="alert alert-success">
                  {submitMessage}
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject" className="form-label">
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="form-control"
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="booking-issue">Booking Issue</option>
                    <option value="technical-support">Technical Support</option>
                    <option value="tournament-inquiry">Tournament Inquiry</option>
                    <option value="feature-request">Feature Request</option>
                    <option value="general-inquiry">General Inquiry</option>
                    <option value="feedback">Feedback</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="form-control"
                    rows={6}
                    placeholder="Please describe your inquiry in detail..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-large"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>

          <div className="contact-info-section">
            <div className="contact-info-card">
              <h3>Sports Department</h3>
              <div className="contact-details">
                <div className="contact-item">
                  <div className="contact-icon">📧</div>
                  <div>
                    <strong>Email</strong>
                    <span>sportsdesk@mlrit.ac.in</span>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">📞</div>
                  <div>
                    <strong>Phone</strong>
                    <span>+91 XXXXXXXXXX</span>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">📍</div>
                  <div>
                    <strong>Location</strong>
                    <span>MLRIT Indoor Stadium<br />Main Campus</span>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">🕒</div>
                  <div>
                    <strong>Office Hours</strong>
                    <span>Monday - Friday<br />9:00 AM - 6:00 PM</span>
                  </div>
                </div>
              </div>
            </div>




          </div>
        </div>

        <div className="location-section">
          <h2>Find Us</h2>
          <div className="location-card">
            <div className="location-info">
              <h3>MLR Institute of Technology</h3>
              <p className="address">
                Dundigal, Hyderabad<br />
                Telangana 500043<br />
                India
              </p>
              <div className="location-details">
                <div className="detail-item">
                  <strong>Nearest Metro:</strong> Dundigal Metro Station (2 km)
                </div>
                <div className="detail-item">
                  <strong>Nearest Airport:</strong> Rajiv Gandhi International Airport (15 km)
                </div>
                <div className="detail-item">
                  <strong>Bus Routes:</strong> Multiple TSRTC routes available
                </div>
              </div>
            </div>
            <div className="map-placeholder">
              <div className="map-content">
                <div className="map-icon">🗺️</div>
                <p>Interactive map would be integrated here</p>
                <small>Google Maps integration coming soon</small>
              </div>
            </div>
          </div>
        </div>

        <div className="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h4>How do I reset my password?</h4>
              <p>You can reset your password by clicking the "Forgot Password" link on the login page and following the instructions sent to your email.</p>
            </div>
            <div className="faq-item">
              <h4>Can I cancel my booking?</h4>
              <p>Yes, you can cancel your booking up to 30 minutes before your scheduled time slot through your profile page.</p>
            </div>
            <div className="faq-item">
              <h4>How many courts can I book per day?</h4>
              <p>Each student is allowed to book a maximum of one court per day to ensure fair access for all students.</p>
            </div>
            <div className="faq-item">
              <h4>What are the court operating hours?</h4>
              <p>The badminton courts are available from 7:00 AM to 10:00 PM, Monday through Sunday.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;