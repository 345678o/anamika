import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Home.css';

const Home: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="home">
      {/* Floating Sports Equipment Background */}
      <div className="floating-equipment">
        <div className="equipment-item">🏸</div>
        <div className="equipment-item">🏀</div>
        <div className="equipment-item">⚽</div>
        <div className="equipment-item">🎾</div>
        <div className="equipment-item">🏐</div>
        <div className="equipment-item">🏓</div>
        <div className="equipment-item">🥎</div>
        <div className="equipment-item">🏑</div>
        <div className="equipment-item">🏈</div>
        <div className="equipment-item">🥍</div>
        <div className="equipment-item">🏸</div>
        <div className="equipment-item">⚽</div>
      </div>

      {/* Floating Particles */}
      <div className="floating-particles">
        <div className="particle"><div className="particle-dot"></div></div>
        <div className="particle"><div className="particle-circle"></div></div>
        <div className="particle"><div className="particle-triangle"></div></div>
        <div className="particle"><div className="particle-square"></div></div>
        <div className="particle"><div className="particle-dot"></div></div>
        <div className="particle"><div className="particle-circle"></div></div>
        <div className="particle"><div className="particle-triangle"></div></div>
        <div className="particle"><div className="particle-square"></div></div>
        <div className="particle"><div className="particle-dot"></div></div>
        <div className="particle"><div className="particle-circle"></div></div>
        <div className="particle"><div className="particle-triangle"></div></div>
        <div className="particle"><div className="particle-square"></div></div>
      </div>

      {/* Floating Sparkles */}
      <div className="floating-sparkles">
        <div className="sparkle">✨</div>
        <div className="sparkle">⭐</div>
        <div className="sparkle">✨</div>
        <div className="sparkle">⭐</div>
        <div className="sparkle">✨</div>
        <div className="sparkle">⭐</div>
      </div>

      {/* Floating Sport Bubbles */}
      <div className="floating-sport-bubbles">
        <div className="sport-bubble" style={{
          position: 'absolute',
          top: '-100px',
          left: '10%',
          animation: 'fallAndDisappear 8s infinite linear',
          animationDelay: '0s'
        }}>
          <div className="bubble-content">🏸</div>
        </div>
        <div className="sport-bubble" style={{
          position: 'absolute',
          top: '-100px',
          left: '25%',
          animation: 'fallAndDisappearAlt 9s infinite linear',
          animationDelay: '-1s'
        }}>
          <div className="bubble-content">🏀</div>
        </div>
        <div className="sport-bubble" style={{
          position: 'absolute',
          top: '-100px',
          left: '40%',
          animation: 'fallAndDisappear 7s infinite linear',
          animationDelay: '-2s'
        }}>
          <div className="bubble-content">⚽</div>
        </div>
        <div className="sport-bubble" style={{
          position: 'absolute',
          top: '-100px',
          left: '55%',
          animation: 'fallAndDisappearAlt 10s infinite linear',
          animationDelay: '-3s'
        }}>
          <div className="bubble-content">🎾</div>
        </div>
        <div className="sport-bubble" style={{
          position: 'absolute',
          top: '-100px',
          left: '70%',
          animation: 'fallAndDisappear 8.5s infinite linear',
          animationDelay: '-4s'
        }}>
          <div className="bubble-content">🏐</div>
        </div>
        <div className="sport-bubble" style={{
          position: 'absolute',
          top: '-100px',
          left: '85%',
          animation: 'fallAndDisappearAlt 9.5s infinite linear',
          animationDelay: '-5s'
        }}>
          <div className="bubble-content">🏓</div>
        </div>
        <div className="sport-bubble" style={{
          position: 'absolute',
          top: '-100px',
          left: '15%',
          animation: 'fallAndDisappearAlt 7.5s infinite linear',
          animationDelay: '-6s'
        }}>
          <div className="bubble-content">🥎</div>
        </div>
        <div className="sport-bubble" style={{
          position: 'absolute',
          top: '-100px',
          left: '30%',
          animation: 'fallAndDisappear 8.8s infinite linear',
          animationDelay: '-7s'
        }}>
          <div className="bubble-content">🏑</div>
        </div>
        <div className="sport-bubble" style={{
          position: 'absolute',
          top: '-100px',
          left: '45%',
          animation: 'fallAndDisappear 9.2s infinite linear',
          animationDelay: '-1.5s'
        }}>
          <div className="bubble-content">🏈</div>
        </div>
        <div className="sport-bubble" style={{
          position: 'absolute',
          top: '-100px',
          left: '60%',
          animation: 'fallAndDisappear 8.3s infinite linear',
          animationDelay: '-2.5s'
        }}>
          <div className="bubble-content">🥍</div>
        </div>
        <div className="sport-bubble" style={{
          position: 'absolute',
          top: '-100px',
          left: '75%',
          animation: 'fallAndDisappear 7.8s infinite linear',
          animationDelay: '-3.5s'
        }}>
          <div className="bubble-content">🏸</div>
        </div>
        <div className="sport-bubble" style={{
          position: 'absolute',
          top: '-100px',
          left: '5%',
          animation: 'fallAndDisappear 9.8s infinite linear',
          animationDelay: '-4.5s'
        }}>
          <div className="bubble-content">⚽</div>
        </div>
      </div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Welcome to MLRIT Sports Hub
            </h1>
            <p className="hero-subtitle">
              Your gateway to badminton court bookings, team formation, and tournament participation at MLR Institute of Technology
            </p>
            <div className="hero-actions">
              {user ? (
                <>
                  <Link to="/multi-sport-booking" className="btn btn-primary btn-large">
                    Book Sports Facilities
                  </Link>
                  <Link to="/tournaments" className="btn btn-secondary btn-large">
                    View Tournaments
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/register" className="btn btn-primary btn-large">
                    Get Started
                  </Link>
                  <Link to="/login" className="btn btn-outline btn-large">
                    Login
                  </Link>
                </>
              )}
            </div>
          </div>
          <div className="hero-image">
            <div className="badminton-court">
              🏸
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose MLRIT Sports Hub?</h2>
          <p className="section-subtitle">
            Discover the comprehensive sports facility management system designed specifically for MLRIT students and faculty
          </p>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📅</div>
              <h3>Multi-Sport Booking</h3>
              <p>Book facilities for badminton, tennis, basketball, volleyball, cricket, and football with real-time availability.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>Team Formation</h3>
              <p>Find teammates based on skill level and availability. Connect with fellow students for matches.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h3>Tournaments</h3>
              <p>Participate in college tournaments and suggest new events. Track your performance and achievements.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Mobile Friendly</h3>
              <p>Access the platform from any device. Responsive design ensures great experience on mobile and desktop.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure & Safe</h3>
              <p>Your data is protected with industry-standard security measures. College-verified user authentication.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Real-time Updates</h3>
              <p>Get instant notifications about booking confirmations, cancellations, and tournament updates.</p>
            </div>
          </div>
        </div>
      </section>



      {/* Quick Actions */}
      {user && (
        <section className="quick-actions">
          <div className="container">
            <h2 className="section-title">Quick Actions</h2>
            <p className="section-subtitle">
              Access your most-used features with just one click
            </p>
            <div className="actions-grid">
              <Link to="/multi-sport-booking" className="action-card">
                <div className="action-icon">🏟️</div>
                <h3>Book Facilities</h3>
                <p>Reserve sports facilities for any sport</p>
              </Link>
              <Link to="/team" className="action-card">
                <div className="action-icon">👥</div>
                <h3>Find Team</h3>
                <p>Connect with other players</p>
              </Link>
              <Link to="/tournaments" className="action-card">
                <div className="action-icon">🏆</div>
                <h3>Tournaments</h3>
                <p>Join upcoming events</p>
              </Link>
              <Link to="/profile" className="action-card">
                <div className="action-icon">👤</div>
                <h3>My Profile</h3>
                <p>View your bookings and stats</p>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Play?</h2>
            <p>Join the MLRIT Sports community and start booking your courts today!</p>
            {!user && (
              <Link to="/register" className="btn btn-primary btn-large">
                Register Now
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;