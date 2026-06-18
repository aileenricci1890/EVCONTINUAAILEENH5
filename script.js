/* =========================================================
   LEEN SUSHI — script.js
   Slider, carrito, modo oscuro, menú, formulario, animaciones, clima
   ========================================================= */

// ---------- Iniciar AOS (animaciones de scroll) ----------
// DESPUÉS:
document.addEventListener('DOMContentLoaded', () => {
  if (window.AOS) {
    AOS.init({ duration: 800, once: true, offset: 80, disable: false });
  }
  document.getElementById('year').textContent = new Date().getFullYear();
});

// =========================================================
// NAVBAR (scroll + menú móvil)
// =========================================================
const navbar    = document.getElementById('navbar');
const navLinks  = document.getElementById('navLinks');
const hamburger = document.getElementById('hamburger');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

hamburger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', open);
});

navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => navLinks.classList.remove('open'))
);

// =========================================================
// HERO SLIDER
// =========================================================
const slides        = document.querySelectorAll('.slide');
const dotsContainer = document.getElementById('sliderDots');
let currentSlide    = 0;
let slideInterval;

slides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.setAttribute('aria-label', `Ir al slide ${i + 1}`);
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goToSlide(i));
  dotsContainer.appendChild(dot);
});

function goToSlide(i) {
  slides[currentSlide].classList.remove('active');
  dotsContainer.children[currentSlide].classList.remove('active');
  currentSlide = (i + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  dotsContainer.children[currentSlide].classList.add('active');
}
function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }
function startAuto() { slideInterval = setInterval(nextSlide, 6000); }
function stopAuto()  { clearInterval(slideInterval); }

document.getElementById('nextSlide').addEventListener('click', () => { nextSlide(); stopAuto(); startAuto(); });
document.getElementById('prevSlide').addEventListener('click', () => { prevSlide(); stopAuto(); startAuto(); });
startAuto();

document.querySelector('.hero').addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') nextSlide();
  if (e.key === 'ArrowLeft')  prevSlide();
});

// =========================================================
// MODO OSCURO
// =========================================================
const themeToggle = document.getElementById('themeToggle');
const savedTheme  = localStorage.getItem('leen-theme');
if (savedTheme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
updateThemeIcon();

themeToggle.addEventListener('click', () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  if (isDark) {
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('leen-theme', 'light');
  } else {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('leen-theme', 'dark');
  }
  updateThemeIcon();
});

function updateThemeIcon() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  themeToggle.innerHTML = isDark
    ? '<i class="fa-solid fa-sun"></i>'
    : '<i class="fa-solid fa-moon"></i>';
}

// =========================================================
// DATOS DE PRODUCTOS
// =========================================================
const products = [
  {
    id: 1,
    name: 'Nigiri de Salmón',
    cat: 'nigiri',
    price: 8.5,
    desc: 'Nigiri prensado a mano con salmón atlántico premium.',
    tag: 'Más vendido',
    img: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&q=80'
  },
  {
    id: 2,
    name: 'Nigiri de Atún',
    cat: 'nigiri',
    price: 9.5,
    desc: 'Atún akami sobre arroz caliente sazonado.',
    img: 'https://i.pinimg.com/736x/60/fb/aa/60fbaad9ad3783d8b5b56ab4f29ab7f4.jpg'
  },
  {
    id: 3,
    name: 'Dragon Roll',
    cat: 'rolls',
    price: 16.0,
    desc: 'Anguila y pepino cubiertos con aguacate y tobiko.',
    tag: 'Firma',
    img: 'https://images.unsplash.com/photo-1559410545-0bdcd187e0a6?w=400&q=80'
  },
  {
    id: 4,
    name: 'Spicy Tuna Roll',
    cat: 'rolls',
    price: 13.5,
    desc: 'Atún picado, mayonesa picante y cebollín.',
    img: 'https://images.unsplash.com/photo-1562802378-063ec186a863?w=400&q=80'
  },
  {
    id: 5,
    name: 'Rainbow Roll',
    cat: 'rolls',
    price: 17.5,
    desc: 'California roll cubierto con sashimi variado.',
    img: 'https://images.unsplash.com/photo-1534482421-64566f976cfa?w=400&q=80'
  },
  {
    id: 6,
    name: 'Sashimi de Salmón',
    cat: 'sashimi',
    price: 14.0,
    desc: 'Cinco láminas de salmón fresco cortadas a mano.',
    img: 'https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=400&q=80'
  },
  {
    id: 7,
    name: 'Sashimi Mixto',
    cat: 'sashimi',
    price: 24.0,
    desc: 'Selección del chef de sashimi de temporada.',
    tag: 'Premium',
    img: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=400&q=80'
  },
  {
    id: 8,
    name: 'Set Omakase',
    cat: 'sets',
    price: 49.0,
    desc: '12 piezas de la elección diaria del chef.',
    tag: 'Elección del chef',
    img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80'
  },
  {
    id: 9,
    name: 'Set Especial Leen',
    cat: 'sets',
    price: 38.0,
    desc: '8 nigiri, 6 rolls y sopa miso.',
    img: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&q=80'
  },
  {
    id: 10,
    name: 'Té Verde',
    cat: 'drinks',
    price: 4.5,
    desc: 'Sencha japonés premium.',
    img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80'
  },
  {
    id: 11,
    name: 'Sake (Junmai)',
    cat: 'drinks',
    price: 12.0,
    desc: '180ml de sake junmai frío.',
    img: 'https://i.pinimg.com/736x/f6/db/78/f6db782765b6bb4058e6ce8a1252575a.jpg'
  },
  {
    id: 12,
    name: 'Limonada de Yuzu',
    cat: 'drinks',
    price: 5.5,
    desc: 'Refrescante mezcla de yuzu y cítricos.',
    img: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&q=80'
  },
];

