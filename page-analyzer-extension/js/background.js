// Background script for the extension

// Handle browser compatibility
if (typeof browser === 'undefined') {
  window.browser = chrome;
}

// Listen for extension installation
browser.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    console.log('Google Page Analyzer installed successfully!');

    // Open welcome page or show notification
    browser.tabs.create({
      url: 'https://www.google.com'
    });
  } else if (details.reason === 'update') {
    console.log('Google Page Analyzer updated!');
  }
});

// Handle messages from content scripts or popup
browser.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getStoredData') {
    browser.storage.local.get(request.key).then(result => {
      sendResponse({ success: true, data: result[request.key] });
    }).catch(error => {
      sendResponse({ success: false, error: error.message });
    });
    return true; // Keep channel open for async response
  } else if (request.action === 'storeData') {
    const data = {};
    data[request.key] = request.value;

    browser.storage.local.set(data).then(() => {
      sendResponse({ success: true });
    }).catch(error => {
      sendResponse({ success: false, error: error.message });
    });
    return true; // Keep channel open for async response
  }
});

// Handle toolbar icon click (for browsers that support it)
browser.browserAction.onClicked.addListener((tab) => {
  console.log('Extension icon clicked on tab:', tab.id);
});

// Context menu support (optional enhancement)
browser.contextMenus.create({
  id: 'analyze-selection',
  title: 'Analyze selected text',
  contexts: ['selection']
});

browser.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'analyze-selection') {
    // Send selected text to content script for analysis
    browser.tabs.sendMessage(tab.id, {
      action: 'analyzeSelection',
      text: info.selectionText
    });
  }
});

console.log('Google Page Analyzer background script loaded');
