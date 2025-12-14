// Background service worker for CleanCopy extension

chrome.runtime.onInstalled.addListener((details) => {
  console.log('CleanCopy extension installed', details.reason);
  
  // Initialize analytics on install
  if (details.reason === 'install') {
    chrome.storage.local.set({
      analytics: {
        totalCleans: 0,
        totalCharactersCleaned: 0,
        averageCleanSize: 0,
        lastCleanDate: null,
        installDate: new Date().toISOString(),
        premiumUser: false,
        subscriptionTier: 'free',
        dailyUsage: {},
        featuresUsed: {}
      }
    });
  }
});

// Listen for messages from content scripts, popup, or upgrade page
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'cleanText') {
    const cleaned = cleanText(request.text);
    sendResponse({ cleanedText: cleaned });
  } else if (request.action === 'upgrade') {
    // Handle upgrade request from upgrade page
    handleUpgrade(request.tier).then(success => {
      sendResponse({ success });
    });
    return true; // Keep channel open for async
  }
  return true; // Keep the message channel open for async response
});

async function handleUpgrade(tier) {
  try {
    // In production, this would validate with your backend/Stripe
    // For now, we'll simulate the upgrade
    const expiryDate = new Date();
    expiryDate.setMonth(expiryDate.getMonth() + 1);
    
    await chrome.storage.sync.set({
      subscriptionTier: tier,
      subscriptionExpiry: expiryDate.toISOString()
    });
    
    // Update analytics
    const stored = await chrome.storage.local.get(['analytics']);
    if (stored.analytics) {
      stored.analytics.premiumUser = true;
      stored.analytics.subscriptionTier = tier;
      await chrome.storage.local.set({ analytics: stored.analytics });
    }
    
    return true;
  } catch (error) {
    console.error('Upgrade error:', error);
    return false;
  }
}

function cleanText(text) {
  // Remove extra whitespace
  let cleaned = text.replace(/\s+/g, ' ');
  
  // Remove leading/trailing whitespace from each line
  cleaned = cleaned.split('\n').map(line => line.trim()).join('\n');
  
  // Remove multiple consecutive newlines
  cleaned = cleaned.replace(/\n{3,}/g, '\n\n');
  
  // Trim overall text
  cleaned = cleaned.trim();
  
  return cleaned;
}

