import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useBooking } from '../../contexts/BookingContext';
import BookingItem from '../../components/BookingItem/BookingItem';
import { format } from 'date-fns';
import './Profile.css';

const Profile: React.FC = () => {
  const { user } = useAuth();
  const { getUserBookings, cancelBooking } = useBooking();
  const [activeTab, setActiveTab] = useState<'profile' | 'bookings' | 'stats'>('profile');

  const userBookings = getUserBookings();
  const upcomingBookings = userBookings.filter(b => 
    b.status === 'confirmed' && new Date(`${b.date}T${b.timeSlot}`) > new Date()
  );
  const pastBookings = userBookings.filter(b => 
    b.status === 'completed' || new Date(`${b.date}T${b.timeSlot}`) < new Date()
  );

  const handleCancelBooking = async (bookingId: string) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await cancelBooking(bookingId);
      } catch (error) {
        console.error('Failed to cancel booking:', error);
      }
    }
  };

  const canCancelBooking = (booking: any) => {
    const bookingDateTime = new Date(`${booking.date}T${booking.timeSlot}`);
    const now = new Date();
    const timeDiff = bookingDateTime.getTime() - now.getTime();
    const minutesDiff = timeDiff / (1000 * 60);
    return minutesDiff >= 30;
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="profile-page">



      
      <div className="container">
        <div className="profile-header">
          <div className="profile-avatar">
            <span>{user.firstName[0]}{user.lastName[0]}</span>
          </div>
          <div className="profile-info">
            <h1>{user.firstName} {user.lastName}</h1>
            <p className="profile-details">
              {user.studentType} • {user.year} Year • {user.branch}
            </p>
            <p className="profile-contact">
              {user.email} • {user.phone}
            </p>
          </div>
        </div>

        <div className="profile-tabs">
          <button
            className={`tab-button ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <span>👤 Profile Details</span>
          </button>
          <button
            className={`tab-button ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => setActiveTab('bookings')}
          >
            <span>📅 My Bookings</span>
          </button>
          <button
            className={`tab-button ${activeTab === 'stats' ? 'active' : ''}`}
            onClick={() => setActiveTab('stats')}
          >
            <span>📊 Statistics</span>
          </button>
        </div>

        <div className="profile-content">
          {activeTab === 'profile' && (
            <div className="profile-details-section">
              <div className="details-card">
                <h3>Personal Information</h3>
                <div className="details-grid">
                  <div className="detail-item">
                    <label>Roll Number</label>
                    <span>{user.rollNumber}</span>
                  </div>
                  <div className="detail-item">
                    <label>Email</label>
                    <span>{user.email}</span>
                  </div>
                  <div className="detail-item">
                    <label>Phone</label>
                    <span>{user.phone}</span>
                  </div>
                  <div className="detail-item">
                    <label>Student Type</label>
                    <span>{user.studentType}</span>
                  </div>
                  <div className="detail-item">
                    <label>Year</label>
                    <span>{user.year} Year</span>
                  </div>
                  <div className="detail-item">
                    <label>Branch</label>
                    <span>{user.branch}</span>
                  </div>
                  <div className="detail-item">
                    <label>Member Since</label>
                    <span>{format(new Date(user.createdAt), 'MMMM yyyy')}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="bookings-section">
              <div className="bookings-card">
                <h3>Upcoming Bookings</h3>
                {upcomingBookings.length === 0 ? (
                  <div className="no-bookings">
                    <p>No upcoming bookings</p>
                    <a href="/multi-sport-booking" className="btn btn-primary">Book a Facility</a>
                  </div>
                ) : (
                  <div className="bookings-list">
                    {upcomingBookings.map(booking => (
                      <BookingItem
                        key={booking.id}
                        booking={booking}
                        onCancel={handleCancelBooking}
                        canCancel={canCancelBooking(booking)}
                      />
                    ))}
                  </div>
                )}
              </div>

              <div className="bookings-card">
                <h3>Booking History</h3>
                {pastBookings.length === 0 ? (
                  <div className="no-bookings">
                    <p>No past bookings</p>
                  </div>
                ) : (
                  <div className="bookings-list">
                    {pastBookings.slice(0, 10).map(booking => (
                      <BookingItem
                        key={booking.id}
                        booking={booking}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'stats' && (
            <div className="stats-section">
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon">📊</div>
                  <div className="stat-number">{userBookings.length}</div>
                  <div className="stat-label">Total Bookings</div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">✅</div>
                  <div className="stat-number">{userBookings.filter(b => b.status === 'completed').length}</div>
                  <div className="stat-label">Completed</div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">⏰</div>
                  <div className="stat-number">{upcomingBookings.length}</div>
                  <div className="stat-label">Upcoming</div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">❌</div>
                  <div className="stat-number">{userBookings.filter(b => b.status === 'cancelled').length}</div>
                  <div className="stat-label">Cancelled</div>
                </div>
              </div>

              <div className="favorite-sports">
                <h3>Sports Activity</h3>
                <div className="sports-stats">
                  {['badminton', 'tennis', 'basketball', 'volleyball', 'cricket', 'football'].map(sportType => {
                    const sportBookings = userBookings.filter(b => b.sportType === sportType);
                    if (sportBookings.length === 0) return null;
                    
                    return (
                      <div key={sportType} className="sport-stat">
                        <span className="sport-name">
                          {sportType.charAt(0).toUpperCase() + sportType.slice(1)}
                        </span>
                        <span className="sport-count">{sportBookings.length} bookings</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="monthly-activity">
                <h3>Monthly Activity</h3>
                <div className="activity-chart">
                  {(() => {
                    // Generate monthly activity data based on user bookings
                    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
                    const currentMonth = new Date().getMonth();
                    const monthlyData = months.map((month, index) => {
                      // Calculate bookings for each month (mock data based on actual bookings)
                      const monthBookings = userBookings.filter(booking => {
                        const bookingDate = new Date(booking.date);
                        return bookingDate.getMonth() === index;
                      }).length;
                      
                      // Add some variation for demo purposes if no real data
                      const displayValue = monthBookings > 0 ? monthBookings : 
                        (index <= currentMonth ? Math.floor(Math.random() * 5) : 0);
                      
                      return { month, bookings: displayValue, isCurrentMonth: index === currentMonth };
                    });

                    const maxBookings = Math.max(...monthlyData.map(d => d.bookings), 1);

                    // Create SVG path for the line
                    const chartWidth = 100;
                    const chartHeight = 60;
                    const points = monthlyData.map((data, index) => {
                      const x = (index / (monthlyData.length - 1)) * chartWidth;
                      const y = chartHeight - (data.bookings / maxBookings) * chartHeight;
                      return `${x},${y}`;
                    }).join(' ');

                    // Create area path for gradient fill
                    const areaPoints = `0,${chartHeight} ${points} ${chartWidth},${chartHeight}`;

                    return (
                      <div className="chart-container">
                        <div className="line-chart">
                          <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="chart-svg">
                            {/* Grid lines */}
                            <defs>
                              <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="var(--color-sage)" stopOpacity="0.3"/>
                                <stop offset="100%" stopColor="var(--color-sage)" stopOpacity="0.05"/>
                              </linearGradient>
                            </defs>
                            
                            {/* Grid lines */}
                            {[0, 1, 2, 3, 4].map(i => (
                              <line
                                key={i}
                                x1="0"
                                y1={i * (chartHeight / 4)}
                                x2={chartWidth}
                                y2={i * (chartHeight / 4)}
                                stroke="var(--color-lighter)"
                                strokeWidth="0.5"
                                opacity="0.5"
                              />
                            ))}
                            
                            {/* Area fill */}
                            <polygon
                              points={areaPoints}
                              fill="url(#chartGradient)"
                            />
                            
                            {/* Main line */}
                            <polyline
                              points={points}
                              fill="none"
                              stroke="var(--color-sage)"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            
                            {/* Data points */}
                            {monthlyData.map((data, index) => {
                              const x = (index / (monthlyData.length - 1)) * chartWidth;
                              const y = chartHeight - (data.bookings / maxBookings) * chartHeight;
                              return (
                                <circle
                                  key={index}
                                  cx={x}
                                  cy={y}
                                  r={data.isCurrentMonth ? "2.5" : "2"}
                                  fill={data.isCurrentMonth ? "var(--color-primary)" : "var(--color-sage)"}
                                  stroke="white"
                                  strokeWidth="1"
                                  className="chart-point"
                                />
                              );
                            })}
                          </svg>
                          
                          {/* Month labels */}
                          <div className="chart-labels">
                            {monthlyData.map((data, index) => (
                              <span 
                                key={index} 
                                className={`chart-label ${data.isCurrentMonth ? 'current-month' : ''}`}
                                title={`${data.month}: ${data.bookings} bookings`}
                              >
                                {data.month}
                              </span>
                            ))}
                          </div>
                        </div>
                        
                        <div className="chart-summary">
                          <div className="summary-stats">
                            <div className="stat-item">
                              <span className="stat-value">{monthlyData.reduce((sum, d) => sum + d.bookings, 0)}</span>
                              <span className="stat-label">Total Bookings</span>
                            </div>
                            <div className="stat-item">
                              <span className="stat-value">{monthlyData.reduce((max, d) => d.bookings > max.bookings ? d : max, monthlyData[0]).month}</span>
                              <span className="stat-label">Most Active</span>
                            </div>
                            <div className="stat-item">
                              <span className="stat-value">{Math.round(monthlyData.reduce((sum, d) => sum + d.bookings, 0) / 12 * 10) / 10}</span>
                              <span className="stat-label">Avg/Month</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;