// Apparition au scroll
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else revealItems.forEach(item => item.classList.add('visible'));

// Filtres
const filters = document.querySelectorAll('.filter');
const products = document.querySelectorAll('.product');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(filter => filter.classList.remove('active'));
  button.classList.add('active');
  const category = button.dataset.filter;
  products.forEach(product => {
    const match = category === 'all' || product.dataset.category === category;
    product.classList.toggle('hidden', !match);
  });
}));

// Menu mobile
const menuButton = document.querySelector('.menu-toggle');
const header = document.querySelector('.header');
menuButton.addEventListener('click', () => {
  let panel = document.querySelector('.mobile-panel');
  if (!panel) {
    panel = document.createElement('div');
    panel.className = 'mobile-panel';
    panel.innerHTML = '<a href="#selection">COLLECTION ↗</a><a href="#maison">LA MAISON ↗</a><a href="#selection">NOS PIÈCES ↗</a><a href="#contact">CONTACT ↗</a>';
    header.insertAdjacentElement('afterend', panel);
    panel.querySelectorAll('a').forEach(link => link.addEventListener('click', () => panel.remove()));
  } else panel.remove();
});

// Animations des produits
const motionTargets = document.querySelectorAll('.product, .editorial-photo, .editorial-copy');
if ('IntersectionObserver' in window) {
  const motionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add(entry.target.classList.contains('product') ? 'visible' : 'in-view');
        motionObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });
  motionTargets.forEach(target => motionObserver.observe(target));
} else motionTargets.forEach(target => target.classList.add('visible'));

filters.forEach(button => button.addEventListener('click', () => {
  window.setTimeout(() => {
    products.forEach((product, index) => {
      if (!product.classList.contains('hidden')) {
        product.classList.remove('visible');
        window.setTimeout(() => product.classList.add('visible'), index * 85);
      }
    });
  }, 30);
}));

// Parallax du hero
const hero = document.querySelector('.hero');
const heroImage = document.querySelector('.hero-image');
if (hero && heroImage && window.matchMedia('(pointer:fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  hero.addEventListener('pointermove', event => {
    const bounds = hero.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    heroImage.style.transform = `scale(1.06) translate3d(${x * -12}px, ${y * -9}px, 0)`;
  });
  hero.addEventListener('pointerleave', () => { heroImage.style.transform = ''; });
}

// Bouton retour en haut
const backTop = document.createElement('button');
backTop.className = 'back-top';
backTop.type = 'button';
backTop.setAttribute('aria-label', 'Retour en haut');
backTop.textContent = '↑';
document.body.appendChild(backTop);
window.addEventListener('scroll', () => backTop.classList.toggle('show', window.scrollY > 650), { passive: true });
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

menuButton?.setAttribute('aria-expanded', 'false');
menuButton?.addEventListener('click', () => {
  window.setTimeout(() => menuButton.setAttribute('aria-expanded', String(!!document.querySelector('.mobile-panel'))), 0);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    document.querySelector('.mobile-panel')?.remove();
    menuButton?.setAttribute('aria-expanded', 'false');
  }
});

// Barre de progression
const progressBar = document.querySelector('.scroll-progress span');
const updateProgress = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const value = max > 0 ? (window.scrollY / max) * 100 : 0;
  if (progressBar) progressBar.style.width = `${value}%`;
};
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// Effets desktop
const aura = document.querySelector('.cursor-aura');
if (aura && window.matchMedia('(pointer:fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.addEventListener('pointermove', event => {
    aura.style.left = `${event.clientX}px`;
    aura.style.top = `${event.clientY}px`;
  }, { passive: true });
}

