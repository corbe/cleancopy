// i18n system with dynamic language switching
let currentLocale = 'en';
let translations = {};

// Load translations from JSON file
async function loadTranslations(locale) {
  try {
    const response = await fetch(chrome.runtime.getURL(`locales/${locale}/messages.json`));
    if (response.ok) {
      translations = await response.json();
      currentLocale = locale;
      return true;
    }
  } catch (error) {
    console.error(`Error loading translations for ${locale}:`, error);
  }
  
  // Fallback to English
  if (locale !== 'en') {
    return loadTranslations('en');
  }
  return false;
}

// Translate function
function t(key, substitutions = []) {
  const message = translations[key];
  if (!message) {
    return key;
  }
  
  let text = message.message || message;
  
  // Handle substitutions
  if (substitutions && substitutions.length > 0) {
    substitutions.forEach((sub, index) => {
      text = text.replace(`$${index + 1}`, sub);
    });
  }
  
  return text;
}

// Translate all elements with data-i18n attribute
function translatePage() {
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(element => {
    const key = element.getAttribute('data-i18n');
    const translation = t(key);
    if (translation && translation !== key) {
      if (element.tagName === 'INPUT') {
        element.value = translation;
      } else if (element.tagName === 'BUTTON') {
        element.textContent = translation;
      } else if (element.tagName === 'OPTION') {
        element.textContent = translation;
      } else {
        element.textContent = translation;
      }
    }
  });
  
  // Translate title
  document.title = t('popupTitle');
}

// Load saved language preference
async function loadLanguage() {
  const result = await chrome.storage.sync.get(['language']);
  const browserLang = chrome.i18n.getUILanguage().split('-')[0];
  const savedLanguage = result.language || browserLang || 'en';
  
  // Load translations
  await loadTranslations(savedLanguage);
  
  const languageSelect = document.getElementById('languageSelect');
  languageSelect.value = currentLocale;
  
  // Update page language
  document.documentElement.lang = currentLocale;
  
  // Translate the page
  translatePage();
}

// Save language preference and reload translations
async function saveLanguage(language) {
  await chrome.storage.sync.set({ language });
  await loadTranslations(language);
  document.documentElement.lang = language;
  translatePage();
}

document.addEventListener('DOMContentLoaded', async () => {
  const cleanButton = document.getElementById('cleanClipboard');
  const statusDiv = document.getElementById('status');
  const languageSelect = document.getElementById('languageSelect');
  const dashboardBtn = document.getElementById('dashboardBtn');

  // Wait for modules to be loaded
  await new Promise(resolve => {
    const checkModules = () => {
      if (window.analytics && window.premiumManager && window.textCleaner) {
        resolve();
      } else {
        setTimeout(checkModules, 50);
      }
    };
    checkModules();
  });

  const analytics = window.analytics;
  const premiumManager = window.premiumManager;
  const textCleaner = window.textCleaner;

  // Initialize modules
  await analytics.init();
  await premiumManager.init();

  // Load and translate page
  await loadLanguage();

  // Update UI based on premium status
  await updatePremiumUI();

  // Language selector change handler
  languageSelect.addEventListener('change', async (e) => {
    await saveLanguage(e.target.value);
  });

  // Dashboard button
  if (dashboardBtn) {
    dashboardBtn.addEventListener('click', () => {
      chrome.tabs.create({ url: chrome.runtime.getURL('dashboard.html') });
    });
  }

      cleanButton.addEventListener('click', async () => {
    try {
      // Check daily limit
      const limit = await premiumManager.checkDailyLimit();
      if (!limit.allowed) {
        const limitMsg = t('dailyLimitReached') + ` (${limit.used}/${limit.limit})`;
        showStatus(limitMsg, 'error');
        return;
      }

      // Read from clipboard with error handling
      let text;
      try {
        text = await navigator.clipboard.readText();
      } catch (clipError) {
        const errorMsg = window.ErrorHandler 
          ? await window.ErrorHandler.handleClipboardError(clipError)
          : t('error') + ': ' + clipError.message;
        showStatus(errorMsg, 'error');
        return;
      }
      
      if (!text || text.trim().length === 0) {
        showStatus(t('emptyClipboard'), 'error');
        return;
      }

      // Determine cleaning mode based on premium status
      const mode = premiumManager.hasFeature('advancedClean') ? 'advanced' : 'basic';
      
      // Clean the text using TextCleaner
      const result = textCleaner.clean(text, mode);
      
      // Write back to clipboard with error handling
      try {
        await navigator.clipboard.writeText(result.cleaned);
      } catch (writeError) {
        const errorMsg = window.ErrorHandler
          ? await window.ErrorHandler.handleClipboardError(writeError)
          : t('error') + ': ' + writeError.message;
        showStatus(errorMsg, 'error');
        return;
      }
      
      // Track usage with error handling
      try {
        await premiumManager.recordUsage();
        await analytics.trackClean(result.originalLength, result.cleanedLength);
        await analytics.trackFeature(mode === 'advanced' ? 'advancedClean' : 'basicClean');
      } catch (trackError) {
        console.warn('Failed to track usage:', trackError);
        // Don't fail the operation if tracking fails
      }
      
      // Show success with stats
      const reductionMsg = result.reductionPercent > 0 
        ? ` (${result.reductionPercent}% reduction)`
        : '';
      showStatus(t('textCleaned') + reductionMsg, 'success');
      
      // Update premium UI if limit changed
      await updatePremiumUI();
    } catch (err) {
      const errorMsg = window.ErrorHandler
        ? window.ErrorHandler.handle(err, 'clean')
        : t('error') + ': ' + err.message;
      showStatus(errorMsg, 'error');
    }
  });

  function showStatus(message, type) {
    statusDiv.textContent = message;
    statusDiv.className = `status ${type}`;
    setTimeout(() => {
      statusDiv.textContent = '';
      statusDiv.className = '';
    }, 3000);
  }

  async function updatePremiumUI() {
    const limit = await premiumManager.checkDailyLimit();
    const tier = premiumManager.getCurrentTier();
    
    // Update button if limit is reached
    if (!limit.allowed && limit.limit > 0) {
      cleanButton.disabled = true;
      cleanButton.textContent = t('limitReached');
      cleanButton.style.backgroundColor = '#999';
    } else {
      cleanButton.disabled = false;
      cleanButton.textContent = t('cleanClipboard');
      cleanButton.style.backgroundColor = '';
      
      // Show remaining uses for free tier
      if (limit.limit > 0 && limit.remaining >= 0) {
        const remainingText = limit.remaining > 0 
          ? ` (${limit.remaining} ${t('remaining')})`
          : '';
        // Could add this to status or as a small label
      }
    }
  }
});

