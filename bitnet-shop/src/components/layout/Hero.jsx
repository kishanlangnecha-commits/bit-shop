import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-content">
        <h1>Welcome to BitNet Shop</h1>
        <p className="hero-subtitle">Quality Electronic Components for Your Projects</p>
        <p className="hero-description">
          We provide a wide range of electronic components, development boards, and tools 
          for hobbyists, engineers, and makers. Discover everything you need for your next project.
        </p>
        <div className="hero-buttons">
          <Link to="/products" className="btn btn-primary">Shop Now</Link>
          <Link to="/deals" className="btn btn-secondary">Special Deals</Link>
        </div>
      </div>
    </div>
  );
};

export default Hero; 