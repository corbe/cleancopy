// Centralized error handling for CleanCopy

class ErrorHandler {
  static handle(error, context = 'unknown') {
    console.error(`[CleanCopy Error] ${context}:`, error);
    
    // Log error for analytics (if available)
    if (window.analytics) {
      window.analytics.trackFeature('error_' + context);
    }
    
    // Return user-friendly error message
    return this.getUserFriendlyMessage(error, context);
  }

  static getUserFriendlyMessage(error, context) {
    const errorMessages = {
      clipboard: {
        permission: 'Clipboard access denied. Please grant permission in Chrome settings.',
        empty: 'Clipboard is empty. Please copy some text first.',
        read: 'Unable to read clipboard. Please try again.',
        write: 'Unable to write to clipboard. Please check permissions.'
      },
      storage: {
        quota: 'Storage quota exceeded. Please clear some data.',
        unavailable: 'Storage unavailable. Please refresh the page.',
        save: 'Unable to save data. Please try again.'
      },
      network: {
        offline: 'You are offline. Please check your connection.',
        timeout: 'Request timed out. Please try again.',
        failed: 'Network request failed. Please check your connection.'
      },
      premium: {
        limit: 'Daily limit reached. Upgrade to Pro for unlimited cleans.',
        expired: 'Your subscription has expired. Please renew.',
        invalid: 'Invalid subscription. Please contact support.'
      },
      unknown: 'An unexpected error occurred. Please try again or contact support.'
    };

    // Check error type
    if (error.name === 'NotAllowedError' || error.message.includes('permission')) {
      return errorMessages.clipboard.permission;
    }
    
    if (error.message.includes('quota') || error.name === 'QuotaExceededError') {
      return errorMessages.storage.quota;
    }
    
    if (error.message.includes('limit') || error.message.includes('reached')) {
      return errorMessages.premium.limit;
    }
    
    // Context-specific messages
    if (errorMessages[context]) {
      return errorMessages[context].unknown || errorMessages.unknown;
    }
    
    return errorMessages.unknown;
  }

  static async handleClipboardError(error) {
    const message = this.handle(error, 'clipboard');
    
    // Try to request permission if not granted
    if (error.name === 'NotAllowedError') {
      try {
        // Request clipboard read permission
        await navigator.permissions.query({ name: 'clipboard-read' });
      } catch (permError) {
        console.warn('Permission query failed:', permError);
      }
    }
    
    return message;
  }

  static async handleStorageError(error) {
    const message = this.handle(error, 'storage');
    
    // Try to clear old data if quota exceeded
    if (error.name === 'QuotaExceededError') {
      try {
        const stored = await chrome.storage.local.get(null);
        const keys = Object.keys(stored);
        
        // Keep only last 30 days of daily usage
        if (stored.analytics && stored.analytics.dailyUsage) {
          const cutoff = new Date();
          cutoff.setDate(cutoff.getDate() - 30);
          
          Object.keys(stored.analytics.dailyUsage).forEach(date => {
            if (new Date(date) < cutoff) {
              delete stored.analytics.dailyUsage[date];
            }
          });
          
          await chrome.storage.local.set({ analytics: stored.analytics });
        }
      } catch (clearError) {
        console.error('Failed to clear old data:', clearError);
      }
    }
    
    return message;
  }

  static handlePremiumError(error) {
    return this.handle(error, 'premium');
  }
}

// Export for use in other files
if (typeof window !== 'undefined') {
  window.ErrorHandler = ErrorHandler;
}

