import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faPlus, 
  faEdit, 
  faTrash, 
  faSearch, 
  faFilter,
  faEye,
  faSave,
  faTimes,
  faExclamationTriangle,
  faCheckCircle
} from '@fortawesome/free-solid-svg-icons';
import { productAPI, handleApiError } from '../services/api';

const DataPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [featuredFilter, setFeaturedFilter] = useState('');
  
  // Edit functionality
  const [editingProduct, setEditingProduct] = useState(null);
  const [editFormData, setEditFormData] = useState({});
  const [editLoading, setEditLoading] = useState(false);
  
  // Delete functionality
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  
  // Success/Error messages
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const categories = ['Microcontrollers', 'Single Board Computers', 'Components', 'Tools'];

  // Fetch products
  const fetchProducts = async () => {
    setLoading(true);
    setError('');
    
    try {
      const params = {};
      if (searchQuery) params.search = searchQuery;
      if (categoryFilter) params.category = categoryFilter;
      if (featuredFilter) params.featured = featuredFilter;
      
      const response = await productAPI.getProducts(params);
      
      if (response.success) {
        setProducts(response.data);
      } else {
        setError('Failed to load products');
      }
    } catch (err) {
      const errorMessage = handleApiError(err, 'Failed to load products');
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Load products on component mount and when filters change
  useEffect(() => {
    fetchProducts();
  }, [searchQuery, categoryFilter, featuredFilter]);

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts();
  };

  // Clear filters
  const clearFilters = () => {
    setSearchQuery('');
    setCategoryFilter('');
    setFeaturedFilter('');
  };

  // Start editing a product
  const startEdit = (product) => {
    setEditingProduct(product._id);
    setEditFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      description: product.description,
      stock: product.stock,
      rating: product.rating,
      featured: product.featured
    });
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingProduct(null);
    setEditFormData({});
  };

  // Handle edit form changes
  const handleEditChange = (field, value) => {
    setEditFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Save edited product
  const saveEdit = async () => {
    setEditLoading(true);
    setErrorMessage('');
    
    try {
      const productData = {
        ...editFormData,
        price: parseFloat(editFormData.price),
        stock: parseInt(editFormData.stock),
        rating: parseFloat(editFormData.rating)
      };

      const response = await productAPI.updateProduct(editingProduct, productData);
      
      if (response.success) {
        setSuccessMessage('Product updated successfully!');
        setEditingProduct(null);
        setEditFormData({});
        fetchProducts(); // Refresh the list
        
        // Clear success message after 3 seconds
        setTimeout(() => setSuccessMessage(''), 3000);
      } else {
        setErrorMessage(response.message || 'Failed to update product');
      }
    } catch (err) {
      const errorMessage = handleApiError(err, 'Failed to update product');
      setErrorMessage(errorMessage);
    } finally {
      setEditLoading(false);
    }
  };

  // Start delete confirmation
  const startDelete = (product) => {
    setDeleteConfirm(product);
  };

  // Cancel delete
  const cancelDelete = () => {
    setDeleteConfirm(null);
  };

  // Confirm delete
  const confirmDelete = async () => {
    if (!deleteConfirm) return;
    
    setDeleteLoading(true);
    setErrorMessage('');
    
    try {
      const response = await productAPI.deleteProduct(deleteConfirm._id);
      
      if (response.success) {
        setSuccessMessage('Product deleted successfully!');
        setDeleteConfirm(null);
        fetchProducts(); // Refresh the list
        
        // Clear success message after 3 seconds
        setTimeout(() => setSuccessMessage(''), 3000);
      } else {
        setErrorMessage(response.message || 'Failed to delete product');
      }
    } catch (err) {
      const errorMessage = handleApiError(err, 'Failed to delete product');
      setErrorMessage(errorMessage);
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="data-page">
      <div className="container">
        <div className="data-header">
          <div className="header-content">
            <h1>Product Data Management</h1>
            <p>Manage your product inventory - view, edit, and delete products</p>
          </div>
          <Link to="/add-product" className="btn btn-primary">
            <FontAwesomeIcon icon={faPlus} />
            Add New Product
          </Link>
        </div>

        {/* Success/Error Messages */}
        {successMessage && (
          <div className="success-message">
            <FontAwesomeIcon icon={faCheckCircle} />
            <span>{successMessage}</span>
          </div>
        )}

        {errorMessage && (
          <div className="error-message">
            <FontAwesomeIcon icon={faExclamationTriangle} />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Filters */}
        <div className="data-filters">
          <form onSubmit={handleSearch} className="search-form">
            <div className="search-input">
              <FontAwesomeIcon icon={faSearch} className="search-icon" />
              <input
                type="text"
                placeholder="Search by product name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-secondary">Search</button>
          </form>

          <div className="filter-controls">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>

            <select
              value={featuredFilter}
              onChange={(e) => setFeaturedFilter(e.target.value)}
            >
              <option value="">All Products</option>
              <option value="true">Featured Only</option>
              <option value="false">Non-Featured</option>
            </select>

            <button onClick={clearFilters} className="btn btn-outline">
              Clear Filters
            </button>
          </div>
        </div>

        {/* Product Count */}
        <div className="data-stats">
          <p>Total Products: <strong>{products.length}</strong></p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="loading">Loading products...</div>
        )}

        {/* Error State */}
        {error && (
          <div className="error">Error: {error}</div>
        )}

        {/* Products Table */}
        {!loading && !error && (
          <>
            {/* Desktop Table View */}
            <div className="data-table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Description</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Rating</th>
                    <th>Featured</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.length === 0 ? (
                    <tr>
                      <td colSpan="9" className="no-products">
                        No products found
                      </td>
                    </tr>
                  ) : (
                    products.map(product => (
                      <tr key={product._id} className={editingProduct === product._id ? 'editing' : ''}>
                        {/* Image */}
                        <td>
                          {editingProduct === product._id ? (
                            <div className="edit-image-container">
                              <div className="image-preview">
                                <img 
                                  src={editFormData.image} 
                                  alt="Preview"
                                  onError={(e) => {
                                    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0yMCAyOEMxNi42ODYzIDI4IDEzLjkyMTUgMjUuMzEzNyAxMy45MjE1IDIyQzEzLjkyMTUgMTguNjg2MyAxNi42ODYzIDE2IDIwIDE2QzIzLjMxMzcgMTYgMjYuMDc4NSAxOC42ODYzIDI2LjA3ODUgMjJDMjYuMDc4NSAyNS4zMTM3IDIzLjMxMzcgMjggMjAgMjhaIiBmaWxsPSIjOUNBM0FGIi8+Cjwvc3ZnPgo=';
                                  }}
                                />
                              </div>
                              <input
                                type="url"
                                value={editFormData.image}
                                onChange={(e) => handleEditChange('image', e.target.value)}
                                className="edit-input edit-image-url"
                                placeholder="Enter image URL..."
                              />
                            </div>
                          ) : (
                            <div className="product-image">
                              <img 
                                src={product.image} 
                                alt={product.name}
                                onError={(e) => {
                                  e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0yMCAyOEMxNi42ODYzIDI4IDEzLjkyMTUgMjUuMzEzNyAxMy45MjE1IDIyQzEzLjkyMTUgMTguNjg2MyAxNi42ODYzIDE2IDIwIDE2QzIzLjMxMzcgMTYgMjYuMDc4NSAxOC42ODYzIDI2LjA3ODUgMjJDMjYuMDc4NSAyNS4zMTM3IDIzLjMxMzcgMjggMjAgMjhaIiBmaWxsPSIjOUNBM0FGIi8+Cjwvc3ZnPgo=';
                                }}
                              />
                            </div>
                          )}
                        </td>

                        {/* Name */}
                        <td>
                          {editingProduct === product._id ? (
                            <input
                              type="text"
                              value={editFormData.name}
                              onChange={(e) => handleEditChange('name', e.target.value)}
                              className="edit-input"
                            />
                          ) : (
                            <div className="product-name">
                              <strong>{product.name}</strong>
                            </div>
                          )}
                        </td>

                        {/* Description */}
                        <td>
                          {editingProduct === product._id ? (
                            <textarea
                              value={editFormData.description}
                              onChange={(e) => handleEditChange('description', e.target.value)}
                              className="edit-textarea"
                              rows="3"
                              placeholder="Enter product description..."
                            />
                          ) : (
                            <div className="product-description">
                              <span title={product.description}>
                                {product.description.length > 80 
                                  ? `${product.description.substring(0, 80)}...` 
                                  : product.description
                                }
                              </span>
                            </div>
                          )}
                        </td>

                        {/* Category */}
                        <td>
                          {editingProduct === product._id ? (
                            <select
                              value={editFormData.category}
                              onChange={(e) => handleEditChange('category', e.target.value)}
                              className="edit-select"
                            >
                              {categories.map(category => (
                                <option key={category} value={category}>{category}</option>
                              ))}
                            </select>
                          ) : (
                            <span className="category-badge">{product.category}</span>
                          )}
                        </td>

                        {/* Price */}
                        <td>
                          {editingProduct === product._id ? (
                            <input
                              type="number"
                              value={editFormData.price}
                              onChange={(e) => handleEditChange('price', e.target.value)}
                              className="edit-input edit-number"
                              step="1"
                              min="0"
                            />
                          ) : (
                            <span className="price">₹{product.price}</span>
                          )}
                        </td>

                        {/* Stock */}
                        <td>
                          {editingProduct === product._id ? (
                            <input
                              type="number"
                              value={editFormData.stock}
                              onChange={(e) => handleEditChange('stock', e.target.value)}
                              className="edit-input edit-number"
                              min="0"
                            />
                          ) : (
                            <span className={`stock ${product.stock <= 10 ? 'low' : ''}`}>
                              {product.stock}
                            </span>
                          )}
                        </td>

                        {/* Rating */}
                        <td>
                          {editingProduct === product._id ? (
                            <input
                              type="number"
                              value={editFormData.rating}
                              onChange={(e) => handleEditChange('rating', e.target.value)}
                              className="edit-input edit-number"
                              step="0.1"
                              min="0"
                              max="5"
                            />
                          ) : (
                            <span className="rating">{product.rating}/5</span>
                          )}
                        </td>

                        {/* Featured */}
                        <td>
                          {editingProduct === product._id ? (
                            <input
                              type="checkbox"
                              checked={editFormData.featured}
                              onChange={(e) => handleEditChange('featured', e.target.checked)}
                              className="edit-checkbox"
                            />
                          ) : (
                            <span className={`featured-badge ${product.featured ? 'yes' : 'no'}`}>
                              {product.featured ? 'Yes' : 'No'}
                            </span>
                          )}
                        </td>

                        {/* Actions */}
                        <td>
                          <div className="action-buttons">
                            {editingProduct === product._id ? (
                              <>
                                <button
                                  onClick={saveEdit}
                                  disabled={editLoading}
                                  className="btn-icon btn-success"
                                  title="Save Changes"
                                >
                                  <FontAwesomeIcon icon={faSave} />
                                </button>
                                <button
                                  onClick={cancelEdit}
                                  disabled={editLoading}
                                  className="btn-icon btn-secondary"
                                  title="Cancel"
                                >
                                  <FontAwesomeIcon icon={faTimes} />
                                </button>
                              </>
                            ) : (
                              <>
                                <Link
                                  to={`/product/${product._id}`}
                                  className="btn-icon btn-info"
                                  title="View Product"
                                >
                                  <FontAwesomeIcon icon={faEye} />
                                </Link>
                                <button
                                  onClick={() => startEdit(product)}
                                  className="btn-icon btn-warning"
                                  title="Edit Product"
                                >
                                  <FontAwesomeIcon icon={faEdit} />
                                </button>
                                <button
                                  onClick={() => startDelete(product)}
                                  className="btn-icon btn-danger"
                                  title="Delete Product"
                                >
                                  <FontAwesomeIcon icon={faTrash} />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Mobile Card View */}
            <div className="mobile-cards">
              {products.length === 0 ? (
                <div className="mobile-card">
                  <div className="mobile-card-body">
                    <p style={{ textAlign: 'center', color: 'var(--medium-gray)', margin: 0 }}>
                      No products found
                    </p>
                  </div>
                </div>
              ) : (
                products.map(product => (
                  <div key={product._id} className={`mobile-card ${editingProduct === product._id ? 'editing' : ''}`}>
                    {editingProduct === product._id ? (
                      // Mobile Edit Form
                      <>
                        <div className="mobile-edit-section">
                          <label className="mobile-edit-label">Product Image</label>
                          <div className="mobile-edit-image-section">
                            <div className="mobile-edit-image-preview">
                              <img 
                                src={editFormData.image} 
                                alt="Preview"
                                onError={(e) => {
                                  e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0yMCAyOEMxNi42ODYzIDI4IDEzLjkyMTUgMjUuMzEzNyAxMy45MjE1IDIyQzEzLjkyMTUgMTguNjg2MyAxNi42ODYzIDE2IDIwIDE2QzIzLjMxMzcgMTYgMjYuMDc4NSAxOC42ODYzIDI2LjA3ODUgMjJDMjYuMDc4NSAyNS4zMTM3IDIzLjMxMzcgMjggMjAgMjhaIiBmaWxsPSIjOUNBM0FGIi8+Cjwvc3ZnPgo=';
                                }}
                              />
                            </div>
                            <input
                              type="url"
                              value={editFormData.image}
                              onChange={(e) => handleEditChange('image', e.target.value)}
                              className="mobile-edit-input"
                              placeholder="Enter image URL..."
                            />
                          </div>
                        </div>

                        <div className="mobile-edit-section">
                          <label className="mobile-edit-label">Product Name</label>
                          <input
                            type="text"
                            value={editFormData.name}
                            onChange={(e) => handleEditChange('name', e.target.value)}
                            className="mobile-edit-input"
                            placeholder="Enter product name..."
                          />
                        </div>

                        <div className="mobile-edit-section">
                          <label className="mobile-edit-label">Description</label>
                          <textarea
                            value={editFormData.description}
                            onChange={(e) => handleEditChange('description', e.target.value)}
                            className="mobile-edit-textarea"
                            placeholder="Enter product description..."
                          />
                        </div>

                        <div className="mobile-edit-section">
                          <label className="mobile-edit-label">Category</label>
                          <select
                            value={editFormData.category}
                            onChange={(e) => handleEditChange('category', e.target.value)}
                            className="mobile-edit-select"
                          >
                            {categories.map(category => (
                              <option key={category} value={category}>{category}</option>
                            ))}
                          </select>
                        </div>

                        <div className="mobile-edit-section">
                          <label className="mobile-edit-label">Price (₹)</label>
                                                      <input
                              type="number"
                              value={editFormData.price}
                              onChange={(e) => handleEditChange('price', e.target.value)}
                              className="mobile-edit-input"
                              step="1"
                              min="0"
                              placeholder="0"
                            />
                        </div>

                        <div className="mobile-edit-section">
                          <label className="mobile-edit-label">Stock Quantity</label>
                          <input
                            type="number"
                            value={editFormData.stock}
                            onChange={(e) => handleEditChange('stock', e.target.value)}
                            className="mobile-edit-input"
                            min="0"
                            placeholder="0"
                          />
                        </div>

                        <div className="mobile-edit-section">
                          <label className="mobile-edit-label">Rating (1-5)</label>
                          <input
                            type="number"
                            value={editFormData.rating}
                            onChange={(e) => handleEditChange('rating', e.target.value)}
                            className="mobile-edit-input"
                            step="0.1"
                            min="0"
                            max="5"
                            placeholder="0.0"
                          />
                        </div>

                        <div className="mobile-edit-section">
                          <label className="mobile-edit-label">Featured Product</label>
                          <div className="mobile-edit-checkbox-container">
                            <input
                              type="checkbox"
                              checked={editFormData.featured}
                              onChange={(e) => handleEditChange('featured', e.target.checked)}
                              className="mobile-edit-checkbox"
                              id={`featured-${product._id}`}
                            />
                            <label htmlFor={`featured-${product._id}`}>
                              Mark as featured product
                            </label>
                          </div>
                        </div>

                        <div className="mobile-edit-actions">
                          <button
                            onClick={saveEdit}
                            disabled={editLoading}
                            className="btn btn-success"
                          >
                            <FontAwesomeIcon icon={faSave} style={{ marginRight: '0.5rem' }} />
                            {editLoading ? 'Saving...' : 'Save Changes'}
                          </button>
                          <button
                            onClick={cancelEdit}
                            disabled={editLoading}
                            className="btn btn-secondary"
                          >
                            <FontAwesomeIcon icon={faTimes} style={{ marginRight: '0.5rem' }} />
                            Cancel
                          </button>
                        </div>
                      </>
                    ) : (
                      // Mobile Card Display
                      <>
                        <div className="mobile-card-header">
                          <div className="mobile-card-image">
                            <img 
                              src={product.image} 
                              alt={product.name}
                              onError={(e) => {
                                e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0yMCAyOEMxNi42ODYzIDI4IDEzLjkyMTUgMjUuMzEzNyAxMy45MjE1IDIyQzEzLjkyMTUgMTguNjg2MyAxNi42ODYzIDE2IDIwIDE2QzIzLjMxMzcgMTYgMjYuMDc4NSAxOC42ODYzIDI2LjA3ODUgMjJDMjYuMDc4NSAyNS4zMTM3IDIzLjMxMzcgMjggMjAgMjhaIiBmaWxsPSIjOUNBM0FGIi8+Cjwvc3ZnPgo=';
                              }}
                            />
                          </div>
                          <div className="mobile-card-title">
                            <h3>{product.name}</h3>
                            <span className="category-badge">{product.category}</span>
                            <p className="mobile-card-price">₹{product.price}</p>
                          </div>
                        </div>

                        <div className="mobile-card-body">
                          <div className="mobile-card-description">
                            {product.description}
                          </div>

                          <div className="mobile-card-details">
                            <div className="mobile-card-detail">
                              <span className="mobile-card-detail-label">Stock</span>
                              <span className={`mobile-card-detail-value stock ${product.stock <= 10 ? 'low' : ''}`}>
                                {product.stock} units
                              </span>
                            </div>
                            <div className="mobile-card-detail">
                              <span className="mobile-card-detail-label">Rating</span>
                              <span className="mobile-card-detail-value rating">
                                {product.rating}/5 ⭐
                              </span>
                            </div>
                            <div className="mobile-card-detail mobile-card-featured">
                              <span className="mobile-card-detail-label">Featured</span>
                              <span className={`featured-badge ${product.featured ? 'yes' : 'no'}`}>
                                {product.featured ? '⭐ Featured' : 'Not Featured'}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="mobile-card-actions">
                          <Link
                            to={`/product/${product._id}`}
                            className="btn-icon btn-info"
                            title="View Product"
                          >
                            <FontAwesomeIcon icon={faEye} />
                          </Link>
                          <button
                            onClick={() => startEdit(product)}
                            className="btn-icon btn-warning"
                            title="Edit Product"
                          >
                            <FontAwesomeIcon icon={faEdit} />
                          </button>
                          <button
                            onClick={() => startDelete(product)}
                            className="btn-icon btn-danger"
                            title="Delete Product"
                          >
                            <FontAwesomeIcon icon={faTrash} />
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))
              )}
            </div>
          </>
        )}

        {/* Delete Confirmation Modal */}
        {deleteConfirm && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-header">
                <h3>Confirm Delete</h3>
              </div>
              <div className="modal-body">
                <p>Are you sure you want to delete this product?</p>
                <div className="product-to-delete">
                  <img src={deleteConfirm.image} alt={deleteConfirm.name} />
                  <div>
                    <strong>{deleteConfirm.name}</strong>
                                            <small>{deleteConfirm.category} - ₹{deleteConfirm.price}</small>
                  </div>
                </div>
                <p className="warning">This action cannot be undone.</p>
              </div>
              <div className="modal-actions">
                <button
                  onClick={cancelDelete}
                  disabled={deleteLoading}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  disabled={deleteLoading}
                  className="btn btn-danger"
                >
                  {deleteLoading ? 'Deleting...' : 'Delete Product'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DataPage; 