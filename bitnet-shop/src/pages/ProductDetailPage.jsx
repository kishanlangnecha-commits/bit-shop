import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faStarHalfAlt, faShoppingCart, faArrowLeft, faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import { productAPI, handleApiError } from '../services/api';
import { useCart } from '../components/cart/CartContext';

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdded, setIsAdded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();
  const navigate = useNavigate();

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
  const getPlaceholderImage = (product) => {
    if (!product) return '';
    
    // Colors based on category
    const colors = {
      'Microcontrollers': '#3498db',
      'Single Board Computers': '#e74c3c',
      'Components': '#2ecc71',
      'Tools': '#f39c12',
      'default': '#95a5a6'
    };
    
    const color = colors[product.category] || colors.default;
    const initials = product.name.split(' ').map(word => word[0]).join('').substring(0, 2).toUpperCase();
    
    // Create SVG content
    const svgContent = `
      <svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
        <rect width="300" height="300" fill="${color}"/>
        <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="80" text-anchor="middle" dominant-baseline="middle" fill="white">${initials}</text>
        <text x="50%" y="75%" font-family="Arial, sans-serif" font-size="24" text-anchor="middle" dominant-baseline="middle" fill="white">${product.category || ''}</text>
      </svg>
    `;
    
    // Properly encode SVG for data URL
    const encodedSvg = encodeURIComponent(svgContent.trim());
    return `data:image/svg+xml;charset=utf-8,${encodedSvg}`;
  };

  useEffect(() => {
    const fetchProduct = async () => {
      setIsLoading(true);
      setImageError(false);
      setError(null);
      
      try {
        const response = await productAPI.getProductById(id);
        
        if (response.success) {
          setProduct(response.data);
        } else {
          setError('Product not found');
        }
      } catch (err) {
        const errorMessage = handleApiError(err, 'Failed to load product');
        setError(errorMessage);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleImageError = () => {
    setImageError(true);
  };

  if (isLoading) {
    return (
      <div className="product-detail-page">
        <div className="container">
          <div className="loading">Loading product details...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="product-detail-page">
        <div className="container">
          <div className="error">
            <h2>Error</h2>
            <p>{error}</p>
            <Link to="/products" className="btn btn-primary">
              <FontAwesomeIcon icon={faArrowLeft} /> Back to Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-detail-page">
        <div className="container">
          <div className="product-not-found">
            <h2>Product not found</h2>
            <p>The product you're looking for doesn't exist or has been removed.</p>
            <Link to="/products" className="back-link">
              <FontAwesomeIcon icon={faArrowLeft} /> Back to Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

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

  const handleAddToCart = () => {
    addToCart({...product, quantity});
    setIsAdded(true);
    
    // Reset notification after 2 seconds
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  return (
    <div className="product-detail-page">
      <div className="container">
        <div className="product-navigation">
          <Link to="/products" className="back-link">
            <FontAwesomeIcon icon={faArrowLeft} /> Back to Products
          </Link>
        </div>

        <div className="product-detail">
          <div className="product-detail-img">
            <img 
              src={imageError ? getPlaceholderImage(product) : product.image}
              alt={product.name} 
              onError={handleImageError}
            />
          </div>

          <div className="product-detail-info">
            <h1 className="product-detail-name">{product.name}</h1>
            
            <div className="product-detail-meta">
              <div className="product-detail-rating">
                {renderStars(product.rating)}
                <span className="rating-value">({product.rating})</span>
              </div>
              <div className="product-detail-category">Category: {product.category}</div>
            </div>

            <div className="product-detail-price">
              <div className="rupiah-price">{formatINR(product.price)}</div>
            </div>
            
            <div className="product-detail-stock">
              {product.stock > 0 ? (
                <span className="in-stock">In Stock ({product.stock} available)</span>
              ) : (
                <span className="out-of-stock">Out of Stock</span>
              )}
            </div>

            <div className="product-detail-description">
              {product.description}
            </div>

            <div className="product-detail-actions">
              <div className="quantity-control">
                <button 
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                  disabled={product.stock === 0}
                  className="quantity-btn"
                >-</button>
                <input 
                  type="number" 
                  min="1" 
                  max={product.stock}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.min(product.stock, Math.max(1, parseInt(e.target.value) || 1)))}
                  disabled={product.stock === 0}
                  className="quantity-input"
                />
                <button 
                  onClick={() => setQuantity(prev => Math.min(product.stock, prev + 1))}
                  disabled={product.stock === 0}
                  className="quantity-btn"
                >+</button>
              </div>

              <button 
                className={`add-to-cart-btn ${isAdded ? 'added' : ''}`}
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                {isAdded ? (
                  <>
                    <FontAwesomeIcon icon={faCheckCircle} />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <FontAwesomeIcon icon={faShoppingCart} />
                    {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                  </>
                )}
              </button>
            </div>
            
            {isAdded && (
              <div className="cart-actions">
                <button 
                  className="view-cart-btn"
                  onClick={() => navigate('/cart')}
                >
                  View Cart
                </button>
                <button 
                  className="continue-shopping-btn"
                  onClick={() => navigate('/products')}
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage; 