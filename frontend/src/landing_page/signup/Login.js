import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const Login = ({ setLoginUser }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const { email, password } = user;
    
    if (email && password) {
      try {
        const response = await axios.post("http://localhost:5000/api/login", user);
        alert(response.data.message);
        setLoginUser(response.data.user);
        navigate('/dashboard');
      } catch (error) {
        alert(error.response?.data?.message || "Login failed");
      }
    } else {
      alert("Please fill in all fields");
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center p-4" style={{
      background: 'linear-gradient(135deg, #1e3a8a 0%, #059669 100%)'
    }}>
      <div className="card border-0 shadow-lg" style={{ maxWidth: '28rem', width: '100%', borderRadius: '20px' }}>
        <div className="card-body p-5">
          {/* Header */}
          <div className="text-center mb-4">
            <h1 className="h3 fw-bold text-dark mb-2">Welcome Back</h1>
            <p className="text-muted mb-0">Sign in to SmartInvest</p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <input
                type="email"
                name="email"
                value={user.email}
                onChange={handleChange}
                className="form-control form-control-lg"
                placeholder="Email Address"
                autoFocus
                required
                style={{ 
                  borderRadius: '12px', 
                  padding: '16px 20px',
                  border: '1px solid #e2e8f0',
                  fontSize: '16px'
                }}
              />
            </div>

            <div className="mb-4">
              <div className="position-relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={user.password}
                  onChange={handleChange}
                  className="form-control form-control-lg"
                  placeholder="Password"
                  required
                  style={{ 
                    borderRadius: '12px', 
                    padding: '16px 50px 16px 20px',
                    border: '1px solid #e2e8f0',
                    fontSize: '16px'
                  }}
                />
                <button
                  type="button"
                  className="btn position-absolute end-0 top-0 h-100 border-0 bg-transparent d-flex align-items-center"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ paddingRight: '16px', color: '#6b7280' }}
                >
                  {showPassword ? (
                    <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 6C15.79 6 19.17 8.13 20.82 11.5C19.17 14.87 15.79 17 12 17C8.21 17 4.83 14.87 3.18 11.5C4.83 8.13 8.21 6 12 6M12 4C7 4 2.73 7.11 1 11.5C2.73 15.89 7 19 12 19C17 19 21.27 15.89 23 11.5C21.27 7.11 17 4 12 4M12 9C13.38 9 14.5 10.12 14.5 11.5C14.5 12.88 13.38 14 12 14C10.62 14 9.5 12.88 9.5 11.5C9.5 10.12 10.62 9 12 9M12 7C9.52 7 7.5 9.02 7.5 11.5C7.5 13.98 9.52 16 12 16C14.48 16 16.5 13.98 16.5 11.5C16.5 9.02 14.48 7 12 7Z"/>
                      <path d="M2 4.27L3.28 3L21 20.72L19.73 22L15.65 17.92C14.5 18.3 13.28 18.5 12 18.5C7 18.5 2.73 15.39 1 11C2.13 8.24 4.14 5.87 6.9 4.5L2 4.27M12 16.5C9.52 16.5 7.5 14.48 7.5 12C7.5 11.2 7.68 10.47 8 9.83L10.17 12C10.06 12.16 10 12.32 10 12.5C10 13.33 10.67 14 11.5 14C11.68 14 11.84 13.94 12 13.83L14.17 16C13.53 16.32 12.8 16.5 12 16.5Z"/>
                    </svg>
                  ) : (
                    <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 6C15.79 6 19.17 8.13 20.82 11.5C19.17 14.87 15.79 17 12 17C8.21 17 4.83 14.87 3.18 11.5C4.83 8.13 8.21 6 12 6M12 4C7 4 2.73 7.11 1 11.5C2.73 15.89 7 19 12 19C17 19 21.27 15.89 23 11.5C21.27 7.11 17 4 12 4M12 9C13.38 9 14.5 10.12 14.5 11.5C14.5 12.88 13.38 14 12 14C10.62 14 9.5 12.88 9.5 11.5C9.5 10.12 10.62 9 12 9M12 7C9.52 7 7.5 9.02 7.5 11.5C7.5 13.98 9.52 16 12 16C14.48 16 16.5 13.98 16.5 11.5C16.5 9.02 14.48 7 12 7Z"/>
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-lg w-100 text-white fw-semibold mb-4"
              style={{
                background: 'linear-gradient(90deg, #2563eb 0%, #059669 100%)',
                border: 'none',
                borderRadius: '12px',
                padding: '16px',
                fontSize: '16px',
                transition: 'all 0.2s ease-in-out'
              }}
              onMouseOver={(e) => {
                e.target.style.background = 'linear-gradient(90deg, #1d4ed8 0%, #047857 100%)';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseOut={(e) => {
                e.target.style.background = 'linear-gradient(90deg, #2563eb 0%, #059669 100%)';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              Login
            </button>
          </form>

          {/* Divider */}
          <div className="text-center mb-4">
            <div className="d-flex align-items-center">
              <hr className="flex-fill" />
              <span className="px-3 text-muted">or</span>
              <hr className="flex-fill" />
            </div>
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
          
          {/* Sign Up Link */}
          <div className="text-center mt-4">
            <p className="text-muted small mb-0">
              Don't have an account?{' '}
              <Link to="/signup" className="text-decoration-none fw-medium" style={{ color: '#2563eb' }}>
                Create one
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