const featured = [products[2], products[6], products[7], products[4]];

// =========================================================
// RENDERIZAR TARJETAS DE PRODUCTOS
// =========================================================
function productCard(p) {
  return `
    <article class="card" data-aos="fade-up">
      <div class="card-img">
        ${p.tag ? `<span class="card-tag">${p.tag}</span>` : ''}
        <img src="${p.img || ''}" alt="${p.name}">
      </div>
      <div class="card-body">
        <span class="card-cat">${p.cat}</span>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.desc}</p>
        <div class="card-foot">
          <span class="price">$${p.price.toFixed(2)}</span>
          <button class="add-btn" data-id="${p.id}" aria-label="Agregar ${p.name} al carrito">
            <i class="fa-solid fa-plus"></i> Agregar
          </button>
        </div>
      </div>
    </article>
  `;
}

document.getElementById('featuredGrid').innerHTML = featured.map(productCard).join('');

const menuGrid = document.getElementById('menuGrid');

function renderMenu(filter = 'all') {
  const list = filter === 'all' ? products : products.filter(p => p.cat === filter);
  menuGrid.innerHTML = list.map(productCard).join('');
}
renderMenu();

// Filtros del menú
document.querySelectorAll('.filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.filter.active').classList.remove('active');
    btn.classList.add('active');
    renderMenu(btn.dataset.filter);
  });
});

// =========================================================
// CARRITO DE COMPRAS (persistido en LocalStorage)
// =========================================================
const CART_KEY     = 'leen-cart';
let cart           = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
const cartDrawer   = document.getElementById('cartDrawer');
const cartBackdrop = document.getElementById('cartBackdrop');
const cartBtn      = document.getElementById('cartBtn');
const closeCart    = document.getElementById('closeCart');
const cartItemsEl  = document.getElementById('cartItems');
const cartCount    = document.getElementById('cartCount');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartDelivery = document.getElementById('cartDelivery');
const cartTotal    = document.getElementById('cartTotal');

cartBtn.addEventListener('click', openCart);
closeCart.addEventListener('click', closeCartFn);
cartBackdrop.addEventListener('click', closeCartFn);

function openCart() {
  cartDrawer.classList.add('open');
  cartBackdrop.classList.add('show');
  cartDrawer.setAttribute('aria-hidden', 'false');
}
function closeCartFn() {
  cartDrawer.classList.remove('open');
  cartBackdrop.classList.remove('show');
  cartDrawer.setAttribute('aria-hidden', 'true');
}

// Delegación de eventos — botón "Agregar al carrito"
document.addEventListener('click', e => {
  const addBtn = e.target.closest('.add-btn');
  if (addBtn) addToCart(parseInt(addBtn.dataset.id));
});

function addToCart(id) {
  const product  = products.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ ...product, qty: 1 });
  saveCart();
  renderCart();
  toast(`${product.name} añadido al carrito`);
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
}

