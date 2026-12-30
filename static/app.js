// Sai Pooja Constructions v6 — Complete Merged app.js
// Admin / Supervisor (Site-locked) / Client (Read-Only) + October 2026 Dates + Category-Wise Excel + Auto-Calc + Camera
const LANG_KEY = 'sai_pooja_lang';

const I18N = {
  te: {
    lblUsername: 'యూజర్ నేమ్ (Username)',
    lblPin: 'పిన్ / పాస్‌వర్డ్ (PIN / Password)',
    btnLogin: 'లాగిన్ అవ్వండి (Login)',
    loginHeading: 'లాగిన్ అవ్వండి (Login to Your Account)',
    forgotPin: 'పాస్‌వర్డ్ మర్చిపోయారా? (Forgot PIN?)',
    loginInvalid: 'యూజర్ నేమ్ లేదా పిన్ తప్పుగా ఉంది!',
    dayTotal: 'ఈ రోజు ఖర్చు',
    weekTotal: 'వారం ఖర్చు (7 రోజులు)',
    paidTotal: 'చెల్లించినది (Paid)',
    pendingTotal: 'బాకీ (Pending)',
    dayEntries: 'ఈ రోజు ఎంట్రీలు',
    workersTitle: 'వర్కర్లు (మేస్త్రీ / కూలీలు)',
    attendanceTitle: '📅 రోజువారీ హాజరు (Attendance)',
    addWorker: '+ వర్కర్',
    searchWorker: 'పేరు, పని లేదా అడ్రస్ వెతకండి...',
    all: 'అన్నీ',
    pendingOnly: 'బాకీ ఉన్నవారు',
    paidOnly: 'క్లియర్ (Paid)',
    sitesTitle: 'సైట్లు & అడ్రస్‌లు',
    addSite: '+ కొత్త సైట్',
    summaryTitle: 'మొత్తం లెక్కల సారాంశం',
    grandTotal: 'మొత్తం ఖర్చు',
    totalEntries: 'మొత్తం ఎంట్రీలు',
    categoryBreakdown: 'వర్గాల వారీగా ఖర్చు',
    siteBreakdown: 'సైట్ల వారీగా ఖర్చు',
    historyTitle: 'మొత్తం హిస్టరీ',
    print: 'ప్రింట్',
    searchHistory: 'ఐటమ్, వర్కర్, సైట్ వెతకండి...',
    allCategories: 'అన్ని వర్గాలు',
    catMaterials: 'మెటీరియల్స్',
    catLabor: 'కూలీల ఖర్చులు',
    catOther: 'ఇతర ఖర్చులు',
    allStatus: 'అన్నీ (Paid/Pending)',
    statusPaid: 'చెల్లించాము (Paid)',
    statusPending: 'బాకీ (Pending)',
    addEntry: 'ఖర్చు',
    navHome: 'హోమ్',
    navWorkers: 'వర్కర్లు',
    navSites: 'సైట్లు',
    navSummary: 'సారాంశం',
    navHistory: 'హిస్టరీ',
    navUsers: 'అడ్మిన్',
    excelSyncTitle: '📊 Live Sync & Excel Backup',
    excelSyncDesc: 'అన్ని ఫోన్లలో ఒకే డేటాబేస్ లైవ్‌గా సింక్ అవుతుంది. Excel (.xlsx) ఎక్స్‌పోర్ట్/ఇంపోర్ట్ చేసుకోవచ్చు.',
    btnExportFullExcel: '⬇ Download Full Excel (.xlsx)',
    btnImportExcel: '⬆ Import Excel to Live DB (.xlsx)',
    activityTitle: 'అప్‌డేట్ హిస్టరీ (Activity Log)',
    usersTitle: 'లాగిన్ అకౌంట్లు (Users)',
    addUser: '+ కొత్త యూజర్',
    addUserTitle: 'కొత్త లాగిన్ అకౌంట్',
    lblFullName: 'పూర్తి పేరు',
    lblRole: 'రోల్ (Role)',
    saveUser: 'యూజర్‌ను సేవ్ చేయండి',
    newEntryTitle: 'కొత్త ఖర్చు నమోదు',
    editEntryTitle: 'ఎంట్రీ మార్చండి',
    lblDate: 'తేదీ',
    lblSite: 'సైట్',
    lblItemNote: 'ఐటమ్ / వివరాలు',
    lblWorker: 'వర్కర్ (మేస్త్రీ / కూలీ)',
    lblAmount: 'మొత్తం (₹)',
    lblQty: 'పరిమాణం / రోజులు',
    lblStatus: 'చెల్లింపు స్టేటస్',
    statusPaidBtn: 'డబ్బులు ఇచ్చాము (Paid)',
    statusPendingBtn: 'బాకీ (Pending)',
    lblAddressNote: 'అడ్రస్ / గమనిక',
    saveEntry: 'సేవ్ చేయండి',
    addWorkerTitle: 'కొత్త వర్కర్ వివరాలు',
    lblWorkerName: 'పేరు (English)',
    lblWorkerNameTe: 'పేరు (తెలుగులో - Optional)',
    lblWorkerRole: 'పని రకం (English)',
    lblWorkerRoleTe: 'పని రకం (తెలుగులో - Optional)',
    lblPhone: 'ఫోన్ నంబర్',
    lblAddress: 'అడ్రస్ (English)',
    lblAddressTe: 'అడ్రస్ (తెలుగులో - Optional)',
    saveWorker: 'వర్కర్‌ను సేవ్ చేయండి',
    markAllPaid: 'అన్నీ Paid గా మార్చండి',
    addSiteTitle: 'కొత్త సైట్ వివరాలు',
    lblSiteName: 'సైట్ పేరు',
    lblOwnerName: 'ఓనర్ పేరు',
    lblBudget: 'బడ్జెట్ (₹) - ఐచ్ఛికం',
    saveSite: 'సైట్‌ను సేవ్ చేయండి',
    allSitesOption: 'అన్ని సైట్లు (All Sites)',
    noEntries: 'ఈ రోజు ఎంట్రీలు ఏమీ లేవు.',
    noWorkers: 'వర్కర్లు ఎవరూ లేరు.',
    noSites: 'సైట్లు ఏవీ లేవు.',
    edit: 'మార్చు',
    del: 'తొలగించు',
    noneWorker: '-- వర్కర్ లేరు / సాధారణ ఖర్చు --',
    viewLedger: 'లెడ్జర్ చూడండి',
    budgetLabel: 'బడ్జెట్'
  },
  en: {
    lblUsername: 'Username',
    lblPin: 'PIN / Password',
    btnLogin: 'Login',
    loginHeading: 'Login to Your Account',
    forgotPin: 'Forgot PIN?',
    loginInvalid: 'Invalid username or PIN!',
    dayTotal: "Today's Expense",
    weekTotal: 'Weekly Total (7 Days)',
    paidTotal: 'Paid',
    pendingTotal: 'Pending (Due)',
    dayEntries: "Day's Entries",
    workersTitle: 'Workers (Mason / Labor)',
    attendanceTitle: '📅 Daily Attendance',
    addWorker: '+ Worker',
    searchWorker: 'Search name, role or address...',
    all: 'All',
    pendingOnly: 'Due (Pending)',
    paidOnly: 'Cleared (Paid)',
    sitesTitle: 'Sites & Addresses',
    addSite: '+ New Site',
    summaryTitle: 'Overall Summary',
    grandTotal: 'Grand Total',
    totalEntries: 'Total Entries',
    categoryBreakdown: 'Expense by Category',
    siteBreakdown: 'Expense by Site',
    historyTitle: 'All History',
    print: 'Print',
    searchHistory: 'Search item, worker, site...',
    allCategories: 'All Categories',
    catMaterials: 'Materials',
    catLabor: 'Labor Charges',
    catOther: 'Other Expenses',
    allStatus: 'All (Paid/Pending)',
    statusPaid: 'Paid',
    statusPending: 'Pending',
    addEntry: 'Add',
    navHome: 'Home',
    navWorkers: 'Workers',
    navSites: 'Sites',
    navSummary: 'Summary',
    navHistory: 'History',
    navUsers: 'Admin',
    excelSyncTitle: '📊 Live Sync & Excel Backup',
    excelSyncDesc: 'All phones sync live via SQLite. Export or import Excel (.xlsx) anytime.',
    btnExportFullExcel: '⬇ Download Full Excel (.xlsx)',
    btnImportExcel: '⬆ Import Excel to Live DB (.xlsx)',
    activityTitle: 'Update History (Activity Log)',
    usersTitle: 'Login Accounts (Users)',
    addUser: '+ New User',
    addUserTitle: 'Add Login Account',
    lblFullName: 'Full Name',
    lblRole: 'Role',
    saveUser: 'Save User',
    newEntryTitle: 'Add Expense Entry',
    editEntryTitle: 'Edit Entry',
    lblDate: 'Date',
    lblSite: 'Site',
    lblItemNote: 'Item / Description',
    lblWorker: 'Worker (Mason / Labor)',
    lblAmount: 'Amount (₹)',
    lblQty: 'Qty / Days',
    lblStatus: 'Payment Status',
    statusPaidBtn: 'Paid',
    statusPendingBtn: 'Pending (Due)',
    lblAddressNote: 'Address / Note',
    saveEntry: 'Save Entry',
    addWorkerTitle: 'Add New Worker',
    lblWorkerName: 'Name (English)',
    lblWorkerNameTe: 'Name (Telugu - Optional)',
    lblWorkerRole: 'Role / Work Type (English)',
    lblWorkerRoleTe: 'Role (Telugu - Optional)',
    lblPhone: 'Phone Number',
    lblAddress: 'Address (English)',
    lblAddressTe: 'Address (Telugu - Optional)',
    saveWorker: 'Save Worker',
    markAllPaid: 'Mark All as Paid',
    addSiteTitle: 'Add New Site',
    lblSiteName: 'Site Name',
    lblOwnerName: 'Owner Name',
    lblBudget: 'Budget (₹) - Optional',
    saveSite: 'Save Site',
    allSitesOption: 'All Sites Overview',
    noEntries: 'No entries for this day.',
    noWorkers: 'No workers found.',
    noSites: 'No sites added yet.',
    edit: 'Edit',
    del: 'Delete',
    noneWorker: '-- No Worker / General Expense --',
    viewLedger: 'View Ledger',
    budgetLabel: 'Budget'
  }
};

const QUICK_ITEMS = {
  labor: [
    { key: 'mason', te: 'మేస్త్రీ కూలీ', en: 'Mason Kuli' },
    { key: 'helpers', te: 'కూలీల కూలీ', en: 'Helpers Kuli' },
    { key: 'centering', te: 'సెంట్రింగ్ & బార్ బెండింగ్', en: 'Centering & Steel Work' },
    { key: 'electrician', te: 'ఎలక్ట్రీషియన్ కూలీ', en: 'Electrician Kuli' },
    { key: 'plumber', te: 'ప్లంబర్ కూలీ', en: 'Plumber Kuli' }
  ],
  materials: [
    { key: 'cement', te: 'సిమెంట్ బస్తాలు', en: 'Cement Bags' },
    { key: 'bricks', te: 'ఇటుకలు / AAC బ్లాక్స్', en: 'Bricks / AAC Blocks' },
    { key: 'sand', te: 'ఇసుక', en: 'Sand' },
    { key: 'aggregates', te: 'కంకర (20mm/40mm)', en: 'Aggregates' },
    { key: 'steel', te: 'స్టీల్ (TMT రాడ్లు)', en: 'Steel (TMT Bars)' },
    { key: 'finishing', te: 'టైల్స్ / పెయింట్ / ప్లంబింగ్', en: 'Finishing Materials' }
  ],
  other: [
    { key: 'transport', te: 'రవాణా & అన్‌లోడింగ్', en: 'Transport & Unloading' },
    { key: 'water_power', te: 'నీరు & కరెంట్ బిల్లులు', en: 'Water & Current Bills' },
    { key: 'misc', te: 'ఇతర సైట్ ఖర్చులు', en: 'Misc Site Expense' }
  ]
};

