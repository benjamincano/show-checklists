# Troubleshooting Guide

## Settings Button Not Working

If clicking "Show Checklists Settings" does nothing:

1. **Check Browser Console:**
   - Open browser DevTools (F12)
   - Go to Console tab
   - Look for errors when clicking the button
   - Check for messages like "Opening settings popup:"

2. **Verify Files Are Uploaded:**
   - Make sure `settings.html` is in the same directory as `index.html`
   - Check that `settings.js` exists
   - Verify `styles.css` is accessible

3. **Check URL in manifest.json:**
   - The `connectors.iframe.url` should point to your `index.html`
   - Make sure it's an absolute HTTPS URL

4. **Verify Power-up is Enabled:**
   - Go to board settings
   - Check that "Show Checklists" Power-up is enabled
   - Try disabling and re-enabling it

## Badges Not Showing on Cards

If checklists aren't appearing on card fronts:

1. **Check Console for Errors:**
   - Open DevTools Console
   - Look for "getCardBadges called" messages
   - Check for any error messages

2. **Verify Cards Have Checklists:**
   - Open a card that should show badges
   - Make sure it actually has checklists attached
   - Check that checklist items exist

3. **Check Settings:**
   - Open settings (if button works)
   - Verify "Show checklists" is not set to filter everything out
   - Try setting to "Show all" to test

4. **Test with Default Settings:**
   - The Power-up should work with default settings
   - If it doesn't, there may be an API issue

## Common Issues

### "Error opening popup"
- **Cause:** URL path issue or CORS problem
- **Fix:** Make sure `settings.html` is accessible at the URL being used
- **Check:** Verify the base URL in console logs

### "Error loading settings"
- **Cause:** Storage permissions or scope issue
- **Fix:** Make sure `scopes: ["read", "write"]` is in manifest.json
- **Check:** Verify Power-up has storage permissions

### "No checklists found"
- **Cause:** Card doesn't have checklists, or API call failed
- **Fix:** Make sure cards have checklists, check console for API errors
- **Check:** Try opening card detail to verify checklists exist

### Badges show but are empty
- **Cause:** Filtering is removing all items
- **Fix:** Check settings - try "Show all" for both checklists and items
- **Check:** Verify checklist items exist and aren't all filtered out

## Debugging Steps

1. **Enable Console Logging:**
   - The code now includes console.log statements
   - Open DevTools Console to see what's happening

2. **Test Settings Page Directly:**
   - Try opening `settings.html` directly in browser
   - Should show the form (may have errors, but form should load)

3. **Check Network Tab:**
   - Open DevTools Network tab
   - Look for failed requests to `settings.html` or API calls
   - Check for 404 or CORS errors

4. **Verify Manifest:**
   - Check that manifest.json is valid JSON
   - Verify all capabilities are listed
   - Make sure scopes include "read" and "write"

## Still Not Working?

1. **Check Trello Power-up Admin:**
   - Go to https://trello.com/power-ups/admin
   - Verify your Power-up is registered
   - Check for any error messages

2. **Test with Simple Badge:**
   - Temporarily modify `getCardBadges` to return a simple badge:
   ```javascript
   return [{
     text: 'Test Badge',
     color: 'blue'
   }];
   ```
   - If this works, the issue is with checklist data retrieval

3. **Verify HTTPS:**
   - Power-ups require HTTPS
   - Make sure your hosting uses HTTPS
   - Check for mixed content warnings

4. **Check App Key:**
   - Verify your app key is correct in `app.js`
   - Make sure it matches the one from https://trello.com/app-key

