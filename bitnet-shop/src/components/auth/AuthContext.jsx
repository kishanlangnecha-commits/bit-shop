import { createContext, useState, useContext, useEffect } from 'react';
import { authAPI, handleAuthError } from '../../services/authAPI';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Check if user is already logged in via localStorage
    const storedUser = localStorage.getItem('bitnetUser');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setCurrentUser(parsedUser);
      } catch (e) {
        console.error('Error parsing stored user:', e);
        localStorage.removeItem('bitnetUser');
      }
    }
    setLoading(false);
  }, []);

  const login = async (identifier, password, method = 'email') => {
    setError('');
    setLoading(true);
    
    try {
      const response = await authAPI.login(identifier, password, method);
      
      if (response.success) {
        setCurrentUser(response.data.user);
        setLoading(false);
        return true;
      } else {
        setError(response.message || 'Login failed');
        setLoading(false);
        return false;
      }
    } catch (error) {
      const errorMessage = handleAuthError(error, 'Login failed');
      setError(errorMessage);
      setLoading(false);
      return false;
    }
  };

  const register = async (email, phone, password, name, address) => {
    setError('');
    setLoading(true);
    
    try {
      const userData = {
        name,
        email,
        phone,
        password,
        address
      };
      
      const response = await authAPI.register(userData);
      
      if (response.success) {
        setCurrentUser(response.data.user);
        setLoading(false);
        return true;
      } else {
        setError(response.message || 'Registration failed');
        setLoading(false);
        return false;
      }
    } catch (error) {
      const errorMessage = handleAuthError(error, 'Registration failed');
      setError(errorMessage);
      setLoading(false);
      return false;
    }
  };

  const logout = () => {
    authAPI.logout();
    setCurrentUser(null);
  };

  const updateProfile = async (updatedInfo) => {
    if (!currentUser) return false;
    
    setError('');
    setLoading(true);
    
    try {
      const response = await authAPI.updateProfile(updatedInfo);
      
      if (response.success) {
        setCurrentUser(response.data);
        setLoading(false);
        return true;
      } else {
        setError(response.message || 'Profile update failed');
        setLoading(false);
        return false;
      }
    } catch (error) {
      const errorMessage = handleAuthError(error, 'Profile update failed');
      setError(errorMessage);
      setLoading(false);
      return false;
    }
  };

  const value = {
    currentUser,
    login,
    register,
    logout,
    updateProfile,
    error,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export default AuthContext; 