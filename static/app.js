// ==========================================
// Sai Puja Constructions (Sai Pooja Constructions)
// Site, Expense & Daily Attendance Tracker
// ==========================================
const APP_TITLE = "Sai Puja Constructions";

let currentUser = null;
let activeSiteId = 'all';
let state = {
  sites: [],
  workers: [],
  entries: [],
  attendance: [],
  users: [],
  activity: []
};

const todayStr = () => new Date().toISOString().split('T')[0];

function qs(id) {
  return document.getElementById(id);
}

async function apiFetch(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

function showToast(msg) {
  alert(msg);
}

// ---------- AUTH ----------
async function checkAuth() {
  try {
    const data = await apiFetch('/api/me');
    currentUser = data.user;
    if (currentUser) {
      qs('loginScreen')?.classList.add('hidden');
      qs('appShell')?.classList.remove('hidden');
      document.body.className = `role-${currentUser.role}`;
      const badge = qs('userBadge');
      if (badge) {
        badge.textContent = `${currentUser.name} (${currentUser.role.toUpperCase()})`;
      }
      await loadState();
    } else {
      qs('loginScreen')?.classList.remove('hidden');
      qs('appShell')?.classList.add('hidden');
      document.body.className = '';
    }
  } catch (err) {
    console.error('Auth check error:', err);
  }
}

qs('loginForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const errEl = qs('loginError');
  if (errEl) errEl.classList.add('hidden');
  try {
    const usernameEl = qs('loginUsername') || qs('loginUser');
    const pinEl = qs('loginPin') || qs('loginPassword');
    const username = usernameEl ? usernameEl.value.trim() : '';
    const pin = pinEl ? pinEl.value.trim() : '';

    const data = await apiFetch('/api/login', {
      method: 'POST',
      body: JSON.stringify({ username, pin })
    });
    currentUser = data.user;
    await checkAuth();
  } catch (err) {
    if (errEl) {
      errEl.textContent = err.message;
      errEl.classList.remove('hidden');
    } else {
      showToast(err.message);
    }
  }
});

qs('logoutBtn')?.addEventListener('click', async () => {
  try {
    await apiFetch('/api/logout', { method: 'POST' });
  } catch (e) {}
  currentUser = null;
  await checkAuth();
});

// ---------- LOAD STATE ----------
async function loadState() {
  try {
    state = await apiFetch('/api/state');
    populateSiteSelectors();
    populateWorkerSelectors();
    renderAll();
  } catch (err) {
    console.error('State load error:', err);
  }
}

function populateSiteSelectors() {
  const siteSwitcher = qs('siteSwitcher');
  const entrySite = qs('entrySite');
  const attendanceSite = qs('attendanceSite');
  const newUserSite = qs('newUserSite');

  const optionsHtml = (state.sites || [])
    .map((s) => `<option value="${s.id}">${s.name}</option>`)
    .join('');

  if (siteSwitcher) {
    siteSwitcher.innerHTML = `<option value="all">All Sites</option>` + optionsHtml;
    siteSwitcher.value = activeSiteId;
  }
  if (entrySite) {
    entrySite.innerHTML = optionsHtml;
  }
  if (attendanceSite) {
    const prev = attendanceSite.value;
    attendanceSite.innerHTML = optionsHtml;
    if (prev && state.sites.some((s) => s.id === prev)) {
      attendanceSite.value = prev;
    } else if (activeSiteId !== 'all') {
      attendanceSite.value = activeSiteId;
    } else if (state.sites[0]) {
      attendanceSite.value = state.sites[0].id;
    }
  }
  if (newUserSite) {
    newUserSite.innerHTML = `<option value="">All Sites</option>` + optionsHtml;
  }
}

function populateWorkerSelectors() {
  const entryWorker = qs('entryWorker');
  if (!entryWorker) return;
  entryWorker.innerHTML =
    `<option value="">-- No Worker --</option>` +
    (state.workers || []).map((w) => `<option value="${w.id}">${w.name} (${w.role})</option>`).join('');
}

function getSiteName(id) {
  const s = (state.sites || []).find((x) => x.id === id);
  return s ? s.name : id;
}

function filteredEntries() {
  if (activeSiteId === 'all') return state.entries || [];
  return (state.entries || []).filter((e) => e.siteId === activeSiteId);
}

// ---------- RENDER ALL ----------
function renderAll() {
  renderDashboard();
  renderEntries();
  renderWorkers();
  renderAttendance();
  renderSites();
  if (currentUser && currentUser.role === 'admin') {
    renderAdmin();
  }
}

