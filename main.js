/* ============================================================
   BRUCK GEBREMESKEL — main.js
   Handles: nav scroll, mobile menu, scroll animations,
   dynamic credentials from admin localStorage
   ============================================================ */

// ── Navbar scroll effect ──────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// ── Mobile nav burger ─────────────────────────────────────
const burger = document.getElementById('navBurger');
const mobileNav = document.getElementById('navMobile');
burger.addEventListener('click', () => {
  mobileNav.classList.toggle('open');
});
mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileNav.classList.remove('open'));
});

// ── Intersection Observer — scroll reveal ─────────────────
const revealEls = document.querySelectorAll('[data-aos], .timeline-item, .bento-card, .cred-card');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, (entry.target.dataset.delay || 0) * 1000);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach((el, i) => {
  el.dataset.delay = (i % 4) * 0.08;
  observer.observe(el);
});

// ── Contact form handler ───────────────────────────────────
function handleContact(e) {
  e.preventDefault();
  const name = document.getElementById('cName').value;
  const email = document.getElementById('cEmail').value;
  const msg = document.getElementById('cMsg').value;
  const feedback = document.getElementById('formMsg');

  // Compose mailto link as fallback (no backend needed)
  const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${msg}`);
  window.location.href = `mailto:brookg987654@gmail.com?subject=${subject}&body=${body}`;

  feedback.textContent = '✓ Opening your email client...';
  feedback.className = 'form-feedback success';
  setTimeout(() => { feedback.textContent = ''; feedback.className = 'form-feedback'; }, 4000);
}

// ── Load dynamic credentials from admin localStorage ───────
function loadDynamicCredentials() {
  const container = document.getElementById('credentialsDynamic');
  if (!container) return;

  let stored;
  try {
    stored = JSON.parse(localStorage.getItem('bg_credentials') || '[]');
  } catch { stored = []; }

  if (!stored.length) return;

  stored.forEach(cred => {
    const card = document.createElement('div');
    card.className = 'cred-card';
    card.innerHTML = `
      <div class="cred-icon">${getCredIcon(cred.type)}</div>
      <div class="cred-body">
        <div class="cred-issuer">${escapeHTML(cred.issuer || '')}</div>
        <div class="cred-title">${escapeHTML(cred.title)}</div>
        <div class="cred-date">${escapeHTML(cred.date || '')}</div>
        ${cred.fileUrl ? `<a href="${escapeHTML(cred.fileUrl)}" target="_blank" style="font-size:0.75rem;color:var(--cyan);text-decoration:none;margin-top:0.5rem;display:inline-block;">View Document ↗</a>` : ''}
      </div>
      <div class="cred-badge">${escapeHTML(cred.type || 'Certificate')}</div>
    `;
    container.appendChild(card);
    observer.observe(card);
  });
}

function getCredIcon(type) {
  const icons = {
    'Certificate': '📜',
    'Degree': '🎓',
    'Grade Report': '📋',
    'Award': '🏆',
    'Course': '📚',
  };
  return icons[type] || '📄';
}

function escapeHTML(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

loadDynamicCredentials();

// ── Active nav link on scroll ──────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--cyan)' : '';
  });
}, { passive: true });
