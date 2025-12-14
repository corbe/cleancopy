// Advanced text cleaning engine with multiple cleaning modes

class TextCleaner {
  constructor() {
    this.rules = {
      basic: {
        removeExtraWhitespace: true,
        trimLines: true,
        normalizeLineBreaks: true,
        trimOverall: true
      },
      advanced: {
        removeExtraWhitespace: true,
        trimLines: true,
        normalizeLineBreaks: true,
        trimOverall: true,
        removeEmptyLines: true,
        removeSpecialChars: false,
        normalizeQuotes: true,
        removeUrls: false,
        removeEmails: false,
        removePhoneNumbers: false
      }
    };
  }

  clean(text, mode = 'basic', customRules = {}) {
    if (!text || typeof text !== 'string') {
      return text;
    }

    const originalLength = text.length;
    let cleaned = text;

    // Merge rules
    const rules = { ...this.rules[mode] || this.rules.basic, ...customRules };

    // Remove extra whitespace
    if (rules.removeExtraWhitespace) {
      cleaned = cleaned.replace(/\s+/g, ' ');
    }

    // Trim lines
    if (rules.trimLines) {
      cleaned = cleaned.split('\n').map(line => line.trim()).join('\n');
    }

    // Normalize line breaks
    if (rules.normalizeLineBreaks) {
      cleaned = cleaned.replace(/\r\n/g, '\n');
      cleaned = cleaned.replace(/\r/g, '\n');
    }

    // Remove empty lines (advanced)
    if (rules.removeEmptyLines && mode === 'advanced') {
      cleaned = cleaned.split('\n')
        .filter(line => line.trim().length > 0)
        .join('\n');
    }

    // Remove multiple consecutive newlines
    if (rules.normalizeLineBreaks) {
      cleaned = cleaned.replace(/\n{3,}/g, '\n\n');
    }

    // Normalize quotes (advanced)
    if (rules.normalizeQuotes && mode === 'advanced') {
      cleaned = cleaned.replace(/[""]/g, '"');
      cleaned = cleaned.replace(/['']/g, "'");
    }

    // Remove URLs (advanced)
    if (rules.removeUrls && mode === 'advanced') {
      cleaned = cleaned.replace(/https?:\/\/[^\s]+/g, '');
    }

    // Remove emails (advanced)
    if (rules.removeEmails && mode === 'advanced') {
      cleaned = cleaned.replace(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g, '');
    }

    // Remove phone numbers (advanced)
    if (rules.removePhoneNumbers && mode === 'advanced') {
      cleaned = cleaned.replace(/\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/g, '');
    }

    // Remove special characters (advanced)
    if (rules.removeSpecialChars && mode === 'advanced') {
      cleaned = cleaned.replace(/[^\w\s\n.,!?;:()\[\]{}'"]/g, '');
    }

    // Trim overall
    if (rules.trimOverall) {
      cleaned = cleaned.trim();
    }

    return {
      cleaned,
      originalLength,
      cleanedLength: cleaned.length,
      charactersRemoved: originalLength - cleaned.length,
      reductionPercent: originalLength > 0 
        ? Math.round(((originalLength - cleaned.length) / originalLength) * 100) 
        : 0
    };
  }

  batchClean(texts, mode = 'basic') {
    return texts.map(text => ({
      original: text,
      ...this.clean(text, mode)
    }));
  }
}

// Export for use in other files
if (typeof window !== 'undefined') {
  window.TextCleaner = TextCleaner;
  // Create global instance
  const textCleaner = new TextCleaner();
  window.textCleaner = textCleaner;
}

