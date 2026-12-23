/* ============================================
   MENU MOBILE
   ============================================ */
const menuBtn = document.getElementById('menuBtn');
const menuOverlay = document.getElementById('menuOverlay');
const menuItems = document.querySelectorAll('.menu-item');

menuBtn.addEventListener('click', () => {
  const isOpen = menuOverlay.classList.contains('open');
  menuOverlay.classList.toggle('open');
  menuBtn.textContent = isOpen ? 'MENU' : 'FERMER';
  document.body.style.overflow = isOpen ? '' : 'hidden';
});

menuItems.forEach(item => {
  item.addEventListener('click', () => {
    menuOverlay.classList.remove('open');
    menuBtn.textContent = 'MENU';
    document.body.style.overflow = '';
  });
});

/* ============================================
   NAV — fond au scroll
   ============================================ */
const topNav = document.getElementById('topNav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  topNav.classList.toggle('scrolled', y > 80);
  lastScroll = y;
}, { passive: true });

/* ============================================
   PANIER (compteur animé)
   ============================================ */
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
let count = 0;

cartBtn.addEventListener('click', () => {
  count++;
  cartCount.textContent = count;
  cartCount.classList.add('bump');
  setTimeout(() => cartCount.classList.remove('bump'), 300);
});

/* ============================================
   REVEAL AU SCROLL (IntersectionObserver)
   ============================================ */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach((el) => revealObserver.observe(el));

/* ============================================
   PARALLAXE LÉGÈRE SUR LES PHOTOS
   ============================================ */
const heroPhoto = document.querySelector('.hero-photo');
const ctaPhoto = document.querySelector('.cta-photo');

window.addEventListener('scroll', () => {
  const y = window.scrollY;

  if (heroPhoto && y < window.innerHeight) {
    heroPhoto.style.transform = `translateY(${y * 0.3}px) scale(1.05)`;
  }
}, { passive: true });

/* ============================================
   STAGGER DES CARTES DE LA GRILLE
   ============================================ */
document.querySelectorAll('.grid-3 .model-photo-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.1}s`;
});