let state = { sites: [], workers: [], entries: [], attendance: [], users: [], activity: [] };
let lang = localStorage.getItem(LANG_KEY) || 'te';
let currentUser = null;
let activeSiteId = 'all';
let selectedDate = todayISO();
let attendanceDate = todayISO();
let summaryMonth = '2026-10';
let adminAttDateFilter = '';
let adminAttMonthFilter = '';
let adminAttSiteFilter = 'all';
let activeCat = 'labor';
let homeViewMode = 'day';
let workerFilter = 'all';
let currentLedgerWorkerId = null;
let selectedUserWorkerType = 'none';
let currentModalWeekTotal = 0;

function todayISO() {
  return new Date().toISOString().split('T')[0];
}

function canEdit() {
  return currentUser && (currentUser.role === 'admin' || currentUser.role === 'supervisor');
}

function isAdmin() {
  return currentUser && currentUser.role === 'admin';
}

function canViewProfitLoss() {
  return currentUser && (currentUser.role === 'admin' || currentUser.role === 'supervisor');
}

function t(key) {
  return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
}

function formatINR(num) {
  return '₹' + Number(num || 0).toLocaleString('en-IN');
}

function escapeHTML(str) {
  return String(str || '').replace(/[&<>"']/g, function(m) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
  });
}

function getSiteName(id) {
  const s = state.sites.find(x => x.id === id);
  return s ? s.name : '-';
}

function getWorker(id) {
  return state.workers.find(x => x.id === id) || null;
}

function getWorkerName(w) {
  if (!w) return '';
  return lang === 'te' ? (w.name_te || w.name) : (w.name || w.name_te);
}

function getWorkerRole(w) {
  if (!w) return '';
  return lang === 'te' ? (w.role_te || w.role) : (w.role || w.role_te);
}

function getWorkerAddress(w) {
  if (!w) return '';
  return lang === 'te' ? (w.address_te || w.address) : (w.address || w.address_te);
}

function getEntryLabel(e) {
  if (!e) return '';
  if (lang !== 'te') return e.itemLabel;
  for (const cat of Object.keys(QUICK_ITEMS)) {
    const found = QUICK_ITEMS[cat].find(i => i.key === e.itemKey);
    if (found) return found.te;
  }
  return e.itemLabel;
}

function getAttendanceSiteId() {
  if (activeSiteId !== 'all') return activeSiteId;
  return state.sites[0] ? state.sites[0].id : 'site-1';
}

function filterBySite(entries) {
  return activeSiteId === 'all' ? entries : entries.filter(e => e.siteId === activeSiteId);
}

function syncUserWorkerTypeLabels() {
  const lbl = document.getElementById('lblUserWorkerType');
  if (lbl) {
    lbl.textContent = lang === 'te' ? 'వర్కర్ రకం (Worker Type Toggle)' : 'Worker Type Toggle';
  }
  const syncLbl = document.getElementById('lblSyncWorker');
  if (syncLbl) {
    syncLbl.textContent = lang === 'te'
      ? 'వర్కర్స్ లిస్ట్‌లో కూడా ఆటోమేటిక్‌గా యాడ్ చేయండి'
      : 'Also add to Workers list automatically';
  }
  document.querySelectorAll('#userWorkerTypeToggles .worker-type-btn').forEach(btn => {
    btn.textContent = lang === 'te' ? btn.dataset.te : btn.dataset.en;
  });
}

function clearEntryPhoto() {
  const input = document.getElementById('entryPhotoInput');
  const preview = document.getElementById('entryPhotoPreview');
  const hidden = document.getElementById('entryPhotoData');
  const clearBtn = document.getElementById('clearEntryPhotoBtn');
  if (input) input.value = '';
  if (preview) {
    preview.src = '';
    preview.style.display = 'none';
  }
  if (hidden) hidden.value = '';
  if (clearBtn) clearBtn.style.display = 'none';
}

async function api(url, opts = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    ...opts
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

async function refreshState() {
  if (!currentUser) return;
  state = await api('/api/state');
  if ((currentUser.role === 'client' || currentUser.role === 'supervisor') && currentUser.assigned_site_id) {
    activeSiteId = currentUser.assigned_site_id;
  }
  renderAll();
}

function applyLanguage() {
  document.documentElement.lang = lang;
  ['langTe', 'loginLangTe'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('active', lang === 'te');
  });
  ['langEn', 'loginLangEn'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('active', lang === 'en');
  });
  const lh = document.getElementById('loginHeading');
  if (lh) lh.textContent = t('loginHeading');
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
  });
  syncUserWorkerTypeLabels();
  if (currentUser) renderAll();
}

async function applyAuthUI() {
  const loginScreen = document.getElementById('loginScreen');
  const appShell = document.getElementById('appShell');
  if (!currentUser) {
    if (loginScreen) loginScreen.style.display = 'flex';
    if (appShell) appShell.style.display = 'none';
    document.body.className = '';
    return;
  }
  if (loginScreen) loginScreen.style.display = 'none';
  if (appShell) appShell.style.display = 'flex';
  document.body.className = `role-${currentUser.role}`;
  const uBadge = document.getElementById('currentUserBadge');
  if (uBadge) uBadge.textContent = `👤 ${currentUser.name} (@${currentUser.username})`;
  const rTag = document.getElementById('currentUserRoleTag');
  if (rTag) rTag.textContent = currentUser.role.toUpperCase();
  await refreshState();
}

function renderSiteSelect() {
  const sel = document.getElementById('siteSelect');
  if (!sel) return;
  const locked = (currentUser.role === 'client' || currentUser.role === 'supervisor') && currentUser.assigned_site_id;
  sel.innerHTML =
    (locked ? '' : `<option value="all">${t('allSitesOption')}</option>`) +
    state.sites.map(s => `<option value="${s.id}">${escapeHTML(s.name)}</option>`).join('');
  sel.value = activeSiteId;
  sel.disabled = Boolean(locked);

  const lbl = document.getElementById('activeSiteLabel');
  const banner = document.getElementById('siteAddressBanner');
  if (activeSiteId === 'all') {
    if (lbl) lbl.textContent = `${state.sites.length} ${lang === 'te' ? 'సైట్లు' : 'Sites'}`;
    if (banner) banner.textContent = lang === 'te'
      ? `మొత్తం ${state.sites.length} సైట్ల వివరాలు చూపిస్తున్నాము.`
      : `Showing combined overview for ${state.sites.length} sites.`;
  } else {
    const s = state.sites.find(x => x.id === activeSiteId);
    if (lbl) lbl.textContent = s ? s.address : '';
    if (banner) banner.textContent = s ? `📍 ${s.name} — ${s.address}${s.owner ? ` (${s.owner})` : ''}` : '';
  }
}

