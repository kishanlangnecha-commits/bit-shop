import { useState, useEffect } from 'react';
import Hero from '../components/layout/Hero';
import CategorySection from '../components/layout/CategorySection';
import FeaturedProducts from '../components/products/FeaturedProducts';

const HomePage = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Dynamic featured product limit based on screen size
  const getFeaturedLimit = () => {
    if (windowWidth < 576) return 2;
    if (windowWidth < 992) return 4;
    return 6;
  };

  return (
    <div className="home-page">
      <Hero />
      <div className="container">
        <CategorySection />
        <FeaturedProducts limit={getFeaturedLimit()} />
      </div>
    </div>
  );
};

export default HomePage; 