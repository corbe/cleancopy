// Premium features and subscription management

class PremiumManager {
  constructor() {
    this.subscriptionTiers = {
      free: {
        name: 'Free',
        maxCleansPerDay: 50,
        features: ['basicClean'],
        price: 0
      },
      pro: {
        name: 'Pro',
        maxCleansPerDay: -1, // Unlimited
        features: ['basicClean', 'advancedClean', 'customRules', 'batchClean', 'exportStats'],
        price: 4.99,
        billingCycle: 'monthly'
      },
      enterprise: {
        name: 'Enterprise',
        maxCleansPerDay: -1,
        features: ['basicClean', 'advancedClean', 'customRules', 'batchClean', 'exportStats', 'apiAccess', 'prioritySupport'],
        price: 19.99,
        billingCycle: 'monthly'
      }
    };
    this.currentTier = 'free';
    this.init();
  }

  async init() {
    const stored = await chrome.storage.sync.get(['subscriptionTier', 'subscriptionExpiry']);
    if (stored.subscriptionTier) {
      this.currentTier = stored.subscriptionTier;
      
      // Check if subscription expired
      if (stored.subscriptionExpiry) {
        const expiry = new Date(stored.subscriptionExpiry);
        if (new Date() > expiry) {
          await this.downgradeToFree();
        }
      }
    }
  }

  async upgrade(tier) {
    if (!this.subscriptionTiers[tier]) {
      throw new Error('Invalid subscription tier');
    }

    // In a real implementation, this would integrate with a payment provider
    // For now, we'll simulate the upgrade
    const expiryDate = new Date();
    expiryDate.setMonth(expiryDate.getMonth() + 1); // 1 month subscription

    await chrome.storage.sync.set({
      subscriptionTier: tier,
      subscriptionExpiry: expiryDate.toISOString()
    });

    this.currentTier = tier;
    
    // Update analytics
    if (typeof analytics !== 'undefined') {
      await analytics.setPremiumStatus(tier !== 'free', tier);
    }

    return true;
  }

  async downgradeToFree() {
    await chrome.storage.sync.set({
      subscriptionTier: 'free',
      subscriptionExpiry: null
    });
    this.currentTier = 'free';
    
    if (typeof analytics !== 'undefined') {
      await analytics.setPremiumStatus(false, 'free');
    }
  }

  getCurrentTier() {
    return this.subscriptionTiers[this.currentTier];
  }

  hasFeature(featureName) {
    const tier = this.getCurrentTier();
    return tier.features.includes(featureName);
  }

  async checkDailyLimit() {
    const tier = this.getCurrentTier();
    if (tier.maxCleansPerDay === -1) {
      return { allowed: true, remaining: -1 };
    }

    const today = new Date().toISOString().split('T')[0];
    const stored = await chrome.storage.local.get(['dailyUsage']);
    const dailyUsage = stored.dailyUsage || {};
    const todayUsage = dailyUsage[today] || 0;

    const remaining = tier.maxCleansPerDay - todayUsage;
    return {
      allowed: remaining > 0,
      remaining: Math.max(0, remaining),
      used: todayUsage,
      limit: tier.maxCleansPerDay
    };
  }

  async recordUsage() {
    const today = new Date().toISOString().split('T')[0];
    const stored = await chrome.storage.local.get(['dailyUsage']);
    const dailyUsage = stored.dailyUsage || {};
    dailyUsage[today] = (dailyUsage[today] || 0) + 1;
    await chrome.storage.local.set({ dailyUsage });
  }

  getUpgradeUrl() {
    // Use local upgrade page or external checkout
    // For Chrome extension, use chrome-extension:// URL
    if (chrome && chrome.runtime) {
      return chrome.runtime.getURL('upgrade.html');
    }
    // Fallback to external URL (replace with your actual checkout URL)
    return 'https://cleancopy.app/upgrade';
  }
}

// Export for use in other files
if (typeof window !== 'undefined') {
  window.PremiumManager = PremiumManager;
  // Create global instance
  const premiumManager = new PremiumManager();
  window.premiumManager = premiumManager;
}

