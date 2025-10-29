// Popup script for handling user interactions

let currentPageData = null;

// Initialize popup
document.addEventListener('DOMContentLoaded', async () => {
  await loadPageAnalysis();
  setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
  // Preset question buttons
  document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const question = btn.dataset.question;
      askQuestion(question);
    });
  });

  // Custom question button
  document.getElementById('askButton').addEventListener('click', () => {
    const question = document.getElementById('questionInput').value.trim();
    if (question) {
      askQuestion(question);
    }
  });

  // Enter key in textarea
  document.getElementById('questionInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      const question = document.getElementById('questionInput').value.trim();
      if (question) {
        askQuestion(question);
      }
    }
  });

  // Clear answer button
  document.getElementById('clearAnswer').addEventListener('click', () => {
    document.getElementById('answerSection').style.display = 'none';
    document.getElementById('copyAnswer').style.display = 'none';
    document.getElementById('questionInput').value = '';
  });

  // Refresh analysis button
  document.getElementById('refreshAnalysis').addEventListener('click', async () => {
    await loadPageAnalysis();
  });

  // Copy answer button
  document.getElementById('copyAnswer').addEventListener('click', () => {
    const answer = document.getElementById('answerContent').textContent;
    navigator.clipboard.writeText(answer).then(() => {
      const btn = document.getElementById('copyAnswer');
      const originalText = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => {
        btn.textContent = originalText;
      }, 2000);
    });
  });
}

// Load page analysis
async function loadPageAnalysis() {
  const pageInfo = document.getElementById('pageInfo');
  pageInfo.innerHTML = '<div class="loading"><span class="loading-spinner"></span>Analyzing page...</div>';

  try {
    const tabs = await browser.tabs.query({ active: true, currentWindow: true });

    if (tabs.length === 0) {
      throw new Error('No active tab found');
    }

    const response = await browser.tabs.sendMessage(tabs[0].id, { action: 'analyzePage' });

    if (response && response.success) {
      currentPageData = response.data;
      displayPageInfo(response.data);
    } else {
      throw new Error('Failed to analyze page');
    }
  } catch (error) {
    console.error('Error loading page analysis:', error);
    pageInfo.innerHTML = `
      <div class="info-item" style="color: #e74c3c;">
        <span class="info-label">Error:</span>
        <span class="info-value">Could not analyze this page. Try refreshing the page first.</span>
      </div>
    `;
  }
}

// Display page information
function displayPageInfo(data) {
  const pageInfo = document.getElementById('pageInfo');

  let html = '';

  if (data.title) {
    html += `
      <div class="info-item">
        <span class="info-label">Title:</span>
        <span class="info-value">${escapeHtml(data.title)}</span>
      </div>
    `;
  }

  html += `
    <div class="info-item">
      <span class="info-label">Word Count:</span>
      <span class="info-value">${data.wordCount} words</span>
    </div>
  `;

  html += `
    <div class="info-item">
      <span class="info-label">Sections:</span>
      <span class="info-value">${data.headings.length} headings</span>
    </div>
  `;

  html += `
    <div class="info-item">
      <span class="info-label">Content:</span>
      <span class="info-value">${data.paragraphs.length} paragraphs, ${data.links.length} links</span>
    </div>
  `;

  pageInfo.innerHTML = html;
}

// Ask a question
async function askQuestion(question) {
  const answerSection = document.getElementById('answerSection');
  const answerContent = document.getElementById('answerContent');
  const copyBtn = document.getElementById('copyAnswer');

  answerSection.style.display = 'block';
  answerContent.innerHTML = '<span class="loading-spinner"></span> Analyzing...';
  copyBtn.style.display = 'none';

  try {
    const tabs = await browser.tabs.query({ active: true, currentWindow: true });

    if (tabs.length === 0) {
      throw new Error('No active tab found');
    }

    const response = await browser.tabs.sendMessage(tabs[0].id, {
      action: 'answerQuestion',
      question: question
    });

    if (response && response.success) {
      answerContent.textContent = response.answer;
      copyBtn.style.display = 'inline-block';
    } else {
      throw new Error('Failed to get answer');
    }
  } catch (error) {
    console.error('Error asking question:', error);
    answerContent.textContent = 'Error: Could not process your question. Please try again.';
  }
}

// Utility function to escape HTML
function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}

// Handle browser compatibility
if (typeof browser === 'undefined') {
  window.browser = chrome;
}
