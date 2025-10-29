// Content script to analyze the current page

// Handle browser compatibility
if (typeof browser === 'undefined') {
  window.browser = chrome;
}

class PageAnalyzer {
  constructor() {
    this.pageData = null;
  }

  // Extract all relevant content from the page
  analyzePage() {
    const pageData = {
      url: window.location.href,
      title: document.title,
      metaDescription: this.getMetaDescription(),
      headings: this.getHeadings(),
      paragraphs: this.getParagraphs(),
      links: this.getLinks(),
      images: this.getImages(),
      lists: this.getLists(),
      tables: this.getTables(),
      timestamp: new Date().toISOString(),
      wordCount: this.getWordCount()
    };

    this.pageData = pageData;
    return pageData;
  }

  getMetaDescription() {
    const meta = document.querySelector('meta[name="description"]');
    return meta ? meta.content : '';
  }

  getHeadings() {
    const headings = [];
    const headingElements = document.querySelectorAll('h1, h2, h3, h4, h5, h6');

    headingElements.forEach((heading, index) => {
      if (index < 50) { // Limit to first 50 headings
        headings.push({
          level: heading.tagName,
          text: heading.textContent.trim()
        });
      }
    });

    return headings;
  }

  getParagraphs() {
    const paragraphs = [];
    const pElements = document.querySelectorAll('p, article p, main p, .content p');

    pElements.forEach((p, index) => {
      const text = p.textContent.trim();
      if (text.length > 20 && index < 100) { // Get substantial paragraphs, limit to 100
        paragraphs.push(text);
      }
    });

    return paragraphs;
  }

  getLinks() {
    const links = [];
    const linkElements = document.querySelectorAll('a[href]');

    linkElements.forEach((link, index) => {
      if (index < 50) { // Limit to first 50 links
        links.push({
          text: link.textContent.trim(),
          href: link.href
        });
      }
    });

    return links;
  }

  getImages() {
    const images = [];
    const imgElements = document.querySelectorAll('img[src], img[data-src]');

    imgElements.forEach((img, index) => {
      if (index < 20) { // Limit to first 20 images
        images.push({
          src: img.src || img.dataset.src,
          alt: img.alt || ''
        });
      }
    });

    return images;
  }

  getLists() {
    const lists = [];
    const listElements = document.querySelectorAll('ul, ol');

    listElements.forEach((list, index) => {
      if (index < 20) { // Limit to first 20 lists
        const items = Array.from(list.querySelectorAll('li')).map(li => li.textContent.trim());
        lists.push({
          type: list.tagName,
          items: items.slice(0, 10) // Limit items per list
        });
      }
    });

    return lists;
  }

  getTables() {
    const tables = [];
    const tableElements = document.querySelectorAll('table');

    tableElements.forEach((table, index) => {
      if (index < 5) { // Limit to first 5 tables
        const headers = Array.from(table.querySelectorAll('th')).map(th => th.textContent.trim());
        const rows = Array.from(table.querySelectorAll('tr')).slice(0, 10).map(tr => {
          return Array.from(tr.querySelectorAll('td')).map(td => td.textContent.trim());
        });

        tables.push({ headers, rows });
      }
    });

    return tables;
  }

  getWordCount() {
    const text = document.body.innerText || '';
    return text.split(/\s+/).filter(word => word.length > 0).length;
  }

  // Answer questions based on page content
  answerQuestion(question) {
    if (!this.pageData) {
      this.analyzePage();
    }

    const lowerQuestion = question.toLowerCase();

    // Question patterns and handlers
    if (lowerQuestion.includes('about') || lowerQuestion.includes('what is this page')) {
      return this.answerAboutPage();
    } else if (lowerQuestion.includes('summarize') || lowerQuestion.includes('summary')) {
      return this.summarizePage();
    } else if (lowerQuestion.includes('key takeaway') || lowerQuestion.includes('main point')) {
      return this.getKeyTakeaways();
    } else if (lowerQuestion.includes('date') || lowerQuestion.includes('number') || lowerQuestion.includes('statistic')) {
      return this.extractDatesAndNumbers();
    } else if (lowerQuestion.includes('link') || lowerQuestion.includes('url')) {
      return this.summarizeLinks();
    } else if (lowerQuestion.includes('image') || lowerQuestion.includes('picture')) {
      return this.summarizeImages();
    } else if (lowerQuestion.includes('heading') || lowerQuestion.includes('section')) {
      return this.listHeadings();
    } else {
      return this.searchInContent(question);
    }
  }

  answerAboutPage() {
    const { title, metaDescription, headings, wordCount } = this.pageData;

    let answer = `Title: ${title}\n\n`;

    if (metaDescription) {
      answer += `Description: ${metaDescription}\n\n`;
    }

    if (headings.length > 0) {
      answer += `Main Topics:\n`;
      headings.slice(0, 5).forEach(h => {
        answer += `- ${h.text}\n`;
      });
    }

    answer += `\nWord Count: ${wordCount} words`;

    return answer;
  }

