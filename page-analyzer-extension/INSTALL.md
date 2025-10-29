# Quick Installation Guide

## Chrome Desktop (Recommended for Desktop)

1. Open Chrome browser
2. Go to `chrome://extensions/`
3. Enable "Developer mode" (toggle switch in top-right corner)
4. Click "Load unpacked" button
5. Navigate to and select the `page-analyzer-extension` folder
6. Done! The extension icon will appear in your toolbar

## Firefox Desktop

1. Open Firefox browser
2. Go to `about:debugging#/runtime/this-firefox`
3. Click "Load Temporary Add-on"
4. Navigate to the extension folder and select `manifest.json`
5. Done! (Note: This is temporary and will be removed when Firefox restarts)

## Firefox Mobile (Android)

**Method 1: Firefox Nightly (For Testing)**
1. Install Firefox Nightly from Google Play Store
2. Open Firefox Nightly
3. Type `about:config` in address bar
4. Search for `xpinstall.signatures.required`
5. Toggle it to `false`
6. Go to `about:debugging`
7. Enable "USB Debugging" or "Wi-Fi Debugging"
8. Load the extension

**Method 2: Regular Firefox (Requires Signing)**
1. Package the extension as .xpi file
2. Submit to Mozilla Add-ons for review
3. Once approved, install from Firefox Add-ons store

**Method 3: Firefox for Android with Collection**
1. Create a custom collection on addons.mozilla.org
2. Add your extension to the collection
3. Configure Firefox for Android to use your collection
4. Install from your custom collection

## Chrome Mobile

**Important**: Chrome for Android does NOT support extensions. Please use Firefox Mobile instead.

## Quick Test

After installation:
1. Navigate to any webpage (e.g., Wikipedia article, news site)
2. Click the extension icon
3. Wait for page analysis to complete
4. Try clicking "What is this page about?"
5. You should see a summary of the page!

## Troubleshooting

**Can't see the extension icon?**
- Chrome: Look for the puzzle piece icon, click it, and pin "Page Analyzer"
- Firefox: Click the menu (three lines), then "Add-ons" to manage

**Extension won't load?**
- Check that you selected the correct folder (containing manifest.json)
- Make sure all files are present
- Try refreshing the extensions page

**Not working on a specific page?**
- Extensions can't access browser internal pages (chrome://, about:, etc.)
- Some sites may block content scripts
- Try refreshing the page first

## Uninstallation

**Chrome:**
1. Go to `chrome://extensions/`
2. Find "Google Page Analyzer"
3. Click "Remove"

**Firefox:**
1. Go to `about:addons`
2. Find "Google Page Analyzer"
3. Click "Remove"

## Need Help?

See the full [README.md](README.md) for detailed information and troubleshooting.
