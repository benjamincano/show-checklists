# Cache Fix Instructions

## The Problem

Your browser or server is serving **cached versions** of the JavaScript files. The error shows line 70, but the current code has the fix at line 101+, which means old files are being loaded.

## Solution: Force Cache Refresh

### Option 1: Add Version Query Strings (Already Done)

I've updated `index.html` and `settings.html` to include `?v=2` in the script tags. This forces browsers to reload the files.

**Files updated:**
- `index.html` - now loads `app.js?v=2`
- `settings.html` - now loads `settings.js?v=2`

### Option 2: Server-Side Cache Headers

Add these headers to your server for `.js` files:

```
Cache-Control: no-cache, no-store, must-revalidate
Pragma: no-cache
Expires: 0
```

### Option 3: Manual Cache Clear

1. **Hard Refresh Browser:**
   - Chrome/Edge: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
   - Firefox: `Ctrl+F5` (Windows) or `Cmd+Shift+R` (Mac)

2. **Clear Browser Cache:**
   - Open DevTools (F12)
   - Right-click the refresh button
   - Select "Empty Cache and Hard Reload"

3. **Disable Cache in DevTools:**
   - Open DevTools (F12)
   - Go to Network tab
   - Check "Disable cache"
   - Keep DevTools open while testing

### Option 4: Verify Files Are Updated

1. **Check file timestamps on server:**
   - Make sure `app.js` and `settings.js` have recent modification dates

2. **Test direct file access:**
   - Open: https://trello.artitus.com/show-checklists/app.js?v=2
   - Search for "Defensive checks" - should be around line 92
   - If you see old code, the file isn't uploaded correctly

3. **Check file contents:**
   - The current `app.js` should have this at line 93:
   ```javascript
   if (!options) {
     console.log('getCardBadges: options is undefined');
     return [];
   }
   ```

## Quick Test

After uploading the updated HTML files:

1. Open Trello board
2. Open browser DevTools (F12)
3. Go to Network tab
4. Check "Disable cache"
5. Refresh the page
6. Look for `app.js?v=2` in the network list
7. Check that it loads successfully

## If Still Not Working

1. **Check server logs** - verify files are being served
2. **Try incognito/private window** - eliminates browser cache
3. **Check CDN/proxy cache** - if using CloudFlare or similar, purge cache there
4. **Verify file upload** - make sure you uploaded the correct files

## About the iframe() Warning

The warning about `TrelloPowerUp.iframe()` is **expected and harmless** for popup pages. The settings page will still work despite this warning. It's a known quirk in Trello's Power-up system.

