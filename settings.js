// Default settings
const defaultSettings = {
  showChecklists: 'all',
  showChecklistTitle: true,
  completeColor: 'green',
  incompleteColor: 'red',
  showTitleNewline: false,
  showProgress: 'percent',
  showItems: 'all',
  itemCompleteColor: 'green',
  itemIncompleteColor: 'red',
  showDueDate: false,
  showItemNewline: false,
  showAssignedIcon: true,
  showOnlyAssignedItems: false,
  showOnlyAssignedCards: false
};

// Initialize Trello Power-up for settings page (popup iframe)
let t;

// For popup pages, we can use iframe() directly
// Wait for the library to load, then get the context
(function() {
  function init() {
    if (window.TrelloPowerUp) {
      try {
        // For popup pages opened via t.popup(), use iframe() to get context
        t = window.TrelloPowerUp.iframe();
        console.log('Settings page context obtained via iframe()');
        
        // Initialize the settings page
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', initSettingsPage);
        } else {
          initSettingsPage();
        }
      } catch (e) {
        console.error('Error getting iframe context:', e);
        // The warning about iframe() is expected but harmless for popup pages
        // Try to continue anyway
        setTimeout(function() {
          try {
            t = window.TrelloPowerUp.iframe();
            initSettingsPage();
          } catch (e2) {
            console.error('Retry failed:', e2);
          }
        }, 500);
      }
    } else {
      // Wait for library to load
      setTimeout(init, 100);
    }
  }
  
  // Start initialization when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

// Load settings from Trello storage
async function loadSettings() {
  if (!t) {
    console.error('Trello context not available');
    return { ...defaultSettings };
  }
  
  try {
    const saved = await t.get('board', 'private', 'checklistSettings');
    return { ...defaultSettings, ...saved };
  } catch (e) {
    console.error('Error loading settings:', e);
    return { ...defaultSettings };
  }
}

// Save settings to Trello storage
async function saveSettings(settings) {
  if (!t) {
    throw new Error('Trello context not available');
  }
  
  try {
    await t.set('board', 'private', 'checklistSettings', settings);
  } catch (e) {
    console.error('Error saving settings:', e);
    throw e;
  }
}

// Initialize settings page
async function initSettingsPage() {
  try {
    const settings = await loadSettings();
    
    // Populate form with current settings
    document.getElementById('show-checklists').value = settings.showChecklists;
    document.getElementById('show-checklist-title').checked = settings.showChecklistTitle;
    document.getElementById('complete-color').value = settings.completeColor;
    document.getElementById('incomplete-color').value = settings.incompleteColor;
    document.getElementById('show-title-newline').checked = settings.showTitleNewline;
    document.getElementById('show-progress').value = settings.showProgress;
    document.getElementById('show-items').value = settings.showItems;
    document.getElementById('item-complete-color').value = settings.itemCompleteColor;
    document.getElementById('item-incomplete-color').value = settings.itemIncompleteColor;
    document.getElementById('show-due-date').checked = settings.showDueDate;
    document.getElementById('show-item-newline').checked = settings.showItemNewline;
    document.getElementById('show-assigned-icon').checked = settings.showAssignedIcon;
    document.getElementById('show-only-assigned-items').checked = settings.showOnlyAssignedItems;
    document.getElementById('show-only-assigned-cards').checked = settings.showOnlyAssignedCards;
    
    // Save button handler
    document.getElementById('save-settings').addEventListener('click', async function() {
      try {
        const newSettings = {
          showChecklists: document.getElementById('show-checklists').value,
          showChecklistTitle: document.getElementById('show-checklist-title').checked,
          completeColor: document.getElementById('complete-color').value,
          incompleteColor: document.getElementById('incomplete-color').value,
          showTitleNewline: document.getElementById('show-title-newline').checked,
          showProgress: document.getElementById('show-progress').value,
          showItems: document.getElementById('show-items').value,
          itemCompleteColor: document.getElementById('item-complete-color').value,
          itemIncompleteColor: document.getElementById('item-incomplete-color').value,
          showDueDate: document.getElementById('show-due-date').checked,
          showItemNewline: document.getElementById('show-item-newline').checked,
          showAssignedIcon: document.getElementById('show-assigned-icon').checked,
          showOnlyAssignedItems: document.getElementById('show-only-assigned-items').checked,
          showOnlyAssignedCards: document.getElementById('show-only-assigned-cards').checked
        };
        
        await saveSettings(newSettings);
        await t.closePopup();
        await t.notify('Settings saved successfully!');
      } catch (e) {
        console.error('Error saving:', e);
        await t.notify('Error saving settings: ' + e.message, 'error');
      }
    });
  } catch (e) {
    console.error('Error initializing settings page:', e);
    document.body.innerHTML = '<div style="padding: 20px;"><h2>Error Loading Settings</h2><p>' + e.message + '</p></div>';
  }
}

// initSettingsPage is called from the initialization function above

