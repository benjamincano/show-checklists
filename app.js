// Show Checklists Power-up v2.0
// Version marker to verify correct file is loaded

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

let t;
let currentSettings = { ...defaultSettings };

// Initialize Trello Power-up immediately
// This must happen synchronously when the page loads
(function() {
  if (typeof window.TrelloPowerUp === 'undefined') {
    console.error('TrelloPowerUp library not loaded!');
    return;
  }
  
  try {
    window.TrelloPowerUp.initialize({
      'card-badges': function(t, options) {
        // For card-badges, the card context is available via 't', not options.card
        return getCardBadges(t, options);
      },
      'card-detail-badges': function(t, options) {
        return getCardBadges(t, options);
      },
      'board-buttons': function(t, options) {
        return [{
          text: 'Show Checklists Settings',
          callback: function(t) {
            // Get the base URL - use the iframe connector URL from manifest
            const currentUrl = window.location.href;
            const baseUrl = currentUrl.substring(0, currentUrl.lastIndexOf('/') + 1);
            const settingsUrl = baseUrl + 'settings.html';
            
            console.log('Opening settings popup:', settingsUrl);
            
            return t.popup({
              title: 'Show Checklists Settings',
              url: settingsUrl,
              height: 700
            }).catch(function(err) {
              console.error('Error opening popup:', err);
              return t.alert({
                message: 'Error opening settings: ' + err.message,
                duration: 5
              });
            });
          }
        }];
      },
      'authorization-status': function(t, options) {
        try {
          return t.get('member', 'private', 'authToken')
            .then(function(token) {
              return { authorized: !!token };
            })
            .catch(function(err) {
              console.warn('Authorization check failed:', err);
              return { authorized: false };
            });
        } catch (e) {
          console.warn('Authorization status error:', e);
          return { authorized: false };
        }
      }
    }, {
      appKey: '57fda1041022c46a4f3480f5be3d5514',
      appName: 'Show Checklists'
    });
    
    console.log('Power-up initialized successfully');
  } catch (e) {
    console.error('Error initializing Power-up:', e);
  }
})();

