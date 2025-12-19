import React, { useState } from 'react';
import { Tournament } from '../../types';
import { format } from 'date-fns';
import './Tournaments.css';

const Tournaments: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'suggest'>('upcoming');
  const [suggestion, setSuggestion] = useState({
    name: '',
    description: '',
    preferredDate: '',
    category: 'Singles'
  });

  // Mock tournament data
  const tournaments: Tournament[] = [
    {
      id: '1',
      name: 'MLRIT Inter-Branch Championship',
      description: 'Annual badminton championship between different branches',
      date: '2024-02-15',
      location: 'MLRIT Indoor Stadium',
      maxParticipants: 64,
      currentParticipants: 32,
      registrationDeadline: '2024-02-10',
      status: 'upcoming'
    },
    {
      id: '2',
      name: 'Freshers Badminton Tournament',
      description: 'Special tournament for first-year students',
      date: '2024-02-20',
      location: 'MLRIT Indoor Stadium',
      maxParticipants: 32,
      currentParticipants: 18,
      registrationDeadline: '2024-02-18',
      status: 'upcoming'
    },
    {
      id: '3',
      name: 'Mixed Doubles Championship',
      description: 'Mixed doubles tournament for all students',
      date: '2024-03-01',
      location: 'MLRIT Indoor Stadium',
      maxParticipants: 48,
      currentParticipants: 12,
      registrationDeadline: '2024-02-25',
      status: 'upcoming'
    }
  ];

  const handleSuggestion = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Tournament suggestion submitted successfully! We will review and get back to you.');
    setSuggestion({
      name: '',
      description: '',
      preferredDate: '',
      category: 'Singles'
    });
  };

  const handleRegister = (tournament: Tournament) => {
    alert(`Registration for ${tournament.name} submitted successfully!`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return '#28a745';
      case 'ongoing': return '#ffc107';
      case 'completed': return '#6c757d';
      case 'cancelled': return '#dc3545';
      default: return '#6c757d';
    }
  };

  return (
    <div className="tournaments-page">
      <div className="container">
        <div className="tournaments-header">
          <h1>Badminton Tournaments</h1>
          <p>Participate in exciting tournaments and showcase your skills</p>
        </div>

        <div className="tournaments-tabs">
          <button
            className={`tab-button ${activeTab === 'upcoming' ? 'active' : ''}`}
            onClick={() => setActiveTab('upcoming')}
          >
            Upcoming Tournaments
          </button>
          <button
            className={`tab-button ${activeTab === 'suggest' ? 'active' : ''}`}
            onClick={() => setActiveTab('suggest')}
          >
            Suggest Tournament
          </button>
        </div>

        <div className="tournaments-content">
          {activeTab === 'upcoming' && (
            <div className="tournaments-section">
              {tournaments.length === 0 ? (
                <div className="no-tournaments">
                  <div className="no-tournaments-icon">🏆</div>
                  <h3>No tournaments scheduled</h3>
                  <p>Check back later or suggest a new tournament!</p>
                </div>
              ) : (
                <div className="tournaments-grid">
                  {tournaments.map(tournament => (
                    <div key={tournament.id} className="tournament-card">
                      <div className="tournament-header">
                        <h3>{tournament.name}</h3>
                        <span 
                          className="tournament-status"
                          style={{ backgroundColor: getStatusColor(tournament.status) }}
                        >
                          {tournament.status}
                        </span>
                      </div>

                      <div className="tournament-details">
                        <p className="tournament-description">
                          {tournament.description}
                        </p>

                        <div className="tournament-info">
                          <div className="info-item">
                            <span className="info-icon">📅</span>
                            <div>
                              <strong>Date:</strong>
                              <span>{format(new Date(tournament.date), 'EEEE, MMMM dd, yyyy')}</span>
                            </div>
                          </div>

                          <div className="info-item">
                            <span className="info-icon">📍</span>
                            <div>
                              <strong>Location:</strong>
                              <span>{tournament.location}</span>
                            </div>
                          </div>

                          <div className="info-item">
                            <span className="info-icon">👥</span>
                            <div>
                              <strong>Participants:</strong>
                              <span>{tournament.currentParticipants}/{tournament.maxParticipants}</span>
                            </div>
                          </div>

                          <div className="info-item">
                            <span className="info-icon">⏰</span>
                            <div>
                              <strong>Registration Deadline:</strong>
                              <span>{format(new Date(tournament.registrationDeadline), 'MMMM dd, yyyy')}</span>
                            </div>
                          </div>
                        </div>

                        <div className="tournament-progress">
                          <div className="progress-bar">
                            <div 
                              className="progress-fill"
                              style={{ 
                                width: `${(tournament.currentParticipants / tournament.maxParticipants) * 100}%` 
                              }}
                            ></div>
                          </div>
                          <span className="progress-text">
                            {Math.round((tournament.currentParticipants / tournament.maxParticipants) * 100)}% Full
                          </span>
                        </div>
                      </div>

                      <div className="tournament-actions">
                        <button
                          onClick={() => handleRegister(tournament)}
                          className="btn btn-primary"
                          disabled={tournament.currentParticipants >= tournament.maxParticipants}
                        >
                          {tournament.currentParticipants >= tournament.maxParticipants 
                            ? 'Tournament Full' 
                            : 'Register Now'
                          }
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'suggest' && (
            <div className="suggest-section">
              <div className="suggest-card">
                <h3>Suggest a New Tournament</h3>
                <p>Have an idea for a tournament? Let us know and we'll consider organizing it!</p>

                <form onSubmit={handleSuggestion} className="suggest-form">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">
                      Tournament Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={suggestion.name}
                      onChange={(e) => setSuggestion(prev => ({ ...prev, name: e.target.value }))}
                      className="form-control"
                      placeholder="Enter tournament name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="category" className="form-label">
                      Category
                    </label>
                    <select
                      id="category"
                      value={suggestion.category}
                      onChange={(e) => setSuggestion(prev => ({ ...prev, category: e.target.value }))}
                      className="form-control"
                      required
                    >
                      <option value="Singles">Singles</option>
                      <option value="Doubles">Doubles</option>
                      <option value="Mixed Doubles">Mixed Doubles</option>
                      <option value="Team">Team Tournament</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="preferredDate" className="form-label">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      id="preferredDate"
                      value={suggestion.preferredDate}
                      onChange={(e) => setSuggestion(prev => ({ ...prev, preferredDate: e.target.value }))}
                      className="form-control"
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="description" className="form-label">
                      Description
                    </label>
                    <textarea
                      id="description"
                      value={suggestion.description}
                      onChange={(e) => setSuggestion(prev => ({ ...prev, description: e.target.value }))}
                      className="form-control"
                      rows={4}
                      placeholder="Describe your tournament idea, rules, format, etc."
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-primary btn-large">
                    Submit Suggestion
                  </button>
                </form>
              </div>

              <div className="guidelines-card">
                <h3>Tournament Guidelines</h3>
                <ul>
                  <li>All tournaments are open to MLRIT students only</li>
                  <li>Participants must have valid college ID</li>
                  <li>Registration is on a first-come, first-served basis</li>
                  <li>Tournament format will be decided based on participants</li>
                  <li>Winners receive certificates and prizes</li>
                  <li>Fair play and sportsmanship are mandatory</li>
                  <li>Tournament rules will be communicated before the event</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Tournaments;