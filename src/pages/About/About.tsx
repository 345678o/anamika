import React from 'react';
import './About.css';

const About: React.FC = () => {
  return (
    <div className="about-page">
      <div className="container">
        <div className="about-header">
          <h1>About MLRIT Sports Hub</h1>
          <p>Empowering the MLRIT community through sports and technology</p>
        </div>

        <div className="about-content">
          <section className="about-section">
            <h2>Our Mission</h2>
            <p>
              MLRIT Sports Hub is designed to revolutionize the way students at MLR Institute of Technology 
              engage with sports facilities. Our mission is to provide a seamless, user-friendly platform 
              that makes booking badminton courts, forming teams, and participating in tournaments as easy 
              as a few clicks.
            </p>
          </section>

          <section className="about-section">
            <h2>What We Offer</h2>
            <div className="features-grid">
              <div className="feature-item">
                <div className="feature-icon">🏟️</div>
                <h3>Multi-Sport Booking</h3>
                <p>Book facilities for badminton, tennis, basketball, volleyball, cricket, and football with real-time availability and smart restrictions.</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">👥</div>
                <h3>Team Formation</h3>
                <p>Connect with fellow students based on skill level and availability to form competitive teams.</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">🏆</div>
                <h3>Tournaments</h3>
                <p>Participate in college tournaments and suggest new events to showcase your badminton skills.</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">📱</div>
                <h3>Mobile-First Design</h3>
                <p>Access all features seamlessly across desktop, tablet, and mobile devices.</p>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>Our Story</h2>
            <p>
              The MLRIT Sports Hub was born out of the need to modernize sports facility management at our college. 
              Previously, students had to physically visit the sports office to book courts, often leading to 
              confusion and conflicts. Our digital solution eliminates these pain points while promoting a more 
              active and engaged student community.
            </p>
            <p>
              Built with modern web technologies including React, TypeScript, and responsive design principles, 
              the platform ensures a smooth experience for all users while maintaining the highest standards 
              of security and reliability.
            </p>
          </section>

          <section className="about-section">
            <h2>College Information</h2>
            <div className="college-info">
              <div className="info-card">
                <h3>MLR Institute of Technology</h3>
                <div className="info-details">
                  <p><strong>Location:</strong> Dundigal, Hyderabad, Telangana 500043</p>
                  <p><strong>Established:</strong> 2004</p>
                  <p><strong>Affiliation:</strong> JNTUH (Jawaharlal Nehru Technological University Hyderabad)</p>
                  <p><strong>Courses:</strong> BTech, MBA, Medical Programs</p>
                </div>
              </div>
              <div className="info-card">
                <h3>Sports Facilities</h3>
                <div className="info-details">
                  <p><strong>Multi-Sport Complex:</strong> 20+ facilities across 6 sports</p>
                  <p><strong>Sports Available:</strong> Badminton, Tennis, Basketball, Volleyball, Cricket, Football</p>
                  <p><strong>Operating Hours:</strong> 6:00 AM - 10:00 PM (varies by sport)</p>
                  <p><strong>Capacity:</strong> 500+ active sports participants</p>
                </div>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>Technology Stack</h2>
            <div className="tech-stack">
              <div className="tech-category">
                <h4>Frontend</h4>
                <ul>
                  <li>React 18 with TypeScript</li>
                  <li>React Router for navigation</li>
                  <li>Context API for state management</li>
                  <li>Responsive CSS design</li>
                </ul>
              </div>
              <div className="tech-category">
                <h4>Backend (Planned)</h4>
                <ul>
                  <li>Node.js with Express</li>
                  <li>MongoDB database</li>
                  <li>JWT authentication</li>
                  <li>RESTful API design</li>
                </ul>
              </div>
              <div className="tech-category">
                <h4>Testing</h4>
                <ul>
                  <li>React Testing Library</li>
                  <li>Jest for unit testing</li>
                  <li>Property-based testing</li>
                  <li>End-to-end testing</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>Future Roadmap</h2>
            <div className="roadmap">
              <div className="roadmap-item">
                <div className="roadmap-phase">Phase 1</div>
                <div className="roadmap-content">
                  <h4>Core Platform (Current)</h4>
                  <p>Basic booking system, user authentication, and tournament management</p>
                </div>
              </div>
              <div className="roadmap-item">
                <div className="roadmap-phase">Phase 2</div>
                <div className="roadmap-content">
                  <h4>Enhanced Features</h4>
                  <p>Real-time notifications, advanced analytics, and mobile app development</p>
                </div>
              </div>
              <div className="roadmap-item">
                <div className="roadmap-phase">Phase 3</div>
                <div className="roadmap-content">
                  <h4>AI Integration</h4>
                  <p>Smart scheduling, performance analytics, and predictive booking suggestions</p>
                </div>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>Contact Information</h2>
            <div className="contact-info">
              <div className="contact-item">
                <h4>Sports Department</h4>
                <p>Email: sportsdesk@mlrit.ac.in</p>
                <p>Phone: +91 XXXXXXXXXX</p>
                <p>Location: MLRIT Indoor Stadium</p>
              </div>
              <div className="contact-item">
                <h4>Technical Support</h4>
                <p>Email: support@mlrit.ac.in</p>
                <p>Hours: Monday-Friday, 9:00 AM - 6:00 PM</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;