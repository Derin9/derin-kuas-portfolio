document.getElementById('year').textContent = new Date().getFullYear();

const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

const lightbox = document.getElementById('lightbox');

if (lightbox) {
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.gallery-thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      lightboxImg.src = thumb.dataset.full;
      lightboxImg.alt = thumb.querySelector('img').alt;
      lightbox.classList.add('open');
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightboxImg.src = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
}

/* ---------- Glitch-hover headings ---------- */
document.querySelectorAll('.logo, .hero h1, .project-hero h1').forEach(el => {
  el.setAttribute('data-text', el.textContent.replace(/\s+/g, ' ').trim());
});

/* ---------- Custom crosshair cursor ---------- */
(function initCustomCursor() {
  if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;

  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  cursor.innerHTML = `<svg viewBox="0 0 40 40" fill="none">
    <circle cx="20" cy="20" r="9" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="20" cy="20" r="1.6" fill="currentColor"/>
    <line x1="20" y1="0" x2="20" y2="7" stroke="currentColor" stroke-width="1.5"/>
    <line x1="20" y1="33" x2="20" y2="40" stroke="currentColor" stroke-width="1.5"/>
    <line x1="0" y1="20" x2="7" y2="20" stroke="currentColor" stroke-width="1.5"/>
    <line x1="33" y1="20" x2="40" y2="20" stroke="currentColor" stroke-width="1.5"/>
  </svg>`;
  document.body.appendChild(cursor);
  document.body.classList.add('custom-cursor-active');

  window.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    cursor.classList.add('active');
  }, { passive: true });

  const hoverTargets = 'a, button, .gallery-thumb, .project-card, .contact-card, input, textarea, select';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverTargets)) cursor.classList.add('hover');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverTargets)) cursor.classList.remove('hover');
  });
  document.addEventListener('mousedown', () => cursor.classList.add('clicking'));
  document.addEventListener('mouseup', () => cursor.classList.remove('clicking'));
  document.documentElement.addEventListener('mouseleave', () => cursor.classList.remove('active'));
})();

/* ---------- Achievement toasts ---------- */
function showAchievementToast(title, desc) {
  let container = document.getElementById('achievementToastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'achievementToastContainer';
    container.className = 'achievement-toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'achievement-toast';
  toast.innerHTML = `
    <span class="achievement-toast-icon">🏆</span>
    <span class="achievement-toast-text">
      <span class="achievement-toast-label">Achievement Unlocked</span>
      <span class="achievement-toast-title">${title}</span>
      <span class="achievement-toast-desc">${desc}</span>
    </span>
  `;
  container.appendChild(toast);
  requestAnimationFrame(() => requestAnimationFrame(() => toast.classList.add('show')));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 450);
  }, 4500);
}

function unlockAchievement(id, title, desc) {
  const key = 'achievement_' + id;
  try {
    if (localStorage.getItem(key)) return;
    localStorage.setItem(key, '1');
  } catch (e) { /* private browsing, etc. */ }
  showAchievementToast(title, desc);
}

(function achievementTriggers() {
  const projectSlugs = ['time-ii-cure', 'tide-n-tidy', 'stillpoint', 'wild-cards', 'calm-mode'];
  const path = location.pathname;
  const slug = path.substring(path.lastIndexOf('/') + 1).replace('.html', '');

  if (projectSlugs.includes(slug)) {
    let visited = [];
    try { visited = JSON.parse(localStorage.getItem('visitedProjects') || '[]'); } catch (e) {}
    if (!visited.includes(slug)) {
      visited.push(slug);
      try { localStorage.setItem('visitedProjects', JSON.stringify(visited)); } catch (e) {}
    }
    if (projectSlugs.every(s => visited.includes(s))) {
      setTimeout(() => unlockAchievement('all-projects', 'Explorer', 'Viewed all 5 projects'), 600);
    }
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('a[href*="Derin_Kuas_CV.pdf"]')) {
      unlockAchievement('cv-download', "Recruiter's Pick", 'Downloaded the CV');
    }
  });
})();