function entryCardHTML(e) {
  const w = getWorker(e.workerId);
  const workerDisplay = w ? getWorkerName(w) : e.workerId;
  const statusLabel = e.status === 'paid' ? t('statusPaid') : t('statusPending');
  const typeTag = e.entryType === 'collection' ? '💰 COLLECTION' : '💸 EXPENSE';
  const metaParts = [e.date, getSiteName(e.siteId)];
  if (workerDisplay) metaParts.push(`👷 ${workerDisplay}`);
  if (e.qty) metaParts.push(e.qty);
  if (e.notes) metaParts.push(e.notes);
  if (e.updatedBy) metaParts.push(`by @${e.updatedBy}`);
  const editable = canEdit();

  return `
    <div class="entry-card">
      <div class="entry-top">
        <div>
          <div class="entry-title">${typeTag} • ${escapeHTML(getEntryLabel(e))}</div>
          <div class="entry-meta">${escapeHTML(metaParts.join(' • '))}</div>
          ${e.photo ? `<img src="${e.photo}" alt="Bill photo" style="max-width:100%; max-height:140px; border-radius:8px; margin-top:8px; border:1px solid #e2e8f0;" />` : ''}
        </div>
        <div class="entry-amount">${formatINR(e.amount)}</div>
      </div>
      <div class="entry-actions">
        <button class="status-chip ${e.status}" ${editable ? `onclick="toggleEntryStatus('${e.id}')"` : 'disabled'}>
          ${statusLabel}
        </button>
        ${editable ? `
          <div class="mini-actions">
            <button class="mini-btn" onclick="openEditEntry('${e.id}')">${t('edit')}</button>
            <button class="mini-btn del" onclick="deleteEntry('${e.id}')">${t('del')}</button>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

// ---------- HOME TAB (Clickable Today / Weekly 7 Days View) ----------
window.setHomeViewMode = function(mode) {
  homeViewMode = mode;
  renderHome();
};

function renderHome() {
  const dp = document.getElementById('datePicker');
  if (dp) dp.value = selectedDate;
  const ddt = document.getElementById('dateDisplayText');
  if (ddt) ddt.textContent = selectedDate === todayISO()
    ? (lang === 'te' ? 'ఈ రోజు (Today)' : 'Today')
    : selectedDate;

  const scoped = filterBySite(state.entries);
  const dayAll = scoped.filter(e => e.date === selectedDate);
  const dayExp = dayAll.filter(e => e.entryType !== 'collection');

  const end = new Date(selectedDate + 'T00:00:00');
  const start = new Date(end);
  start.setDate(start.getDate() - 6);
  const startStr = start.toISOString().split('T')[0];
  const weekAll = scoped.filter(e => e.date >= startStr && e.date <= selectedDate);
  const weekExp = weekAll.filter(e => e.entryType !== 'collection');

  const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setTxt('dayTotalVal', formatINR(dayExp.reduce((a, b) => a + Number(b.amount), 0)));
  setTxt('weekTotalVal', formatINR(weekExp.reduce((a, b) => a + Number(b.amount), 0)));
  setTxt('dayPaidVal', formatINR(dayExp.filter(e => e.status === 'paid').reduce((a, b) => a + Number(b.amount), 0)));
  setTxt('dayPendingVal', formatINR(dayExp.filter(e => e.status === 'pending').reduce((a, b) => a + Number(b.amount), 0)));

  const listToShow = homeViewMode === 'week' ? weekAll : dayAll;
  const headingEl = document.getElementById('homeEntriesHeading');
  if (headingEl) {
    headingEl.textContent = homeViewMode === 'week'
      ? (lang === 'te' ? 'ఈ వారం ఎంట్రీలు (7 రోజులు)' : 'Weekly Entries (7 Days)')
      : t('dayEntries');
  }
  setTxt('dayEntryCount', listToShow.length);
  const listEl = document.getElementById('dayEntriesList');
  if (listEl) {
    listEl.innerHTML = listToShow.length
      ? listToShow.map(entryCardHTML).join('')
      : `<div class="empty-state">${t('noEntries')}</div>`;
  }
}

// ---------- WORKERS TAB (Auto Total Days Worked: P=1, H=0.5, A/Off=0) ----------
function renderWorkers() {
  const q = (document.getElementById('workerSearch')?.value || '').trim().toLowerCase();
  const editable = canEdit();
  const rows = state.workers.map(w => {
    const entries = filterBySite(state.entries).filter(e => e.workerId === w.id && e.entryType !== 'collection');
    const workerAtt = (state.attendance || []).filter(a =>
      a.workerId === w.id && (activeSiteId === 'all' || a.siteId === activeSiteId)
    );
    const totalDays = workerAtt.reduce((sum, a) => {
      if (a.status === 'present') return sum + 1;
      if (a.status === 'half') return sum + 0.5;
      return sum;
    }, 0);

    return {
      w,
      totalDays,
      paid: entries.filter(e => e.status === 'paid').reduce((a, b) => a + Number(b.amount), 0),
      pending: entries.filter(e => e.status === 'pending').reduce((a, b) => a + Number(b.amount), 0)
    };
  }).filter(({ w, pending }) => {
    const hay = `${w.name} ${w.name_te || ''} ${w.role} ${w.role_te || ''} ${w.address} ${w.address_te || ''} ${w.phone || ''}`.toLowerCase();
    const matchQ = hay.includes(q);
    const matchF = workerFilter === 'all' || (workerFilter === 'pending' ? pending > 0 : pending === 0);
    return matchQ && matchF;
  });

  const listEl = document.getElementById('workersList');
  if (!listEl) return;
  listEl.innerHTML = rows.length ? rows.map(({ w, totalDays, paid, pending }) => `
    <div class="item-card">
      <div class="entry-top">
        <div>
          <div class="entry-title">👷 ${escapeHTML(getWorkerName(w))}</div>
          <div class="entry-meta">${escapeHTML(getWorkerRole(w))} • 📍 ${escapeHTML(getWorkerAddress(w))}</div>
          ${w.phone ? `<div class="entry-meta"><a href="tel:${w.phone}" style="color:var(--primary);text-decoration:none;">📞 ${escapeHTML(w.phone)}</a></div>` : ''}
        </div>
        <div style="text-align:right;">
          <div class="entry-meta">${lang === 'te' ? 'బాకీ' : 'Due'}</div>
          <div class="entry-amount" style="color:${pending > 0 ? 'var(--danger)' : 'var(--success)'};">${formatINR(pending)}</div>
        </div>
      </div>
      <div class="entry-actions">
        <span class="entry-meta" style="margin:0;">
          📅 <b>${totalDays} ${lang === 'te' ? 'రోజులు' : 'Days'}</b> • Paid: <b>${formatINR(paid)}</b>
        </span>
        <div style="display:flex;gap:8px;align-items:center;">
          ${editable ? `<button class="mini-btn" onclick="openEditWorker('${w.id}')">${t('edit')}</button>` : ''}
          <button class="btn-sm primary" onclick="openWorkerLedger('${w.id}')">${t('viewLedger')}</button>
        </div>
      </div>
    </div>
  `).join('') : `<div class="empty-state">${t('noWorkers')}</div>`;
}

// ---------- DAILY ATTENDANCE ----------
function renderAttendance() {
  const sec = document.getElementById('attendanceSection');
  const listEl = document.getElementById('attendanceList');
  const dateEl = document.getElementById('attendanceDate');
  const siteEl = document.getElementById('attendanceSite');
  if (!canEdit()) {
    if (sec) sec.style.display = 'none';
    if (listEl) listEl.innerHTML = '';
    return;
  }
  if (sec) sec.style.display = 'block';
  if (!listEl || !dateEl || !siteEl) return;

  dateEl.value = attendanceDate;
  siteEl.innerHTML = state.sites.map(s => `<option value="${s.id}">${escapeHTML(s.name)}</option>`).join('');
  const currentAttSite = getAttendanceSiteId();
  siteEl.value = currentAttSite;

  const dayAtt = (state.attendance || []).filter(a => a.date === attendanceDate);
  const siteDayAtt = dayAtt.filter(a => a.siteId === currentAttSite);
  const pCount = siteDayAtt.filter(a => a.status === 'present').length;
  const hCount = siteDayAtt.filter(a => a.status === 'half').length;
  const aCount = siteDayAtt.filter(a => a.status === 'absent').length;
  const oCount = siteDayAtt.filter(a => a.status === 'off').length;
  const totalWage = siteDayAtt.reduce((sum, a) => sum + Number(a.wage || 0), 0);

  const badge = document.getElementById('attendanceSummaryBadge');
  if (badge) badge.textContent = `${pCount}P / ${hCount}H / ${aCount}A${oCount ? ` / ${oCount}O` : ''} • ₹${totalWage}`;

  listEl.innerHTML = state.workers.length ? state.workers.map(w => {
    const rec = dayAtt.find(a => a.workerId === w.id);
    const recSiteName = rec ? getSiteName(rec.siteId) : getSiteName(currentAttSite);
    const st = (rec && rec.siteId === currentAttSite) ? rec.status : '';
    const wage = rec ? rec.wage : '';
    const workType = getWorkerRole(w) || '';
    const movedNote = rec && rec.siteId !== currentAttSite
      ? ` • ⚠️ ${lang === 'te' ? 'వేరే సైట్‌లో ఉన్నారు:' : 'Other site:'} <b>${escapeHTML(recSiteName)}</b>`
      : ` • 📍 ${escapeHTML(recSiteName)}`;

    return `
      <div class="item-card" style="padding:10px 12px;">
        <div class="entry-top">
          <div>
            <div class="entry-title">👷 ${escapeHTML(getWorkerName(w))}</div>
            <div class="entry-meta">${workType ? `🛠️ ${escapeHTML(workType)}` : ''}${movedNote}</div>
          </div>
        </div>
        <div class="att-row">
          <button type="button" class="att-btn present ${st === 'present' ? 'active' : ''}" onclick="setWorkerAttendance('${w.id}', 'present')">P</button>
          <button type="button" class="att-btn half ${st === 'half' ? 'active' : ''}" onclick="setWorkerAttendance('${w.id}', 'half')">H</button>
          <button type="button" class="att-btn absent ${st === 'absent' ? 'active' : ''}" onclick="setWorkerAttendance('${w.id}', 'absent')">A</button>
          <button type="button" class="att-btn off ${st === 'off' ? 'active' : ''}" onclick="setWorkerAttendance('${w.id}', 'off')">Off</button>
          <input type="number" class="att-wage-input" id="attWage-${w.id}" placeholder="₹ Wage" value="${escapeHTML(wage)}" />
        </div>
      </div>
    `;
  }).join('') : `<div class="empty-state">${t('noWorkers')}</div>`;
}

// ---------- WORKERS ATTENDANCE -> AUTO CALCULATOR LIVE LINK ----------
function syncAutoCalculatorFromWorkers() {
  const mRateEl = document.getElementById('calcMestriRate');
  const kRateEl = document.getElementById('calcKuliRate');
  const mCountEl = document.getElementById('calcMestriCount');
  const kCountEl = document.getElementById('calcKuliCount');
  const daysEl = document.getElementById('calcDays');
  if (!mCountEl || !kCountEl || !daysEl) return;

  const attList = (state.attendance || []).filter(a =>
    (activeSiteId === 'all' || a.siteId === activeSiteId) &&
    (!summaryMonth || String(a.date || '').startsWith(summaryMonth))
  );

  let mestriDays = 0;
  let kuliDays = 0;
  attList.forEach(a => {
    const w = getWorker(a.workerId);
    const roleStr = w ? `${w.role || ''} ${w.role_te || ''}`.toLowerCase() : '';
    const isMestri = roleStr.includes('mason') || roleStr.includes('mestri') || roleStr.includes('మేస్త్రీ');
    const dayVal = a.status === 'present' ? 1 : (a.status === 'half' ? 0.5 : 0);
    if (isMestri) mestriDays += dayVal;
    else kuliDays += dayVal;
  });

  mCountEl.value = mestriDays;
  kCountEl.value = kuliDays;
  daysEl.value = 1;

  const mRate = Number(mRateEl?.value || 1000);
  const kRate = Number(kRateEl?.value || 600);
  const mTotal = mestriDays * mRate;
  const kTotal = kuliDays * kRate;

  const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = formatINR(val); };
  setTxt('calcMestriTotal', mTotal);
  setTxt('calcKuliTotal', kTotal);
  setTxt('calcGrandTotal', mTotal + kTotal);
}

function runAutoCalculator() {
  const mCount = Number(document.getElementById('calcMestriCount')?.value || 0);
  const mRate = Number(document.getElementById('calcMestriRate')?.value || 0);
  const kCount = Number(document.getElementById('calcKuliCount')?.value || 0);
  const kRate = Number(document.getElementById('calcKuliRate')?.value || 0);
  const days = Number(document.getElementById('calcDays')?.value || 0);

  const mTotal = mCount * mRate * days;
  const kTotal = kCount * kRate * days;
  const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = formatINR(val); };
  setTxt('calcMestriTotal', mTotal);
  setTxt('calcKuliTotal', kTotal);
  setTxt('calcGrandTotal', mTotal + kTotal);
}

// ---------- 1. MESTRI / KULI TABLE WITH EDITABLE DATE COLUMN (OCTOBER 2026 DEFAULT) ----------
function renderWorkerDaysSummary() {
  const card = document.getElementById('workerDaysSummaryCard');
  const tbody = document.getElementById('workerDaysSummaryBody');
  const tfoot = document.getElementById('workerDaysSummaryFoot');
  const monthInput = document.getElementById('summaryMonthPicker');
  if (!canEdit()) {
    if (card) card.style.display = 'none';
    return;
  }
  if (card) card.style.display = 'block';
  if (!tbody) return;
  if (monthInput) monthInput.value = summaryMonth;

  const attList = state.attendance || [];
  const entriesList = state.entries || [];
  const filteredAtt = attList.filter(a =>
    (activeSiteId === 'all' || a.siteId === activeSiteId) &&
    (!summaryMonth || String(a.date || '').startsWith(summaryMonth))
  );

  const groups = {};
  filteredAtt.forEach(a => {
    const key = activeSiteId === 'all' ? a.siteId : a.date;
    if (!groups[key]) {
      groups[key] = {
        type: 'attendance',
        entryId: null,
        label: activeSiteId === 'all' ? getSiteName(a.siteId) : a.date,
        siteId: a.siteId,
        date: a.date,
        mestri: 0,
        kuli: 0,
        amount: 0,
        status: 'paid'
      };
    }
    const w = getWorker(a.workerId);
    const roleStr = w ? `${w.role || ''} ${w.role_te || ''}`.toLowerCase() : '';
    const isMestri = roleStr.includes('mason') || roleStr.includes('mestri') || roleStr.includes('మేస్త్రీ');
    const dayVal = a.status === 'present' ? 1 : (a.status === 'half' ? 0.5 : 0);
    if (isMestri) groups[key].mestri += dayVal;
    else groups[key].kuli += dayVal;
    groups[key].amount += Number(a.wage || 0);
  });

  const laborEntries = entriesList.filter(e =>
    e.entryType !== 'collection' &&
    e.category === 'labor' &&
    (activeSiteId === 'all' || e.siteId === activeSiteId) &&
    (!summaryMonth || String(e.date || '').startsWith(summaryMonth))
  );

  laborEntries.forEach(e => {
    const w = getWorker(e.workerId);
    const workerLabel = w ? getWorkerName(w) : (e.workerId || e.itemLabel || e.date);
    const qtyStr = String(e.qty || '');
    let mCount = 0;
    let kCount = 0;
    if (qtyStr.includes('M') || qtyStr.includes('K')) {
      const mMatch = qtyStr.match(/([\d.]+)\s*M/i);
      const kMatch = qtyStr.match(/([\d.]+)\s*K/i);
      mCount = mMatch ? parseFloat(mMatch[1]) : 0;
      kCount = kMatch ? parseFloat(kMatch[1]) : 0;
    } else {
      const qtyNum = parseFloat(qtyStr || '1') || 1;
      const isMestri = `${e.itemKey || ''} ${e.itemLabel || ''} ${workerLabel}`.toLowerCase().match(/mason|mestri|మేస్త్రీ/);
      mCount = isMestri ? qtyNum : 0;
      kCount = isMestri ? 0 : qtyNum;
    }
    groups[`exp-${e.id}`] = {
      type: 'entry',
      entryId: e.id,
      label: workerLabel,
      siteId: e.siteId,
      date: e.date,
      mestri: mCount,
      kuli: kCount,
      amount: Number(e.amount || 0),
      status: e.status || 'paid'
    };
  });

  const rows = Object.values(groups);
  let totalMestri = 0, totalKuli = 0, totalAmount = 0;

  tbody.innerHTML = rows.length ? rows.map((r, idx) => {
    totalMestri += Number(r.mestri || 0);
    totalKuli += Number(r.kuli || 0);
    totalAmount += Number(r.amount || 0);
    const rowKey = r.type === 'entry' ? `entry-${r.entryId}` : `att-${idx}`;

    return `
      <tr>
        <td><b>${idx + 1}</b></td>
        <td>
          <input type="date" id="inDate-${rowKey}" value="${escapeHTML(r.date || '2026-10-01')}"
            style="width:120px; padding:4px; border:1px solid #cbd5e1; border-radius:6px; font-size:11.5px;" />
        </td>
        <td>
          <input type="number" id="inMestri-${rowKey}" value="${r.mestri}" min="0" step="0.5"
            oninput="autoCalcInlineRow('${rowKey}')"
            style="width:52px; padding:4px; border:1px solid #cbd5e1; border-radius:6px; text-align:center; font-weight:700;" />
          <br><small style="color:#64748b;">${escapeHTML(r.label)}</small>
        </td>
        <td>
          <input type="number" id="inKuli-${rowKey}" value="${r.kuli}" min="0" step="0.5"
            oninput="autoCalcInlineRow('${rowKey}')"
            style="width:52px; padding:4px; border:1px solid #cbd5e1; border-radius:6px; text-align:center; font-weight:700;" />
        </td>
        <td>
          <input type="number" id="inAmt-${rowKey}" value="${r.amount}" min="0" step="any"
            style="width:76px; padding:4px; border:1px solid #cbd5e1; border-radius:6px; text-align:center; font-weight:700;" />
        </td>
        <td>
          <select id="inStatus-${rowKey}" style="padding:4px; border:1px solid #cbd5e1; border-radius:6px; font-weight:700; font-size:11.5px; color:${r.status === 'pending' ? '#dc2626' : '#16a34a'};">
            <option value="paid" ${r.status !== 'pending' ? 'selected' : ''}>Paid</option>
            <option value="pending" ${r.status === 'pending' ? 'selected' : ''}>Unpaid</option>
          </select>
        </td>
        <td>
          <button type="button" class="mini-btn" style="background:#0f4c5c; color:#fff; padding:5px 8px;"
            onclick="saveInlineSummaryRow('${rowKey}', '${r.type}', '${escapeHTML(r.entryId || '')}', '${escapeHTML(r.siteId)}', '${escapeHTML(r.date)}')">
            💾
          </button>
        </td>
      </tr>
    `;
  }).join('') : `<tr><td colspan="7">ఈ నెలలో డేటా లేదు. కింద + Add తో యాడ్ చేయండి.</td></tr>`;

  const moneyReceived = entriesList
    .filter(e =>
      e.entryType === 'collection' &&
      (activeSiteId === 'all' || e.siteId === activeSiteId) &&
      (!summaryMonth || String(e.date || '').startsWith(summaryMonth))
    )
    .reduce((sum, e) => sum + Number(e.amount || 0), 0);

  if (tfoot) {
    tfoot.innerHTML = `
      <tr>
        <td colspan="2">Total</td>
        <td>${totalMestri}</td>
        <td>${totalKuli}</td>
        <td>${formatINR(totalAmount)}</td>
        <td colspan="2"></td>
      </tr>
      <tr>
        <td colspan="5" style="text-align:right; color:#16a34a; font-weight:700;">
          ${activeSiteId === 'all' ? 'All Sites Money Received:' : 'Site Money Received:'}
        </td>
        <td colspan="2" style="color:#16a34a; font-size:14px; font-weight:800;">${formatINR(moneyReceived)}</td>
      </tr>
    `;
  }
}

