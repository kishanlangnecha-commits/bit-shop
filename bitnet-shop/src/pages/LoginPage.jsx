import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faLock, faEnvelope, faEye, faEyeSlash, faPhone } from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../components/auth/AuthContext';

const LoginPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loginMethod, setLoginMethod] = useState('email'); // 'email' or 'phone'
  const { login, register, currentUser, error } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get redirect URL from location state or default to homepage
  const from = location.state?.from?.pathname || '/';
  
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    password: '',
    name: '',
    address: ''
  });

  useEffect(() => {
    // Redirect if user is already logged in
    if (currentUser) {
      navigate(from, { replace: true });
    }
  }, [currentUser, navigate, from]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const toggleLoginMethod = () => {
    setLoginMethod(loginMethod === 'email' ? 'phone' : 'email');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (isLogin) {
      // Login form submission
      const identifier = loginMethod === 'email' ? formData.email : formData.phone;
      const success = await login(identifier, formData.password, loginMethod);
      if (success) {
        navigate(from, { replace: true });
      }
    } else {
      // Registration form submission
      if (formData.name.trim() === '') {
        alert('Please enter your name');
        return;
      }
      
      const success = await register(
        formData.email,
        formData.phone,
        formData.password,
        formData.name,
        '' // Empty address since it's no longer required
      );
      
      if (success) {
        navigate(from, { replace: true });
      }
    }
  };

  return (
    <div className="login-page">
      <div className="container">
        <div className="auth-container">
          <div className="auth-tabs">
            <button 
              className={`tab-btn ${isLogin ? 'active' : ''}`}
              onClick={() => setIsLogin(true)}
            >
              Login
            </button>
            <button 
              className={`tab-btn ${!isLogin ? 'active' : ''}`}
              onClick={() => setIsLogin(false)}
            >
              Register
            </button>
          </div>

          <div className="auth-form-container">
            <h1>{isLogin ? 'Sign In to Your Account' : 'Create an Account'}</h1>
            <p className="auth-subtitle">
              {isLogin 
                ? 'Welcome back! Enter your login details below.' 
                : 'Fill in the form below to create your account.'}
            </p>

            {error && <div className="auth-error">{error}</div>}

            <form className="auth-form" onSubmit={handleSubmit}>
              {isLogin && (
                <div className="login-method-toggle">
                  <button 
                    type="button" 
                    className={`login-toggle ${loginMethod === 'email' ? 'active' : ''}`}
                    onClick={() => setLoginMethod('email')}
                  >
                    <FontAwesomeIcon icon={faEnvelope} /> Email
                  </button>
                  <button 
                    type="button" 
                    className={`login-toggle ${loginMethod === 'phone' ? 'active' : ''}`}
                    onClick={() => setLoginMethod('phone')}
                  >
                    <FontAwesomeIcon icon={faPhone} /> Phone
                  </button>
                </div>
              )}

              {(loginMethod === 'email' || !isLogin) && (
                <div className="form-group">
                  <label htmlFor="email">
                    <FontAwesomeIcon icon={faEnvelope} />
                    Email Address
                  </label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required={loginMethod === 'email' || !isLogin} 
                  />
                </div>
              )}

              {(loginMethod === 'phone' || !isLogin) && (
                <div className="form-group">
                  <label htmlFor="phone">
                    <FontAwesomeIcon icon={faPhone} />
                    Phone Number
                  </label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    required={loginMethod === 'phone' || !isLogin} 
                  />
                </div>
              )}

              <div className="form-group password-group">
                <label htmlFor="password">
                  <FontAwesomeIcon icon={faLock} />
                  Password
                </label>
                <div className="password-input">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    id="password" 
                    name="password" 
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required 
                  />
                  <button 
                    type="button" 
                    className="toggle-password"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
                  </button>
                </div>
              </div>

              {/* Additional fields for registration */}
              {!isLogin && (
                <>
                  <div className="form-group">
                    <label htmlFor="name">
                      <FontAwesomeIcon icon={faUser} />
                      Full Name
                    </label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required 
                    />
                  </div>


                </>
              )}

              {isLogin && (
                <div className="forgot-password">
                  <Link to="/forgot-password">Forgot password?</Link>
                </div>
              )}

              <button type="submit" className="btn btn-primary auth-btn">
                {isLogin ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            <div className="auth-options">
              <p>
                {isLogin 
                  ? "Don't have an account? " 
                  : "Already have an account? "}
                <button 
                  className="toggle-auth"
                  onClick={() => setIsLogin(!isLogin)}
                >
                  {isLogin ? 'Register here' : 'Login here'}
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage; 