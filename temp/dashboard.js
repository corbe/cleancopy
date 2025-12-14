// Dashboard functionality

document.addEventListener('DOMContentLoaded', async () => {
  // Tab switching
  const tabs = document.querySelectorAll('.tab');
  const tabContents = document.querySelectorAll('.tab-content');
  
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetTab = tab.getAttribute('data-tab');
      
      tabs.forEach(t => t.classList.remove('active'));
      tabContents.forEach(tc => tc.classList.remove('active'));
      
      tab.classList.add('active');
      document.getElementById(targetTab + 'Tab').classList.add('active');
    });
  });

  // Load and display stats
  await loadStats();
  await checkPremiumStatus();
  await loadUsageChart();

  // Upgrade buttons
  document.getElementById('upgradeBtn')?.addEventListener('click', () => {
    if (!window.premiumManager) {
      window.premiumManager = new PremiumManager();
    }
    chrome.tabs.create({ url: window.premiumManager.getUpgradeUrl() });
  });
  document.getElementById('upgradeBtn2')?.addEventListener('click', () => {
    if (!window.premiumManager) {
      window.premiumManager = new PremiumManager();
    }
    chrome.tabs.create({ url: window.premiumManager.getUpgradeUrl() });
  });

  // Language selector
  const languageSelect = document.getElementById('languageSelect');
  if (languageSelect) {
    const stored = await chrome.storage.sync.get(['language']);
    languageSelect.value = stored.language || 'en';
    languageSelect.addEventListener('change', async (e) => {
      await chrome.storage.sync.set({ language: e.target.value });
      window.location.reload();
    });
  }

  // Reset stats
  document.getElementById('resetStatsBtn')?.addEventListener('click', async () => {
    if (confirm('Are you sure you want to reset all statistics?')) {
      if (!window.analytics) {
        window.analytics = new Analytics();
        await window.analytics.init();
      }
      await window.analytics.reset();
      await loadStats();
      await loadUsageChart();
    }
  });

  // Check daily limit
  await checkDailyLimit();
});

async function loadStats() {
  // Initialize analytics if not already done
  if (!window.analytics) {
    window.analytics = new Analytics();
    await window.analytics.init();
  }
  
  const stats = window.analytics.getStats();
  
  document.getElementById('totalCleans').textContent = stats.totalCleans.toLocaleString();
  document.getElementById('charactersSaved').textContent = stats.totalSavings.toLocaleString();
  document.getElementById('averageDaily').textContent = stats.averageDailyUsage;
  document.getElementById('daysActive').textContent = stats.daysSinceInstall;
}

async function checkPremiumStatus() {
  // Initialize premium manager if not already done
  if (!window.premiumManager) {
    window.premiumManager = new PremiumManager();
    await window.premiumManager.init();
  }
  
  const tier = window.premiumManager.getCurrentTier();
  const isPremium = tier.name !== 'Free';
  
  document.getElementById('premiumBadge').style.display = isPremium ? 'inline-block' : 'none';
  document.getElementById('upgradeBanner').style.display = isPremium ? 'none' : 'block';
}

async function checkDailyLimit() {
  if (!window.premiumManager) {
    window.premiumManager = new PremiumManager();
    await window.premiumManager.init();
  }
  
  const limit = await window.premiumManager.checkDailyLimit();
  
  if (!limit.allowed && limit.limit > 0) {
    document.getElementById('limitWarning').style.display = 'block';
  } else {
    document.getElementById('limitWarning').style.display = 'none';
  }
}

async function loadUsageChart() {
  if (!window.analytics) {
    window.analytics = new Analytics();
    await window.analytics.init();
  }
  
  const stats = window.analytics.getStats();
  const chart = document.getElementById('usageChart');
  chart.innerHTML = '';
  
  // Get last 7 days
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    days.push({
      date: dateStr,
      count: stats.dailyUsage[dateStr] || 0
    });
  }
  
  const maxCount = Math.max(...days.map(d => d.count), 1);
  
  days.forEach(day => {
    const bar = document.createElement('div');
    bar.className = 'chart-bar';
    const height = (day.count / maxCount) * 100;
    bar.style.height = `${Math.max(height, 4)}%`;
    bar.title = `${day.date}: ${day.count} cleans`;
    chart.appendChild(bar);
  });
}