window.autoCalcInlineRow = function(rowKey) {
  const mCount = Number(document.getElementById(`inMestri-${rowKey}`)?.value || 0);
  const kCount = Number(document.getElementById(`inKuli-${rowKey}`)?.value || 0);
  const mRate = Number(document.getElementById('calcMestriRate')?.value || 1000);
  const kRate = Number(document.getElementById('calcKuliRate')?.value || 600);
  const amtInput = document.getElementById(`inAmt-${rowKey}`);
  if (amtInput) amtInput.value = (mCount * mRate) + (kCount * kRate);
};

window.saveInlineSummaryRow = async function(rowKey, type, entryId, siteId, dateStr) {
  if (!canEdit()) return;
  const newDate = document.getElementById(`inDate-${rowKey}`)?.value || dateStr;
  const newMestri = Number(document.getElementById(`inMestri-${rowKey}`)?.value || 0);
  const newKuli = Number(document.getElementById(`inKuli-${rowKey}`)?.value || 0);
  const newAmount = Number(document.getElementById(`inAmt-${rowKey}`)?.value || 0);
  const newStatus = document.getElementById(`inStatus-${rowKey}`)?.value || 'paid';

  if (type === 'entry' && entryId) {
    const qtyLabel = newMestri > 0 && newKuli > 0 ? `${newMestri}M + ${newKuli}K` : (newMestri > 0 ? `${newMestri}` : `${newKuli}`);
    await api(`/api/entries/${entryId}`, {
      method: 'PUT',
      body: JSON.stringify({ date: newDate, amount: newAmount, qty: qtyLabel, status: newStatus })
    });
  } else {
    const recs = (state.attendance || []).filter(a => a.siteId === siteId && a.date === dateStr && (a.status === 'present' || a.status === 'half'));
    if (!recs.length) {
      alert(lang === 'te' ? 'అప్‌డేట్ చేయడానికి హాజరు (P/H) ఎంట్రీలు లేవు.' : 'No Present/Half attendance entries found.');
      return;
    }
    const perWorker = Math.round((newAmount / recs.length) * 100) / 100;
    for (let i = 0; i < recs.length; i++) {
      const r = recs[i];
      await api('/api/attendance', {
        method: 'POST',
        body: JSON.stringify({
          id: r.id,
          date: newDate,
          siteId: r.siteId,
          workerId: r.workerId,
          status: r.status,
          wage: i === recs.length - 1 ? Math.round((newAmount - perWorker * (recs.length - 1)) * 100) / 100 : perWorker
        })
      });
    }
  }
  await refreshState();
};

window.autoCalcQuickLabor = function() {
  const mCount = Number(document.getElementById('quickLaborMestri')?.value || 0);
  const kCount = Number(document.getElementById('quickLaborKuli')?.value || 0);
  const amtEl = document.getElementById('quickLaborAmt');
  if (amtEl) {
    amtEl.value = (mCount * Number(document.getElementById('calcMestriRate')?.value || 1000)) +
                  (kCount * Number(document.getElementById('calcKuliRate')?.value || 600));
  }
};

