import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faArrowLeft, faUpload, faCheckCircle, faExclamationTriangle } from '@fortawesome/free-solid-svg-icons';
import { productAPI, handleApiError } from '../services/api';

const AddProductPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    category: 'Microcontrollers',
    price: '',
    image: '',
    description: '',
    stock: '',
    rating: '4.0',
    featured: false
  });

  const [errors, setErrors] = useState({});

  const categories = ['Microcontrollers', 'Single Board Computers', 'Components', 'Tools'];

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required';
    } else if (formData.name.length > 200) {
      newErrors.name = 'Product name must be less than 200 characters';
    }

    if (!formData.category) {
      newErrors.category = 'Category is required';
    }

    if (!formData.price) {
      newErrors.price = 'Price is required';
    } else if (isNaN(formData.price) || parseFloat(formData.price) < 0) {
      newErrors.price = 'Price must be a valid positive number';
    }

    if (!formData.image.trim()) {
      newErrors.image = 'Image URL is required';
    } else if (!isValidUrl(formData.image)) {
      newErrors.image = 'Please enter a valid image URL';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.length > 1000) {
      newErrors.description = 'Description must be less than 1000 characters';
    }

    if (!formData.stock) {
      newErrors.stock = 'Stock quantity is required';
    } else if (isNaN(formData.stock) || parseInt(formData.stock) < 0) {
      newErrors.stock = 'Stock must be a valid non-negative number';
    }

    if (!formData.rating) {
      newErrors.rating = 'Rating is required';
    } else if (isNaN(formData.rating) || parseFloat(formData.rating) < 0 || parseFloat(formData.rating) > 5) {
      newErrors.rating = 'Rating must be between 0 and 5';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Check if URL is valid
  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return string.startsWith('/images/') || string.startsWith('./') || string.startsWith('../');
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      // Prepare data for API
      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        rating: parseFloat(formData.rating)
      };

      const response = await productAPI.createProduct(productData);

      if (response.success) {
        setSuccess(true);
        setFormData({
          name: '',
          category: 'Microcontrollers',
          price: '',
          image: '',
          description: '',
          stock: '',
          rating: '4.0',
          featured: false
        });

        // Redirect to products page after 2 seconds
        setTimeout(() => {
          navigate('/products');
        }, 2000);
      } else {
        setError(response.message || 'Failed to create product');
      }
    } catch (err) {
      const errorMessage = handleApiError(err, 'Failed to create product');
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Reset form
  const handleReset = () => {
    setFormData({
      name: '',
      category: 'Microcontrollers',
      price: '',
      image: '',
      description: '',
      stock: '',
      rating: '4.0',
      featured: false
    });
    setErrors({});
    setError('');
    setSuccess(false);
  };

  return (
    <div className="add-product-page">
      <div className="container">
        <div className="page-header">
          <button onClick={() => navigate(-1)} className="back-btn">
            <FontAwesomeIcon icon={faArrowLeft} /> Back
          </button>
          <h1>Add New Product</h1>
          <p>Create a new product to add to your inventory</p>
        </div>

        {success && (
          <div className="success-message">
            <FontAwesomeIcon icon={faCheckCircle} />
            <span>Product created successfully! Redirecting to products page...</span>
          </div>
        )}

        {error && (
          <div className="error-message">
            <FontAwesomeIcon icon={faExclamationTriangle} />
            <span>{error}</span>
          </div>
        )}

        <div className="add-product-container">
          <form onSubmit={handleSubmit} className="product-form">
            <div className="form-section">
              <h3 className="section-heading">Basic Information</h3>
              <div className="form-grid">
                {/* Product Name */}
                <div className="form-group">
                  <label htmlFor="name">Product Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter product name"
                    className={errors.name ? 'error' : ''}
                  />
                  {errors.name && <span className="error-text">{errors.name}</span>}
                </div>

                {/* Category */}
                <div className="form-group">
                  <label htmlFor="category">Category *</label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className={errors.category ? 'error' : ''}
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                  {errors.category && <span className="error-text">{errors.category}</span>}
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3 className="section-heading">Pricing & Inventory</h3>
              <div className="form-grid">
                {/* Price */}
                <div className="form-group">
                  <label htmlFor="price">Price (INR) *</label>
                  <input
                    type="number"
                    id="price"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="0"
                    step="1"
                    min="0"
                    className={errors.price ? 'error' : ''}
                  />
                  {errors.price && <span className="error-text">{errors.price}</span>}
                </div>

                {/* Stock */}
                <div className="form-group">
                  <label htmlFor="stock">Stock Quantity *</label>
                  <input
                    type="number"
                    id="stock"
                    name="stock"
                    value={formData.stock}
                    onChange={handleChange}
                    placeholder="0"
                    min="0"
                    className={errors.stock ? 'error' : ''}
                  />
                  {errors.stock && <span className="error-text">{errors.stock}</span>}
                </div>

                {/* Rating */}
                <div className="form-group">
                  <label htmlFor="rating">Rating (0-5) *</label>
                  <input
                    type="number"
                    id="rating"
                    name="rating"
                    value={formData.rating}
                    onChange={handleChange}
                    placeholder="4.0"
                    step="0.1"
                    min="0"
                    max="5"
                    className={errors.rating ? 'error' : ''}
                  />
                  {errors.rating && <span className="error-text">{errors.rating}</span>}
                </div>

                {/* Featured */}
                <div className="form-group checkbox-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="featured"
                      checked={formData.featured}
                      onChange={handleChange}
                    />
                    <span className="checkmark"></span>
                    Featured Product
                  </label>
                  <small>Featured products will be displayed on the homepage</small>
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3 className="section-heading">Media & Description</h3>
              {/* Image URL */}
              <div className="form-group full-width">
                <label htmlFor="image">Image URL *</label>
                <input
                  type="text"
                  id="image"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="/images/product-image.jpg or https://example.com/image.jpg"
                  className={errors.image ? 'error' : ''}
                />
                {errors.image && <span className="error-text">{errors.image}</span>}
                <small>Use relative path (e.g., /images/product.jpg) or full URL</small>
              </div>

              {/* Description */}
              <div className="form-group full-width">
                <label htmlFor="description">Description *</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter detailed product description..."
                  rows="5"
                  className={errors.description ? 'error' : ''}
                />
                {errors.description && <span className="error-text">{errors.description}</span>}
                <small>{formData.description.length}/1000 characters</small>
              </div>
            </div>

            {/* Form Actions */}
            <div className="form-actions">
              <button
                type="button"
                onClick={handleReset}
                className="btn btn-secondary"
                disabled={loading}
              >
                Reset Form
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? (
                  <>Creating Product...</>
                ) : (
                  <>
                    <FontAwesomeIcon icon={faPlus} />
                    Create Product
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Preview Section */}
          {formData.name && (
            <div className="product-preview">
              <h3>Preview</h3>
              <div className="preview-card">
                <div className="preview-image">
                  {formData.image ? (
                    <img 
                      src={formData.image} 
                      alt={formData.name}
                      onError={(e) => {
                        e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZG9taW5hbnQtYmFzZWxpbmU9Im1pZGRsZSI+Tm8gSW1hZ2U8L3RleHQ+PC9zdmc+';
                      }}
                    />
                  ) : (
                    <div className="placeholder-image">No Image</div>
                  )}
                </div>
                <div className="preview-info">
                  <h4>{formData.name || 'Product Name'}</h4>
                  <p className="preview-category">{formData.category}</p>
                  <p className="preview-price">${formData.price || '0.00'}</p>
                  <p className="preview-rating">Rating: {formData.rating}/5</p>
                  <p className="preview-stock">Stock: {formData.stock || 0}</p>
                  {formData.featured && <span className="preview-featured">Featured</span>}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddProductPage; 