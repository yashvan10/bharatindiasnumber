// Pre-seeded list of Indian contacts
const SEED_CONTACTS = [
  { id: '1', name: 'Rajesh Kumar (Helpful Software Coach)', phone: '+91 98234 56789', country: 'MH', category: 'professional' },
  { id: '2', name: 'Priya Sharma (Caring Family Lawyer)', phone: '+91 99100 12345', country: 'DL', category: 'professional' },
  { id: '3', name: 'Amit Verma (Reliable AC Repairman)', phone: '+91 98800 98765', country: 'KA', category: 'services' },
  { id: '4', name: 'Karthik Krishnan (Experienced Tax Consultant)', phone: '+91 94440 11223', country: 'TN', category: 'professional' },
  { id: '5', name: 'Deepika Rao (Events Coordinator)', phone: '+91 98480 55566', country: 'TG', category: 'personal' },
  { id: '6', name: 'Harpreet Singh (Super Safe Car Rentals)', phone: '+91 98140 22334', country: 'PB', category: 'services' },
  { id: '7', name: 'Sunita Deshmukh (Home Tiffin Service)', phone: '+91 98200 44332', country: 'MH', category: 'services' },
  { id: '8', name: 'Ananya Sen (Talented Graphic Artist)', phone: '+91 98300 77665', country: 'WB', category: 'professional' },
  { id: '9', name: 'Suresh Patel (Trusted Local Electrician)', phone: '+91 98250 88776', country: 'GJ', category: 'services' },
  { id: '10', name: 'Dr. Vikram Hegde (Kind Cardiologist)', phone: '+91 98450 99887', country: 'KA', category: 'emergency' },
  { id: '11', name: 'Rahul Yadav (Expert Plumber)', phone: '+91 99350 44331', country: 'UP', category: 'services' },
  { id: '12', name: 'Sandeep Nair (24/7 Ambulance Coordinator)', phone: '+91 94470 55443', country: 'KL', category: 'emergency' }
];

// Indian State Codes mapping
const STATE_MAP = {
  MH: { name: 'Maharashtra', flag: '🇮🇳' },
  DL: { name: 'Delhi', flag: '🇮🇳' },
  KA: { name: 'Karnataka', flag: '🇮🇳' },
  TN: { name: 'Tamil Nadu', flag: '🇮🇳' },
  UP: { name: 'Uttar Pradesh', flag: '🇮🇳' },
  WB: { name: 'West Bengal', flag: '🇮🇳' },
  GJ: { name: 'Gujarat', flag: '🇮🇳' },
  PB: { name: 'Punjab', flag: '🇮🇳' },
  KL: { name: 'Kerala', flag: '🇮🇳' },
  RJ: { name: 'Rajasthan', flag: '🇮🇳' },
  TG: { name: 'Telangana', flag: '🇮🇳' },
  AP: { name: 'Andhra Pradesh', flag: '🇮🇳' },
  HR: { name: 'Haryana', flag: '🇮🇳' },
  MP: { name: 'Madhya Pradesh', flag: '🇮🇳' },
  BR: { name: 'Bihar', flag: '🇮🇳' },
  OR: { name: 'Odisha', flag: '🇮🇳' },
  AS: { name: 'Assam', flag: '🇮🇳' }
};

// Gradient color sets for dynamic avatars
const AVATAR_GRADIENTS = [
  'linear-gradient(135deg, #f97316, #ea580c)', // Saffron - Dark Orange
  'linear-gradient(135deg, #10b981, #047857)', // Emerald - Forest Green
  'linear-gradient(135deg, #3b82f6, #1d4ed8)', // Blue - Royal Blue
  'linear-gradient(135deg, #8b5cf6, #6d28d9)', // Purple - Deep Indigo
  'linear-gradient(135deg, #ec4899, #be185d)', // Pink - Deep Pink
  'linear-gradient(135deg, #f43f5e, #e11d48)'  // Rose - Crimson
];

// Seed lists for simulated domestic events
const SIMULATED_PEOPLE = [
  { name: 'Rohan', country: 'MH' },
  { name: 'Kavita', country: 'KA' },
  { name: 'Arjun', country: 'DL' },
  { name: 'Neha', country: 'TN' },
  { name: 'Gaurav', country: 'UP' },
  { name: 'Sneha', country: 'WB' },
  { name: 'Harish', country: 'GJ' },
  { name: 'Preeti', country: 'PB' },
  { name: 'Vinay', country: 'TG' },
  { name: 'Pooja', country: 'KL' }
];

