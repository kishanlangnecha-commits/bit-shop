import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash, faPlus, faMinus } from '@fortawesome/free-solid-svg-icons';
import { useCart } from './CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const { id, name, price, image, quantity, category } = item;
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
    // Colors based on category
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

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div className="cart-item">
      <div className="cart-item-main">
        <div className="cart-item-img">
          <img 
            src={imageError ? getPlaceholderImage() : image} 
            alt={name} 
            onError={handleImageError} 
          />
        </div>
        <div className="cart-item-info">
          <h3 className="cart-item-name">{name}</h3>
          <div className="cart-item-price">
            <div className="secondary-price">{formatINR(price)}</div>
          </div>
        </div>
      </div>
      <div className="cart-item-price-mobile">
        <div className="secondary-price">{formatINR(price)}</div>
      </div>
      <div className="cart-item-quantity">
        <button 
          className="quantity-btn"
          onClick={() => updateQuantity(id, quantity - 1)}
          aria-label="Decrease quantity"
        >
          <FontAwesomeIcon icon={faMinus} />
        </button>
        <span className="quantity">{quantity}</span>
        <button 
          className="quantity-btn"
          onClick={() => updateQuantity(id, quantity + 1)}
          aria-label="Increase quantity"
        >
          <FontAwesomeIcon icon={faPlus} />
        </button>
      </div>
      <div className="cart-item-subtotal">
        <div className="secondary-price">{formatINR(price * quantity)}</div>
      </div>
      <div className="cart-item-remove">
        <button 
          className="remove-btn"
          onClick={() => removeFromCart(id)}
          aria-label="Remove item"
        >
          <FontAwesomeIcon icon={faTrash} />
        </button>
      </div>
    </div>
  );
};

export default CartItem; 