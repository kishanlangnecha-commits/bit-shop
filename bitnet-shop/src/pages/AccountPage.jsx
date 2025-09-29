import { useState, useEffect } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faEnvelope, faMapMarkerAlt, faEdit, faShoppingBag, faCreditCard, faSignOutAlt } from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../components/auth/AuthContext';

const AccountPage = () => {
  const { currentUser, logout, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: '',
    address: ''
  });
  const [updateSuccess, setUpdateSuccess] = useState(false);

  // If not logged in, redirect to login page
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  useEffect(() => {
    if (currentUser) {
      setProfileData({
        name: currentUser.name || '',
        address: currentUser.address || ''
      });
    }
  }, [currentUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (profileData.name.trim() === '') {
      alert('Please enter your name');
      return;
    }

    const success = await updateProfile(profileData);
    if (success) {
      setIsEditing(false);
      setUpdateSuccess(true);
      
      // Clear success message after 3 seconds
      setTimeout(() => {
        setUpdateSuccess(false);
      }, 3000);
    }
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="account-page">
      <div className="container">
        <h1>My Account</h1>
        
        <div className="account-grid">
          <div className="profile-sidebar">
            <div className="profile-header">
              <div className="avatar">
                <FontAwesomeIcon icon={faUser} />
              </div>
              <h2>{currentUser.name}</h2>
              <p>{currentUser.email}</p>
            </div>
            
            <nav className="account-nav">
              <ul>
                <li className="active">
                  <Link to="/account">
                    <FontAwesomeIcon icon={faUser} />
                    Profile
                  </Link>
                </li>
                <li>
                  <Link to="/orders">
                    <FontAwesomeIcon icon={faShoppingBag} />
                    Orders
                  </Link>
                </li>
                <li>
                  <Link to="/payment-methods">
                    <FontAwesomeIcon icon={faCreditCard} />
                    Payment Methods
                  </Link>
                </li>
                <li>
                  <button onClick={handleLogout} className="logout-btn">
                    <FontAwesomeIcon icon={faSignOutAlt} />
                    Logout
                  </button>
                </li>
              </ul>
            </nav>
          </div>
          
          <div className="profile-content">
            <div className="content-header">
              <h2>Profile Information</h2>
              {!isEditing && (
                <button 
                  className="edit-btn"
                  onClick={() => setIsEditing(true)}
                >
                  <FontAwesomeIcon icon={faEdit} />
                  Edit Profile
                </button>
              )}
            </div>
            
            {updateSuccess && (
              <div className="success-message">
                Profile updated successfully!
              </div>
            )}
            
            {isEditing ? (
              <form onSubmit={handleSubmit} className="profile-form">
                <div className="form-group">
                  <label htmlFor="name">
                    <FontAwesomeIcon icon={faUser} />
                    Full Name
                  </label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={profileData.name}
                    onChange={handleChange}
                    required 
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">
                    <FontAwesomeIcon icon={faEnvelope} />
                    Email Address
                  </label>
                  <input 
                    type="email" 
                    id="email" 
                    value={currentUser.email}
                    disabled
                  />
                  <small className="form-text">Email address cannot be changed.</small>
                </div>
                
                <div className="form-group">
                  <label htmlFor="address">
                    <FontAwesomeIcon icon={faMapMarkerAlt} />
                    Address (Optional)
                  </label>
                  <textarea 
                    id="address" 
                    name="address" 
                    rows="3" 
                    value={profileData.address}
                    onChange={handleChange}
                    placeholder="Enter your address (optional)"
                  ></textarea>
                </div>
                
                <div className="form-actions">
                  <button type="submit" className="btn btn-primary">
                    Save Changes
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-secondary"
                    onClick={() => {
                      setIsEditing(false);
                      // Reset form data
                      setProfileData({
                        name: currentUser.name || '',
                        address: currentUser.address || ''
                      });
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="profile-details">
                <div className="detail-item">
                  <span className="detail-label">
                    <FontAwesomeIcon icon={faUser} />
                    Full Name
                  </span>
                  <span className="detail-value">{currentUser.name}</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">
                    <FontAwesomeIcon icon={faEnvelope} />
                    Email Address
                  </span>
                  <span className="detail-value">{currentUser.email}</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">
                    <FontAwesomeIcon icon={faMapMarkerAlt} />
                    Address
                  </span>
                  <span className="detail-value">{currentUser.address}</span>
                </div>
              </div>
            )}
            
            <div className="account-info">
              <h3>Account Information</h3>
              <p>Member since: {new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountPage; 