function renderDashboard() {
  const list = filteredEntries();
  let expense = 0;
  let collection = 0;
  list.forEach((e) => {
    if (e.entryType === 'collection') collection += Number(e.amount || 0);
    else expense += Number(e.amount || 0);
  });
  const balance = collection - expense;

  const cards = qs('summaryCards');
  if (cards) {
    cards.innerHTML = `
      <div class="stat-card"><small>Total Expense</small><strong>₹${expense.toLocaleString()}</strong></div>
      <div class="stat-card"><small>Total Collection</small><strong>₹${collection.toLocaleString()}</strong></div>
      <div class="stat-card"><small>Balance</small><strong>₹${balance.toLocaleString()}</strong></div>
      <div class="stat-card"><small>Workers</small><strong>${(state.workers || []).length}</strong></div>
    `;
  }

  const recent = qs('recentEntries');
  if (recent) {
    recent.innerHTML = list.slice(0, 5).map(renderEntryRow).join('') || '<p>No entries yet.</p>';
  }
}

function renderEntryRow(e) {
  const badge = e.entryType === 'collection' ? '🟢 Collection' : '🔴 Expense';
  return `
    <div class="list-row">
      <div>
        <strong>${e.itemLabel}</strong><br />
        <small>${e.date} • ${getSiteName(e.siteId)} • ${badge} • ${(e.status || '').toUpperCase()}</small>
      </div>
      <div><strong>₹${Number(e.amount || 0).toLocaleString()}</strong></div>
    </div>
  `;
}

function renderEntries() {
  const el = qs('allEntriesList');
  if (!el) return;
  const list = filteredEntries();
  el.innerHTML = list.map(renderEntryRow).join('') || '<p>No entries found.</p>';
}

function renderWorkers() {
  const el = qs('workersList');
  if (!el) return;
  el.innerHTML =
    (state.workers || [])
      .map(
        (w) => `
      <div class="list-row">
        <div>
          <strong>${w.name}</strong> (${w.role})<br />
          <small>${w.phone || 'No phone'} • ${w.address || ''}</small>
        </div>
      </div>
    `
      )
      .join('') || '<p>No workers added yet.</p>';
}

// ---------- DAILY ATTENDANCE ----------
function renderAttendance() {
  const listEl = qs('attendanceList');
  const dateEl = qs('attendanceDate');
  const siteEl = qs('attendanceSite');
  const summaryEl = qs('attendanceSummary');

  if (!listEl || !dateEl || !siteEl || !currentUser || currentUser.role === 'client') return;

  if (!dateEl.value) dateEl.value = todayStr();
  const selDate = dateEl.value;
  const selSite = siteEl.value || (state.sites && state.sites[0] ? state.sites[0].id : '');

  if (!selSite) {
    listEl.innerHTML = '<p>Please add a site first to mark attendance.</p>';
    return;
  }

  let presentCount = 0;
  let totalWage = 0;
  const attList = state.attendance || [];

  listEl.innerHTML =
    (state.workers || [])
      .map((w) => {
        const rec = attList.find(
          (a) => a.date === selDate && a.workerId === w.id && a.siteId === selSite
        );
        const status = rec ? rec.status : '';
        const wage = rec ? rec.wage : 0;
        if (status === 'present' || status === 'half') presentCount++;
        totalWage += Number(wage || 0);

        return `
        <div class="att-row" data-worker="${w.id}" data-att-id="${rec ? rec.id : ''}">
          <div class="att-row-top">
            <span>${w.name} <small style="color:#64748b;">(${w.role})</small></span>
            <span style="font-size:12px; color:#0f4c5c;">${status ? status.toUpperCase() : 'Not Marked'}</span>
          </div>
          <div class="att-actions">
            <button type="button" class="att-btn present ${status === 'present' ? 'active' : ''}" data-status="present">Present</button>
            <button type="button" class="att-btn half ${status === 'half' ? 'active' : ''}" data-status="half">Half</button>
            <button type="button" class="att-btn absent ${status === 'absent' ? 'active' : ''}" data-status="absent">Absent</button>
            <button type="button" class="att-btn off ${status === 'off' ? 'active' : ''}" data-status="off">Off</button>
            <input type="number" class="att-wage" placeholder="Wage ₹" value="${wage || ''}" />
            <button type="button" class="att-save-btn">Save</button>
          </div>
        </div>
      `;
      })
      .join('') || '<p>No workers found. Add workers above first.</p>';

  if (summaryEl) {
    summaryEl.textContent = `Present/Half: ${presentCount}/${(state.workers || []).length} • Wages: ₹${totalWage}`;
  }

  listEl.querySelectorAll('.att-row').forEach((row) => {
    let selectedStatus = '';
    const activeBtn = row.querySelector('.att-btn.active');
    if (activeBtn) selectedStatus = activeBtn.dataset.status;

    row.querySelectorAll('.att-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        row.querySelectorAll('.att-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        selectedStatus = btn.dataset.status;
      });
    });

    row.querySelector('.att-save-btn')?.addEventListener('click', async () => {
      if (!selectedStatus) {
        showToast('Please select Present / Half / Absent / Off first.');
        return;
      }
      const workerId = row.dataset.worker;
      const attId = row.dataset.attId;
      const wage = Number(row.querySelector('.att-wage').value || 0);
      try {
        await apiFetch('/api/attendance', {
          method: 'POST',
          body: JSON.stringify({
            id: attId,
            date: selDate,
            siteId: selSite,
            workerId,
            status: selectedStatus,
            wage
          })
        });
        await loadState();
      } catch (err) {
        showToast(err.message);
      }
    });
  });
}

