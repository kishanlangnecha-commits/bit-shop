// API Base URL - will be proxied by Vite in development
const API_BASE_URL = '/api';

// Add delay function for rate limiting
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Add request cache to avoid duplicate calls
const requestCache = new Map();
const CACHE_DURATION = 30000; // 30 seconds

// Clean up expired cache entries periodically
const cleanupCache = () => {
  const now = Date.now();
  for (const [key, value] of requestCache.entries()) {
    if (now - value.timestamp > CACHE_DURATION) {
      requestCache.delete(key);
    }
  }
};

// Set up cache cleanup interval
setInterval(cleanupCache, 60000); // Clean up every minute

// Generic API call function with retry logic
const apiCall = async (endpoint, options = {}, retryCount = 0) => {
  const maxRetries = 3;
  const baseDelay = 1000; // 1 second
  
  try {
    // Check cache first
    const cacheKey = `${endpoint}_${JSON.stringify(options)}`;
    const cached = requestCache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      return cached.data;
    }

    // Add delay between requests to avoid rate limiting
    if (retryCount > 0) {
      const delayTime = baseDelay * Math.pow(2, retryCount - 1); // Exponential backoff
      await delay(delayTime);
    }

    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
      },
      ...options,
    };

    const response = await fetch(url, config);
    
    if (!response.ok) {
      // Handle rate limiting specifically
      if (response.status === 429 && retryCount < maxRetries) {
        console.warn(`Rate limited (429). Retrying in ${baseDelay * Math.pow(2, retryCount)}ms... (Attempt ${retryCount + 1}/${maxRetries})`);
        return apiCall(endpoint, options, retryCount + 1);
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Cache successful responses
    requestCache.set(cacheKey, {
      data,
      timestamp: Date.now()
    });
    
    return data;
  } catch (error) {
    // Retry on network errors (but not on HTTP errors like 404, 500)
    if (retryCount < maxRetries && (error.message.includes('Failed to fetch') || error.message.includes('429'))) {
      console.warn(`API call failed. Retrying... (Attempt ${retryCount + 1}/${maxRetries})`);
      return apiCall(endpoint, options, retryCount + 1);
    }
    
    console.error('API call failed:', error);
    throw error;
  }
};

// Product API functions
export const productAPI = {
  // Get all products with optional filters
  getProducts: (params = {}) => {
    const searchParams = new URLSearchParams();
    
    Object.keys(params).forEach(key => {
      if (params[key] !== undefined && params[key] !== '') {
        searchParams.append(key, params[key]);
      }
    });
    
    const queryString = searchParams.toString();
    const endpoint = queryString ? `/products?${queryString}` : '/products';
    
    return apiCall(endpoint);
  },

  // Get featured products
  getFeaturedProducts: () => {
    return apiCall('/products/featured');
  },

  // Get product by ID
  getProductById: (id) => {
    return apiCall(`/products/${id}`);
  },

  // Get all categories
  getCategories: () => {
    return apiCall('/products/categories');
  },

  // Create product (admin only)
  createProduct: (productData) => {
    return apiCall('/products', {
      method: 'POST',
      body: JSON.stringify(productData),
    });
  },

  // Update product (admin only)
  updateProduct: (id, productData) => {
    return apiCall(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(productData),
    });
  },

  // Delete product (admin only)
  deleteProduct: (id) => {
    return apiCall(`/products/${id}`, {
      method: 'DELETE',
    });
  },
};

// Health check
export const healthCheck = () => {
  return apiCall('/health');
};

// Helper function to handle API errors in components
export const handleApiError = (error, fallbackMessage = 'Something went wrong') => {
  console.error('API Error:', error);
  
  if (error.message.includes('Failed to fetch')) {
    return 'Unable to connect to server. Please check your internet connection.';
  }
  
  if (error.message.includes('429')) {
    return 'Too many requests. Please wait a moment and try again.';
  }
  
  if (error.message.includes('404')) {
    return 'Resource not found.';
  }
  
  if (error.message.includes('500')) {
    return 'Server error. Please try again later.';
  }
  
  return fallbackMessage;
};

export default { productAPI, healthCheck, handleApiError }; 