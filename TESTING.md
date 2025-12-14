# Testing Guide for CleanCopy

## Pre-Deployment Testing Checklist

### ✅ Basic Functionality Tests

#### 1. Text Cleaning
- [ ] Copy text with extra spaces → Clean → Verify spaces removed
- [ ] Copy text with multiple line breaks → Clean → Verify normalized
- [ ] Copy empty clipboard → Verify error message
- [ ] Copy text with special characters → Clean → Verify preserved (basic mode)
- [ ] Copy text with URLs → Clean → Verify URLs removed (advanced mode, premium)

#### 2. Clipboard Operations
- [ ] Test clipboard read permission
- [ ] Test clipboard write permission
- [ ] Test with clipboard containing HTML formatting
- [ ] Test with clipboard containing images (should handle gracefully)

#### 3. Language Switching
- [ ] Switch to Portuguese → Verify all text translated
- [ ] Switch to Spanish → Verify all text translated
- [ ] Switch back to English → Verify all text translated
- [ ] Reload extension → Verify language preference saved

#### 4. Free Tier Limits
- [ ] Perform 50 cleans → Verify all work
- [ ] Perform 51st clean → Verify limit message shown
- [ ] Verify button disabled at limit
- [ ] Verify daily reset (test next day or manually reset)

#### 5. Premium Features
- [ ] Upgrade to Pro (simulate) → Verify unlimited cleans
- [ ] Verify advanced cleaning modes available
- [ ] Verify custom rules available
- [ ] Verify export statistics available

### ✅ Dashboard Tests

#### 6. Statistics Display
- [ ] Open dashboard → Verify stats load
- [ ] Perform cleans → Verify stats update
- [ ] Verify total cleans counter increments
- [ ] Verify characters saved calculates correctly
- [ ] Verify average daily usage calculates correctly
- [ ] Verify days active calculates correctly

#### 7. Usage Chart
- [ ] Verify chart displays last 7 days
- [ ] Perform multiple cleans → Verify bars update
- [ ] Verify chart scales correctly
- [ ] Hover over bars → Verify tooltip shows data

#### 8. Premium Tab
- [ ] Verify upgrade buttons work
- [ ] Verify feature list displays correctly
- [ ] Click upgrade → Verify redirects to upgrade page

#### 9. Settings Tab
- [ ] Change language → Verify dashboard translates
- [ ] Reset statistics → Verify confirmation dialog
- [ ] Reset statistics → Verify all stats cleared

### ✅ Error Handling Tests

#### 10. Permission Errors
- [ ] Deny clipboard permission → Verify error message
- [ ] Verify helpful error message shown
- [ ] Verify extension doesn't crash

#### 11. Storage Errors
- [ ] Fill storage quota → Verify error handling
- [ ] Verify old data cleanup works
- [ ] Verify extension continues working

#### 12. Network Errors (if applicable)
- [ ] Disconnect internet → Verify offline handling
- [ ] Verify premium status cached locally

### ✅ Edge Cases

#### 13. Special Text Cases
- [ ] Very long text (10,000+ characters)
- [ ] Text with only spaces
- [ ] Text with only newlines
- [ ] Text with unicode characters
- [ ] Text with emojis
- [ ] Text with mixed languages

#### 14. Browser Compatibility
- [ ] Test on Chrome (latest)
- [ ] Test on Chrome (previous version)
- [ ] Test on Chromium-based browsers (Edge, Brave)
- [ ] Verify manifest v3 compatibility

#### 15. Performance Tests
- [ ] Clean 100 texts rapidly → Verify no lag
- [ ] Open dashboard with 90 days of data → Verify loads quickly
- [ ] Verify memory usage reasonable
- [ ] Verify no memory leaks

### ✅ Integration Tests

#### 16. Analytics Integration
- [ ] Verify analytics tracks cleans
- [ ] Verify analytics tracks features used
- [ ] Verify analytics persists across sessions
- [ ] Verify analytics doesn't slow down extension

#### 17. Premium Integration
- [ ] Verify subscription status loads
- [ ] Verify limits enforced correctly
- [ ] Verify upgrade flow works
- [ ] Verify downgrade works

### ✅ Security Tests

#### 18. Data Privacy
- [ ] Verify no data sent to external servers (free tier)
- [ ] Verify clipboard content never transmitted
- [ ] Verify analytics data anonymized
- [ ] Verify storage encrypted

#### 19. Permissions
- [ ] Verify minimal permissions requested
- [ ] Verify permissions used correctly
- [ ] Verify no permission abuse

## Manual Testing Steps

### Quick Test (5 minutes)
1. Load extension in Chrome
2. Copy some messy text
3. Click "Clean Clipboard"
4. Paste and verify cleaned
5. Open dashboard and verify stats

### Full Test (30 minutes)
1. Complete all basic functionality tests
2. Test all three languages
3. Test free tier limits
4. Test dashboard features
5. Test error scenarios
6. Verify performance

## Automated Testing (Future)

Consider implementing:
- Unit tests for text cleaning functions
- Integration tests for analytics
- E2E tests with Puppeteer
- Performance benchmarks

## Bug Reporting Template

When reporting bugs, include:
- Chrome version
- Extension version
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots (if applicable)
- Console errors (if any)

## Known Issues

- None currently (update as found)

---

**Last Updated**: January 2025

