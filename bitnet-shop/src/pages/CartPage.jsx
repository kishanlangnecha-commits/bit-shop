import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingBag, faArrowLeft, faTrashAlt } from '@fortawesome/free-solid-svg-icons';
import CartItem from '../components/cart/CartItem';
import { useCart } from '../components/cart/CartContext';

const CartPage = () => {
  const { cartItems, totalItems, totalPrice, clearCart } = useCart();
  
  // Format currency
  const formatINR = (num) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(num);
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-page empty">
        <div className="container">
          <div className="cart-empty">
            <FontAwesomeIcon icon={faShoppingBag} className="cart-icon" />
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added any products to your cart yet.</p>
            <Link to="/products" className="btn btn-primary">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1>Shopping Cart</h1>
        <div className="cart-header">
          <Link to="/products" className="back-link">
            <FontAwesomeIcon icon={faArrowLeft} /> Continue Shopping
          </Link>
          <button className="clear-cart" onClick={clearCart}>
            <FontAwesomeIcon icon={faTrashAlt} /> Clear Cart
          </button>
        </div>

        <div className="cart-content">
          <div className="cart-items">
            <div className="cart-items-header">
              <span className="header-product">Product</span>
              <span className="header-price">Price</span>
              <span className="header-quantity">Quantity</span>
              <span className="header-subtotal">Subtotal</span>
              <span className="header-remove"></span>
            </div>
            {cartItems.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Items:</span>
              <span>{totalItems}</span>
            </div>
            <div className="summary-row">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <div>
                <div className="secondary-price">{formatINR(totalPrice)}</div>
              </div>
            </div>
            <Link to="/checkout" className="btn btn-primary checkout-btn">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage; 