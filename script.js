// Scroll reveal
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

// Barre de progression, lumière curseur, effets desktop
const progressBar = document.querySelector('.scroll-progress span');
const updateProgress = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const value = max > 0 ? (window.scrollY / max) * 100 : 0;
  if (progressBar) progressBar.style.width = `${value}%`;
};
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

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

filters.forEach(button => button.addEventListener('click', () => {
  products.forEach((product, index) => {
    if (!product.classList.contains('hidden')) {
      product.style.transitionDelay = `${Math.min(index * 90, 450)}ms`;
    }
  });
}));

// ===== COMMANDE =====
const WHATSAPP = '213780248016';
const WEB3FORMS_KEY = '5159f1ea-f52a-415a-ad73-16c642e06603';

// Photos : 1.png (principale), puis 1.1.png, 1.2.png, 1.3.png
document.querySelectorAll('.thumbs').forEach(box => {
  const id = box.dataset.id;
  const main = box.closest('.product').querySelector('.product-photo img');
  main.addEventListener('error', () => { main.style.visibility = 'hidden'; });
  if (main.complete && !main.naturalWidth) main.style.visibility = 'hidden';
  [`${id}.png`, `${id}.1.png`, `${id}.2.png`, `${id}.3.png`].forEach((name, i) => {
    const t = new Image();
    t.alt = `Photo ${i + 1}`;
    t.style.order = i;
    t.onload = () => box.appendChild(t);
    t.onclick = () => { main.src = name; main.style.visibility = ''; };
    t.src = name;
  });
});

// Panier
const cart = [];
const dialog = document.querySelector('.cart');
const msg = document.querySelector('#cart-msg');
function drawCart() {
  document.querySelector('#count').textContent = cart.length;
  const list = document.querySelector('#cart-items');
  list.textContent = cart.length ? '' : 'Votre panier est vide.';
  cart.forEach((item, i) => {
    const line = document.createElement('div');
    line.className = 'cart-line';
    line.textContent = `${item.name} — taille ${item.size}`;
    const del = document.createElement('button');
    del.textContent = 'RETIRER';
    del.onclick = () => { cart.splice(i, 1); drawCart(); };
    line.appendChild(del);
    list.appendChild(line);
  });
}
document.querySelectorAll('.add').forEach(button => button.addEventListener('click', () => {
  const card = button.closest('.product');
  const size = card.querySelector('select').value;
  if (!size) { button.textContent = 'CHOISISSEZ LA TAILLE'; return; }
  cart.push({ name: 'Article ' + card.querySelector('.product-number').textContent.trim(), size });
  button.textContent = 'AJOUTÉ ✓';
  drawCart();
}));
document.querySelector('.cart-open').onclick = () => { msg.textContent = ''; dialog.showModal(); };
document.querySelector('#cart-close').onclick = () => dialog.close();
document.querySelector('#send').onclick = () => {
  const [name, phone, city] = ['#c-name', '#c-phone', '#c-city'].map(s => document.querySelector(s).value.trim());
  if (!cart.length || !name || !phone || !city) { msg.textContent = 'Ajoutez un article et remplissez les trois champs.'; return; }
  const text = `Bonjour LUXÉRA, je commande :\n${cart.map(c => `- ${c.name}, taille ${c.size}`).join('\n')}\nNom : ${name}\nTéléphone : ${phone}\nAdresse : ${city}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
};
drawCart();

// ===== FICHE PRODUIT (ouvre au clic) + REÇU PAR EMAIL =====
const fiche = document.querySelector('.fiche');
let current = null;
document.querySelectorAll('.product-photo').forEach(link => link.addEventListener('click', e => {
  e.preventDefault();
  current = link.closest('.product');
  document.querySelector('#f-img').src = current.querySelector('.product-photo img').src;
  document.querySelector('#f-size').innerHTML = current.querySelector('select').innerHTML;
  document.querySelector('#f-msg').textContent = '';
  fiche.showModal();
}));
document.querySelector('#f-close').onclick = () => fiche.close();
document.querySelector('#f-ok').onclick = () => {
  const v = id => document.querySelector(id).value.trim();
  const data = {
    produit: current.querySelector('.product-number').textContent.trim(),
    nom: v('#f-name'),
    prenom: v('#f-first'),
    wilaya: v('#f-wilaya'),
    taille: v('#f-size'),
    telephone: v('#f-phone')
  };
  if (Object.values(data).some(x => !x)) { document.querySelector('#f-msg').textContent = 'Remplissez tous les champs et choisissez la taille.'; return; }
  document.querySelector('#f-msg').textContent = 'Envoi en cours...';
  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject: 'Nouvelle commande LUXÉRA', ...data })
  })
    .then(r => r.json())
    .then(res => { document.querySelector('#f-msg').textContent = res.success ? 'Commande validée. Merci !' : 'Erreur, réessayez.'; })
    .catch(() => { document.querySelector('#f-msg').textContent = 'Erreur, réessayez.'; });
};
