/* ═══════════════════════════════════════════════
   MAISON AZURÉA TERRASSE — main.js
═══════════════════════════════════════════════ */

/* ── Navigation ── */
const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ── Hero fade-in on load ── */
window.addEventListener('load', () => {
  document.querySelectorAll('.fade-up').forEach((el, i) => {
    setTimeout(() => {
      el.style.transition = 'opacity 0.9s cubic-bezier(0.22,1,0.36,1), transform 0.9s cubic-bezier(0.22,1,0.36,1)';
      el.classList.add('visible');
    }, 200 + i * 140);
  });
});

/* ── Scroll reveal ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── Gallery Lightbox ── */
const galleryData = [
  { src: 'images/terrasse.jpg',  caption: 'Grande Terrasse 20 m²' },
  { src: 'images/salon.jpg',     caption: 'Salon' },
  { src: 'images/cuisine.jpg',   caption: 'Cuisine équipée' },
  { src: 'images/chambre.jpg',   caption: 'Chambre' },
  { src: 'images/sdb.jpg',       caption: 'Salle de bain' },
  { src: 'images/exterieur.jpg', caption: 'Extérieur' },
  { src: 'images/rue.jpg',       caption: 'Rue semi-piétonne' },
  { src: 'images/immeuble.jpg',  caption: 'Immeuble sécurisé' },
];

const lightbox       = document.getElementById('lightbox');
const lightboxImg    = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose  = document.getElementById('lightboxClose');
const lightboxPrev   = document.getElementById('lightboxPrev');
const lightboxNext   = document.getElementById('lightboxNext');
let currentIndex = 0;

function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function updateLightbox() {
  const { src, caption } = galleryData[currentIndex];
  lightboxImg.src = src;
  lightboxImg.alt = caption;
  lightboxCaption.textContent = caption;
}

function navigate(dir) {
  currentIndex = (currentIndex + dir + galleryData.length) % galleryData.length;
  updateLightbox();
}

document.getElementById('galleryGrid').addEventListener('click', (e) => {
  const item = e.target.closest('.gallery-item');
  if (!item) return;
  openLightbox(parseInt(item.dataset.index));
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', () => navigate(-1));
lightboxNext.addEventListener('click', () => navigate(1));
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape')      closeLightbox();
  if (e.key === 'ArrowLeft')   navigate(-1);
  if (e.key === 'ArrowRight')  navigate(1);
});

/* Show more gallery items */
const galleryMoreBtn = document.getElementById('galleryMoreBtn');
const hiddenItems    = document.querySelectorAll('.gallery-item[data-index="5"], .gallery-item[data-index="6"], .gallery-item[data-index="7"]');

hiddenItems.forEach(item => { item.style.display = 'none'; });

galleryMoreBtn.addEventListener('click', () => {
  hiddenItems.forEach(item => {
    item.style.display = 'block';
    item.classList.add('visible');
  });
  galleryMoreBtn.style.display = 'none';
});

/* ── Calendrier ── */

/**
 * DATES INDISPONIBLES — éditez cette liste pour bloquer des dates.
 * Format : 'YYYY-MM-DD'
 */
const UNAVAILABLE_DATES = new Set([
  '2025-07-14', '2025-07-15', '2025-07-16', '2025-07-17', '2025-07-18',
  '2025-07-19', '2025-07-20',
  '2025-08-01', '2025-08-02', '2025-08-03', '2025-08-04', '2025-08-05',
  '2025-08-06', '2025-08-07', '2025-08-08', '2025-08-09', '2025-08-10',
  '2025-08-15', '2025-08-16', '2025-08-17',
  '2025-09-05', '2025-09-06', '2025-09-07',
]);

const MONTHS_FR = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
];

let calYear, calMonth;

function initCalendar() {
  const now = new Date();
  calYear  = now.getFullYear();
  calMonth = now.getMonth();
  renderCalendar();
}

function renderCalendar() {
  const now         = new Date();
  const todayStr    = toDateStr(now.getFullYear(), now.getMonth(), now.getDate());
  const firstDay    = new Date(calYear, calMonth, 1);
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

  /* Monday-based weekday offset (0=Mon … 6=Sun) */
  let startOffset = firstDay.getDay() - 1;
  if (startOffset < 0) startOffset = 6;

  document.getElementById('calendarMonth').textContent =
    `${MONTHS_FR[calMonth]} ${calYear}`;

  const grid = document.getElementById('calendarDays');
  grid.innerHTML = '';

  /* empty cells */
  for (let i = 0; i < startOffset; i++) {
    const empty = document.createElement('div');
    empty.className = 'cal-day cal-day--empty';
    grid.appendChild(empty);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = toDateStr(calYear, calMonth, d);
    const cell    = document.createElement('div');
    cell.textContent = d;

    const cellDate = new Date(calYear, calMonth, d);
    cellDate.setHours(0, 0, 0, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (dateStr === todayStr) {
      cell.className = 'cal-day cal-day--today';
    } else if (cellDate < today) {
      cell.className = 'cal-day cal-day--past';
    } else if (UNAVAILABLE_DATES.has(dateStr)) {
      cell.className = 'cal-day cal-day--unavailable';
      cell.title = 'Réservé';
    } else {
      cell.className = 'cal-day cal-day--available';
      cell.title = 'Disponible — cliquez pour réserver';
      cell.addEventListener('click', () => {
        const formatted = formatDateFR(calYear, calMonth, d);
        document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
        showToast(`Date sélectionnée : ${formatted}`);
      });
    }

    grid.appendChild(cell);
  }
}

function toDateStr(y, m, d) {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

function formatDateFR(y, m, d) {
  return `${String(d).padStart(2, '0')} ${MONTHS_FR[m]} ${y}`;
}

document.getElementById('calPrev').addEventListener('click', () => {
  calMonth--;
  if (calMonth < 0) { calMonth = 11; calYear--; }
  renderCalendar();
});

document.getElementById('calNext').addEventListener('click', () => {
  calMonth++;
  if (calMonth > 11) { calMonth = 0; calYear++; }
  renderCalendar();
});

initCalendar();

/* ── Toast notification ── */
function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.style.cssText = `
      position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%) translateY(80px);
      background: #2C2926; color: #fff; padding: 12px 24px; border-radius: 6px;
      font-size: 0.875rem; font-family: Inter, sans-serif; z-index: 9999;
      transition: transform 0.3s cubic-bezier(0.22,1,0.36,1);
      box-shadow: 0 8px 24px rgba(0,0,0,0.2);
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  requestAnimationFrame(() => {
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });
  setTimeout(() => {
    toast.style.transform = 'translateX(-50%) translateY(80px)';
  }, 3000);
}

/* ── Smooth parallax hero ── */
const heroImg = document.getElementById('heroImg');
if (heroImg && window.innerWidth > 768) {
  window.addEventListener('scroll', () => {
    const offset = window.scrollY;
    heroImg.style.transform = `translateY(${offset * 0.3}px)`;
  }, { passive: true });
}

/* ── Active nav link on scroll ── */
const sections = document.querySelectorAll('section[id], div[id="hero"]');
const navAnchors = document.querySelectorAll('.nav__links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => {
        a.style.fontWeight = a.getAttribute('href') === `#${entry.target.id}` ? '600' : '400';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));