window.addQuickLaborRow = async function() {
  if (!canEdit()) return;
  const entryDate = document.getElementById('quickLaborDate')?.value || `${summaryMonth}-01`;
  const label = document.getElementById('quickLaborName')?.value.trim() || (lang === 'te' ? 'మేస్త్రీ & కూలీ' : 'Mestri & Kuli');
  const mCount = Number(document.getElementById('quickLaborMestri')?.value || 0);
  const kCount = Number(document.getElementById('quickLaborKuli')?.value || 0);
  const amount = Number(document.getElementById('quickLaborAmt')?.value || 0);
  const status = document.getElementById('quickLaborStatus')?.value || 'paid';
  if (!amount && !mCount && !kCount) {
    alert(lang === 'te' ? 'దయచేసి Mestri / Kuli లేదా Amount నమోదు చేయండి.' : 'Please enter Mestri / Kuli or Amount.');
    return;
  }

  await api('/api/entries', {
    method: 'POST',
    body: JSON.stringify({
      date: entryDate,
      siteId: activeSiteId !== 'all' ? activeSiteId : (state.sites[0] ? state.sites[0].id : 'site-1'),
      category: 'labor',
      entryType: 'expense',
      itemKey: mCount > 0 ? 'mason' : 'helpers',
      itemLabel: label,
      workerId: label,
      amount,
      qty: mCount > 0 && kCount > 0 ? `${mCount}M + ${kCount}K` : (mCount > 0 ? `${mCount}` : `${kCount}`),
      status,
      notes: 'Added from Sites table'
    })
  });
  ['quickLaborName', 'quickLaborMestri', 'quickLaborKuli', 'quickLaborAmt'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  await refreshState();
};

// ---------- 2. MATERIALS TABLE WITH EDITABLE DATE COLUMN ----------
function renderMaterialsSummaryTable() {
  const card = document.getElementById('materialsSummaryCard');
  const tbody = document.getElementById('materialsSummaryBody');
  const tfoot = document.getElementById('materialsSummaryFoot');
  const countBadge = document.getElementById('materialsSummaryCount');
  if (!canEdit()) {
    if (card) card.style.display = 'none';
    return;
  }
  if (card) card.style.display = 'block';
  if (!tbody) return;

  const items = (state.entries || []).filter(e =>
    e.entryType !== 'collection' &&
    (e.category === 'materials' || e.category === 'other') &&
    (activeSiteId === 'all' || e.siteId === activeSiteId) &&
    (!summaryMonth || String(e.date || '').startsWith(summaryMonth))
  );

  if (countBadge) countBadge.textContent = items.length;
  let totalAmount = 0;

  tbody.innerHTML = items.length ? items.map((e, idx) => {
    totalAmount += Number(e.amount || 0);
    const idSafe = escapeHTML(e.id);
    return `
      <tr>
        <td><b>${idx + 1}</b></td>
        <td>
          <input type="date" id="matDate-${idSafe}" value="${escapeHTML(e.date || '2026-10-01')}"
            style="width:120px; padding:4px; border:1px solid #cbd5e1; border-radius:6px; font-size:11.5px;" />
        </td>
        <td>
          <input type="text" id="matItem-${idSafe}" value="${escapeHTML(e.itemLabel || getEntryLabel(e))}"
            style="width:100%; min-width:120px; padding:4px 6px; border:1px solid #cbd5e1; border-radius:6px; font-weight:600;" />
          <br><small style="color:#64748b;">${escapeHTML(getSiteName(e.siteId))}</small>
        </td>
        <td>
          <input type="text" id="matQty-${idSafe}" value="${escapeHTML(e.qty || '')}" placeholder="Qty"
            style="width:70px; padding:4px; border:1px solid #cbd5e1; border-radius:6px; text-align:center;" />
        </td>
        <td>
          <input type="number" id="matAmt-${idSafe}" value="${Number(e.amount || 0)}" min="0" step="any"
            style="width:82px; padding:4px; border:1px solid #cbd5e1; border-radius:6px; text-align:center; font-weight:700;" />
        </td>
        <td>
          <select id="matStatus-${idSafe}" style="padding:4px; border:1px solid #cbd5e1; border-radius:6px; font-weight:700; font-size:11.5px; color:${e.status === 'pending' ? '#dc2626' : '#16a34a'};">
            <option value="paid" ${e.status !== 'pending' ? 'selected' : ''}>Paid</option>
            <option value="pending" ${e.status === 'pending' ? 'selected' : ''}>Unpaid</option>
          </select>
        </td>
        <td>
          <button type="button" class="mini-btn" style="background:#0f4c5c; color:#fff; padding:5px 8px;"
            onclick="saveInlineMaterialRow('${idSafe}')">
            💾
          </button>
        </td>
      </tr>
    `;
  }).join('') : `<tr><td colspan="7">ఈ నెలలో మెటీరియల్ / ఇతర ఖర్చుల ఎంట్రీలు లేవు. కింద + Add తో యాడ్ చేయండి.</td></tr>`;

  if (tfoot) {
    tfoot.innerHTML = `
      <tr>
        <td colspan="4" style="text-align:right;">మొత్తం (Total Materials &amp; Other):</td>
        <td>${formatINR(totalAmount)}</td>
        <td colspan="2"></td>
      </tr>
    `;
  }
}

window.saveInlineMaterialRow = async function(entryId) {
  if (!canEdit()) return;
  const newDate = document.getElementById(`matDate-${entryId}`)?.value;
  const newLabel = document.getElementById(`matItem-${entryId}`)?.value.trim();
  const newQty = document.getElementById(`matQty-${entryId}`)?.value.trim() || '';
  const newAmount = Number(document.getElementById(`matAmt-${entryId}`)?.value || 0);
  const newStatus = document.getElementById(`matStatus-${entryId}`)?.value || 'paid';
  if (!newLabel) {
    alert(lang === 'te' ? 'ఐటమ్ పేరు ఖాళీగా ఉండకూడదు.' : 'Item name cannot be empty.');
    return;
  }

  await api(`/api/entries/${entryId}`, {
    method: 'PUT',
    body: JSON.stringify({
      ...(newDate ? { date: newDate } : {}),
      itemLabel: newLabel,
      qty: newQty,
      amount: newAmount,
      status: newStatus
    })
  });
  await refreshState();
};

window.addQuickMaterialRow = async function() {
  if (!canEdit()) return;
  const entryDate = document.getElementById('quickMatDate')?.value || `${summaryMonth}-01`;
  const itemLabel = document.getElementById('quickMatItem')?.value.trim();
  const qty = document.getElementById('quickMatQty')?.value.trim() || '';
  const amount = Number(document.getElementById('quickMatAmt')?.value || 0);
  const status = document.getElementById('quickMatStatus')?.value || 'paid';
  if (!itemLabel || !amount) {
    alert(lang === 'te' ? 'దయచేసి ఐటమ్ పేరు మరియు Amount నమోదు చేయండి.' : 'Please enter Item name and Amount.');
    return;
  }

  await api('/api/entries', {
    method: 'POST',
    body: JSON.stringify({
      date: entryDate,
      siteId: activeSiteId !== 'all' ? activeSiteId : (state.sites[0] ? state.sites[0].id : 'site-1'),
      category: 'materials',
      entryType: 'expense',
      itemKey: 'custom',
      itemLabel,
      workerId: '',
      amount,
      qty,
      status,
      notes: 'Added from Materials table'
    })
  });
  ['quickMatItem', 'quickMatQty', 'quickMatAmt'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  await refreshState();
};

function renderSites() {
  const el = document.getElementById('sitesList');
  if (!el) return;
  el.innerHTML = state.sites.length ? state.sites.map(s => {
    const spent = state.entries.filter(e => e.siteId === s.id && e.entryType !== 'collection').reduce((a, b) => a + Number(b.amount), 0);
    return `
      <div class="item-card">
        <div class="entry-top">
          <div>
            <div class="entry-title">📍 ${escapeHTML(s.name)}</div>
            <div class="entry-meta">${escapeHTML(s.address)}</div>
            ${s.owner ? `<div class="entry-meta">👤 ${escapeHTML(s.owner)}</div>` : ''}
          </div>
          <div class="entry-amount">${formatINR(spent)}</div>
        </div>
        <div class="entry-actions">
          <span class="entry-meta" style="margin:0;">${t('budgetLabel')}: ${s.budget ? formatINR(s.budget) : '-'}</span>
          <button class="mini-btn" onclick="selectSite('${s.id}')">${lang === 'te' ? 'ఈ సైట్ చూడండి' : 'Open Site'}</button>
        </div>
      </div>
    `;
  }).join('') : `<div class="empty-state">${t('noSites')}</div>`;
}

function renderProfitLoss() {
  const card = document.getElementById('profitLossCard');
  const box = document.getElementById('profitLossList');
  if (!card || !box) return;
  if (!canViewProfitLoss()) {
    card.style.display = 'none';
    box.innerHTML = '';
    return;
  }
  card.style.display = 'block';

  box.innerHTML = state.sites
    .filter(s => activeSiteId === 'all' || s.id === activeSiteId)
    .map(s => {
      const rows = state.entries.filter(e => e.siteId === s.id);
      const collected = rows.filter(e => e.entryType === 'collection').reduce((a, b) => a + Number(b.amount), 0);
      const billing = collected > 0 ? collected : Number(s.client_billing || s.budget || 0);
      const spent = rows.filter(e => e.entryType !== 'collection').reduce((a, b) => a + Number(b.amount), 0);
      const diff = billing - spent;

      return `
        <div class="item-card" style="padding:10px 12px;">
          <div class="entry-title">📍 ${escapeHTML(s.name)}</div>
          <div class="entry-meta">Billing / Collection: ${formatINR(billing)} • Expense: ${formatINR(spent)}</div>
          <div class="entry-meta" style="color:${diff >= 0 ? 'var(--success)' : 'var(--danger)'}; font-weight:700;">
            ${diff >= 0 ? `Profit: ${formatINR(diff)}` : `Loss: ${formatINR(Math.abs(diff))}`}
          </div>
        </div>
      `;
    }).join('');
}

function renderSummary() {
  const scoped = filterBySite(state.entries).filter(e => e.entryType !== 'collection');
  const total = scoped.reduce((a, b) => a + Number(b.amount), 0);
  const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setTxt('sumGrandTotal', formatINR(total));
  setTxt('sumEntryCount', scoped.length);
  setTxt('sumPaidTotal', formatINR(scoped.filter(e => e.status === 'paid').reduce((a, b) => a + Number(b.amount), 0)));
  setTxt('sumPendingTotal', formatINR(scoped.filter(e => e.status === 'pending').reduce((a, b) => a + Number(b.amount), 0)));

  renderProfitLoss();

  const cats = [
    { key: 'materials', label: t('catMaterials'), color: '#0f4c5c' },
    { key: 'labor', label: t('catLabor'), color: '#e36414' },
    { key: 'other', label: t('catOther'), color: '#64748b' }
  ];
  const cb = document.getElementById('categoryBars');
  if (cb) {
    cb.innerHTML = cats.map(c => {
      const val = scoped.filter(e => e.category === c.key).reduce((a, b) => a + Number(b.amount), 0);
      const pct = total > 0 ? Math.round((val / total) * 100) : 0;
      return `
        <div class="bar-row">
          <div class="bar-label"><span>${c.label}</span><span>${formatINR(val)} (${pct}%)</span></div>
          <div class="bar-track"><div class="bar-fill" style="width:${pct}%; background:${c.color};"></div></div>
        </div>
      `;
    }).join('');
  }

  const allTotal = state.entries.filter(e => e.entryType !== 'collection').reduce((a, b) => a + Number(b.amount), 0);
  const sb = document.getElementById('siteBars');
  if (sb) {
    sb.innerHTML = state.sites.map(s => {
      const val = state.entries.filter(e => e.siteId === s.id && e.entryType !== 'collection').reduce((a, b) => a + Number(b.amount), 0);
      const pct = allTotal > 0 ? Math.round((val / allTotal) * 100) : 0;
      return `
        <div class="bar-row">
          <div class="bar-label"><span>${escapeHTML(s.name)}</span><span>${formatINR(val)} (${pct}%)</span></div>
          <div class="bar-track"><div class="bar-fill" style="width:${pct}%;"></div></div>
        </div>
      `;
    }).join('');
  }
}

function renderHistory() {
  const q = (document.getElementById('historySearch')?.value || '').trim().toLowerCase();
  const cat = document.getElementById('historyCategoryFilter')?.value || 'all';
  const st = document.getElementById('historyStatusFilter')?.value || 'all';
  const items = filterBySite(state.entries)
    .filter(e => (cat === 'all' || e.category === cat) && (st === 'all' || e.status === st))
    .filter(e => {
      const w = getWorker(e.workerId);
      const hay = `${e.itemLabel} ${getEntryLabel(e)} ${e.notes || ''} ${getSiteName(e.siteId)} ${e.workerId || ''} ${w ? `${w.name} ${w.name_te || ''}` : ''}`.toLowerCase();
      return !q || hay.includes(q);
    });
  const hl = document.getElementById('historyList');
  if (hl) {
    hl.innerHTML = items.length ? items.map(entryCardHTML).join('') : `<div class="empty-state">${t('noEntries')}</div>`;
  }
}

function renderUsersAndActivity() {
  if (!isAdmin()) return;

  const siteFilterEl = document.getElementById('adminAttSiteFilter');
  if (siteFilterEl) {
    siteFilterEl.innerHTML = `<option value="all">${t('allSitesOption')}</option>` +
      state.sites.map(s => `<option value="${s.id}">${escapeHTML(s.name)}</option>`).join('');
    siteFilterEl.value = adminAttSiteFilter;
  }
  const dateFilterEl = document.getElementById('adminAttDateFilter');
  if (dateFilterEl) dateFilterEl.value = adminAttDateFilter;
  const monthFilterEl = document.getElementById('adminAttMonthFilter');
  if (monthFilterEl) monthFilterEl.value = adminAttMonthFilter;

  const filteredAtt = (state.attendance || []).filter(a => {
    const matchDate = !adminAttDateFilter || a.date === adminAttDateFilter;
    const matchMonth = !adminAttMonthFilter || String(a.date || '').startsWith(adminAttMonthFilter);
    const matchSite = adminAttSiteFilter === 'all' || a.siteId === adminAttSiteFilter;
    return matchDate && matchMonth && matchSite;
  });

  const ac = document.getElementById('adminAttCount');
  if (ac) ac.textContent = filteredAtt.length;
  const al = document.getElementById('adminAttendanceList');
  if (al) {
    al.innerHTML = filteredAtt.length
      ? filteredAtt.slice(0, 40).map(a => {
          const w = getWorker(a.workerId);
          const wName = w ? getWorkerName(w) : a.workerId;
          const wRole = w ? getWorkerRole(w) : '';
          return `
            <div class="item-card" style="padding:10px 12px;">
              <div class="entry-top">
                <div>
                  <div class="entry-title">👷 ${escapeHTML(wName)} • <span style="color:var(--primary);">${escapeHTML(String(a.status || '').toUpperCase())}</span></div>
                  <div class="entry-meta">
                    📍 <b>${escapeHTML(getSiteName(a.siteId))}</b>
                    <button type="button" class="mini-btn" style="margin-left:6px;" onclick="openEditAttendance('${escapeHTML(a.id)}')">${t('edit')}</button>
                    ${wRole ? ` • 🛠️ ${escapeHTML(wRole)}` : ''} • ${escapeHTML(a.date)} • ₹${Number(a.wage || 0).toLocaleString('en-IN')}
                  </div>
                </div>
              </div>
            </div>
          `;
        }).join('')
      : `<div class="empty-state">${lang === 'te' ? 'అటెండెన్స్ ఎంట్రీలు లేవు.' : 'No attendance records found.'}</div>`;
  }

  const logEl = document.getElementById('activityLogList');
  if (logEl) {
    logEl.innerHTML = (state.activity || []).length
      ? state.activity.map(a => {
          const isEntryAction = String(a.action || '').includes('ENTRY');
          return `
            <div class="item-card" style="padding:10px 12px;">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                <div>
                  <div class="entry-title" style="font-size:12.5px;">@${escapeHTML(a.username)} • <span style="color:var(--accent);">${escapeHTML(a.action)}</span></div>
                  <div class="entry-meta">${escapeHTML(a.details)}</div>
                  <div class="entry-meta" style="font-size:10.5px;">🕒 ${escapeHTML(a.timestamp)}</div>
                </div>
                ${isEntryAction ? `<button type="button" class="mini-btn" onclick="switchTab('history')">${t('edit')}</button>` : ''}
              </div>
            </div>
          `;
        }).join('')
      : `<div class="empty-state">No activity yet.</div>`;
  }

  const uEl = document.getElementById('usersList');
  if (uEl) {
    uEl.innerHTML = state.users.map(u => `
      <div class="item-card">
        <div class="entry-top">
          <div>
            <div class="entry-title">👤 ${escapeHTML(u.name)}</div>
            <div class="entry-meta">
              Username: <b>${escapeHTML(u.username)}</b> • PIN: <b>${escapeHTML(u.pin)}</b> • Site: <b>${escapeHTML(u.assigned_site_id || 'ALL')}</b>
            </div>
          </div>
          <span class="role-tag">${u.role.toUpperCase()}</span>
        </div>
        ${u.id !== currentUser.id ? `
          <div class="entry-actions">
            <span class="entry-meta" style="margin:0;">ID: ${u.id}</span>
            <button class="mini-btn del" onclick="deleteUser('${u.id}')">${t('del')}</button>
          </div>
        ` : ''}
      </div>
    `).join('');
  }
}

function renderAll() {
  renderSiteSelect();
  renderHome();
  renderWorkers();
  renderAttendance();
  renderWorkerDaysSummary();
  renderMaterialsSummaryTable();
  syncAutoCalculatorFromWorkers();
  renderSites();
  renderSummary();
  renderHistory();
  renderUsersAndActivity();
}

// ---------- WEEKLY LABOR SUMMARY (CURRENT WORKER AMOUNT ONLY — NO DEFAULT 4400) ----------
function updateModalWeeklyLaborSummary() {
  const box = document.getElementById('modalWeeklyLaborBox');
  if (!box) return;
  if (activeCat !== 'labor') {
    box.style.display = 'none';
    return;
  }
  box.style.display = 'block';

  const currentAmt = Number(document.getElementById('entryAmount')?.value || 0);
  const currentStatus = document.getElementById('entryStatus')?.value || 'paid';

  currentModalWeekTotal = currentAmt;
  const totalEl = document.getElementById('modalLaborWeekTotal');
  if (totalEl) totalEl.textContent = formatINR(currentModalWeekTotal);
  const paidInput = document.getElementById('modalLaborWeekPaidInput');
  if (paidInput) paidInput.value = currentStatus === 'paid' ? currentAmt : 0;
  const dueInput = document.getElementById('modalLaborWeekDueInput');
  if (dueInput) dueInput.value = currentStatus === 'pending' ? currentAmt : 0;
}

function autoCalcModalLaborAmount() {
  if (activeCat !== 'labor') return;
  const days = parseFloat(String(document.getElementById('entryQty')?.value || '').trim());
  if (!days || days <= 0) {
    updateModalWeeklyLaborSummary();
    return;
  }
  const itemKey = String(document.getElementById('entryItemKey')?.value || '').toLowerCase();
  const itemLabel = String(document.getElementById('entryItemLabel')?.value || '').toLowerCase();
  const mRate = Number(document.getElementById('calcMestriRate')?.value || 1000);
  const kRate = Number(document.getElementById('calcKuliRate')?.value || 600);
  const mCount = Number(document.getElementById('calcMestriCount')?.value || 0);
  const kCount = Number(document.getElementById('calcKuliCount')?.value || 0);

  let calculated = 0;
  if (itemKey === 'mason' || itemLabel.includes('mason') || itemLabel.includes('mestri') || itemLabel.includes('మేస్త్రీ')) {
    calculated = (mCount > 0 ? mCount : 1) * mRate * days;
  } else if (itemKey === 'helpers' || itemLabel.includes('helper') || itemLabel.includes('kuli') || itemLabel.includes('కూలీ')) {
    calculated = (kCount > 0 ? kCount : 1) * kRate * days;
  } else if (mCount > 0 || kCount > 0) {
    calculated = ((mCount * mRate) + (kCount * kRate)) * days;
  }

  const amtEl = document.getElementById('entryAmount');
  if (amtEl && calculated > 0) amtEl.value = calculated;
  updateModalWeeklyLaborSummary();
}

function renderItemChips() {
  const box = document.getElementById('itemChips');
  if (!box) return;
  box.innerHTML = (QUICK_ITEMS[activeCat] || [])
    .map(item => `<button type="button" class="item-chip" data-key="${item.key}" data-label="${item[lang]}">${item[lang]}</button>`)
    .join('');
  box.querySelectorAll('.item-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      box.querySelectorAll('.item-chip').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('entryItemKey').value = btn.dataset.key;
      document.getElementById('entryItemLabel').value = btn.dataset.label;
      autoCalcModalLaborAmount();
    });
  });
}

