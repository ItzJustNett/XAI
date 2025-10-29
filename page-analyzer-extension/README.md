# Google Page Analyzer Extension

A powerful browser extension for Chrome and Firefox (including mobile) that helps you analyze web pages and get instant answers to questions about the content you're viewing.

## Features

- **Page Analysis**: Automatically analyzes the current page's content, structure, headings, links, images, and more
- **Quick Questions**: Pre-set questions for instant insights
  - What is this page about?
  - Summarize the main points
  - What are the key takeaways?
  - List important dates/numbers
- **Custom Questions**: Ask your own questions about the page content
- **Smart Search**: Searches through page content to find relevant information
- **Mobile Support**: Works on Firefox for Android
- **Beautiful UI**: Modern, gradient interface with smooth animations
- **Copy Answers**: Easily copy answers to clipboard

## Installation

### Firefox Desktop & Mobile

1. **Download the Extension**
   - Clone or download this repository
   - Navigate to the `page-analyzer-extension` folder

2. **For Firefox Desktop:**
   - Open Firefox and go to `about:debugging#/runtime/this-firefox`
   - Click "Load Temporary Add-on"
   - Navigate to the extension folder and select `manifest.json`
   - The extension will be loaded temporarily (for testing)

3. **For Permanent Installation (Firefox Desktop):**
   - The extension needs to be packaged and signed by Mozilla
   - Or install from Firefox Add-ons store (once published)

4. **For Firefox Mobile (Android):**
   - Firefox for Android supports extensions!
   - Open Firefox on Android
   - Tap the menu button (three dots)
   - Tap "Add-ons"
   - Search for "Page Analyzer" (once published)
   - Or use Firefox Nightly for loading unsigned extensions:
     - Go to `about:config`
     - Set `xpinstall.signatures.required` to `false`
     - Load the extension via `about:debugging`

### Chrome Desktop

1. **Download the Extension**
   - Clone or download this repository
   - Navigate to the `page-analyzer-extension` folder

2. **Load in Chrome:**
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top-right)
   - Click "Load unpacked"
   - Select the `page-analyzer-extension` folder
   - The extension will appear in your toolbar

3. **For Chrome Mobile:**
   - Note: Chrome for Android has very limited extension support
   - Extensions only work on Chrome desktop
   - We recommend using Firefox Mobile for mobile extension support

### Chrome Manifest V3 Version

If you need Manifest V3 compatibility for Chrome (newer version):

1. Rename `manifest.json` to `manifest-v2.json`
2. Rename `manifest-v3.json` to `manifest.json`
3. Follow the Chrome installation steps above

## Usage

1. **Open the Extension**
   - Click the extension icon in your browser toolbar
   - On mobile: Access from the browser menu

2. **View Page Analysis**
   - The extension automatically analyzes the current page
   - See page title, word count, sections, and content summary

3. **Ask Questions**
   - Click any preset question button for quick insights
   - Or type your own question in the text area
   - Click "Ask Question" or press Enter

4. **Get Answers**
   - The extension analyzes the page content
   - Provides relevant information based on your question
   - Copy answers to clipboard with one click

5. **Refresh Analysis**
   - If the page content changes, click "Refresh Analysis"
   - Useful for dynamic pages or single-page applications

## Question Types Supported

The extension can answer various types of questions:

- **About the page**: "What is this page about?", "What is this article discussing?"
- **Summaries**: "Summarize this page", "Give me a summary"
- **Key points**: "What are the main points?", "List key takeaways"
- **Dates & Numbers**: "What dates are mentioned?", "List statistics", "Show numbers"
- **Links**: "What links are on this page?", "Show all URLs"
- **Images**: "What images are here?", "List pictures"
- **Structure**: "Show page headings", "What sections does this have?"
- **Custom searches**: Any specific question about the content

## Features by Component

### Content Analyzer (`js/content.js`)
- Extracts page title, headings, paragraphs, links, images, lists, and tables
- Calculates word count and page statistics
- Performs intelligent content search and question answering
- Handles various question patterns and returns relevant content

### Popup Interface (`popup.html`, `js/popup.js`)
- Beautiful gradient design
- Responsive layout for desktop and mobile
- Quick question buttons
- Custom question input
- Answer display with copy functionality
- Page statistics overview

### Background Service (`js/background.js`)
- Manages extension lifecycle
- Handles storage operations
- Context menu integration
- Cross-component messaging

## Browser Compatibility

| Browser | Desktop | Mobile | Notes |
|---------|---------|--------|-------|
| Firefox | ✅ Yes | ✅ Yes | Full support, including mobile |
| Chrome | ✅ Yes | ⚠️ Limited | Desktop only, mobile not supported |
| Edge | ✅ Yes | ❌ No | Desktop only (Chromium-based) |
| Safari | ⚠️ Partial | ⚠️ Partial | Requires modifications |

## Development

### File Structure
```
page-analyzer-extension/
├── manifest.json           # Extension manifest (V2 - Firefox compatible)
├── manifest-v3.json       # Chrome Manifest V3 version
├── popup.html             # Extension popup interface
├── css/
│   └── styles.css         # Popup styling
├── js/
│   ├── content.js         # Page analysis logic
│   ├── popup.js          # Popup interface logic
│   └── background.js     # Background service worker
├── icons/
│   ├── icon-16.png       # 16x16 icon
│   ├── icon-48.png       # 48x48 icon
│   ├── icon-128.png      # 128x128 icon
│   └── icon.svg          # Source SVG icon
└── README.md             # This file
```

### Customization

**Add New Preset Questions:**
Edit `popup.html` and add new buttons:
```html
<button class="preset-btn" data-question="Your question here">Your question here</button>
```

**Modify Question Handling:**
Edit the `answerQuestion()` method in `js/content.js` to add new question patterns.

**Change Styling:**
Modify `css/styles.css` to customize colors, fonts, and layout.

**Add New Features:**
- Extend `PageAnalyzer` class in `content.js` for new analysis capabilities
- Add UI elements in `popup.html` and handlers in `popup.js`

## Permissions Explained

The extension requires these permissions:

- **activeTab**: Access the current tab's content for analysis
- **storage**: Save user preferences and cached analysis
- **<all_urls>**: Analyze any webpage (only when you activate it)

## Privacy

- All analysis happens locally in your browser
- No data is sent to external servers
- No tracking or analytics
- No data collection

## Troubleshooting

**Extension doesn't work on a page:**
- Some pages (like browser settings, extension stores) can't be accessed by extensions
- Try refreshing the page first
- Check browser console for errors

**Mobile installation issues:**
- Firefox Mobile: Use Firefox Nightly for unsigned extensions
- Chrome Mobile: Extensions not supported - use Firefox Mobile instead

**Can't load extension:**
- Check that all files are in the correct folder structure
- Make sure `manifest.json` is in the root of the extension folder
- Verify Developer Mode is enabled (Chrome) or debugging enabled (Firefox)

## Future Enhancements

- [ ] AI-powered summaries using Claude or OpenAI
- [ ] Export analysis to PDF or text file
- [ ] Save favorite questions
- [ ] Analysis history
- [ ] Multi-language support
- [ ] Dark mode toggle
- [ ] Integration with note-taking apps

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## License

MIT License - feel free to use and modify as needed.

## Credits

Created with AI assistance for analyzing web pages efficiently.

## Support

For issues or questions:
1. Check the Troubleshooting section
2. Review browser console for errors
3. Create an issue on GitHub

---

**Enjoy analyzing web pages!** 🚀