function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function renderCart() {
  cartCount.textContent = cart.reduce((s, i) => s + i.qty, 0);

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="cart-empty">Tu carrito está vacío.<br/>¡Agrega algo delicioso! 🍣</p>`;
  } else {
    cartItemsEl.innerHTML = cart.map(i => `
      <div class="cart-item">
        <img class="cart-item-img" src="${i.img || ''}" alt="${i.name}">
        <div class="cart-item-info">
          <strong>${i.name}</strong>
          <span class="price">$${(i.price * i.qty).toFixed(2)}</span>
          <div class="qty">
            <button data-act="dec" data-id="${i.id}" aria-label="Disminuir cantidad">−</button>
            <span>${i.qty}</span>
            <button data-act="inc" data-id="${i.id}" aria-label="Aumentar cantidad">+</button>
          </div>
        </div>
        <button class="remove" data-act="rm" data-id="${i.id}" aria-label="Eliminar ${i.name}">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `).join('');
  }

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = subtotal > 0 && subtotal < 50 ? 4.99 : 0;
  cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
  cartDelivery.textContent = delivery === 0 && subtotal > 0 ? 'Gratis' : `$${delivery.toFixed(2)}`;
  cartTotal.textContent    = `$${(subtotal + delivery).toFixed(2)}`;
}

cartItemsEl.addEventListener('click', e => {
  const btn = e.target.closest('button[data-act]');
  if (!btn) return;
  const id = parseInt(btn.dataset.id);
  if (btn.dataset.act === 'inc') changeQty(id,  1);
  if (btn.dataset.act === 'dec') changeQty(id, -1);
  if (btn.dataset.act === 'rm')  removeItem(id);
});

document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (cart.length === 0) return toast('Tu carrito está vacío');
  toast('¡Pago próximamente — gracias por tu pedido!');
  cart = [];
  saveCart();
  renderCart();
  closeCartFn();
});

renderCart();

// =========================================================
// TOAST (notificaciones)
// =========================================================
const toastEl = document.getElementById('toast');
let toastTimer;

function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
}

// =========================================================
// VALIDACIÓN DEL FORMULARIO DE CONTACTO
// =========================================================
const form       = document.getElementById('contactForm');
const successMsg = document.getElementById('formSuccess');

form.addEventListener('submit', e => {
  e.preventDefault();
  form.querySelectorAll('.error').forEach(el => (el.textContent = ''));
  successMsg.hidden = true;

  const name    = form.cname.value.trim();
  const email   = form.cemail.value.trim();
  const message = form.cmessage.value.trim();
  let valid = true;

  if (name.length < 2) {
    setError('cname', 'Por favor ingresa tu nombre (mínimo 2 caracteres).');
    valid = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setError('cemail', 'Por favor ingresa un correo electrónico válido.');
    valid = false;
  }
  if (message.length < 10) {
    setError('cmessage', 'El mensaje debe tener al menos 10 caracteres.');
    valid = false;
  }
  if (!valid) return;

  successMsg.hidden = false;
  form.reset();
  toast('Mensaje enviado correctamente');
});

function setError(field, msg) {
  document.querySelector(`.error[data-for="${field}"]`).textContent = msg;
}

// =========================================================
// NEWSLETTER
// =========================================================
document.getElementById('newsletterForm').addEventListener('submit', e => {
  e.preventDefault();
  const input = e.target.querySelector('input');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
    return toast('Por favor ingresa un correo electrónico válido');
  }
  toast('¡Suscrito! Bienvenido a Leen Sushi 🍣');
  input.value = '';
});

// =========================================================
// API DE CLIMA — Open-Meteo (sin API key)
// Ubicación: La Paz, Bolivia
// =========================================================
async function fetchWeather() {
  const lat = -16.5;
  const lon = -68.15;
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weathercode&timezone=America%2FLa_Paz`;

  const weatherDescriptions = {
    0:  'Despejado',
    1:  'Mayormente despejado',
    2:  'Parcialmente nublado',
    3:  'Nublado',
    45: 'Neblina',
    48: 'Neblina con escarcha',
    51: 'Llovizna ligera',
    53: 'Llovizna moderada',
    55: 'Llovizna intensa',
    61: 'Lluvia ligera',
    63: 'Lluvia moderada',
    65: 'Lluvia intensa',
    71: 'Nieve ligera',
    73: 'Nieve moderada',
    75: 'Nieve intensa',
    80: 'Chubascos ligeros',
    81: 'Chubascos moderados',
    82: 'Chubascos fuertes',
    95: 'Tormenta eléctrica',
    99: 'Tormenta con granizo',
  };

  try {
    const res  = await fetch(url);
    const data = await res.json();
    const cur  = data.current;

    const temp     = Math.round(cur.temperature_2m);
    const humidity = cur.relative_humidity_2m;
    const code     = cur.weathercode;
    const desc     = weatherDescriptions[code] || 'Clima variable';

    document.getElementById('weatherTemp').textContent     = `${temp}°C`;
    document.getElementById('weatherHumidity').textContent = `${humidity}%`;
    document.getElementById('weatherDesc').textContent     = desc;
  } catch {
    document.getElementById('weatherDesc').textContent = 'Sin datos de clima';
  }
}

fetchWeather();
setInterval(fetchWeather, 10 * 60 * 1000);