function populateEntryDropdowns() {
  const es = document.getElementById('entrySite');
  if (es) es.innerHTML = state.sites.map(s => `<option value="${s.id}">${escapeHTML(s.name)}</option>`).join('');

  const ew = document.getElementById('entryWorker');
  if (ew && ew.tagName === 'SELECT') {
    ew.innerHTML =
      `<option value="">${t('noneWorker')}</option>` +
      state.workers.map(w => `<option value="${w.id}">${escapeHTML(getWorkerName(w))} (${escapeHTML(getWorkerRole(w))})</option>`).join('');
  }

  const dl = document.getElementById('workerSuggestions');
  if (dl) {
    dl.innerHTML = state.workers
      .map(w => `<option value="${escapeHTML(getWorkerName(w))} (${escapeHTML(getWorkerRole(w))})"></option>`)
      .join('');
  }
}

function openModal(id) {
  document.getElementById(id)?.classList.add('open');
}

function closeModal(id) {
  document.getElementById(id)?.classList.remove('open');
}

function switchTab(tabName) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === `tab-${tabName}`));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabName));
  if (tabName === 'workers') renderAttendance();
  if (tabName === 'sites') {
    renderWorkerDaysSummary();
    renderMaterialsSummaryTable();
    syncAutoCalculatorFromWorkers();
  }
}

// GLOBAL WINDOW HANDLERS
window.setWorkerAttendance = async function(workerId, status) {
  if (!canEdit()) return;
  const wageInput = document.getElementById(`attWage-${workerId}`);
  const wage = status === 'off' ? 0 : (wageInput ? Number(wageInput.value || 0) : 0);
  await api('/api/attendance', {
    method: 'POST',
    body: JSON.stringify({
      date: attendanceDate,
      siteId: getAttendanceSiteId(),
      workerId,
      status,
      wage
    })
  });
  await refreshState();
};

window.openEditAttendance = function(attId) {
  if (!canEdit()) return;
  const rec = (state.attendance || []).find(a => a.id === attId);
  if (!rec) return;
  document.getElementById('attEditSite').innerHTML = state.sites.map(s => `<option value="${s.id}">${escapeHTML(s.name)}</option>`).join('');
  document.getElementById('attEditId').value = rec.id;
  document.getElementById('attEditWorkerId').value = rec.workerId;
  document.getElementById('attEditDate').value = rec.date;
  document.getElementById('attEditSite').value = rec.siteId;
  document.getElementById('attEditStatus').value = rec.status;
  document.getElementById('attEditWage').value = rec.wage ?? 0;
  openModal('attendanceEditModal');
};