// Get card badges (front of card display)
async function getCardBadges(t, options) {
  try {
    console.log('getCardBadges called');
    
    // Get checklists with items - try different methods
    let checklists;
    let checklistArray = [];
    
    try {
      // Method 1: Try getting card with id and checklists together
      const cardWithChecklists = await t.card('id', 'checklists');
      console.log('Card with checklists (method 1):', cardWithChecklists);
      checklistArray = cardWithChecklists.checklists || [];
    } catch (e) {
      console.log('Method 1 failed:', e);
      try {
        // Method 2: Get checklists separately
        checklists = await t.card('checklists');
        console.log('Checklists retrieved (method 2):', checklists);
        checklistArray = checklists.checklists || (Array.isArray(checklists) ? checklists : []);
      } catch (e2) {
        console.error('Error getting checklists:', e2);
        return [];
      }
    }
    
    if (!checklistArray || checklistArray.length === 0) {
      console.log('No checklists found');
      return [];
    }
    
    console.log('Found', checklistArray.length, 'checklist(s)');
    
    // Build badge text - show checklist items, not just names
    const itemTexts = [];
    
    // Get card with all data including checklists with items
    // Try requesting checklists with items explicitly
    let cardData = null;
    try {
      // Try getting card with checklists - items might not be included by default
      // Try requesting with explicit fields
      cardData = await t.card('id', 'name', 'checklists');
      console.log('Got card data with checklists:', Object.keys(cardData));
      console.log('Card checklists:', cardData.checklists);
      
      // Check if checklists have items
      if (cardData.checklists && cardData.checklists.length > 0) {
        const firstChecklist = cardData.checklists[0];
        console.log('First checklist structure:', JSON.stringify(firstChecklist, null, 2));
        console.log('First checklist keys:', Object.keys(firstChecklist));
        
        // Check if items are nested or need to be fetched
        if (firstChecklist.checkItems) {
          console.log('checkItems found directly!');
        } else if (firstChecklist.items) {
          console.log('items found!');
        } else {
          console.log('No items property found - need to fetch separately');
        }
      }
    } catch (e) {
      console.log('Could not get card with checklists:', e);
      // Fallback: try 'all'
      try {
        cardData = await t.card('all');
        console.log('Got card with all data (fallback):', Object.keys(cardData));
      } catch (e2) {
        console.log('Could not get card with all data:', e2);
      }
    }
    
    // Process each checklist
    for (const checklist of checklistArray) {
      let items = [];
      
      // Check if cardData has checklists with items
      if (cardData && cardData.checklists) {
        const fullChecklist = cardData.checklists.find(cl => cl.id === checklist.id);
        if (fullChecklist) {
          console.log(`Found checklist "${checklist.name}" in card data:`, fullChecklist);
          console.log('Full checklist keys:', Object.keys(fullChecklist));
          // Check different possible property names for items
          items = fullChecklist.checkItems || fullChecklist.items || fullChecklist.checkitems || [];
          console.log(`Items from card data:`, items, `(length: ${items.length})`);
          if (items.length > 0) {
            console.log(`Found ${items.length} items for "${checklist.name}" from card data`);
          } else {
            console.log(`No items in card data for "${checklist.name}"`);
          }
        } else {
          console.log(`Checklist "${checklist.name}" not found in card data`);
        }
      } else {
        console.log('No cardData or checklists available');
      }
      
      // If no items found, try using t.request() - this is the Power-up way to make API calls
      console.log(`Before API check: items =`, items, `length =`, items ? items.length : 'undefined');
      if (!items || items.length === 0) {
        console.log(`Attempting to fetch items for "${checklist.name}" via t.request()...`);
        try {
          // Use t.request() to get checklist with items - this handles auth automatically
          const checklistData = await t.request({
            url: `/1/checklists/${checklist.id}`,
            args: {
              checkItems: 'all'
            }
          });
          console.log('t.request() response:', checklistData);
          items = checklistData.checkItems || [];
          console.log(`Fetched ${items.length} items for "${checklist.name}" via t.request()`);
        } catch (e) {
          console.log(`t.request() failed for "${checklist.name}":`, e);
          // Fallback: try REST API with fetch if t.request doesn't work
          try {
            const token = await t.get('member', 'private', 'authToken');
            if (token) {
              const appKey = '57fda1041022c46a4f3480f5be3d5514';
              const response = await fetch(`https://api.trello.com/1/checklists/${checklist.id}?checkItems=all&key=${appKey}&token=${token}`);
              if (response.ok) {
                const checklistData = await response.json();
                items = checklistData.checkItems || [];
                console.log(`Fetched ${items.length} items for "${checklist.name}" via fetch()`);
              }
            }
          } catch (e2) {
            console.log(`All methods failed for "${checklist.name}":`, e2);
          }
        }
      }
      
      // Add item names to the display
      if (items && items.length > 0) {
        for (const item of items) {
          const itemName = item.name || 'Item';
          const status = item.state === 'complete' ? '✓' : '○';
          itemTexts.push(`${status} ${itemName}`);
        }
      } else {
        console.log(`No items found for "${checklist.name}"`);
      }
    }
    
    // If no items found, show checklist names as fallback
    if (itemTexts.length === 0) {
      for (const checklist of checklistArray) {
        itemTexts.push(checklist.name || 'Checklist');
      }
    }
    
    if (itemTexts.length === 0) {
      console.log('No items to display');
      return [];
    }
    
    // Join items with separator (limit to first 5 items to avoid badge being too long)
    const displayItems = itemTexts.slice(0, 5);
    let badgeText = displayItems.join(', ');
    if (itemTexts.length > 5) {
      badgeText = badgeText + ` (+${itemTexts.length - 5} more)`;
    }
    
    console.log('Badge text:', badgeText);
    
    return [{
      text: badgeText,
      color: 'blue',
      icon: 'https://cdn.glitch.com/1b42b7fe-170b-4708-8af8-aa5ee3d2b69c%2Fchecklist.svg?1495753465919'
    }];
  } catch (e) {
    console.error('Error in getCardBadges:', e);
    return [];
  }
}

// Filter checklists based on settings
function filterChecklists(checklists, settings) {
  const showChecklists = settings.showChecklists;
  
  if (showChecklists === 'all') {
    return checklists;
  }
  
  if (showChecklists === 'complete') {
    return checklists.filter(cl => {
      const completed = cl.checkItems.filter(item => item.state === 'complete').length;
      return completed === cl.checkItems.length && cl.checkItems.length > 0;
    });
  }
  
  if (showChecklists.startsWith('incomplete-')) {
    const maxIncomplete = parseInt(showChecklists.split('-')[1]);
    const incompleteChecklists = checklists.filter(cl => {
      const incomplete = cl.checkItems.filter(item => item.state === 'incomplete').length;
      return incomplete > 0 && incomplete <= maxIncomplete;
    });
    return incompleteChecklists.slice(0, maxIncomplete);
  }
  
  return checklists;
}

