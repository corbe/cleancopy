# CleanCopy

A Chrome extension that cleans and formats copied text by removing extra whitespace and normalizing formatting. Built with full internationalization (i18n) support.

## Features

### Free Tier
- Clean clipboard text with one click
- Remove extra whitespace
- Normalize line breaks
- Trim leading/trailing spaces
- **Multi-language support** (English, Portuguese, Spanish)
- Dynamic language switching without extension reload
- Basic statistics dashboard
- **50 cleans per day**

### Premium Features (Pro - $4.99/month)
- ✅ **Unlimited daily cleans**
- ✅ Advanced cleaning modes
- ✅ Custom cleaning rules
- ✅ Batch text cleaning
- ✅ Export statistics
- ✅ Priority support
- ✅ Advanced analytics dashboard

## Installation

1. Clone this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right
4. Click "Load unpacked" and select this directory
5. The extension icon should appear in your toolbar

## Usage

1. Copy any text to your clipboard
2. Click the CleanCopy extension icon
3. Select your preferred language from the dropdown
4. Click "Clean Clipboard" button
5. The cleaned text will replace your clipboard content
6. View your statistics and usage in the Dashboard

## Business Model

CleanCopy follows a **Freemium** business model:

- **Free**: 50 cleans per day with basic features
- **Pro**: $4.99/month - Unlimited cleans + advanced features
- **Enterprise**: $19.99/month - All Pro features + API access + priority support

See [BUSINESS_PLAN.md](./BUSINESS_PLAN.md) for the complete business plan.

## Internationalization (i18n)

The extension supports multiple languages:
- **English** (en)
- **Portuguese** (pt)
- **Spanish** (es)

The language preference is saved and persists across sessions. You can change the language at any time using the dropdown in the popup.

### Adding New Languages

To add a new language:

1. Create a new directory in `locales/` and `_locales/` (e.g., `locales/fr/`)
2. Copy `messages.json` from an existing language
3. Translate all the `message` values
4. Add the language option to `popup.html`:
   ```html
   <option value="fr" data-i18n="french">French</option>
   ```

## Development

### Project Structure

```
cleancopy/
├── manifest.json         # Extension manifest with i18n support
├── popup.html            # Popup UI with language selector
├── popup.js              # Popup logic with i18n system
├── dashboard.html        # Analytics dashboard
├── dashboard.js          # Dashboard functionality
├── analytics.js          # Usage tracking and analytics
├── premium.js            # Premium features and subscription management
├── textCleaner.js        # Advanced text cleaning engine
├── background.js         # Background service worker
├── content.js            # Content script
├── locales/              # Translation files (for dynamic loading)
│   ├── en/
│   ├── pt/
│   └── es/
├── _locales/             # Chrome native i18n files
│   ├── en/
│   ├── pt/
│   └── es/
├── icons/                # Extension icons
├── BUSINESS_PLAN.md      # Complete business plan
└── README.md             # This file
```

### Building

No build process required. Just load the extension in Chrome's developer mode.

### Translation Files

Translation files are located in both `locales/` and `_locales/` directories:
- `locales/` - Used for dynamic language switching
- `_locales/` - Used by Chrome's native i18n API

Each language directory contains a `messages.json` file with all translatable strings.

## License

MIT

