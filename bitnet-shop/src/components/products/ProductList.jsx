import { useState, useEffect, useCallback, useRef } from 'react';
import ProductCard from './ProductCard';
import { productAPI, handleApiError } from '../../services/api';

const ProductList = ({ category = '', featured = false, searchQuery = '', limit = 0 }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const debounceRef = useRef(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      let response;
      
      if (featured) {
        // Fetch featured products
        response = await productAPI.getFeaturedProducts();
      } else {
        // Fetch products with filters
        const params = {};
        if (category) params.category = category;
        if (searchQuery) params.search = searchQuery;
        if (limit > 0) params.limit = limit;
        
        response = await productAPI.getProducts(params);
      }
      
      if (response.success) {
        let result = response.data;
        
        // Apply limit for featured products if specified
        if (featured && limit > 0) {
          result = result.slice(0, limit);
        }
        
        setProducts(result);
      } else {
        setError('Failed to load products');
      }
    } catch (err) {
      const errorMessage = handleApiError(err, 'Failed to load products');
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [category, featured, searchQuery, limit]);

  useEffect(() => {
    // Clear any existing debounce timer
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    // For search queries, add debounce to avoid too many requests
    const debounceTime = searchQuery ? 500 : 100;
    
    debounceRef.current = setTimeout(() => {
      fetchProducts();
    }, debounceTime);

    // Cleanup function to clear timeout
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [fetchProducts]);

  if (loading) {
    return <div className="loading">Loading products...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  if (products.length === 0) {
    return <div className="no-products">No products found.</div>;
  }

  return (
    <div className="product-list">
      {products.map(product => (
        <ProductCard key={product._id || product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList; 