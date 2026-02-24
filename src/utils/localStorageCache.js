// localStorageCache.js
// A utility for caching data in localStorage with expiration

const LocalStorageCache = {
  /**
   * Set data in localStorage with expiration
   * @param {string} key - The key to store data under
   * @param {any} data - The data to store
   * @param {number} expirationMinutes - Minutes until expiration (default: 60)
   */
  setItem: (key, data, expirationMinutes = 60) => {
    const now = new Date();
    const item = {
      data,
      expiry: now.getTime() + expirationMinutes * 60 * 1000,
    };
    try {
      localStorage.setItem(key, JSON.stringify(item));
    } catch (error) {
      console.error('Error storing data in localStorage:', error);
      // If localStorage is full, clear old items
      if (error instanceof DOMException && error.name === 'QuotaExceededError') {
        LocalStorageCache.clearExpired();
        try {
          localStorage.setItem(key, JSON.stringify(item));
        } catch (e) {
          console.error('Still unable to store data after clearing expired items:', e);
        }
      }
    }
  },

  /**
   * Get data from localStorage if not expired
   * @param {string} key - The key to retrieve data for
   * @returns {any|null} - The stored data or null if expired/not found
   */
  getItem: (key) => {
    try {
      const itemStr = localStorage.getItem(key);
      if (!itemStr) return null;

      const item = JSON.parse(itemStr);
      const now = new Date();

      // Check if the item is expired
      if (now.getTime() > item.expiry) {
        localStorage.removeItem(key);
        return null;
      }

      return item.data;
    } catch (error) {
      console.error('Error retrieving data from localStorage:', error);
      return null;
    }
  },

  /**
   * Remove a specific item from localStorage
   * @param {string} key - The key to remove
   */
  removeItem: (key) => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing item from localStorage:', error);
    }
  },

  /**
   * Clear all expired items from localStorage
   */
  clearExpired: () => {
    try {
      const now = new Date().getTime();
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        const itemStr = localStorage.getItem(key);
        
        try {
          const item = JSON.parse(itemStr);
          if (item && item.expiry && now > item.expiry) {
            localStorage.removeItem(key);
          }
        } catch (e) {
          // Skip items that aren't JSON or don't have expiry
          continue;
        }
      }
    } catch (error) {
      console.error('Error clearing expired items from localStorage:', error);
    }
  },

  /**
   * Clear all items from localStorage
   */
  clearAll: () => {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  }
};

export default LocalStorageCache;
