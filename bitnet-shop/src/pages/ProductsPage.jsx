import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductList from '../components/products/ProductList';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFilter, faSearch } from '@fortawesome/free-solid-svg-icons';
import { productAPI, handleApiError } from '../services/api';

const ProductsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const debounceRef = useRef(null);
  
  // Extract search query and category from URL on component mount and when URL changes
  useEffect(() => {
    const queryFromUrl = searchParams.get('search') || '';
    const categoryFromUrl = searchParams.get('category') || '';
    setSearchQuery(queryFromUrl);
    setSelectedCategory(categoryFromUrl);
  }, [searchParams]);

  // Fetch categories from API
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        // Add small delay to stagger API calls
        await new Promise(resolve => setTimeout(resolve, 200));
        
        const response = await productAPI.getCategories();
        if (response.success) {
          setCategories(response.data);
        }
      } catch (error) {
        console.error('Failed to fetch categories:', error);
        // Fallback to default categories if API fails
        setCategories(['Microcontrollers', 'Single Board Computers', 'Components', 'Tools']);
      } finally {
        setCategoriesLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // Cleanup debounce timer on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    updateUrlParams(searchQuery, selectedCategory);
  };

  const handleSearchInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    
    // Clear existing debounce timer
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    
    // Set up new debounce timer for instant search
    debounceRef.current = setTimeout(() => {
      updateUrlParams(value, selectedCategory);
    }, 500); // 500ms delay for instant search
  };

  const updateUrlParams = (search, category) => {
    const newParams = {};
    if (search && search.trim()) newParams.search = search.trim();
    if (category) newParams.category = category;
    setSearchParams(Object.keys(newParams).length > 0 ? newParams : {});
  };

  // Update URL when category changes
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    updateUrlParams(searchQuery, category);
  };

  const clearSearch = () => {
    // Clear debounce timer when clearing search
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    setSearchQuery('');
    updateUrlParams('', selectedCategory);
  };

  return (
    <div className="products-page">
      <div className="container">
        <div className="products-header">
          <h1>All Products</h1>
          <div className="search-box">
            <form onSubmit={handleSearch}>
              <div className="search-input-container">
                <FontAwesomeIcon icon={faSearch} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search products by name..."
                  value={searchQuery}
                  onChange={handleSearchInputChange}
                />
                {searchQuery && (
                  <button 
                    type="button" 
                    className="clear-search-btn"
                    onClick={clearSearch}
                    title="Clear search"
                  >
                    ×
                  </button>
                )}
              </div>
              <button type="submit">
                <FontAwesomeIcon icon={faSearch} />
                Search
              </button>
            </form>
          </div>
          <button 
            className="filter-toggle"
            onClick={() => setShowFilters(!showFilters)}
          >
            <FontAwesomeIcon icon={faFilter} />
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>
        </div>

        <div className="products-content">
          <aside className={`sidebar ${showFilters ? 'show' : ''}`}>
            <div className="filter-section">
              <h3>Categories</h3>
              <div className="filter-list">
                <div className={`filter-item ${selectedCategory === '' ? 'active' : ''}`}>
                  <input 
                    type="radio" 
                    id="all" 
                    name="category" 
                    checked={selectedCategory === ''}
                    onChange={() => handleCategoryChange('')}
                  />
                  <label htmlFor="all">All Categories</label>
                </div>
                {categoriesLoading ? (
                  <div className="loading-categories">
                    <div className="loading-spinner"></div>
                    Loading categories...
                  </div>
                ) : categories.length > 0 ? (
                  categories.map(category => (
                    <div key={category} className={`filter-item ${selectedCategory === category ? 'active' : ''}`}>
                      <input 
                        type="radio" 
                        id={category} 
                        name="category"
                        checked={selectedCategory === category}
                        onChange={() => handleCategoryChange(category)}
                      />
                      <label htmlFor={category}>{category}</label>
                    </div>
                  ))
                ) : (
                  <div className="no-categories">
                    <p>No categories available</p>
                  </div>
                )}
              </div>
            </div>
          </aside>

          <div className="products-grid">
            {(searchQuery || selectedCategory) && (
              <div className="search-results-info">
                {searchQuery && (
                  <p>
                    <strong>Search results for:</strong> "{searchQuery}"
                    {selectedCategory && <span> in <strong>{selectedCategory}</strong></span>}
                  </p>
                )}
                {!searchQuery && selectedCategory && (
                  <p>
                    <strong>Showing products in:</strong> {selectedCategory}
                  </p>
                )}
              </div>
            )}
            <ProductList 
              category={selectedCategory} 
              searchQuery={searchQuery} 
              key={`${selectedCategory}-${searchQuery}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage; 