window.toggleEntryStatus = async function(id) {
  if (!canEdit()) return;
  const e = state.entries.find(x => x.id === id);
  if (!e) return;
  await api(`/api/entries/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ status: e.status === 'paid' ? 'pending' : 'paid' })
  });
  await refreshState();
};

window.deleteEntry = async function(id) {
  if (!canEdit() || !confirm(lang === 'te' ? 'ఈ ఎంట్రీని తొలగించాలా?' : 'Delete this entry?')) return;
  await api(`/api/entries/${id}`, { method: 'DELETE' });
  await refreshState();
};

window.deleteUser = async function(id) {
  if (!isAdmin() || !confirm(lang === 'te' ? 'ఈ యూజర్‌ను తొలగించాలా?' : 'Delete this user?')) return;
  await api(`/api/users/${id}`, { method: 'DELETE' });
  await refreshState();
};

window.openEditEntry = function(id) {
  if (!canEdit()) return;
  const e = state.entries.find(x => x.id === id);
  if (!e) return;
  populateEntryDropdowns();
  document.getElementById('entryModalTitle').textContent = t('editEntryTitle');
  document.getElementById('entryId').value = e.id;
  document.getElementById('entryDate').value = e.date;
  document.getElementById('entrySite').value = e.siteId;
  document.getElementById('entryType').value = e.entryType || 'expense';
  activeCat = e.category;
  document.querySelectorAll('#entryCatTabs .cat-tab').forEach(b => b.classList.toggle('active', b.dataset.cat === activeCat));
  renderItemChips();
  document.getElementById('entryItemKey').value = e.itemKey || 'custom';
  document.getElementById('entryItemLabel').value = e.itemLabel;
  document.getElementById('entryWorker').value = e.workerId || '';
  document.getElementById('entryAmount').value = e.amount;
  document.getElementById('entryQty').value = e.qty || '';
  document.getElementById('entryStatus').value = e.status;
  document.querySelectorAll('.status-btn').forEach(b => b.classList.toggle('active', b.dataset.status === e.status));
  document.getElementById('entryNotes').value = e.notes || '';
  clearEntryPhoto();
  if (e.photo) {
    const preview = document.getElementById('entryPhotoPreview');
    const hidden = document.getElementById('entryPhotoData');
    const clearBtn = document.getElementById('clearEntryPhotoBtn');
    if (preview) { preview.src = e.photo; preview.style.display = 'block'; }
    if (hidden) hidden.value = e.photo;
    if (clearBtn) clearBtn.style.display = 'inline-block';
  }
  updateModalWeeklyLaborSummary();
  openModal('entryModal');
};

window.openEditWorker = function(id) {
  if (!canEdit()) return;
  const w = getWorker(id);
  if (!w) return;
  document.getElementById('workerModalTitle').textContent = lang === 'te' ? 'వర్కర్ వివరాలు మార్చండి' : 'Edit Worker Details';
  document.getElementById('workerId').value = w.id;
  document.getElementById('workerName').value = w.name || '';
  document.getElementById('workerNameTe').value = w.name_te || '';
  document.getElementById('workerRole').value = w.role || '';
  document.getElementById('workerRoleTe').value = w.role_te || '';
  document.getElementById('workerPhone').value = w.phone || '';
  document.getElementById('workerAddress').value = w.address || '';
  document.getElementById('workerAddressTe').value = w.address_te || '';
  openModal('workerModal');
};

window.selectSite = function(siteId) {
  activeSiteId = siteId;
  switchTab('home');
  renderAll();
};

window.openWorkerLedger = function(workerId) {
  const w = getWorker(workerId);
  if (!w) return;
  currentLedgerWorkerId = workerId;
  const entries = state.entries.filter(e => e.workerId === workerId && e.entryType !== 'collection').sort((a, b) => b.date.localeCompare(a.date));
  document.getElementById('ledgerWorkerName').textContent = getWorkerName(w);
  document.getElementById('ledgerWorkerMeta').textContent = `${getWorkerRole(w)} • 📍 ${getWorkerAddress(w)}${w.phone ? ` • 📞 ${w.phone}` : ''}`;
  document.getElementById('ledgerStats').innerHTML = `
    <div class="kpi-card success"><span class="kpi-label">Paid</span><strong class="kpi-value">${formatINR(entries.filter(e => e.status === 'paid').reduce((a, b) => a + Number(b.amount), 0))}</strong></div>
    <div class="kpi-card danger"><span class="kpi-label">${lang === 'te' ? 'బాకీ' : 'Due'}</span><strong class="kpi-value">${formatINR(entries.filter(e => e.status === 'pending').reduce((a, b) => a + Number(b.amount), 0))}</strong></div>
  `;
  document.getElementById('ledgerEntriesList').innerHTML = entries.length ? entries.map(entryCardHTML).join('') : `<div class="empty-state">${t('noEntries')}</div>`;
  openModal('workerLedgerModal');
};

// ---------- EXCEL EXPORT: ONE SHEET WITH SEPARATE CATEGORY COLUMNS (DIARY FORMAT) ----------
function exportToExcel() {
  if (typeof XLSX === 'undefined') {
    alert('Excel library not loaded.');
    return;
  }
  const wb = XLSX.utils.book_new();

  const getColKey = (e) => {
    const txt = `${e.itemKey || ''} ${e.itemLabel || ''} ${e.notes || ''}`.toLowerCase();
    if (txt.includes('rod') || txt.includes('bending') || txt.includes('binding') || txt.includes('steel') || txt.includes('స్టీల్')) return 'Rod_Bending';
    if (txt.includes('cement') || txt.includes('cimment') || txt.includes('సిమెంట్') || txt.includes('brick') || txt.includes('ఇటుక') || txt.includes('రాయి')) return 'Cement_Rayi';
    if (txt.includes('kankara') || txt.includes('కంకర') || txt.includes('metal') || txt.includes('aggregate')) return 'Kankara_Metal';
    if (txt.includes('cent') || txt.includes('సెంట్రింగ్') || txt.includes('piller') || txt.includes('pillar') || txt.includes('tape')) return 'Centering';
    if (txt.includes('sand') || txt.includes('esuka') || txt.includes('ఇసుక')) return 'Sand_Esuka';
    if (txt.includes('paint') || txt.includes('పెయింట్') || txt.includes('oil')) return 'Paint_Oil';
    if (txt.includes('darwaza') || txt.includes('దర్వాజా') || txt.includes('wood') || txt.includes('కలప') || txt.includes('clamp') || txt.includes('fevicol') || txt.includes('fevical')) return 'Darwaza_Wood';
    if (txt.includes('miller') || txt.includes('mixer') || txt.includes('lift') || txt.includes('motor')) return 'Mixer_Lift_Motor';
    if (e.category === 'labor' || txt.includes('mestri') || txt.includes('మేస్త్రీ') || txt.includes('kuli') || txt.includes('కూలీ') || txt.includes('ముఠా') || txt.includes('mutha') || txt.includes('slab')) return 'Mestri_Kuli';
    return 'Other_Expenses';
  };

  const totals = {
    Mestri_Kuli: 0,
    Rod_Bending: 0,
    Cement_Rayi: 0,
    Kankara_Metal: 0,
    Centering: 0,
    Sand_Esuka: 0,
    Paint_Oil: 0,
    Darwaza_Wood: 0,
    Mixer_Lift_Motor: 0,
    Other_Expenses: 0,
    Row_Total: 0
  };

  const rows = state.entries
    .filter(e => e.entryType !== 'collection')
    .map(e => {
      const amt = Number(e.amount || 0);
      const col = getColKey(e);
      totals[col] += amt;
      totals.Row_Total += amt;

      const row = {
        Date: e.date,
        Site: getSiteName(e.siteId),
        Item_Description: e.itemLabel,
        Qty_Details: e.qty || '',
        Mestri_Kuli: 0,
        Rod_Bending: 0,
        Cement_Rayi: 0,
        Kankara_Metal: 0,
        Centering: 0,
        Sand_Esuka: 0,
        Paint_Oil: 0,
        Darwaza_Wood: 0,
        Mixer_Lift_Motor: 0,
        Other_Expenses: 0,
        Total_Amount: amt,
        Status: e.status === 'paid' ? 'Paid' : 'Unpaid'
      };
      row[col] = amt;
      return row;
    });

  rows.push({
    Date: 'TOTAL',
    Site: '',
    Item_Description: 'Grand Total (మొత్తం)',
    Qty_Details: '',
    Mestri_Kuli: totals.Mestri_Kuli,
    Rod_Bending: totals.Rod_Bending,
    Cement_Rayi: totals.Cement_Rayi,
    Kankara_Metal: totals.Kankara_Metal,
    Centering: totals.Centering,
    Sand_Esuka: totals.Sand_Esuka,
    Paint_Oil: totals.Paint_Oil,
    Darwaza_Wood: totals.Darwaza_Wood,
    Mixer_Lift_Motor: totals.Mixer_Lift_Motor,
    Other_Expenses: totals.Other_Expenses,
    Total_Amount: totals.Row_Total,
    Status: ''
  });

  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows), 'Category_Wise_Sheet');

  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet((state.attendance || []).map(a => {
    const w = getWorker(a.workerId);
    return {
      ID: a.id,
      Date: a.date,
      Site: getSiteName(a.siteId),
      Worker: w ? w.name : a.workerId,
      Work_Role: w ? (w.role_te || w.role) : '',
      Status: a.status,
      Wage_INR: Number(a.wage || 0)
    };
  })), 'Attendance');

  XLSX.writeFile(wb, `Sai_Pooja_Category_Report_${todayISO()}.xlsx`);
}

function exportCredentialsExcel() {
  if (!isAdmin() || typeof XLSX === 'undefined') return;
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(state.users.map(u => ({
    Name: u.name,
    Username: u.username,
    PIN: u.pin,
    Role: u.role,
    Assigned_Site: getSiteName(u.assigned_site_id)
  }))), 'Users_Credentials');
  XLSX.writeFile(wb, `Sai_Pooja_Credentials_${todayISO()}.xlsx`);
}

function importFromExcel(file) {
  if (!file || typeof XLSX === 'undefined') return;
  const reader = new FileReader();
  reader.onload = async function(evt) {
    try {
      const wb = XLSX.read(new Uint8Array(evt.target.result), { type: 'array' });
      const payload = { sites: [], workers: [], entries: [] };
      if (wb.Sheets['Sites']) {
        payload.sites = XLSX.utils.sheet_to_json(wb.Sheets['Sites']).map((r, i) => ({
          id: String(r.ID || 'site-' + (i + 1)),
          name: String(r.SiteName || r.Name || 'Site ' + (i + 1)),
          owner: String(r.Owner || ''),
          address: String(r.Address || ''),
          budget: Number(r.Budget_INR || 0),
          client_billing: Number(r.Billing_INR || r.Budget_INR || 0)
        }));
      }
      if (wb.Sheets['Workers']) {
        payload.workers = XLSX.utils.sheet_to_json(wb.Sheets['Workers']).map((r, i) => ({
          id: String(r.ID || 'w-' + (i + 1)),
          name: String(r.Name || 'Worker ' + (i + 1)),
          name_te: String(r.Name_TE || r.Name || ''),
          role: String(r.Role || ''),
          role_te: String(r.Role_TE || r.Role || ''),
          phone: String(r.Phone || ''),
          address: String(r.Address || ''),
          address_te: String(r.Address_TE || r.Address || '')
        }));
      }
      if (wb.Sheets['Entries']) {
        payload.entries = XLSX.utils.sheet_to_json(wb.Sheets['Entries']).map((r, i) => ({
          id: String(r.ID || 'e-' + (i + 1)),
          date: String(r.Date || todayISO()),
          siteId: String(r.SiteID || 'site-1'),
          category: String(r.Category || 'other').toLowerCase(),
          entryType: String(r.Type || 'expense').toLowerCase(),
          itemKey: String(r.ItemKey || 'custom'),
          itemLabel: String(r.Item || 'Expense'),
          workerId: String(r.WorkerID || r.Worker || ''),
          amount: Number(r.Amount_INR || 0),
          qty: String(r.Quantity || ''),
          status: String(r.Status).toLowerCase() === 'pending' ? 'pending' : 'paid',
          notes: String(r.Notes || '')
        }));
      }
      await api('/api/import-all', { method: 'POST', body: JSON.stringify(payload) });
      await refreshState();
      alert(lang === 'te' ? 'Excel డేటా లైవ్ DB లోకి ఇంపోర్ట్ అయింది!' : 'Excel data imported into live DB!');
    } catch (err) {
      alert('Import failed: ' + err.message);
    }
  };
  reader.readAsArrayBuffer(file);
}

function exportToCSV() {
  const headers = ['Date', 'Site', 'Type', 'Category', 'Item', 'Worker', 'Qty', 'Amount', 'Status', 'Notes'];
  const rows = state.entries.map(e => [
    e.date,
    getSiteName(e.siteId),
    e.entryType || 'expense',
    e.category,
    e.itemLabel,
    (getWorker(e.workerId) || {}).name || e.workerId || '',
    e.qty || '',
    e.amount,
    e.status,
    e.notes || ''
  ].map(v => `"${String(v).replace(/"/g, '""')}"`).join(','));
  const blob = new Blob([[headers.join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `Sai_Pooja_${todayISO()}.csv`;
  a.click();
}

// ---------- CAMERA & PHOTO COMPRESSION MODULE ----------
function handleCameraFile(fileInputId, previewImgId, hiddenDataId, clearBtnId) {
  const input = document.getElementById(fileInputId);
  const preview = document.getElementById(previewImgId);
  const hidden = hiddenDataId ? document.getElementById(hiddenDataId) : null;
  const clearBtn = clearBtnId ? document.getElementById(clearBtnId) : null;

  input?.addEventListener('change', e => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(evt) {
      const img = new Image();
      img.onload = function() {
        const canvas = document.createElement('canvas');
        const maxW = 800;
        const scale = img.width > maxW ? (maxW / img.width) : 1;
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
        if (preview) { preview.src = compressedBase64; preview.style.display = 'block'; }
        if (hidden) hidden.value = compressedBase64;
        if (clearBtn) clearBtn.style.display = 'inline-block';
      };
      img.src = evt.target.result;
    };
    reader.readAsDataURL(file);
  });

  clearBtn?.addEventListener('click', () => {
    if (input) input.value = '';
    if (preview) { preview.src = ''; preview.style.display = 'none'; }
    if (hidden) hidden.value = '';
    clearBtn.style.display = 'none';
  });
}

// EVENT BINDINGS
document.getElementById('loginForm')?.addEventListener('submit', async e => {
  e.preventDefault();
  const errEl = document.getElementById('loginError');
  try {
    const res = await api('/api/login', {
      method: 'POST',
      body: JSON.stringify({
        username: document.getElementById('loginUsername').value.trim(),
        pin: document.getElementById('loginPin').value.trim()
      })
    });
    if (errEl) errEl.style.display = 'none';
    currentUser = res.user;
    activeSiteId = (currentUser.role === 'client' || currentUser.role === 'supervisor') && currentUser.assigned_site_id
      ? currentUser.assigned_site_id
      : 'all';
    switchTab('home');
    await applyAuthUI();
  } catch {
    if (errEl) {
      errEl.textContent = t('loginInvalid');
      errEl.style.display = 'block';
    }
  }
});

document.getElementById('forgotPinBtn')?.addEventListener('click', () => {
  alert(lang === 'te' ? 'మీ PIN రీసెట్ చేయడానికి మీ Admin ని సంప్రదించండి.' : 'Please contact your Admin to reset your PIN.');
});

document.getElementById('logoutBtn')?.addEventListener('click', async () => {
  await api('/api/logout', { method: 'POST' });
  currentUser = null;
  applyAuthUI();
});

function toggleLang() {
  lang = lang === 'te' ? 'en' : 'te';
  localStorage.setItem(LANG_KEY, lang);
  applyLanguage();
}

document.getElementById('langToggle')?.addEventListener('click', toggleLang);
document.getElementById('loginLangToggle')?.addEventListener('click', toggleLang);

document.getElementById('siteSelect')?.addEventListener('change', e => {
  activeSiteId = e.target.value;
  renderAll();
});

document.getElementById('prevDayBtn')?.addEventListener('click', () => {
  const d = new Date(selectedDate + 'T00:00:00');
  d.setDate(d.getDate() - 1);
  selectedDate = d.toISOString().split('T')[0];
  homeViewMode = 'day';
  renderHome();
});

document.getElementById('nextDayBtn')?.addEventListener('click', () => {
  const d = new Date(selectedDate + 'T00:00:00');
  d.setDate(d.getDate() + 1);
  selectedDate = d.toISOString().split('T')[0];
  homeViewMode = 'day';
  renderHome();
});

document.getElementById('datePicker')?.addEventListener('change', e => {
  if (e.target.value) {
    selectedDate = e.target.value;
    homeViewMode = 'day';
    renderHome();
  }
});

document.getElementById('attendanceDate')?.addEventListener('change', e => {
  if (e.target.value) {
    attendanceDate = e.target.value;
    renderAttendance();
  }
});

document.getElementById('attendanceSite')?.addEventListener('change', e => {
  activeSiteId = e.target.value;
  renderAttendance();
  renderWorkerDaysSummary();
  renderMaterialsSummaryTable();
  syncAutoCalculatorFromWorkers();
});

document.getElementById('summaryMonthPicker')?.addEventListener('change', e => {
  summaryMonth = e.target.value;
  renderWorkerDaysSummary();
  renderMaterialsSummaryTable();
  syncAutoCalculatorFromWorkers();
});

['calcMestriCount', 'calcMestriRate', 'calcKuliCount', 'calcKuliRate', 'calcDays'].forEach(id => {
  document.getElementById(id)?.addEventListener('input', () => {
    runAutoCalculator();
    autoCalcQuickLabor();
  });
});

document.getElementById('entryQty')?.addEventListener('input', autoCalcModalLaborAmount);
document.getElementById('entryAmount')?.addEventListener('input', updateModalWeeklyLaborSummary);
document.getElementById('entryType')?.addEventListener('change', updateModalWeeklyLaborSummary);
document.getElementById('entrySite')?.addEventListener('change', updateModalWeeklyLaborSummary);
document.getElementById('entryDate')?.addEventListener('change', updateModalWeeklyLaborSummary);

document.getElementById('modalLaborWeekPaidInput')?.addEventListener('input', e => {
  const dueInput = document.getElementById('modalLaborWeekDueInput');
  if (dueInput) dueInput.value = Math.max(0, currentModalWeekTotal - Number(e.target.value || 0));
});

document.getElementById('modalLaborWeekDueInput')?.addEventListener('input', e => {
  const paidInput = document.getElementById('modalLaborWeekPaidInput');
  if (paidInput) paidInput.value = Math.max(0, currentModalWeekTotal - Number(e.target.value || 0));
});

document.getElementById('adminAttDateFilter')?.addEventListener('change', e => {
  adminAttDateFilter = e.target.value;
  renderUsersAndActivity();
});

document.getElementById('adminAttMonthFilter')?.addEventListener('change', e => {
  adminAttMonthFilter = e.target.value;
  renderUsersAndActivity();
});

document.getElementById('adminAttSiteFilter')?.addEventListener('change', e => {
  adminAttSiteFilter = e.target.value;
  renderUsersAndActivity();
});

document.getElementById('attendanceEditForm')?.addEventListener('submit', async e => {
  e.preventDefault();
  if (!canEdit()) return;
  await api('/api/attendance', {
    method: 'POST',
    body: JSON.stringify({
      id: document.getElementById('attEditId').value,
      workerId: document.getElementById('attEditWorkerId').value,
      date: document.getElementById('attEditDate').value,
      siteId: document.getElementById('attEditSite').value,
      status: document.getElementById('attEditStatus').value,
      wage: Number(document.getElementById('attEditWage').value || 0)
    })
  });
  closeModal('attendanceEditModal');
  await refreshState();
});

document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

document.querySelectorAll('.close-btn').forEach(btn => {
  btn.addEventListener('click', () => closeModal(btn.dataset.close));
});

document.getElementById('fabAddEntry')?.addEventListener('click', () => {
  if (!canEdit()) return;
  populateEntryDropdowns();
  document.getElementById('entryForm').reset();
  clearEntryPhoto();
  document.getElementById('entryId').value = '';
  document.getElementById('entryItemKey').value = '';
  document.getElementById('entryType').value = 'expense';
  document.getElementById('entryModalTitle').textContent = t('newEntryTitle');
  document.getElementById('entryDate').value = selectedDate;
  if (activeSiteId !== 'all') document.getElementById('entrySite').value = activeSiteId;
  activeCat = 'labor';
  document.querySelectorAll('#entryCatTabs .cat-tab').forEach(b => b.classList.toggle('active', b.dataset.cat === activeCat));
  renderItemChips();
  document.getElementById('entryStatus').value = 'paid';
  document.querySelectorAll('.status-btn').forEach(b => b.classList.toggle('active', b.dataset.status === 'paid'));
  updateModalWeeklyLaborSummary();
  openModal('entryModal');
});

document.querySelectorAll('#entryCatTabs .cat-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    activeCat = btn.dataset.cat;
    document.querySelectorAll('#entryCatTabs .cat-tab').forEach(b => b.classList.toggle('active', b.dataset.cat === activeCat));
    renderItemChips();
    updateModalWeeklyLaborSummary();
    autoCalcModalLaborAmount();
  });
});

