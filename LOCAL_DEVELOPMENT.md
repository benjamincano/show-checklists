# Local Development Guide

## Quick Answers

### Do you need the Trello API Key?
**Yes, but it's free and easy to get:**
- Go to https://trello.com/app-key
- Copy your API Key (it's free, no payment required)
- Update `appKey` in `app.js` (line 49)

### Does this need storage?
**Yes, but it's built-in to Trello Power-ups:**
- We use Trello's built-in storage: `t.get('board', 'private', ...)` and `t.set('board', 'private', ...)`
- No external database needed
- Settings are stored per board in Trello's private storage
- The `read` and `write` scopes in `manifest.json` enable this

### What capabilities are enabled?
**Already configured in `manifest.json`:**
- ✅ `card-badges` - Display checklists on front of cards
- ✅ `card-detail-badges` - Display on card detail view
- ✅ `board-buttons` - Settings button on board
- ✅ `authorization-status` - Check auth status

## Local Development Setup

### Option 1: Using Python (Easiest)

1. **Start a local HTTPS server:**
   ```bash
   # Python 3
   python3 -m http.server 8000
   
   # Or with HTTPS (requires certificate, see below)
   ```

2. **Use ngrok to create HTTPS tunnel:**
   ```bash
   # Install ngrok: https://ngrok.com/download
   ngrok http 8000
   ```
   
3. **Update manifest.json:**
   - Change `connectors.iframe.url` to your ngrok URL (e.g., `https://abc123.ngrok.io/index.html`)

### Option 2: Using Node.js http-server

1. **Install http-server:**
   ```bash
   npm install -g http-server
   ```

2. **Start server:**
   ```bash
   http-server -p 8000
   ```

3. **Use ngrok for HTTPS:**
   ```bash
   ngrok http 8000
   ```

### Option 3: Using VS Code Live Server (with HTTPS extension)

1. Install "Live Server" extension in VS Code
2. Install "Local HTTPS" extension
3. Right-click `index.html` → "Open with Live Server (HTTPS)"

## Step-by-Step Local Setup

1. **Get your Trello App Key:**
   - Visit: https://trello.com/app-key
   - Copy the key
   - Paste it in `app.js` line 49: `appKey: 'YOUR_ACTUAL_KEY_HERE'`

2. **Start local server:**
   ```bash
   cd "/Users/benji/Downloads/Show Checklists"
   python3 -m http.server 8000
   ```

3. **Create HTTPS tunnel (in new terminal):**
   ```bash
   ngrok http 8000
   ```
   - Copy the HTTPS URL (e.g., `https://abc123.ngrok.io`)

4. **Update manifest.json:**
   ```json
   "connectors": {
     "iframe": {
       "url": "https://abc123.ngrok.io/index.html"
     }
   }
   ```

5. **Register Power-up:**
   - Go to: https://trello.com/power-ups/admin
   - Click "Create new Power-up"
   - Upload your `manifest.json` file
   - Enable it on a test board

6. **Test:**
   - Open your test board
   - You should see "Show Checklists Settings" button
   - Click it to configure settings
   - Checklists should appear on cards with checklists

## Storage Details

The Power-up uses Trello's built-in storage:
- **Storage type:** Board private storage
- **API calls:** `t.get('board', 'private', 'checklistSettings')` and `t.set('board', 'private', 'checklistSettings', data)`
- **Scope required:** `read` and `write` (already in manifest.json)
- **No external storage needed** - everything is stored in Trello

## Troubleshooting

**"Power-up not loading":**
- Make sure you're using HTTPS (not HTTP)
- Check that ngrok is running
- Verify the URL in manifest.json matches your ngrok URL

**"Settings not saving":**
- Check browser console for errors
- Verify `read` and `write` scopes are in manifest.json
- Make sure the Power-up is enabled on the board

**"Checklists not showing":**
- Make sure cards actually have checklists
- Check browser console for JavaScript errors
- Verify the appKey is set correctly

## Notes

- **HTTPS is required** - Trello Power-ups must be served over HTTPS
- **ngrok free tier** works fine for development
- **App Key is free** - no payment needed
- **Storage is free** - Trello provides board storage
- **No backend needed** - everything runs client-side

