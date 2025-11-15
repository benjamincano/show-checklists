# Show Checklists Trello Power-up

A Trello Power-up that displays checklists on the front of cards with extensive customization options.

## Features

### Front of Card Display
- Show checklists directly on card badges
- Customizable display options for checklists and items
- Color coding for complete and incomplete items
- Progress indicators (percentage or count)

### Settings Options

#### User Settings for Front of Card
- **Show checklists**: Choose to show all, all complete, or 1-5 incomplete checklists
- **Show checklist title**: Toggle display of checklist names
- **Complete/Incomplete colors**: Choose from transparent, blue, green, light-gray, lime, orange, pink, purple, red, sky, yellow
- **Show title in new line**: Formatting option for checklist titles
- **Show checklist progress**: Display as number of items or percentage complete

#### Checklist Item Options
- **Show items**: Choose to show all, all complete, or 1-5 incomplete items
- **Complete/Incomplete colors**: Color coding for individual items
- **Show due date**: Display due dates for checklist items
- **Show item in new line**: Formatting option for items

#### Assignment Options
- **Show assigned icon**: Display 🧑 icon when items are assigned to you
- **Show only assigned items**: Filter to show only items assigned to you
- **Show only on assigned cards**: Only display checklists on cards assigned to you

## Quick Start (Local Development)

**For local development, see [LOCAL_DEVELOPMENT.md](LOCAL_DEVELOPMENT.md) for detailed instructions.**

### Quick Answers:
- **API Key:** Yes, but it's free from https://trello.com/app-key
- **Storage:** Yes, but it's built-in (Trello's board storage, no external DB needed)
- **Capabilities:** Already configured (card-badges, card-detail-badges, board-buttons, authorization-status)

## Setup Instructions

### For Local Development:
1. Get your free Trello App Key from https://trello.com/app-key
2. Update `appKey` in `app.js`
3. Start a local server and use ngrok for HTTPS (see LOCAL_DEVELOPMENT.md)
4. Register the Power-up at https://trello.com/power-ups/admin

### For Production:
1. **Get a Trello App Key**
   - Go to https://trello.com/app-key
   - Copy your API Key
   - Update `appKey` in `app.js` (line with `appKey: 'YOUR_APP_KEY'`)

2. **Add an Icon**
   - Create or add a 64x64 pixel PNG icon named `icon.png`
   - Place it in the same directory as `manifest.json`

3. **Host the Power-up**
   - Upload all files to a web server (HTTPS required)
   - Update the `connectors.iframe.url` in `manifest.json` with your hosted URL

4. **Install the Power-up**
   - Go to https://trello.com/power-ups/admin
   - Click "Create new Power-up"
   - Upload or link to your `manifest.json`
   - Enable the Power-up on your board

5. **Configure Settings**
   - Click the "Show Checklists Settings" button on your board
   - Configure your preferences
   - Click "Save Settings"

## File Structure

```
Show Checklists/
├── manifest.json      # Power-up configuration
├── index.html         # Main Power-up entry point
├── settings.html      # Settings page
├── app.js            # Main Power-up logic
├── settings.js       # Settings page logic
├── styles.css        # Styling
├── icon.png          # Power-up icon (64x64px, you need to create this)
└── README.md         # This file
```

## Development

The Power-up uses the Trello Power-up API to:
- Access card data and checklists
- Store user settings in board private storage
- Display badges on card fronts
- Provide a settings interface

## Notes

- Settings are stored per board
- The Power-up requires HTTPS hosting
- Card badges have character limits, so very long checklists may be truncated
- Assignment features require proper member ID access

