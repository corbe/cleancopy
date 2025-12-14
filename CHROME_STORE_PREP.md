# Chrome Web Store Preparation Guide

## 📋 Pre-Publication Checklist

### ✅ Code & Assets

- [x] All code files complete and tested
- [x] Error handling implemented
- [ ] **ICONS CREATED** (16x16, 48x48, 128x128 PNG)
- [x] Privacy Policy created
- [x] Terms of Service created
- [x] Upgrade/checkout page created

### ✅ Manifest Requirements

- [x] `manifest_version: 3` ✓
- [x] `name` with i18n support ✓
- [x] `description` with i18n support ✓
- [x] `version` set (currently 1.0.0) ✓
- [x] Icons defined (need actual PNG files) ⚠️
- [x] Permissions minimal and justified ✓
- [x] `default_locale` set ✓

### ✅ Store Listing Requirements

#### Required Information

1. **Name**: CleanCopy
2. **Short Description** (132 chars max):
   ```
   Clean and format copied text. Remove extra whitespace, normalize formatting. 
   Multi-language support. Free tier with premium options.
   ```

3. **Detailed Description** (132+ chars):
   ```
   CleanCopy is a powerful Chrome extension that cleans and formats copied text 
   automatically. Perfect for writers, developers, and anyone who copies text 
   from web pages.
   
   Features:
   • Remove extra whitespace and normalize formatting
   • Clean clipboard text with one click
   • Multi-language support (English, Portuguese, Spanish)
   • Usage statistics and analytics dashboard
   • Free tier: 50 cleans per day
   • Premium: Unlimited cleans + advanced features
   
   How it works:
   1. Copy any text to your clipboard
   2. Click the CleanCopy icon
   3. Click "Clean Clipboard"
   4. Paste your cleaned text!
   
   Perfect for:
   - Writers and editors
   - Developers
   - Students and researchers
   - Content creators
   - Anyone who copies text frequently
   
   Privacy-focused: All data stored locally. No text transmitted to servers.
   ```

4. **Category**: Productivity

5. **Language**: English (primary), Portuguese, Spanish

6. **Screenshots** (Required):
   - Screenshot 1: Popup interface (1280x800 or 640x400)
   - Screenshot 2: Dashboard with statistics (1280x800 or 640x400)
   - Screenshot 3: Premium features (1280x800 or 640x400)
   - **Minimum 1 screenshot, recommended 3-5**

7. **Small Tile** (440x280): Dashboard preview

8. **Marquee Promotional Tile** (1400x560): Optional but recommended

9. **Website** (if applicable): https://cleancopy.app (or your domain)

10. **Support URL**: https://cleancopy.app/support (or your support page)

11. **Privacy Policy URL**: 
    - Option 1: Host `PRIVACY_POLICY.md` on GitHub Pages
    - Option 2: Create page on your website
    - Option 3: Use GitHub raw URL: `https://raw.githubusercontent.com/corbe/cleancopy/main/PRIVACY_POLICY.md`

### ✅ Pricing & Distribution

- [x] Free tier available
- [x] Premium subscription model defined
- [ ] Payment integration complete (Stripe/PayPal)
- [x] Terms of Service created

### ✅ Compliance

- [x] Privacy Policy created
- [x] Terms of Service created
- [x] No prohibited content
- [x] Permissions justified
- [x] No misleading claims
- [x] Follows Chrome Web Store policies

## 📸 Screenshot Requirements

### How to Create Screenshots

1. **Popup Screenshot**:
   - Open extension popup
   - Take screenshot (1280x800 recommended)
   - Show language selector and clean button

2. **Dashboard Screenshot**:
   - Open dashboard
   - Show statistics and charts
   - Take screenshot (1280x800)

3. **Premium Screenshot**:
   - Show upgrade page or premium features
   - Take screenshot (1280x800)

### Tools for Screenshots
- Chrome DevTools (F12 → Device Toolbar)
- Screenshot extensions
- Design tools (Figma, Canva)

## 🔧 Final Steps Before Submission

### 1. Update Version Number
```json
// In manifest.json
"version": "1.0.0"  // Update for each release
```

### 2. Create ZIP Package
```bash
# Exclude unnecessary files
zip -r cleancopy.zip . \
  -x "*.git*" \
  -x "*.md" \
  -x "create-icons.html" \
  -x "TESTING.md" \
  -x "CHECKLIST.md" \
  -x "STATUS.md" \
  -x "CHROME_STORE_PREP.md"
```

### 3. Test ZIP Package
- Extract ZIP
- Load as unpacked extension
- Verify everything works
- Test all features

### 4. Prepare Store Assets
- [ ] Icons (16, 48, 128)
- [ ] Screenshots (at least 1, recommended 3-5)
- [ ] Small tile (440x280)
- [ ] Marquee tile (1400x560) - optional

## 📝 Store Listing Text

### Short Description
```
Clean and format copied text. Remove extra whitespace, normalize formatting. 
Multi-language support. Free tier with premium options.
```

### Detailed Description
```
CleanCopy is a powerful Chrome extension that cleans and formats copied text 
automatically. Perfect for writers, developers, and anyone who copies text 
from web pages.

KEY FEATURES:
✓ One-click text cleaning
✓ Remove extra whitespace and normalize formatting
✓ Multi-language support (English, Portuguese, Spanish)
✓ Usage statistics and analytics dashboard
✓ Free tier: 50 cleans per day
✓ Premium: Unlimited cleans + advanced features

HOW IT WORKS:
1. Copy any text to your clipboard
2. Click the CleanCopy icon
3. Click "Clean Clipboard"
4. Paste your cleaned text!

PERFECT FOR:
• Writers and editors
• Developers
• Students and researchers
• Content creators
• Anyone who copies text frequently

PRIVACY-FOCUSED:
All data stored locally. No text transmitted to servers. Your privacy matters.

UPGRADE TO PRO:
• Unlimited daily cleans
• Advanced cleaning modes
• Custom cleaning rules
• Batch text cleaning
• Export statistics
• Priority support

Try CleanCopy today - it's free!
```

## 🚀 Submission Process

1. **Create Developer Account**
   - Go to https://chrome.google.com/webstore/devconsole
   - Pay one-time $5 registration fee
   - Complete developer account setup

2. **Upload Extension**
   - Click "New Item"
   - Upload ZIP file
   - Fill in store listing information

3. **Complete Store Listing**
   - Add all required information
   - Upload screenshots
   - Add icons
   - Set pricing (Free)

4. **Submit for Review**
   - Review all information
   - Submit for review
   - Wait for approval (usually 1-3 days)

5. **Publish**
   - Once approved, click "Publish"
   - Extension goes live!

## ⚠️ Common Rejection Reasons

- Missing or low-quality icons
- Insufficient screenshots
- Missing privacy policy
- Misleading description
- Permissions not justified
- Broken functionality
- Policy violations

## 📞 Support Resources

- Chrome Web Store Policies: https://developer.chrome.com/docs/webstore/policy
- Developer Dashboard: https://chrome.google.com/webstore/devconsole
- Support Forum: https://groups.google.com/a/chromium.org/g/chromium-extensions

## ✅ Final Checklist Before Clicking "Submit"

- [ ] All icons created and added
- [ ] Screenshots created (minimum 1)
- [ ] Privacy Policy URL working
- [ ] Terms of Service URL working (if applicable)
- [ ] Extension tested thoroughly
- [ ] No console errors
- [ ] All features working
- [ ] Description accurate
- [ ] No placeholder text
- [ ] Version number correct
- [ ] ZIP file tested

---

**Ready to publish?** Complete the icon creation first, then follow this guide!

