// Utility helper functions

/**
 * Format price to currency
 * @param {number} price - Price value
 * @returns {string} Formatted price with currency symbol
 */
export const formatPrice = price => {
  return `₹${parseFloat(price).toFixed(2)}`;
};

/**
 * Calculate discount amount
 * @param {number} price - Original price
 * @param {number} discountPercent - Discount percentage
 * @returns {number} Discount amount
 */
export const calculateDiscount = (price, discountPercent) => {
  return (price * discountPercent) / 100;
};

/**
 * Calculate tax amount
 * @param {number} amount - Base amount
 * @param {number} taxPercent - Tax percentage (default 18%)
 * @returns {number} Tax amount
 */
export const calculateTax = (amount, taxPercent = 18) => {
  return (amount * taxPercent) / 100;
};

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text
 */
export const truncateText = (text, maxLength = 50) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return `${text.substring(0, maxLength)}...`;
};

/**
 * Debounce function to limit API calls
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} Debounced function
 */
export const debounce = (func, delay = 500) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      func.apply(null, args);
    }, delay);
  };
};

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid email
 */
export const validateEmail = email => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Get image URL or placeholder
 * @param {string|array} image - Image URL or array of URLs
 * @returns {string} Valid image URL
 */
export const getImageUrl = image => {
  if (Array.isArray(image)) {
    return image[0] || 'https://via.placeholder.com/400';
  }
  return image || 'https://via.placeholder.com/400';
};

/**
 * Calculate total cart value
 * @param {array} cartItems - Array of cart items
 * @returns {number} Total cart value
 */
export const calculateCartTotal = cartItems => {
  return cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
};

/**
 * Calculate total cart items count
 * @param {array} cartItems - Array of cart items
 * @returns {number} Total items count
 */
export const calculateCartCount = cartItems => {
  return cartItems.reduce((count, item) => count + item.quantity, 0);
};

/**
 * Format date to readable string
 * @param {string|Date} date - Date to format
 * @returns {string} Formatted date string
 */
export const formatDate = date => {
  const dateObj = new Date(date);
  return dateObj.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Check if product is in cart
 * @param {array} cartItems - Array of cart items
 * @param {string} productId - Product ID to check
 * @returns {boolean} True if product is in cart
 */
export const isInCart = (cartItems, productId) => {
  return cartItems.some(item => item.id === productId);
};

/**
 * Get cart item by ID
 * @param {array} cartItems - Array of cart items
 * @param {string} productId - Product ID
 * @returns {object|null} Cart item or null
 */
export const getCartItem = (cartItems, productId) => {
  return cartItems.find(item => item.id === productId) || null;
};

/**
 * Validate coupon code
 * @param {string} code - Coupon code
 * @returns {object} Validation result with discount percentage
 */
export const validateCoupon = code => {
  const coupons = {
    SAVE10: 10,
    SAVE20: 20,
  };

  const upperCode = code.toUpperCase();
  if (coupons[upperCode]) {
    return {
      valid: true,
      discount: coupons[upperCode],
      message: `${coupons[upperCode]}% discount applied!`,
    };
  }

  return {
    valid: false,
    discount: 0,
    message: 'Invalid coupon code',
  };
};

/**
 * Generate unique ID
 * @returns {string} Unique ID
 */
export const generateId = () => {
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Safe JSON parse
 * @param {string} jsonString - JSON string to parse
 * @param {any} defaultValue - Default value if parse fails
 * @returns {any} Parsed object or default value
 */
export const safeJsonParse = (jsonString, defaultValue = null) => {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    return defaultValue;
  }
};

/**
 * Extract product data from API response
 * @param {object} product - Raw product object from API
 * @returns {object} Normalized product object
 */
export const normalizeProduct = product => {
  return {
    id: product.id || product._id,
    name: product.name || product.title || 'Product',
    price: product.price || product.sellingPrice || 0,
    image: getImageUrl(product.images || product.image),
    images: Array.isArray(product.images) ? product.images : [product.image],
    description: product.description || 'No description available',
    discount: product.discount || 0,
    specifications: product.specifications || [],
    category: product.category || 'General',
  };
};

export default {
  formatPrice,
  calculateDiscount,
  calculateTax,
  truncateText,
  debounce,
  validateEmail,
  getImageUrl,
  calculateCartTotal,
  calculateCartCount,
  formatDate,
  isInCart,
  getCartItem,
  validateCoupon,
  generateId,
  safeJsonParse,
  normalizeProduct,
};