  summarizePage() {
    const { title, paragraphs, headings } = this.pageData;

    let summary = `Summary of "${title}":\n\n`;

    if (headings.length > 0) {
      summary += `Key Sections:\n`;
      headings.slice(0, 5).forEach(h => {
        summary += `${h.level}: ${h.text}\n`;
      });
      summary += '\n';
    }

    if (paragraphs.length > 0) {
      summary += `Main Content:\n`;
      // Get first few substantial paragraphs
      paragraphs.slice(0, 3).forEach(p => {
        const truncated = p.length > 200 ? p.substring(0, 200) + '...' : p;
        summary += `\n${truncated}\n`;
      });
    }

    return summary;
  }

  getKeyTakeaways() {
    const { headings, lists, paragraphs } = this.pageData;

    let takeaways = `Key Takeaways:\n\n`;

    // Use headings as key points
    if (headings.length > 0) {
      takeaways += `Main Points:\n`;
      headings.slice(0, 7).forEach((h, i) => {
        takeaways += `${i + 1}. ${h.text}\n`;
      });
    }

    // Include list items if available
    if (lists.length > 0) {
      takeaways += `\nImportant Lists:\n`;
      lists.slice(0, 2).forEach(list => {
        list.items.slice(0, 5).forEach(item => {
          takeaways += `- ${item}\n`;
        });
      });
    }

    return takeaways;
  }

  extractDatesAndNumbers() {
    const { paragraphs } = this.pageData;
    const allText = paragraphs.join(' ');

    // Regex patterns for dates and numbers
    const datePattern = /\b\d{1,2}[/-]\d{1,2}[/-]\d{2,4}\b|\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* \d{1,2},? \d{4}\b|\b\d{4}\b/gi;
    const numberPattern = /\b\d{1,3}(?:,\d{3})*(?:\.\d+)?%?\b/g;

    const dates = allText.match(datePattern) || [];
    const numbers = allText.match(numberPattern) || [];

    let result = `Dates and Numbers Found:\n\n`;

    if (dates.length > 0) {
      result += `Dates:\n`;
      [...new Set(dates)].slice(0, 10).forEach(date => {
        result += `- ${date}\n`;
      });
      result += '\n';
    }

    if (numbers.length > 0) {
      result += `Notable Numbers:\n`;
      [...new Set(numbers)].slice(0, 15).forEach(num => {
        result += `- ${num}\n`;
      });
    }

    if (dates.length === 0 && numbers.length === 0) {
      result = 'No specific dates or numbers were found on this page.';
    }

    return result;
  }

  summarizeLinks() {
    const { links } = this.pageData;

    if (links.length === 0) {
      return 'No links found on this page.';
    }

    let result = `Links on this page (${links.length} total):\n\n`;

    links.slice(0, 15).forEach((link, i) => {
      result += `${i + 1}. ${link.text || 'Untitled'}\n   ${link.href}\n\n`;
    });

    if (links.length > 15) {
      result += `... and ${links.length - 15} more links.`;
    }

    return result;
  }

  summarizeImages() {
    const { images } = this.pageData;

    if (images.length === 0) {
      return 'No images found on this page.';
    }

    let result = `Images on this page (${images.length} total):\n\n`;

    images.slice(0, 10).forEach((img, i) => {
      result += `${i + 1}. ${img.alt || 'No description'}\n`;
    });

    if (images.length > 10) {
      result += `\n... and ${images.length - 10} more images.`;
    }

    return result;
  }

  listHeadings() {
    const { headings } = this.pageData;

    if (headings.length === 0) {
      return 'No headings found on this page.';
    }

    let result = `Page Structure (${headings.length} headings):\n\n`;

    headings.forEach((h, i) => {
      const indent = '  '.repeat(parseInt(h.level.charAt(1)) - 1);
      result += `${indent}${h.level}: ${h.text}\n`;
    });

    return result;
  }

  searchInContent(question) {
    const { paragraphs, headings } = this.pageData;
    const allText = paragraphs.join(' ').toLowerCase();
    const keywords = question.toLowerCase().split(' ').filter(w => w.length > 3);

    let results = [];

    // Search in paragraphs
    paragraphs.forEach(p => {
      const lowerP = p.toLowerCase();
      const matches = keywords.filter(kw => lowerP.includes(kw));

      if (matches.length > 0) {
        results.push({
          text: p,
          relevance: matches.length
        });
      }
    });

    // Sort by relevance
    results.sort((a, b) => b.relevance - a.relevance);

    if (results.length === 0) {
      return `I couldn't find specific information related to "${question}" on this page.\n\nThe page contains:\n- ${headings.length} sections\n- ${paragraphs.length} paragraphs\n\nTry asking about specific topics mentioned in the page headings.`;
    }

    let answer = `Based on your question "${question}", here's what I found:\n\n`;

    results.slice(0, 3).forEach((result, i) => {
      const truncated = result.text.length > 300 ? result.text.substring(0, 300) + '...' : result.text;
      answer += `${i + 1}. ${truncated}\n\n`;
    });

    return answer;
  }
}

// Create instance
const analyzer = new PageAnalyzer();

// Listen for messages from popup
browser.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'analyzePage') {
    const pageData = analyzer.analyzePage();
    sendResponse({ success: true, data: pageData });
  } else if (request.action === 'answerQuestion') {
    const answer = analyzer.answerQuestion(request.question);
    sendResponse({ success: true, answer: answer });
  }

  return true; // Keep channel open for async response
});

// Initial analysis
analyzer.analyzePage();
