import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const SignUp = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({
      ...user,
      [name]: value
    });
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    const { name, email, password } = user;
    
    if (name && email && password) {
      setLoading(true);
      try {
        const response = await axios.post("http://localhost:5000/api/register", user);
        alert(response.data.message);
        navigate('/login');
      } catch (error) {
        alert(error.response?.data?.message || "Registration failed");
      } finally {
        setLoading(false);
      }
    } else {
      alert("Please fill in all fields");
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center p-4" style={{
      background: 'linear-gradient(135deg, #1e3a8a 0%, #059669 100%)'
    }}>
      <div className="card shadow-lg" style={{ maxWidth: '28rem', width: '100%' }}>
        <div className="card-body p-4 p-md-5">
          {/* Header */}
          <div className="text-center mb-4 mb-md-5">
            <h1 className="h2 fw-bold text-dark mb-2">Join SmartInvest</h1>
            <p className="text-muted">Start your smart trading journey today</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSignUp}>
            <div className="mb-3">
              <label className="form-label fw-medium text-dark">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={user.name}
                onChange={handleChange}
                className="form-control form-control-lg"
                placeholder="Enter your full name"
                autoFocus
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-medium text-dark">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={user.email}
                onChange={handleChange}
                className="form-control form-control-lg"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-medium text-dark">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={user.password}
                onChange={handleChange}
                className="form-control form-control-lg"
                placeholder="Create a strong password"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-lg w-100 text-white fw-semibold"
              style={{
                background: 'linear-gradient(90deg, #2563eb 0%, #059669 100%)',
                border: 'none',
                transition: 'all 0.2s ease-in-out'
              }}
              onMouseOver={(e) => {
                if (!loading) {
                  e.target.style.background = 'linear-gradient(90deg, #1d4ed8 0%, #047857 100%)';
                }
              }}
              onMouseOut={(e) => {
                if (!loading) {
                  e.target.style.background = 'linear-gradient(90deg, #2563eb 0%, #059669 100%)';
                }
              }}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Creating Account...
                </>
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          {/* Social Login */}
          <div className="mt-4">
            <div className="position-relative text-center mb-3">
              <hr className="my-3" />
              <span className="position-absolute top-50 start-50 translate-middle bg-white px-2 text-muted small">
                Or continue with
              </span>
            </div>

          <button 
            className="btn btn-light w-100 d-flex align-items-center justify-content-center"
            type="button"
            style={{
              borderRadius: '12px',
              border: '2px solid #e2e8f0',
              padding: '10px',
              fontSize: '14px',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.target.style.borderColor = '#cbd5e0';
              e.target.style.backgroundColor = '#f8f9fa';
            }}
            onMouseOut={(e) => {
              e.target.style.borderColor = '#e2e8f0';
              e.target.style.backgroundColor = '#f8f9fa';
            }}
          >
            <svg className="me-2" width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285f4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#fbbc04" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#ea4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>
          </div>

          {/* Login Link */}
          <div className="text-center mt-4">
            <p className="text-muted small mb-0">
              Already have an account?{' '}
              <Link to="/login" className="text-decoration-none fw-medium">
                Login here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