const SIMULATED_CONTACTS = [
  { name: 'Mumbai Ambulance Dispatch', category: 'emergency', phone: '+91 22 2307 9111' },
  { name: 'Bangalore Oxygen Helpline', category: 'emergency', phone: '+91 80 2222 1111' },
  { name: 'Chennai Blood Bank Center', category: 'services', phone: '+91 44 2819 1100' },
  { name: 'Delhi Fire Control Station', category: 'emergency', phone: '+91 11 2341 2222' },
  { name: 'Pune Business Registry (Suresh)', category: 'professional', phone: '+91 20 5551 2345' },
  { name: 'Hyderabad Movers & Logistics', category: 'services', phone: '+91 40 5557 9000' },
  { name: 'Kolkata Municipal Services Helpline', category: 'services', phone: '+91 33 2286 1000' },
  { name: 'Gujarat Small-Scale Business Assoc.', category: 'professional', phone: '+91 79 5550 4321' }
];

// App State
let contacts = [];
let currentCategory = 'all';
let searchQuery = '';

// DOM Elements
const contactsGrid = document.getElementById('contacts-grid-container');
const contactsCountEl = document.getElementById('contacts-count');
const searchInput = document.getElementById('directory-search');
const categoryFilters = document.getElementById('category-filters');
const openModalBtn = document.getElementById('open-share-modal-btn');
const closeModalBtn = document.getElementById('close-modal-btn');
const cancelModalBtn = document.getElementById('cancel-modal-btn');
const shareModal = document.getElementById('share-modal-overlay');
const shareForm = document.getElementById('share-contact-form');
const activityFeed = document.getElementById('activity-feed');
const toastContainer = document.getElementById('toast-container');

// Dashboard Elements
const statTotalContacts = document.getElementById('stat-total-contacts');
const statCountries = document.getElementById('stat-countries');
const syncText = document.getElementById('sync-text');

// Init App
function init() {
  loadContacts();
  setupEventListeners();
  populateActivityFeed();
  startGlobalSyncSimulation();
  updateStats();
}

// Load Contacts from LocalStorage or Seed
function loadContacts() {
  const stored = localStorage.getItem('bharatsphere_contacts');
  if (stored) {
    contacts = JSON.parse(stored);
  } else {
    contacts = [...SEED_CONTACTS];
    saveContactsToStorage();
  }
  renderDirectory();
}

function saveContactsToStorage() {
  localStorage.setItem('bharatsphere_contacts', JSON.stringify(contacts));
}

// Setup Event Listeners
function setupEventListeners() {
  // Search filter
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    renderDirectory();
  });

  // Category filter
  categoryFilters.addEventListener('click', (e) => {
    if (e.target.classList.contains('tag-btn')) {
      // Remove active class from all
      Array.from(categoryFilters.children).forEach(btn => btn.classList.remove('active'));
      // Add active to current
      e.target.classList.add('active');
      currentCategory = e.target.dataset.category;
      renderDirectory();
    }
  });

  // Modal actions
  openModalBtn.addEventListener('click', () => shareModal.classList.add('active'));
  closeModalBtn.addEventListener('click', () => shareModal.classList.remove('active'));
  cancelModalBtn.addEventListener('click', () => shareModal.classList.remove('active'));
  
  // Close modal clicking outside
  shareModal.addEventListener('click', (e) => {
    if (e.target === shareModal) shareModal.classList.remove('active');
  });

  // Form submit
  shareForm.addEventListener('submit', handleAddContact);
}

