import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';

// This component wraps protected routes and redirects to login if user is not authenticated
const ProtectedRoute = ({ children }) => {
  const { currentUser, loading } = useAuth();
  const location = useLocation();
  
  // Show nothing while checking login state
  if (loading) {
    return null;
  }
  
  // Redirect to login if not authenticated, preserving the intended destination
  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  
  // If authenticated, render the protected route
  return children;
};

export default ProtectedRoute; 