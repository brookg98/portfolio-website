/* ============================================================
   BRUCK GEBREMESKEL — admin.js
   Admin dashboard logic: login, credentials CRUD, tabs
   ============================================================ */

const ADMIN_PASSWORD = '#noworries'; // ← CHANGE THIS before deploying!
const STORAGE_KEY = 'bg_credentials';

// ── Login ──────────────────────────────────────────────────
function tryLogin() {
  const pw = document.getElementById('passwordInput').value;
  const err = document.getElementById('loginError');
  if (pw === ADMIN_PASSWORD) {
    sessionStorage.setItem('bg_admin', '1');
    document.getElementById('loginScreen').classList.add('hidden');
    document.getElementById('dashboard').classList.remove('hidden');
    renderCredentials();
    updateStats();
  } else {
    err.textContent = 'Incorrect password. Try again.';
    document.getElementById('passwordInput').value = '';
    setTimeout(() => err.textContent = '', 3000);
  }
}

document.getElementById('passwordInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') tryLogin();
});

// Check if already logged in this session
if (sessionStorage.getItem('bg_admin') === '1') {
  document.getElementById('loginScreen').classList.add('hidden');
  document.getElementById('dashboard').classList.remove('hidden');
}

function logout() {
  sessionStorage.removeItem('bg_admin');
  document.getElementById('dashboard').classList.add('hidden');
  document.getElementById('loginScreen').classList.remove('hidden');
}

// ── Tab switching ──────────────────────────────────────────
document.querySelectorAll('.sidebar-link[data-tab]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const tab = link.dataset.tab;
    document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(t => t.classList.add('hidden'));
    link.classList.add('active');
    document.getElementById(`tab-${tab}`).classList.remove('hidden');
  });
});

// ── Credentials storage ────────────────────────────────────
function getCredentials() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
  catch { return []; }
}
function saveCredentials(creds) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(creds));
}

// ── Render list ────────────────────────────────────────────
function renderCredentials() {
  const creds = getCredentials();
  const list = document.getElementById('credList');
  const empty = document.getElementById('credEmpty');
  list.innerHTML = '';

  if (!creds.length) {
    empty.style.display = 'flex';
    return;
  }
  empty.style.display = 'none';

  creds.forEach((c, i) => {
    const item = document.createElement('div');
    item.className = 'cred-list-item';
    item.innerHTML = `
      <div class="cred-list-icon">${getCredIcon(c.type)}</div>
      <div class="cred-list-body">
        <div class="cred-list-title">${escapeHTML(c.title)}</div>
        <div class="cred-list-meta">${escapeHTML(c.issuer || '')}${c.date ? ' · ' + escapeHTML(c.date) : ''}</div>
        ${c.fileUrl ? `<a href="${escapeHTML(c.fileUrl)}" target="_blank" style="font-size:0.75rem;color:var(--cyan);text-decoration:none;">View document ↗</a>` : ''}
      </div>
      <div class="cred-list-type">${escapeHTML(c.type)}</div>
      <button class="btn-danger" onclick="deleteCredential(${i})">Delete</button>
    `;
    list.appendChild(item);
  });

  updateStats();
  document.getElementById('credCount').textContent = `${creds.length} item${creds.length !== 1 ? 's' : ''}`;
}

function updateStats() {
  const creds = getCredentials();
  document.getElementById('statTotal').textContent = creds.length;
  document.getElementById('statCerts').textContent = creds.filter(c => c.type === 'Certificate' || c.type === 'Course' || c.type === 'Award').length;
  document.getElementById('statDegrees').textContent = creds.filter(c => c.type === 'Degree').length;
  document.getElementById('statOther').textContent = creds.filter(c => c.type === 'Grade Report').length;
}

function deleteCredential(index) {
  if (!confirm('Delete this credential?')) return;
  const creds = getCredentials();
  creds.splice(index, 1);
  saveCredentials(creds);
  renderCredentials();
}

// ── Modal ──────────────────────────────────────────────────
let pendingFileData = null;

function openModal() {
  document.getElementById('modal').classList.remove('hidden');
  document.getElementById('credTitle').value = '';
  document.getElementById('credIssuer').value = '';
  document.getElementById('credDate').value = '';
  document.getElementById('credFileUrl').value = '';
  document.getElementById('fileStatus').textContent = '';
  pendingFileData = null;
}
function closeModal() {
  document.getElementById('modal').classList.add('hidden');
  pendingFileData = null;
}
document.getElementById('modal').addEventListener('click', e => {
  if (e.target === document.getElementById('modal')) closeModal();
});

// File input handling
document.getElementById('credFile').addEventListener('change', function() {
  const file = this.files[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) {
    document.getElementById('fileStatus').textContent = '⚠ File too large (max 5MB)';
    return;
  }
  const reader = new FileReader();
  reader.onload = e => {
    pendingFileData = e.target.result; // base64 data URL
    document.getElementById('fileStatus').textContent = `✓ ${file.name} ready`;
  };
  reader.readAsDataURL(file);
});

function saveCredential() {
  const title = document.getElementById('credTitle').value.trim();
  if (!title) {
    alert('Please enter a title.');
    return;
  }
  const cred = {
    id: Date.now(),
    type: document.getElementById('credType').value,
    title,
    issuer: document.getElementById('credIssuer').value.trim(),
    date: document.getElementById('credDate').value.trim(),
    fileUrl: pendingFileData || document.getElementById('credFileUrl').value.trim() || null,
  };
  const creds = getCredentials();
  creds.push(cred);
  saveCredentials(creds);
  closeModal();
  renderCredentials();
}

// ── Helpers ────────────────────────────────────────────────
function getCredIcon(type) {
  return { Certificate: '📜', Degree: '🎓', 'Grade Report': '📋', Award: '🏆', Course: '📚' }[type] || '📄';
}
function escapeHTML(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

// ── Init ───────────────────────────────────────────────────
if (sessionStorage.getItem('bg_admin') === '1') {
  renderCredentials();
  updateStats();
}