// Render contacts directory grid
function renderDirectory() {
  contactsGrid.innerHTML = '';
  
  // Apply search & category filters
  const filtered = contacts.filter(contact => {
    const matchesCategory = currentCategory === 'all' || contact.category === currentCategory;
    
    const stateData = STATE_MAP[contact.country] || { name: '', flag: '' };
    const matchesSearch = 
      contact.name.toLowerCase().includes(searchQuery) ||
      contact.phone.includes(searchQuery) ||
      contact.category.toLowerCase().includes(searchQuery) ||
      stateData.name.toLowerCase().includes(searchQuery) ||
      contact.country.toLowerCase().includes(searchQuery);

    return matchesCategory && matchesSearch;
  });

  contactsCountEl.textContent = `${filtered.length} contact${filtered.length !== 1 ? 's' : ''}`;

  if (filtered.length === 0) {
    renderEmptyState();
    return;
  }

  // Generate cards
  filtered.forEach((contact, idx) => {
    const card = document.createElement('div');
    card.className = 'contact-card';
    card.style.animationDelay = `${idx * 0.03}s`;

    const stateData = STATE_MAP[contact.country] || { name: 'India', flag: '🇮🇳' };
    const initials = contact.name.split(' ').map(n => n[0]).slice(0, 2).join('');
    
    // Hash string to pick a deterministic gradient based on contact name
    const gradientIdx = Math.abs(hashCode(contact.name)) % AVATAR_GRADIENTS.length;
    const gradient = AVATAR_GRADIENTS[gradientIdx];

    card.innerHTML = `
      <div>
        <div class="contact-header">
          <div class="contact-avatar" style="background: ${gradient}">${initials}</div>
          <div class="contact-info">
            <h3 class="contact-name" title="${contact.name}">${contact.name}</h3>
            <div class="contact-location">
              <span class="flag-emoji">${stateData.flag}</span>
              <span>${stateData.name}</span>
            </div>
            <span class="contact-category cat-${contact.category}">${contact.category}</span>
          </div>
        </div>

        <div class="contact-details">
          <div class="phone-wrapper">
            <span>${contact.phone}</span>
            <button class="copy-btn" onclick="copyNumber('${contact.phone}')" title="Copy phone number">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
            </button>
          </div>
        </div>
      </div>

      <div class="contact-actions">
        <a href="tel:${contact.phone.replace(/\s+/g, '')}" class="action-link action-call">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
          Call
        </a>
        <a href="sms:${contact.phone.replace(/\s+/g, '')}" class="action-link action-msg">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
          Message
        </a>
      </div>
    `;

    contactsGrid.appendChild(card);
  });
}

// Render dynamic Empty State view
function renderEmptyState() {
  contactsGrid.innerHTML = `
    <div class="empty-state">
      <span style="font-size: 2.5rem; margin-bottom: 0.5rem;">😊</span>
      <h3 class="empty-title">No Contacts Here Yet</h3>
      <p>We couldn't find any results matching "${searchQuery}". Why not be the first to help out by sharing one?</p>
    </div>
  `;
}

// Add new contact submitted by user
function handleAddContact(e) {
  e.preventDefault();

  const nameVal = document.getElementById('input-name').value.trim();
  let phoneVal = document.getElementById('input-phone').value.trim();
  const countryVal = document.getElementById('select-country').value;
  const categoryVal = document.getElementById('select-category').value;

  if (!nameVal || !phoneVal || !countryVal || !categoryVal) return;

  // Auto-prepend +91 if user doesn't write country code for domestic standard
  if (!phoneVal.startsWith('+') && phoneVal.length >= 10) {
    phoneVal = `+91 ${phoneVal}`;
  }

  const newContact = {
    id: Date.now().toString(),
    name: nameVal,
    phone: phoneVal,
    country: countryVal,
    category: categoryVal
  };

  contacts.unshift(newContact);
  saveContactsToStorage();
  renderDirectory();
  updateStats();

  // Close Modal
  shareModal.classList.remove('active');
  shareForm.reset();

  // Toast banner
  showToast(`Awesome! Thank you for sharing "${newContact.name}" with the family! ❤️`, 'success');

  // Push activity
  addActivityItem({
    user: 'You',
    action: `shared a helpful contact`,
    target: newContact.name,
    country: newContact.country,
    time: 'Just now'
  });
}

// Copy to clipboard helper
window.copyNumber = function(number) {
  navigator.clipboard.writeText(number).then(() => {
    showToast(`Got it! Phone number copied to clipboard! 📋✨`, 'info');
  }).catch(err => {
    console.error('Failed to copy: ', err);
  });
};

// Custom helper: deterministic hashing for colors
function hashCode(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return hash;
}

