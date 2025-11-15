# HTTPS Requirement Fix

## The Problem

Trello's Content Security Policy **requires HTTPS** for all Power-ups. The error shows:
```
Framing 'https://trello.artitus.com/' violates Content Security Policy
```

This means somewhere HTTP is being used instead of HTTPS.

## Solution

### 1. Verify Your Server Has HTTPS

Make sure `https://trello.artitus.com` works:
- Test: https://trello.artitus.com/show-checklists/index.html
- Should load without security warnings
- Should show "Power-up initialized successfully" in console

### 2. Update Power-up Registration

**CRITICAL:** Go to https://trello.com/power-ups/admin and:

1. **Delete the existing Power-up** (or edit it)
2. **Re-register with HTTPS URL:**
   - Make sure the iframe URL is: `https://trello.artitus.com/show-checklists/index.html`
   - **NOT:** `http://trello.artitus.com/show-checklists/index.html`
   - **NOT:** `./index.html`

3. **Verify manifest.json has HTTPS:**
   ```json
   {
     "connectors": {
       "iframe": {
         "url": "https://trello.artitus.com/show-checklists/index.html"
       }
     }
   }
   ```

### 3. Check Server Configuration

If your server redirects HTTP to HTTPS, that's fine, but:
- The **initial URL in Trello must be HTTPS**
- No HTTP redirects should happen during Power-up initialization

### 4. Test Direct Access

Open these URLs directly in your browser (all should work with HTTPS):
- ✅ https://trello.artitus.com/show-checklists/index.html
- ✅ https://trello.artitus.com/show-checklists/app.js
- ✅ https://trello.artitus.com/show-checklists/settings.html

If any show HTTP or security warnings, fix your server configuration.

## Common Issues

### Issue: Server doesn't have SSL certificate
**Fix:** Get an SSL certificate (Let's Encrypt is free) and configure HTTPS

### Issue: Mixed content (HTTP resources on HTTPS page)
**Fix:** Make sure ALL resources (CSS, JS, images) load over HTTPS

### Issue: Power-up registered with HTTP URL
**Fix:** Delete and re-register in Trello admin with HTTPS URL

## Quick Checklist

- [ ] Server has valid SSL certificate
- [ ] https://trello.artitus.com works (not http://)
- [ ] manifest.json has `https://` URLs (not `http://` or `./`)
- [ ] Power-up re-registered in Trello admin with HTTPS URL
- [ ] All files accessible via HTTPS
- [ ] No mixed content warnings in browser console

