# Quick Fix for Timeout Error

The timeout error means Trello can't initialize your Power-up. Here are the most likely causes:

## 1. Manifest URL Must Be Absolute

Your `manifest.json` currently has:
```json
"connectors": {
  "iframe": {
    "url": "./index.html"
  }
}
```

**This needs to be an absolute HTTPS URL:**
```json
"connectors": {
  "iframe": {
    "url": "https://trello.artitus.com/show-checklists/index.html"
  }
}
```

## 2. Verify Files Are Accessible

Test these URLs directly in your browser (they should load):
- https://trello.artitus.com/show-checklists/index.html
- https://trello.artitus.com/show-checklists/app.js
- https://trello.artitus.com/show-checklists/settings.html

If any return 404, the files aren't uploaded correctly.

## 3. Check CORS Headers

Your server needs to allow Trello to load the iframe. Add these headers:
```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, OPTIONS
```

## 4. Verify Script Loads

Open https://trello.artitus.com/show-checklists/index.html directly and check:
- Browser console should show: "Power-up initialized successfully"
- No JavaScript errors
- TrelloPowerUp library loads

## 5. Re-register Power-up

After fixing the manifest:
1. Go to https://trello.com/power-ups/admin
2. Delete the old Power-up
3. Create a new one with the updated manifest.json
4. Enable it on your board

## Most Common Issue

**99% of the time, it's the manifest URL being relative instead of absolute.**

Make sure your manifest.json has:
```json
"url": "https://trello.artitus.com/show-checklists/index.html"
```

NOT:
```json
"url": "./index.html"
```

