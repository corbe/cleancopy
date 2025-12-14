// Analytics and usage tracking system for CleanCopy

class Analytics {
  constructor() {
    this.stats = {
      totalCleans: 0,
      totalCharactersCleaned: 0,
      averageCleanSize: 0,
      lastCleanDate: null,
      installDate: null,
      premiumUser: false,
      subscriptionTier: 'free',
      dailyUsage: {},
      featuresUsed: {}
    };
    this.init();
  }

  async init() {
    // Load existing stats
    const stored = await chrome.storage.local.get(['analytics']);
    if (stored.analytics) {
      this.stats = { ...this.stats, ...stored.analytics };
    } else {
      // First time setup
      this.stats.installDate = new Date().toISOString();
      await this.save();
    }
  }

  async save() {
    await chrome.storage.local.set({ analytics: this.stats });
  }

  async trackClean(textLength, cleanedLength) {
    const today = new Date().toISOString().split('T')[0];
    
    this.stats.totalCleans++;
    this.stats.totalCharactersCleaned += (textLength - cleanedLength);
    this.stats.averageCleanSize = Math.round(
      this.stats.totalCharactersCleaned / this.stats.totalCleans
    );
    this.stats.lastCleanDate = new Date().toISOString();
    
    // Track daily usage
    if (!this.stats.dailyUsage[today]) {
      this.stats.dailyUsage[today] = 0;
    }
    this.stats.dailyUsage[today]++;
    
    // Keep only last 90 days
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - 90);
    Object.keys(this.stats.dailyUsage).forEach(date => {
      if (new Date(date) < cutoffDate) {
        delete this.stats.dailyUsage[date];
      }
    });
    
    await this.save();
    return this.stats;
  }

  async trackFeature(featureName) {
    if (!this.stats.featuresUsed[featureName]) {
      this.stats.featuresUsed[featureName] = 0;
    }
    this.stats.featuresUsed[featureName]++;
    await this.save();
  }

  async setPremiumStatus(isPremium, tier = 'free') {
    this.stats.premiumUser = isPremium;
    this.stats.subscriptionTier = tier;
    await this.save();
  }

  getStats() {
    return {
      ...this.stats,
      daysSinceInstall: this.getDaysSinceInstall(),
      averageDailyUsage: this.getAverageDailyUsage(),
      totalSavings: this.stats.totalCharactersCleaned
    };
  }

  getDaysSinceInstall() {
    if (!this.stats.installDate) return 0;
    const install = new Date(this.stats.installDate);
    const now = new Date();
    return Math.floor((now - install) / (1000 * 60 * 60 * 24));
  }

  getAverageDailyUsage() {
    const days = this.getDaysSinceInstall();
    if (days === 0) return 0;
    return Math.round(this.stats.totalCleans / days);
  }

  async reset() {
    this.stats = {
      totalCleans: 0,
      totalCharactersCleaned: 0,
      averageCleanSize: 0,
      lastCleanDate: null,
      installDate: new Date().toISOString(),
      premiumUser: false,
      subscriptionTier: 'free',
      dailyUsage: {},
      featuresUsed: {}
    };
    await this.save();
  }
}

// Export for use in other files
if (typeof window !== 'undefined') {
  window.Analytics = Analytics;
  // Create global instance
  const analytics = new Analytics();
  window.analytics = analytics;
}