if (window.matchMedia('(pointer:fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.product').forEach(card => {
    card.addEventListener('pointermove', event => {
      if (card.classList.contains('hidden')) return;
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      card.style.transform = `perspective(900px) rotateY(${x * 3.5}deg) rotateX(${y * -3.5}deg) translateY(-5px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
  document.querySelectorAll('.outline-button').forEach(button => {
    button.addEventListener('pointermove', event => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      button.style.transform = `translate(${x * .035}px, ${y * .08 - 2}px)`;
    });
    button.addEventListener('pointerleave', () => { button.style.transform = ''; });
  });
}

// Prix depuis data-price
document.querySelectorAll('.product').forEach(card => {
  const priceEl = card.querySelector('.product-price');
  if (priceEl) priceEl.textContent = (card.dataset.price || 'SUR DEMANDE').trim();
});

// 58 wilayas d'Algérie
const WILAYAS_DZ = [
  '01 - Adrar', '02 - Chlef', '03 - Laghouat', '04 - Oum El Bouaghi', '05 - Batna',
  '06 - Béjaïa', '07 - Biskra', '08 - Béchar', '09 - Blida', '10 - Bouira',
  '11 - Tamanrasset', '12 - Tébessa', '13 - Tlemcen', '14 - Tiaret', '15 - Tizi Ouzou',
  '16 - Alger', '17 - Djelfa', '18 - Jijel', '19 - Sétif', '20 - Saïda',
  '21 - Skikda', '22 - Sidi Bel Abbès', '23 - Annaba', '24 - Guelma', '25 - Constantine',
  '26 - Médéa', '27 - Mostaganem', '28 - M\'Sila', '29 - Mascara', '30 - Ouargla',
  '31 - Oran', '32 - El Bayadh', '33 - Illizi', '34 - Bordj Bou Arréridj', '35 - Boumerdès',
  '36 - El Tarf', '37 - Tindouf', '38 - Tissemsilt', '39 - El Oued', '40 - Khenchela',
  '41 - Souk Ahras', '42 - Tipaza', '43 - Mila', '44 - Aïn Defla', '45 - Naâma',
  '46 - Aïn Témouchent', '47 - Ghardaïa', '48 - Relizane', '49 - Timimoun', '50 - Bordj Badji Mokhtar',
  '51 - Ouled Djellal', '52 - Béni Abbès', '53 - In Salah', '54 - In Guezzam', '55 - Touggourt',
  '56 - Djanet', '57 - El M\'Ghair', '58 - El Meniaa'
];
const wilayaSelect = document.querySelector('#f-wilaya');
WILAYAS_DZ.forEach(w => {
  const opt = document.createElement('option');
  opt.value = w;
  opt.textContent = w;
  wilayaSelect.appendChild(opt);
});

// ===== COMMANDE =====
const WEB3FORMS_KEY = '5159f1ea-f52a-415a-ad73-16c642e06603';

const fiche = document.querySelector('.fiche');
const fTitle = document.querySelector('#f-title');
const fPrice = document.querySelector('#f-price');
const fImg = document.querySelector('#f-img');
const fZoom = document.querySelector('#f-zoom');
const fThumbs = document.querySelector('#f-thumbs');
const fSize = document.querySelector('#f-size');
const sizeButtons = document.querySelectorAll('.size-btn');
const fMsg = document.querySelector('#f-msg');
let current = null;
let selectedSize = '';

const setSize = size => {
  selectedSize = size;
  fSize.value = size;
  sizeButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.size === size));
};
sizeButtons.forEach(btn => btn.addEventListener('click', () => setSize(btn.dataset.size)));

// Noms des photos d'un produit : 1.png, 1.1.png, 1.2.png
const photoNames = id => [`${id}.png`, `${id}.1.png`, `${id}.2.png`];

// Ouvre la fiche au clic sur la photo
document.querySelectorAll('.product-photo').forEach(link => link.addEventListener('click', e => {
  e.preventDefault();
  current = link.closest('.product');
  const id = current.dataset.id;
  const price = (current.dataset.price || 'SUR DEMANDE').trim();
  fTitle.textContent = current.querySelector('.product-number').textContent.trim();
  fPrice.textContent = price;
  fZoom.classList.remove('zoomed');
  fMsg.textContent = '';
  fImg.src = `${id}.png`;
  fThumbs.innerHTML = '';
  photoNames(id).forEach(name => {
    const t = new Image();
    t.onload = () => fThumbs.appendChild(t);
    t.onclick = () => { fImg.src = name; fZoom.classList.remove('zoomed'); };
    t.src = name;
  });
  const cardSelect = current.querySelector('select');
  fSize.innerHTML = cardSelect.innerHTML;
  setSize(cardSelect.value || '');
  fiche.showModal();
}));

document.querySelector('#f-close').onclick = () => fiche.close();
document.querySelector('#f-close-top').onclick = () => fiche.close();
fZoom.onclick = () => fZoom.classList.toggle('zoomed');

// Valide la commande et envoie l'email
document.querySelector('#f-ok').onclick = () => {
  const v = sel => document.querySelector(sel).value.trim();
  const data = {
    produit: current.querySelector('.product-number').textContent.trim(),
    prix: (current.dataset.price || 'SUR DEMANDE').trim(),
    nom: v('#f-name'),
    prenom: v('#f-first'),
    wilaya: v('#f-wilaya'),
    taille: selectedSize || fSize.value,
    telephone: v('#f-phone')
  };
  if (Object.values(data).some(x => !x)) { fMsg.textContent = 'Remplissez tous les champs et choisissez la taille.'; return; }
  fMsg.textContent = 'Envoi en cours...';
  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject: 'Nouvelle commande LUXÉRA', ...data })
  })
    .then(r => r.json())
    .then(res => { fMsg.textContent = res.success ? 'Commande validée. Merci !' : 'Erreur, réessayez.'; })
    .catch(() => { fMsg.textContent = 'Erreur, réessayez.'; });
};
