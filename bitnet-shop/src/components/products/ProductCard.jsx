import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faStarHalfAlt, faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import { useCart } from '../cart/CartContext';

const ProductCard = ({ product }) => {
  const { id, name, price, image, rating, stock, category } = product;
  const { addToCart } = useCart();
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Format currency
  const formatINR = (num) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(num);
  };

  // Generate placeholder image based on product category
  const getPlaceholderImage = () => {
    // Color based on category
    const colors = {
      'Microcontrollers': '#3498db',
      'Single Board Computers': '#e74c3c',
      'Components': '#2ecc71',
      'Tools': '#f39c12',
      'default': '#95a5a6'
    };
    
    const color = colors[category] || colors.default;
    const initials = name.split(' ').map(word => word[0]).join('').substring(0, 2).toUpperCase();
    
    // Create SVG content
    const svgContent = `
      <svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
        <rect width="300" height="300" fill="${color}"/>
        <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="80" text-anchor="middle" dominant-baseline="middle" fill="white">${initials}</text>
        <text x="50%" y="75%" font-family="Arial, sans-serif" font-size="24" text-anchor="middle" dominant-baseline="middle" fill="white">${category || ''}</text>
      </svg>
    `;
    
    // Properly encode SVG for data URL
    const encodedSvg = encodeURIComponent(svgContent.trim());
    return `data:image/svg+xml;charset=utf-8,${encodedSvg}`;
  };

  // Generate star rating
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FontAwesomeIcon key={`star-${i}`} icon={faStar} className="star" />);
    }

    if (hasHalfStar) {
      stars.push(<FontAwesomeIcon key="half-star" icon={faStarHalfAlt} className="star" />);
    }

    return stars;
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div 
      className={`product-card ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${id}`} className="product-card-link">
        <div className="product-img-container">
          <img 
            src={imageError ? getPlaceholderImage() : image} 
            alt={name} 
            className="product-img" 
            onError={handleImageError}
          />
          {stock <= 10 && stock > 0 && <span className="stock-badge low">Low Stock</span>}
          {stock === 0 && <span className="stock-badge out">Out of Stock</span>}
        </div>
        <div className="product-info">
          <h3 className="product-name">{name}</h3>
          <div className="product-rating">
            {renderStars(rating)}
            <span className="rating-value">({rating})</span>
          </div>
          <div className="product-price">
            <div className="secondary-price">{formatINR(price)}</div>
          </div>
          <button 
            className="add-to-cart-btn" 
            disabled={stock === 0}
            onClick={handleAddToCart}
          >
            <FontAwesomeIcon icon={faShoppingCart} />
            {stock > 0 ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard; 