// Toast Alert System
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  const icon = type === 'success' 
    ? `<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`
    : `<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;

  toast.innerHTML = `
    ${icon}
    <div class="toast-message">${message}</div>
  `;

  toastContainer.appendChild(toast);
  
  // Slide in
  setTimeout(() => toast.classList.add('active'), 50);

  // Slide out and remove
  setTimeout(() => {
    toast.classList.remove('active');
    setTimeout(() => toast.remove(), 350);
  }, 4000);
}

// Populate Live Activity Feed
function populateActivityFeed() {
  const preFeed = [
    { user: 'Amit', action: 'searched for trusted helpers in', target: 'Mumbai, MH', country: 'MH', time: '1m ago' },
    { user: 'Neha', action: 'shared a helpful contact', target: 'Dr. Vikram Hegde', country: 'TN', time: '4m ago' },
    { user: 'Arjun', action: 'copied phone number for', target: 'Priya Sharma', country: 'DL', time: '9m ago' },
    { user: 'Suresh', action: 'shared a useful services card', target: 'Plumbing Contractor', country: 'GJ', time: '15m ago' },
    { user: 'Deepika', action: 'shared a contact', target: 'Deepika Rao', country: 'TG', time: '28m ago' }
  ];

  preFeed.forEach(item => addActivityItem(item, false));
}

function addActivityItem(item, prepend = true) {
  const itemEl = document.createElement('div');
  itemEl.className = 'activity-item';

  const stateData = STATE_MAP[item.country] || { name: 'India', flag: '🇮🇳' };

  itemEl.innerHTML = `
    <div>
      <span class="activity-user">${item.user}</span> ${item.action} 
      <strong>${item.target}</strong>
    </div>
    <div class="activity-meta">
      <span>Region: ${stateData.flag} ${stateData.name}</span>
      <span>${item.time}</span>
    </div>
  `;

  if (prepend && activityFeed.firstChild) {
    activityFeed.insertBefore(itemEl, activityFeed.firstChild);
    
    // Cap feed items to 15
    if (activityFeed.children.length > 15) {
      activityFeed.lastChild.remove();
    }
  } else {
    activityFeed.appendChild(itemEl);
  }
}

// Update app statistics
function updateStats() {
  statTotalContacts.textContent = contacts.length;
  
  const uniqueStates = new Set(contacts.map(c => c.country));
  statCountries.textContent = uniqueStates.size;
}

// Simulated Live Sync Network
function startGlobalSyncSimulation() {
  // 1. Small fluctuations in Peer Counts
  setInterval(() => {
    const randomShift = Math.floor(Math.random() * 12) - 6;
    const currentBase = 4890 + randomShift;
    syncText.textContent = `Connected with ${currentBase.toLocaleString()} helpful neighbors online`;
  }, 9000);

  // 2. Add dynamic shared contacts periodically to simulate real domestic usage
  setInterval(() => {
    // Pick random simulated person & target contact details
    const randomUser = SIMULATED_PEOPLE[Math.floor(Math.random() * SIMULATED_PEOPLE.length)];
    const randomContactBase = SIMULATED_CONTACTS[Math.floor(Math.random() * SIMULATED_CONTACTS.length)];
    
    // Construct fake unique contact details to avoid complete duplicates
    const simulatedName = randomContactBase.name;
    const randomPhoneShift = Math.floor(1000 + Math.random() * 9000);
    const simulatedPhone = randomContactBase.phone.replace(/(\d{4})$/, randomPhoneShift);
    
    const simulatedObject = {
      id: `sim-${Date.now()}`,
      name: simulatedName,
      phone: simulatedPhone,
      country: randomUser.country,
      category: randomContactBase.category
    };

    // Add to state and save
    contacts.unshift(simulatedObject);
    saveContactsToStorage();
    renderDirectory();
    updateStats();

    // Spawn Feed Event
    addActivityItem({
      user: randomUser.name,
      action: `kindly shared a contact`,
      target: simulatedObject.name,
      country: randomUser.country,
      time: 'Just now'
    });

    // Spawn toast notice
    const stateName = STATE_MAP[randomUser.country]?.name || 'India';
    showToast(`A new helpful contact was shared from ${STATE_MAP[randomUser.country]?.flag} ${stateName}! Thank you! 🧡`, 'info');

  }, 32000); // Trigger every 32 seconds
}

// Run app
window.onload = init;