// Build badge text from checklists
async function buildBadgeText(checklists, settings, t) {
  const parts = [];
  let currentMemberId = null;
  
  // Get current member ID if needed for assignment checks
  if (settings.showOnlyAssignedItems || settings.showAssignedIcon) {
    try {
      currentMemberId = await t.get('member', 'id');
    } catch (e) {
      // Continue without member ID
    }
  }
  
  for (const checklist of checklists) {
    const checklistParts = [];
    
    // Add checklist title if enabled
    if (settings.showChecklistTitle) {
      checklistParts.push(checklist.name);
    }
    
    // Filter and get items
    const checkItems = checklist.checkItems || [];
    const items = filterChecklistItems(checkItems, settings, currentMemberId);
    
    // Build item display
    const itemTexts = [];
    for (const item of items) {
      let itemText = '';
      
      // Add assigned icon if needed
      if (settings.showAssignedIcon && currentMemberId) {
        const members = Array.isArray(item.idMember) ? item.idMember : (item.idMember ? [item.idMember] : []);
        if (members.includes(currentMemberId)) {
          itemText += '🧑 ';
        }
      }
      
      // Add item name
      itemText += item.name;
      
      // Add due date if enabled
      if (settings.showDueDate && item.due) {
        const dueDate = new Date(item.due);
        itemText += ` (${dueDate.toLocaleDateString()})`;
      }
      
      itemTexts.push(itemText);
    }
    
    // Join items
    const itemSeparator = settings.showItemNewline ? '\n' : ', ';
    const itemsText = itemTexts.join(itemSeparator);
    
    if (itemsText) {
      if (settings.showChecklistTitle && settings.showTitleNewline) {
        checklistParts.push('\n' + itemsText);
      } else if (settings.showChecklistTitle) {
        checklistParts.push(': ' + itemsText);
      } else {
        checklistParts.push(itemsText);
      }
    }
    
    // Add progress if enabled
    if (settings.showProgress !== 'none') {
      const checkItems = checklist.checkItems || [];
      const total = checkItems.length;
      const completed = checkItems.filter(item => item.state === 'complete').length;
      
      if (settings.showProgress === 'percent') {
        const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
        checklistParts.push(` (${percent}%)`);
      } else if (settings.showProgress === 'count') {
        checklistParts.push(` (${completed}/${total})`);
      }
    }
    
    if (checklistParts.length > 0) {
      parts.push(checklistParts.join(''));
    }
  }
  
  const separator = settings.showTitleNewline ? '\n\n' : ' | ';
  return parts.join(separator);
}

// Filter checklist items based on settings
function filterChecklistItems(items, settings, currentMemberId) {
  let filtered = [...items];
  
  // Filter by assignment
  if (settings.showOnlyAssignedItems && currentMemberId) {
    filtered = filtered.filter(item => {
      if (!item.idMember) return false;
      // idMember can be an array or a single value
      const members = Array.isArray(item.idMember) ? item.idMember : [item.idMember];
      return members.includes(currentMemberId);
    });
  }
  
  const showItems = settings.showItems;
  
  if (showItems === 'all') {
    return filtered;
  }
  
  if (showItems === 'complete') {
    return filtered.filter(item => item.state === 'complete');
  }
  
  if (showItems.startsWith('incomplete-')) {
    const maxIncomplete = parseInt(showItems.split('-')[1]);
    const incompleteItems = filtered.filter(item => item.state === 'incomplete');
    return incompleteItems.slice(0, maxIncomplete);
  }
  
  return filtered;
}

// Load settings from Trello storage
async function loadSettings(t) {
  try {
    const saved = await t.get('board', 'private', 'checklistSettings');
    return { ...defaultSettings, ...saved };
  } catch (e) {
    return { ...defaultSettings };
  }
}

// Save settings to Trello storage
async function saveSettings(t, settings) {
  await t.set('board', 'private', 'checklistSettings', settings);
  currentSettings = { ...settings };
}


