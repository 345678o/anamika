import React from 'react';
import './Rules.css';

const Rules: React.FC = () => {
  return (
    <div className="rules-page">
      <div className="container">
        <div className="rules-header">
          <h1>Court Booking Rules & Regulations</h1>
          <p>Please read and follow these guidelines to ensure fair access for all students</p>
        </div>

        <div className="rules-content">
          <section className="rules-section">
            <h2>General Booking Rules</h2>
            <div className="rules-list">
              <div className="rule-item">
                <div className="rule-icon">📅</div>
                <div className="rule-content">
                  <h3>One Booking Per Day</h3>
                  <p>Each student is allowed to book a maximum of one court per day to ensure fair access for all students.</p>
                </div>
              </div>
              <div className="rule-item">
                <div className="rule-icon">⏰</div>
                <div className="rule-content">
                  <h3>Advance Booking Required</h3>
                  <p>Bookings must be made at least 10 minutes before the desired slot time. Last-minute bookings are not allowed.</p>
                </div>
              </div>
              <div className="rule-item">
                <div className="rule-icon">❌</div>
                <div className="rule-content">
                  <h3>Cancellation Policy</h3>
                  <p>Bookings can be cancelled up to 30 minutes before the scheduled time. Late cancellations may result in booking restrictions.</p>
                </div>
              </div>
              <div className="rule-item">
                <div className="rule-icon">🕒</div>
                <div className="rule-content">
                  <h3>Maximum Duration</h3>
                  <p>Each booking can be for a maximum of 3 hours. Multiple consecutive bookings by the same student are not allowed.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="rules-section">
            <h2>Time-Based Restrictions</h2>
            <div className="time-restrictions">
              <div className="restriction-card">
                <h3>1:00 PM - 3:00 PM</h3>
                <div className="restriction-details">
                  <p><strong>Restricted for:</strong> BTech and MBA students</p>
                  <p><strong>Reason:</strong> Reserved time for Medical students and faculty</p>
                  <p><strong>Applies to:</strong> All courts (1-10)</p>
                </div>
              </div>
              <div className="restriction-card">
                <h3>3:00 PM - 6:00 PM</h3>
                <div className="restriction-details">
                  <p><strong>Courts 1-2:</strong> Reserved for Medical students only</p>
                  <p><strong>Courts 3-10:</strong> Available for BTech and MBA students</p>
                  <p><strong>Reason:</strong> Peak hours allocation based on student type</p>
                </div>
              </div>
            </div>
          </section>

          <section className="rules-section">
            <h2>Student Type Access</h2>
            <div className="access-grid">
              <div className="access-card btech">
                <h3>BTech Students</h3>
                <div className="access-details">
                  <h4>Allowed Times:</h4>
                  <ul>
                    <li>7:00 AM - 1:00 PM (All courts)</li>
                    <li>3:00 PM - 6:00 PM (Courts 3-10 only)</li>
                    <li>6:00 PM - 10:00 PM (All courts)</li>
                  </ul>
                  <h4>Restrictions:</h4>
                  <ul>
                    <li>Cannot book during 1:00 PM - 3:00 PM</li>
                    <li>Cannot book Courts 1-2 during 3:00 PM - 6:00 PM</li>
                  </ul>
                </div>
              </div>
              <div className="access-card mba">
                <h3>MBA Students</h3>
                <div className="access-details">
                  <h4>Allowed Times:</h4>
                  <ul>
                    <li>7:00 AM - 1:00 PM (All courts)</li>
                    <li>3:00 PM - 6:00 PM (Courts 3-10 only)</li>
                    <li>6:00 PM - 10:00 PM (All courts)</li>
                  </ul>
                  <h4>Restrictions:</h4>
                  <ul>
                    <li>Cannot book during 1:00 PM - 3:00 PM</li>
                    <li>Cannot book Courts 1-2 during 3:00 PM - 6:00 PM</li>
                  </ul>
                </div>
              </div>
              <div className="access-card medical">
                <h3>Medical Students</h3>
                <div className="access-details">
                  <h4>Allowed Times:</h4>
                  <ul>
                    <li>7:00 AM - 10:00 PM (All courts)</li>
                    <li>Priority access to Courts 1-2 during 3:00 PM - 6:00 PM</li>
                  </ul>
                  <h4>Restrictions:</h4>
                  <ul>
                    <li>Cannot book Courts 3-10 during 3:00 PM - 6:00 PM</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="rules-section">
            <h2>Court Etiquette & Safety</h2>
            <div className="etiquette-grid">
              <div className="etiquette-item">
                <div className="etiquette-icon">👟</div>
                <h3>Proper Attire</h3>
                <ul>
                  <li>Sports attire is mandatory</li>
                  <li>Non-marking sports shoes required</li>
                  <li>Enter courts barefoot or with court shoes only</li>
                  <li>No outdoor shoes allowed on courts</li>
                </ul>
              </div>
              <div className="etiquette-item">
                <div className="etiquette-icon">🚫</div>
                <h3>Prohibited Items</h3>
                <ul>
                  <li>Food and beverages (except water)</li>
                  <li>Mobile phones during play</li>
                  <li>Personal equipment without approval</li>
                  <li>Bags and personal items on court</li>
                </ul>
              </div>
              <div className="etiquette-item">
                <div className="etiquette-icon">🤝</div>
                <h3>Conduct</h3>
                <ul>
                  <li>Respect other players and staff</li>
                  <li>Keep noise levels appropriate</li>
                  <li>Clean up after use</li>
                  <li>Report any equipment damage immediately</li>
                </ul>
              </div>
              <div className="etiquette-item">
                <div className="etiquette-icon">⚠️</div>
                <h3>Safety Guidelines</h3>
                <ul>
                  <li>Warm up before playing</li>
                  <li>Stay hydrated during play</li>
                  <li>Report injuries to staff immediately</li>
                  <li>Follow emergency procedures</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="rules-section">
            <h2>Penalties & Violations</h2>
            <div className="penalties-list">
              <div className="penalty-item warning">
                <h3>First Violation - Warning</h3>
                <ul>
                  <li>Late arrival (more than 15 minutes)</li>
                  <li>Minor dress code violations</li>
                  <li>Bringing prohibited items</li>
                </ul>
              </div>
              <div className="penalty-item suspension">
                <h3>Second Violation - 1 Week Suspension</h3>
                <ul>
                  <li>No-show without cancellation</li>
                  <li>Repeated dress code violations</li>
                  <li>Disruptive behavior</li>
                </ul>
              </div>
              <div className="penalty-item ban">
                <h3>Third Violation - 1 Month Ban</h3>
                <ul>
                  <li>Damage to equipment or facilities</li>
                  <li>Aggressive behavior towards others</li>
                  <li>Repeated policy violations</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="rules-section">
            <h2>Equipment & Facilities</h2>
            <div className="facilities-info">
              <div className="facility-card">
                <h3>Available Equipment</h3>
                <ul>
                  <li>Professional badminton nets</li>
                  <li>Court marking and lighting</li>
                  <li>Basic first aid kit</li>
                  <li>Water fountain access</li>
                </ul>
              </div>
              <div className="facility-card">
                <h3>Bring Your Own</h3>
                <ul>
                  <li>Badminton rackets</li>
                  <li>Shuttlecocks</li>
                  <li>Sports attire and shoes</li>
                  <li>Water bottle</li>
                </ul>
              </div>
              <div className="facility-card">
                <h3>Locker Facilities</h3>
                <ul>
                  <li>Changing rooms available</li>
                  <li>Temporary lockers for belongings</li>
                  <li>Shower facilities (limited hours)</li>
                  <li>Lost and found service</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="rules-section">
            <h2>Emergency Procedures</h2>
            <div className="emergency-info">
              <div className="emergency-card">
                <h3>Medical Emergency</h3>
                <p><strong>Contact:</strong> Campus Medical Center</p>
                <p><strong>Phone:</strong> +91 XXXXXXXXXX</p>
                <p><strong>Location:</strong> Main Campus, Ground Floor</p>
              </div>
              <div className="emergency-card">
                <h3>Equipment Damage</h3>
                <p><strong>Contact:</strong> Sports Desk Immediately</p>
                <p><strong>Phone:</strong> +91 XXXXXXXXXX</p>
                <p><strong>Action:</strong> Stop play and report damage</p>
              </div>
              <div className="emergency-card">
                <h3>Security Issues</h3>
                <p><strong>Contact:</strong> Campus Security</p>
                <p><strong>Phone:</strong> +91 XXXXXXXXXX</p>
                <p><strong>Available:</strong> 24/7</p>
              </div>
            </div>
          </section>

          <div className="rules-footer">
            <div className="footer-content">
              <h3>Important Notice</h3>
              <p>
                These rules are subject to change based on college administration decisions and facility requirements. All students are expected to stay updated with the latest rules and regulations. Violation of these rules may result in temporary or permanent suspension of booking privileges.
              </p>
              <p>
                For any clarifications or appeals regarding penalties, please contact the Sports Department during office hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rules;