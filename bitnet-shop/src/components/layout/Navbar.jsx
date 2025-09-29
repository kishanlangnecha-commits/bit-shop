import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart, faUser, faSearch, faBars, faTimes, faSignInAlt } from '@fortawesome/free-solid-svg-icons';
import { useCart } from '../cart/CartContext';
import { useAuth } from '../auth/AuthContext';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const { totalItems } = useCart();
  const { currentUser } = useAuth();

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Close menu when clicking outside
  useEffect(() => {
    if (!isMenuOpen) return;
    
    const closeMenu = () => setIsMenuOpen(false);
    document.body.addEventListener('click', closeMenu);
    
    return () => {
      document.body.removeEventListener('click', closeMenu);
    };
  }, [isMenuOpen]);

  const toggleMenu = (e) => {
    e.stopPropagation(); // Prevent the body click from immediately closing the menu
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };



  return (
    <nav className="navbar">
      <div className="container">
        <div className="logo-container">
          <Link to="/" className="logo">
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUm8hgCeMNnzR-kff8JwSjEB6yL8ZXpgoVOQ&s" 
              alt="BitNet Shop Logo" 
              className="header-logo-image"
            />
            BitNet <span className="logo-highlight">Shop</span>
          </Link>
        </div>

        <div className={`menu-toggle ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <FontAwesomeIcon icon={isMenuOpen ? faTimes : faBars} />
        </div>

        <div className={`nav-items ${isMenuOpen ? 'active' : ''}`} onClick={e => e.stopPropagation()}>
          <ul className="nav-links">
            <li><Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link></li>
            <li><Link to="/products" onClick={() => setIsMenuOpen(false)}>Products</Link></li>
            <li><Link to="/add-product" onClick={() => setIsMenuOpen(false)}>Add Product</Link></li>
            <li><Link to="/data" onClick={() => setIsMenuOpen(false)}>Data</Link></li>
            <li><Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link></li>
          </ul>

          <div className="search-container">
            <form onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search by product name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit">
                <FontAwesomeIcon icon={faSearch} />
              </button>
            </form>
          </div>

          <div className="nav-icons">
            <Link to="/cart" className="icon-link">
              <FontAwesomeIcon icon={faShoppingCart} />
              {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
            </Link>
            
            {currentUser ? (
              <Link to="/account" className="icon-link account-link">
                <FontAwesomeIcon icon={faUser} />
                <span className="account-name">{currentUser.name.split(' ')[0]}</span>
              </Link>
            ) : (
              <Link to="/login" className="icon-link">
                <FontAwesomeIcon icon={faSignInAlt} />
                <span className="login-text">Login</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 