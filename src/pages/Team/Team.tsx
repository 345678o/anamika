import React, { useState } from 'react';
import './Team.css';

interface Player {
  id: string;
  name: string;
  email: string;
  skillLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  availability: string[];
  lookingForTeam: boolean;
}

const Team: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'find' | 'register'>('find');
  const [playerData, setPlayerData] = useState({
    skillLevel: 'Intermediate' as const,
    availability: [] as string[],
    lookingForTeam: true
  });

  // Mock data for demonstration
  const availablePlayers: Player[] = [
    {
      id: '1',
      name: 'Rahul Kumar',
      email: 'rahul@mlrit.ac.in',
      skillLevel: 'Intermediate',
      availability: ['Morning', 'Evening'],
      lookingForTeam: true
    },
    {
      id: '2',
      name: 'Priya Sharma',
      email: 'priya@mlrit.ac.in',
      skillLevel: 'Advanced',
      availability: ['Afternoon', 'Evening'],
      lookingForTeam: true
    },
    {
      id: '3',
      name: 'Amit Patel',
      email: 'amit@mlrit.ac.in',
      skillLevel: 'Beginner',
      availability: ['Morning', 'Afternoon'],
      lookingForTeam: true
    }
  ];

  const timeSlots = ['Morning (7-12)', 'Afternoon (12-17)', 'Evening (17-22)'];

  const handleAvailabilityChange = (slot: string) => {
    setPlayerData(prev => ({
      ...prev,
      availability: prev.availability.includes(slot)
        ? prev.availability.filter(s => s !== slot)
        : [...prev.availability, slot]
    }));
  };

  const handleRegister = () => {
    // In a real app, this would make an API call
    alert('Player registration successful! You can now be found by other players.');
  };

  const handleConnect = (player: Player) => {
    alert(`Connection request sent to ${player.name}!`);
  };

  return (
    <div className="team-page">
      <div className="container">
        <div className="team-header">
          <h1>Find Your Badminton Team</h1>
          <p>Connect with fellow students and form teams based on skill level and availability</p>
        </div>

        <div className="team-tabs">
          <button
            className={`tab-button ${activeTab === 'find' ? 'active' : ''}`}
            onClick={() => setActiveTab('find')}
          >
            Find Players
          </button>
          <button
            className={`tab-button ${activeTab === 'register' ? 'active' : ''}`}
            onClick={() => setActiveTab('register')}
          >
            Register as Player
          </button>
        </div>

        <div className="team-content">
          {activeTab === 'find' && (
            <div className="find-players-section">
              <div className="players-grid">
                {availablePlayers.map(player => (
                  <div key={player.id} className="player-card">
                    <div className="player-avatar">
                      {player.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="player-info">
                      <h3>{player.name}</h3>
                      <p className="player-email">{player.email}</p>
                      <div className="player-details">
                        <span className={`skill-badge ${player.skillLevel.toLowerCase()}`}>
                          {player.skillLevel}
                        </span>
                        <div className="availability">
                          <strong>Available:</strong>
                          <div className="availability-slots">
                            {player.availability.map(slot => (
                              <span key={slot} className="availability-slot">
                                {slot}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="player-actions">
                      <button
                        onClick={() => handleConnect(player)}
                        className="btn btn-primary"
                      >
                        Connect
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {availablePlayers.length === 0 && (
                <div className="no-players">
                  <div className="no-players-icon">👥</div>
                  <h3>No players found</h3>
                  <p>Be the first to register and find teammates!</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'register' && (
            <div className="register-section">
              <div className="register-card">
                <h3>Register as a Player</h3>
                <p>Let other students know you're looking for teammates</p>

                <form className="register-form">
                  <div className="form-group">
                    <label className="form-label">Skill Level</label>
                    <div className="skill-options">
                      {(['Beginner', 'Intermediate', 'Advanced'] as const).map(level => (
                        <label key={level} className="skill-option">
                          <input
                            type="radio"
                            name="skillLevel"
                            value={level}
                            checked={playerData.skillLevel === level}
                            onChange={(e) => setPlayerData(prev => ({
                              ...prev,
                              skillLevel: e.target.value as any
                            }))}
                          />
                          <span className={`skill-badge ${level.toLowerCase()}`}>
                            {level}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Availability</label>
                    <div className="availability-options">
                      {timeSlots.map(slot => (
                        <label key={slot} className="availability-option">
                          <input
                            type="checkbox"
                            checked={playerData.availability.includes(slot)}
                            onChange={() => handleAvailabilityChange(slot)}
                          />
                          <span className="availability-slot">
                            {slot}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={playerData.lookingForTeam}
                        onChange={(e) => setPlayerData(prev => ({
                          ...prev,
                          lookingForTeam: e.target.checked
                        }))}
                      />
                      I'm actively looking for teammates
                    </label>
                  </div>

                  <button
                    type="button"
                    onClick={handleRegister}
                    className="btn btn-primary btn-large"
                  >
                    Register as Player
                  </button>
                </form>
              </div>

              <div className="tips-card">
                <h3>Tips for Finding Great Teammates</h3>
                <ul>
                  <li>Be honest about your skill level</li>
                  <li>Communicate your availability clearly</li>
                  <li>Be open to playing with different skill levels</li>
                  <li>Respect others' time and commitments</li>
                  <li>Have fun and make new friends!</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Team;