import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import GoogleLogin from '../../components/GoogleLogin/GoogleLogin';
import './Auth.css';

const Login: React.FC = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  useEffect(() => {
    if (user) {
      navigate(from, { replace: true });
    }
  }, [user, navigate, from]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(formData.email, formData.password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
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
        <div className="auth-container">
          <div className="auth-card">
            <div className="auth-header">
              <div className="logo-section">
                <div className="logo-icon">🏸</div>
                <h1>Welcome Back</h1>
              </div>
              <p>Sign in to your MLRIT Sports Hub account</p>
            </div>

            {error && (
              <div className="alert alert-error">
                <div className="alert-icon">⚠️</div>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  <span className="label-icon">📧</span>
                  Email Address
                </label>
                <div className="input-wrapper">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter your college email"
                    required
                  />
                  <div className="input-focus-border"></div>
                </div>
              </div>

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
                    placeholder="Enter your password"
                    required
                  />
                  <div className="input-focus-border"></div>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary w-full"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <div className="loading-spinner"></div>
                    Signing In...
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <span className="btn-icon">→</span>
                  </>
                )}
              </button>
            </form>

            <div className="forgot-password-link">
              <Link to="/forgot-password" className="auth-link">
                <span className="link-icon">🔑</span>
                Forgot your password?
              </Link>
            </div>

            <GoogleLogin 
              onSuccess={() => navigate(from, { replace: true })}
              onError={(error) => setError('Google login failed. Please try again.')}
            />

            <div className="auth-footer">
              <p>
                Don't have an account?{' '}
                <Link to="/register" className="auth-link auth-link-primary">
                  Register here
                </Link>
              </p>
            </div>

            <div className="demo-credentials">
              <div className="demo-header">
                <span className="demo-icon">🎯</span>
                <h4>Demo Credentials</h4>
              </div>
              <div className="demo-content">
                <div className="demo-item">
                  <strong>Email:</strong> student@mlrit.ac.in
                </div>
                <div className="demo-item">
                  <strong>Password:</strong> password123
                </div>
                <small>Use these credentials to test the application</small>
              </div>
            </div>
          </div>

          <div className="auth-image">
            <div className="image-overlay"></div>
            <div className="image-content">
              <div className="welcome-badge">
                <span>🏆</span>
                <span>MLRIT Sports Hub</span>
              </div>
              <h2>Join Our Sports Community</h2>
              <p>Book courts, find teammates, and participate in tournaments with ease</p>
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

export default Login;