function renderSites() {
  const el = qs('sitesList');
  if (!el) return;
  el.innerHTML =
    (state.sites || [])
      .map(
        (s) => `
      <div class="list-row">
        <div>
          <strong>${s.name}</strong><br />
          <small>${s.address || ''} • Budget: ₹${Number(s.budget || 0).toLocaleString()}</small>
        </div>
      </div>
    `
      )
      .join('') || '<p>No sites added.</p>';
}

function renderAdmin() {
  const uEl = qs('usersList');
  if (uEl) {
    uEl.innerHTML = (state.users || [])
      .map(
        (u) => `
      <div class="list-row">
        <div>
          <strong>${u.name}</strong> (@${u.username})<br />
          <small>Role: ${(u.role || '').toUpperCase()} • PIN: ${u.pin}</small>
        </div>
      </div>
    `
      )
      .join('');
  }
  const aEl = qs('activityList');
  if (aEl) {
    aEl.innerHTML = (state.activity || [])
      .map(
        (a) => `
      <div class="list-row">
        <div>
          <strong>${a.action}</strong> by @${a.username}<br />
          <small>${a.timestamp} — ${a.details}</small>
        </div>
      </div>
    `
      )
      .join('');
  }
}

// ---------- FORMS ----------
if (qs('entryDate')) qs('entryDate').value = todayStr();

qs('entryForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await apiFetch('/api/entries', {
      method: 'POST',
      body: JSON.stringify({
        date: qs('entryDate').value,
        siteId: qs('entrySite').value,
        entryType: qs('entryType').value,
        category: qs('entryCategory').value,
        itemLabel: qs('entryLabel').value.trim(),
        workerId: qs('entryWorker').value,
        amount: Number(qs('entryAmount').value || 0),
        qty: qs('entryQty').value.trim(),
        status: qs('entryStatus').value,
        notes: qs('entryNotes').value.trim()
      })
    });
    e.target.reset();
    if (qs('entryDate')) qs('entryDate').value = todayStr();
    await loadState();
  } catch (err) {
    showToast(err.message);
  }
});

qs('workerForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await apiFetch('/api/workers', {
      method: 'POST',
      body: JSON.stringify({
        name: qs('workerName').value.trim(),
        role: qs('workerRole').value.trim(),
        phone: qs('workerPhone').value.trim(),
        address: qs('workerAddress').value.trim()
      })
    });
    e.target.reset();
    await loadState();
  } catch (err) {
    showToast(err.message);
  }
});

qs('siteForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await apiFetch('/api/sites', {
      method: 'POST',
      body: JSON.stringify({
        name: qs('siteName').value.trim(),
        owner: qs('siteOwner').value.trim(),
        address: qs('siteAddress').value.trim(),
        budget: Number(qs('siteBudget').value || 0),
        client_billing: Number(qs('siteBilling').value || 0)
      })
    });
    e.target.reset();
    await loadState();
  } catch (err) {
    showToast(err.message);
  }
});

qs('userForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await apiFetch('/api/users', {
      method: 'POST',
      body: JSON.stringify({
        name: qs('newUserName').value.trim(),
        username: qs('newUserUsername').value.trim(),
        pin: qs('newUserPin').value.trim(),
        role: qs('newUserRole').value,
        assigned_site_id: qs('newUserSite').value
      })
    });
    e.target.reset();
    await loadState();
  } catch (err) {
    showToast(err.message);
  }
});

// ---------- EVENTS ----------
qs('siteSwitcher')?.addEventListener('change', (e) => {
  activeSiteId = e.target.value;
  renderAll();
});

qs('attendanceDate')?.addEventListener('change', renderAttendance);
qs('attendanceSite')?.addEventListener('change', renderAttendance);

document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.tab;
    document.querySelectorAll('.nav-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.add('hidden'));
    qs(`tab-${tab}`)?.classList.remove('hidden');
    if (tab === 'workers') renderAttendance();
  });
});

// INIT
checkAuth();