document.querySelectorAll('.status-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const st = btn.dataset.status;
    document.getElementById('entryStatus').value = st;
    document.querySelectorAll('.status-btn').forEach(b => b.classList.toggle('active', b.dataset.status === st));
    updateModalWeeklyLaborSummary();
  });
});

document.getElementById('entryForm')?.addEventListener('submit', async e => {
  e.preventDefault();
  if (!canEdit()) return;
  const id = document.getElementById('entryId').value;
  const payload = {
    date: document.getElementById('entryDate').value,
    siteId: document.getElementById('entrySite').value,
    category: activeCat,
    entryType: document.getElementById('entryType').value,
    itemKey: document.getElementById('entryItemKey').value || 'custom',
    itemLabel: document.getElementById('entryItemLabel').value.trim(),
    workerId: document.getElementById('entryWorker').value.trim(),
    amount: Number(document.getElementById('entryAmount').value),
    qty: document.getElementById('entryQty').value.trim(),
    status: document.getElementById('entryStatus').value,
    notes: document.getElementById('entryNotes').value.trim(),
    photo: document.getElementById('entryPhotoData')?.value || ''
  };
  if (id) await api(`/api/entries/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
  else await api('/api/entries', { method: 'POST', body: JSON.stringify(payload) });
  clearEntryPhoto();
  closeModal('entryModal');
  await refreshState();
});

document.getElementById('openAddWorkerBtn')?.addEventListener('click', () => {
  document.getElementById('workerForm').reset();
  document.getElementById('workerId').value = '';
  document.getElementById('workerModalTitle').textContent = t('addWorkerTitle');
  openModal('workerModal');
});

document.getElementById('workerForm')?.addEventListener('submit', async e => {
  e.preventDefault();
  const id = document.getElementById('workerId').value;
  const payload = {
    name: document.getElementById('workerName').value.trim(),
    name_te: document.getElementById('workerNameTe').value.trim(),
    role: document.getElementById('workerRole').value.trim(),
    role_te: document.getElementById('workerRoleTe').value.trim(),
    phone: document.getElementById('workerPhone').value.trim(),
    address: document.getElementById('workerAddress').value.trim(),
    address_te: document.getElementById('workerAddressTe').value.trim()
  };
  if (id) await api(`/api/workers/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
  else await api('/api/workers', { method: 'POST', body: JSON.stringify(payload) });
  closeModal('workerModal');
  await refreshState();
});

document.getElementById('markAllWorkerPaidBtn')?.addEventListener('click', async () => {
  if (!currentLedgerWorkerId || !canEdit()) return;
  await api(`/api/workers/${currentLedgerWorkerId}/mark-paid`, { method: 'POST' });
  closeModal('workerLedgerModal');
  await refreshState();
});

document.getElementById('openAddSiteBtn')?.addEventListener('click', () => openModal('siteModal'));
document.getElementById('quickAddSiteBtn')?.addEventListener('click', () => openModal('siteModal'));

document.getElementById('siteForm')?.addEventListener('submit', async e => {
  e.preventDefault();
  const res = await api('/api/sites', {
    method: 'POST',
    body: JSON.stringify({
      name: document.getElementById('siteName').value.trim(),
      owner: document.getElementById('siteOwner').value.trim(),
      address: document.getElementById('siteAddress').value.trim(),
      budget: Number(document.getElementById('siteBudget').value) || 0,
      client_billing: Number(document.getElementById('siteBilling').value) || 0
    })
  });
  activeSiteId = res.id;
  e.target.reset();
  closeModal('siteModal');
  await refreshState();
});

document.querySelectorAll('#userWorkerTypeToggles .worker-type-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    selectedUserWorkerType = btn.dataset.type;
    document.getElementById('userWorkerType').value = selectedUserWorkerType;
    document.querySelectorAll('#userWorkerTypeToggles .worker-type-btn').forEach(b => b.classList.toggle('active', b === btn));
    document.getElementById('syncWorkerRow').style.display = selectedUserWorkerType === 'none' ? 'none' : 'block';
  });
});

document.getElementById('openAddUserBtn')?.addEventListener('click', () => {
  selectedUserWorkerType = 'none';
  document.getElementById('userWorkerType').value = 'none';
  document.getElementById('syncWorkerCheckbox').checked = true;
  document.getElementById('syncWorkerRow').style.display = 'none';
  document.getElementById('userAssignedSite').innerHTML =
    `<option value="">-- ALL SITES (Admin Only) --</option>` +
    state.sites.map(s => `<option value="${s.id}">${escapeHTML(s.name)}</option>`).join('');
  document.querySelectorAll('#userWorkerTypeToggles .worker-type-btn').forEach((b, idx) => b.classList.toggle('active', idx === 0));
  syncUserWorkerTypeLabels();
  openModal('userModal');
});

document.getElementById('userForm')?.addEventListener('submit', async e => {
  e.preventDefault();
  const baseName = document.getElementById('userFullName').value.trim();
  const activeBtn = document.querySelector('#userWorkerTypeToggles .worker-type-btn.active');
  const typeTag = (selectedUserWorkerType !== 'none' && activeBtn) ? ` (${activeBtn.dataset.en})` : '';
  try {
    await api('/api/users', {
      method: 'POST',
      body: JSON.stringify({
        name: `${baseName}${typeTag}`,
        username: document.getElementById('userUsername').value.trim(),
        pin: document.getElementById('userPin').value.trim(),
        role: document.getElementById('userRole').value,
        assigned_site_id: document.getElementById('userAssignedSite').value,
        worker_type: selectedUserWorkerType,
        sync_worker: document.getElementById('syncWorkerCheckbox').checked
      })
    });
    e.target.reset();
    closeModal('userModal');
    await refreshState();
  } catch (err) {
    alert(err.message);
  }
});

document.getElementById('refreshActivityBtn')?.addEventListener('click', refreshState);
document.getElementById('exportExcelBtn')?.addEventListener('click', exportToExcel);
document.getElementById('exportExcelSummaryBtn')?.addEventListener('click', exportToExcel);
document.getElementById('adminExportFullExcelBtn')?.addEventListener('click', exportToExcel);
document.getElementById('adminExportCredsBtn')?.addEventListener('click', exportCredentialsExcel);
document.getElementById('adminImportExcelInput')?.addEventListener('change', e => {
  if (e.target.files && e.target.files[0]) importFromExcel(e.target.files[0]);
  e.target.value = '';
});
document.getElementById('workerSearch')?.addEventListener('input', renderWorkers);
document.querySelectorAll('#workerFilterPills .pill').forEach(btn => {
  btn.addEventListener('click', () => {
    workerFilter = btn.dataset.filter;
    document.querySelectorAll('#workerFilterPills .pill').forEach(b => b.classList.toggle('active', b === btn));
    renderWorkers();
  });
});
document.getElementById('historySearch')?.addEventListener('input', renderHistory);
document.getElementById('historyCategoryFilter')?.addEventListener('change', renderHistory);
document.getElementById('historyStatusFilter')?.addEventListener('change', renderHistory);
document.getElementById('exportCsvBtn')?.addEventListener('click', exportToCSV);
document.getElementById('printBtn')?.addEventListener('click', () => window.print());

// Initialize Camera Modules
handleCameraFile('entryPhotoInput', 'entryPhotoPreview', 'entryPhotoData', 'clearEntryPhotoBtn');
handleCameraFile('quickCameraInput', 'quickCameraPreview', null, null);

setInterval(() => {
  if (currentUser) refreshState().catch(() => {});
}, 15000);

(async function init() {
  applyLanguage();
  try {
    const me = await api('/api/me');
    currentUser = me.user;
  } catch {}
  await applyAuthUI();
})();
