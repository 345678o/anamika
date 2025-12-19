import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { RegisterData } from '../../types';
import GoogleLogin from '../../components/GoogleLogin/GoogleLogin';
import './Auth.css';

const Register: React.FC = () => {
  const [formData, setFormData] = useState<RegisterData>({
    rollNumber: '',
    email: '',
    firstName: '',
    lastName: '',
    phone: '',
    studentType: 'BTech',
    year: '',
    branch: '',
    password: ''
  });
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (formData.password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    if (!formData.email.includes('@mlrit.ac.in')) {
      setError('Please use your MLRIT college email address');
      return;
    }

    setLoading(true);

    try {
      await register(formData);
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const branches = {
    BTech: ['Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Electrical'],
    MBA: ['Finance', 'Marketing', 'HR', 'Operations'],
    Medical: ['MBBS', 'BDS', 'Nursing', 'Pharmacy']
  };

  return (
    <div className="auth-page">
      <div className="auth-background">
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
        </div>
      </div>
      
      <div className="container">
        <div className="auth-container register-container">
          <div className="auth-card">
            <div className="auth-header">
              <div className="logo-section">
                <div className="logo-icon">🚀</div>
                <h1>Join MLRIT Sports Hub</h1>
              </div>
              <p>Create your account to start your sports journey</p>
            </div>

            {error && (
              <div className="alert alert-error">
                <div className="alert-icon">⚠️</div>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form register-form">
              <div className="form-section">
                <h3 className="section-title">
                  <span className="section-icon">👤</span>
                  Personal Information
                </h3>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName" className="form-label">
                      <span className="label-icon">👤</span>
                      First Name
                    </label>
                    <div className="input-wrapper">
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Enter first name"
                        required
                      />
                      <div className="input-focus-border"></div>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="lastName" className="form-label">
                      <span className="label-icon">👤</span>
                      Last Name
                    </label>
                    <div className="input-wrapper">
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Enter last name"
                        required
                      />
                      <div className="input-focus-border"></div>
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    <span className="label-icon">📧</span>
                    College Email
                  </label>
                  <div className="input-wrapper">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="yourname@mlrit.ac.in"
                      required
                    />
                    <div className="input-focus-border"></div>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="phone" className="form-label">
                    <span className="label-icon">📱</span>
                    Phone Number
                  </label>
                  <div className="input-wrapper">
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Enter phone number"
                      required
                    />
                    <div className="input-focus-border"></div>
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h3 className="section-title">
                  <span className="section-icon">🎓</span>
                  Academic Details
                </h3>

                <div className="form-group">
                  <label htmlFor="rollNumber" className="form-label">
                    <span className="label-icon">🆔</span>
                    Roll Number
                  </label>
                  <div className="input-wrapper">
                    <input
                      type="text"
                      id="rollNumber"
                      name="rollNumber"
                      value={formData.rollNumber}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Enter your roll number"
                      required
                    />
                    <div className="input-focus-border"></div>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="studentType" className="form-label">
                      <span className="label-icon">🎯</span>
                      Student Type
                    </label>
                    <div className="input-wrapper">
                      <select
                        id="studentType"
                        name="studentType"
                        value={formData.studentType}
                        onChange={handleChange}
                        className="form-control form-select"
                        required
                      >
                        <option value="BTech">BTech</option>
                        <option value="MBA">MBA</option>
                        <option value="Medical">Medical</option>
                      </select>
                      <div className="input-focus-border"></div>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="year" className="form-label">
                      <span className="label-icon">📅</span>
                      Year
                    </label>
                    <div className="input-wrapper">
                      <select
                        id="year"
                        name="year"
                        value={formData.year}
                        onChange={handleChange}
                        className="form-control form-select"
                        required
                      >
                        <option value="">Select Year</option>
                        <option value="1">1st Year</option>
                        <option value="2">2nd Year</option>
                        <option value="3">3rd Year</option>
                        <option value="4">4th Year</option>
                      </select>
                      <div className="input-focus-border"></div>
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="branch" className="form-label">
                    <span className="label-icon">🏛️</span>
                    Branch
                  </label>
                  <div className="input-wrapper">
                    <select
                      id="branch"
                      name="branch"
                      value={formData.branch}
                      onChange={handleChange}
                      className="form-control form-select"
                      required
                    >
                      <option value="">Select Branch</option>
                      {branches[formData.studentType].map(branch => (
                        <option key={branch} value={branch}>
                          {branch}
                        </option>
                      ))}
                    </select>
                    <div className="input-focus-border"></div>
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h3 className="section-title">
                  <span className="section-icon">🔐</span>
                  Security
                </h3>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="password" className="form-label">
                      <span className="label-icon">🔒</span>
                      Password
                    </label>
                    <div className="input-wrapper">
                      <input
                        type="password"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Create password"
                        required
                      />
                      <div className="input-focus-border"></div>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="confirmPassword" className="form-label">
                      <span className="label-icon">🔒</span>
                      Confirm Password
                    </label>
                    <div className="input-wrapper">
                      <input
                        type="password"
                        id="confirmPassword"
                        name="confirmPassword"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="form-control"
                        placeholder="Confirm password"
                        required
                      />
                      <div className="input-focus-border"></div>
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary w-full register-btn"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <div className="loading-spinner"></div>
                    Creating Account...
                  </>
                ) : (
                  <>
                    <span>Create Account</span>
                    <span className="btn-icon">🚀</span>
                  </>
                )}
              </button>
            </form>

            <GoogleLogin 
              onSuccess={() => navigate('/')}
              onError={(error) => setError('Google registration failed. Please try again.')}
            />

            <div className="auth-footer">
              <p>
                Already have an account?{' '}
                <Link to="/login" className="auth-link auth-link-primary">
                  Sign in here
                </Link>
              </p>
            </div>
          </div>

          <div className="auth-image register-image">
            <div className="image-overlay"></div>
            <div className="image-content">
              <div className="welcome-badge">
                <span>🏆</span>
                <span>Start Your Journey</span>
              </div>
              <h2>Join Our Sports Community</h2>
              <p>Connect with fellow students and discover amazing sports opportunities</p>
              <div className="simple-features">
                <div className="simple-feature">
                  <span className="simple-icon">🏸</span>
                  <span>Book Courts</span>
                </div>
                <div className="simple-feature">
                  <span className="simple-icon">👥</span>
                  <span>Find Teams</span>
                </div>
                <div className="simple-feature">
                  <span className="simple-icon">🏆</span>
                  <span>Join Events</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;