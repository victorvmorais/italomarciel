/* ===========================
   ITALO MARCIEL — PORTFOLIO
   script.js
   =========================== */

// ===========================
// GALERIA DE IMAGENS
// Para substituir pelos arquivos reais, edite este array:
// Exemplo: { src: 'img/foto-plenario.jpg', caption: 'Plenário da Câmara', category: 'Mandato' }
// ===========================
const galleryImages = [
  { src: null, caption: 'Plenário da Câmara Municipal', category: 'Mandato' },
  { src: null, caption: 'Cobertura de entrevista', category: 'Imprensa' },
  { src: null, caption: 'Bastidores da comunicação', category: 'Produção' },
  { src: null, caption: 'Produção de conteúdo digital', category: 'Digital' },
  { src: null, caption: 'Agenda comunitária', category: 'Base' },
  { src: null, caption: 'Cobertura externa', category: 'Agenda' },
];

let currentLightboxIndex = 0;

// ===========================
// LIGHTBOX
// ===========================
function openLightbox(index) {
  currentLightboxIndex = index;
  const overlay = document.getElementById('lightbox');
  overlay.classList.add('active');
  updateLightboxContent();
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const overlay = document.getElementById('lightbox');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

function changeLightbox(dir) {
  currentLightboxIndex = (currentLightboxIndex + dir + galleryImages.length) % galleryImages.length;
  updateLightboxContent();
}

function updateLightboxContent() {
  const inner = document.getElementById('lightbox-inner');
  const img = galleryImages[currentLightboxIndex];

  if (img && img.src) {
    inner.innerHTML = `<img src="${img.src}" alt="${img.caption}" style="width:100%;height:100%;object-fit:cover;" />`;
  } else {
    inner.innerHTML = `
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-24 opacity-30">
        <rect width="200" height="200" rx="8" fill="#C9A84C"/>
        <circle cx="100" cy="80" r="35" fill="#fff"/>
        <path d="M30 185 Q30 145 100 145 Q170 145 170 185" fill="#fff"/>
      </svg>
      <p style="color:rgba(201,168,76,0.6);font-family:'Playfair Display',serif;font-style:italic;margin-top:16px;font-size:1.1rem;">${img ? img.caption : ''}</p>
      <p style="color:rgba(249,246,240,0.25);font-size:0.8rem;margin-top:8px;">${img && img.category ? img.category : ''}</p>
    `;
  }
}

// Fechar lightbox com ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') changeLightbox(-1);
  if (e.key === 'ArrowRight') changeLightbox(1);
});

// ===========================
// NAVBAR SCROLL
// ===========================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===========================
// SMOOTH SCROLL
// ===========================
document.querySelectorAll('.scroll-link').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
        // Fechar menu mobile se aberto
        mobileMenu.classList.add('hidden');
        menuToggle.classList.remove('open');
      }
    }
  });
});

// ===========================
// MENU MOBILE
// ===========================
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
  menuToggle.classList.toggle('open');
});

// ===========================
// AOS INIT
// ===========================
document.addEventListener('DOMContentLoaded', () => {
  AOS.init({
    duration: 900,
    easing: 'ease-out-cubic',
    once: true,
    offset: 60,
  });
});

// ===========================
// CONTADOR ANIMADO
// ===========================
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 1800;
  const step = Math.ceil(target / (duration / 16));
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    el.textContent = start + suffix;
  }, 16);
}

// Observer para disparar contadores quando visíveis
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.counted) {
      entry.target.dataset.counted = '1';
      const raw = entry.target.dataset.target;
      const suffix = entry.target.dataset.suffix || '';
      animateCounter(entry.target, parseInt(raw), suffix);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-counter]').forEach(el => counterObserver.observe(el));

// ===========================
// PARALLAX LEVE NO HERO
// ===========================
const heroText = document.querySelector('.hero-text');
window.addEventListener('scroll', () => {
  if (!heroText) return;
  const scrolled = window.pageYOffset;
  if (scrolled < window.innerHeight) {
    heroText.style.transform = `translateY(${scrolled * 0.06}px)`;
  }
});

// ===========================
// ACTIVE NAV LINK ON SCROLL
// ===========================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.pageYOffset >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = '';
    const href = link.getAttribute('href');
    if (href === `#${current}`) {
      link.style.color = 'var(--gold-dark)';
    }
  });
});
