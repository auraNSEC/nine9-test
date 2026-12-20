/* =========================================================
   NINE9 CORNER — main.js
   Vanilla JS, zero dependencies.
   Sections: data → utils → menu → cart → interactions → boot
   ========================================================= */
(() => {
  'use strict';

  /* ---------------------------------------------------------
     1. DATA
     --------------------------------------------------------- */
  const MENU = [
    {
      id: 'sgn-01', name: 'Nine9 Latte', cat: 'signature', price: 32000, rating: 4.9,
      tag: 'Best Seller',
      desc: 'Espresso double shot, susu segar, sirup gula aren rumahan. Manisnya pas, tidak menutupi rasa kopi.',
      meta: ['Hot / Iced', 'Medium'],
      img: 'foto/menu-sgn-01-nine9-latte.jpg'
    },
    {
      id: 'sgn-02', name: 'Kopi Susu Pandan', cat: 'signature', price: 34000, rating: 4.8,
      tag: 'Signature',
      desc: 'House blend dengan infus pandan dan susu oat. Aroma wangi, finish bersih.',
      meta: ['Iced', 'Sweet'],
      img: 'foto/menu-sgn-02-kopi-susu-pandan.jpg'
    },
    {
      id: 'sgn-03', name: 'Cold Brew Aren', cat: 'signature', price: 36000, rating: 4.9,
      tag: 'Favorite',
      desc: 'Diekstraksi dingin 18 jam, rendah asam, dengan gula aren cair. Segar sampai tetes terakhir.',
      meta: ['Iced', '18 jam'],
      img: 'foto/menu-sgn-03-cold-brew-aren.jpg'
    },
    {
      id: 'esp-01', name: 'Espresso', cat: 'espresso', price: 24000, rating: 4.7,
      tag: '',
      desc: 'Dua shot ristretto dari house blend: cokelat hitam, almond, sedikit jeruk.',
      meta: ['Hot', 'Strong'],
      img: 'foto/menu-esp-01-espresso.jpg'
    },
    {
      id: 'esp-02', name: 'Cappuccino', cat: 'espresso', price: 30000, rating: 4.8,
      tag: '',
      desc: 'Perbandingan klasik 1:1:1. Microfoam tebal, cocok untuk pagi yang lambat.',
      meta: ['Hot', 'Creamy'],
      img: 'foto/menu-esp-02-cappuccino.jpg'
    },
    {
      id: 'esp-03', name: 'Americano', cat: 'espresso', price: 26000, rating: 4.6,
      tag: '',
      desc: 'Espresso dan air mineral panas. Bersih, tegas, tanpa gula.',
      meta: ['Hot / Iced', 'Light'],
      img: 'foto/menu-esp-03-americano.jpg'
    },
    {
      id: 'esp-04', name: 'Flat White', cat: 'espresso', price: 31000, rating: 4.8,
      tag: '',
      desc: 'Double ristretto dan susu steamed tipis. Rasio kopi lebih dominan.',
      meta: ['Hot', 'Bold'],
      img: 'foto/menu-esp-04-flat-white.jpg'
    },
    {
      id: 'dsr-01', name: 'Red Velvet Cake', cat: 'dessert', price: 28000, rating: 4.9,
      tag: 'Best Seller',
      desc: 'Sponge red velvet lembut dengan cream cheese frosting asam-manis yang seimbang.',
      meta: ['Cold', 'Homemade'],
      img: 'foto/redvelvet.jpg'
    },
    {
      id: 'dsr-02', name: 'Choco Lava Cake', cat: 'dessert', price: 32000, rating: 4.8,
      tag: 'Warm',
      desc: 'Cake cokelat dengan lelehan lava dark chocolate 70%, disajikan hangat dengan es krim vanila.',
      meta: ['Hot', 'Rich Chocolate'],
      img: 'foto/galeri-pairing.jpg'
    },
    {
      id: 'dsr-03', name: 'Tiramisu Slice', cat: 'dessert', price: 30000, rating: 4.7,
      tag: 'Classic',
      desc: 'Ladyfinger berendam espresso, lapisan mascarpone creamy, dan taburan kakao premium.',
      meta: ['Cold', 'Coffee Pairing'],
      img: 'foto/galeri-latte-art.jpg'
    },
    {
      id: 'non-01', name: 'Matcha Latte', cat: 'nonkopi', price: 33000, rating: 4.8,
      tag: '',
      desc: 'Matcha ceremonial grade dari Uji, dikocok manual, susu segar.',
      meta: ['Hot / Iced', 'No Caffeine?'],
      img: 'foto/menu-non-01-matcha-latte.jpg'
    },
    {
      id: 'non-02', name: 'Cokelat Belanda', cat: 'nonkopi', price: 30000, rating: 4.7,
      tag: '',
      desc: 'Dark chocolate 70% dilelehkan dengan susu. Kental, tidak terlalu manis.',
      meta: ['Hot', 'Rich'],
      img: 'foto/menu-non-02-cokelat-belanda.jpg'
    },
    {
      id: 'non-03', name: 'Teh Serai Madu', cat: 'nonkopi', price: 26000, rating: 4.6,
      tag: '',
      desc: 'Serai segar, jahe muda, madu hutan. Pereda paling jujur setelah hujan.',
      meta: ['Hot', 'Caffeine Free'],
      img: 'foto/menu-non-03-teh-serai-madu.jpg'
    },
    {
      id: 'mkn-01', name: 'RiceBowl Blackpaper', cat: 'makanan', price: 28000, rating: 4.8,
      tag: 'Best Seller',
      desc: 'Perpaduan nasi hangat dengan potongan ayam yang renyah berbalut saus blackpaper yang gurish manis.',
      meta: ['Savory Dish', 'Fresh'],
      img: 'foto/menu-mkn-01-ricebowl-blackpaper.png'
    },
    {
      id: 'mkn-02', name: 'Spaghetti Bolognese', cat: 'makanan', price: 25000, rating: 4.9,
      tag: '',
      desc: 'Pasta lembut berpadu saus daging cincang gurih dan taburan keju parut berlimpah',
      meta: ['Pasta', 'Savory & Tangy'],
      img: 'foto/menu-mkn-02-spaghetti-bolognese.png'
    },
    {
      id: 'mkn-03', name: 'Mix Plater', cat: 'makanan', 'price': 28000, rating: 4.7,
      tag: 'snack',
      desc: 'Kentang goreng renyah bertabur parsley, nugget ayam crispy, sosis goreng, dan otak-otak.',
      meta: ['Toast', 'Local'],
      img: 'foto/mkn-mixplater.jpg'
    }
  ];

  const WA_NUMBER = '6281234567890'; // ganti dengan nomor WhatsApp kedai
  const STORE_KEY = 'nine9-corner-cart';
  const TAX_RATE = 0.1;

  /* ---------------------------------------------------------
     2. UTILS
     --------------------------------------------------------- */
  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const rupiah = (n) => 'Rp ' + n.toLocaleString('id-ID');

  const store = {
    get() {
      try {
        const raw = localStorage.getItem(STORE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed.filter(i => i && i.id && i.qty > 0) : [];
      } catch { return []; }
    },
    set(items) {
      try { localStorage.setItem(STORE_KEY, JSON.stringify(items)); } catch { /* quota / private mode */ }
    }
  };

  const byId = (id) => MENU.find(m => m.id === id);

  /* ---------------------------------------------------------
     3. TOAST
     --------------------------------------------------------- */
  const toastWrap = $('#toastWrap');
  function toast(html) {
    if (!toastWrap) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = html;
    toastWrap.appendChild(el);
    setTimeout(() => {
      el.classList.add('is-out');
      el.addEventListener('animationend', () => el.remove(), { once: true });
    }, 2200);
  }

  /* ---------------------------------------------------------
     4. MENU RENDER + FILTER
     --------------------------------------------------------- */
  const grid = $('#menuGrid');
  const tabsEl = $('#menuTabs');

  function cardHTML(item, index) {
    const tagCls = item.tag === 'Best Seller' || item.tag === 'Favorite' ? 'card__tag card__tag--hot' : 'card__tag';
    return `
      <article class="card" data-cat="${item.cat}" style="animation-delay:${index * 40}ms">
        <div class="card__img">
          <img src="${item.img}" alt="${item.name}" loading="lazy" width="700" height="480" />
          ${item.tag ? `<span class="${tagCls}">${item.tag}</span>` : ''}
        </div>
        <div class="card__body">
          <div class="card__title">
            <h3>${item.name}</h3>
            <span class="card__price">${rupiah(item.price)}</span>
          </div>
          <p class="card__desc">${item.desc}</p>
          <div class="card__meta">${item.meta.map(m => `<span>${m}</span>`).join('')}</div>
          <div class="card__foot">
            <span class="card__rating">★ <b>${item.rating.toFixed(1)}</b></span>
            <button class="add-btn" data-add="${item.id}" aria-label="Tambah ${item.name} ke keranjang">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
              Tambah
            </button>
          </div>
        </div>
      </article>`;
  }

  function renderMenu(cat = 'all') {
    if (!grid) return;
    const list = cat === 'all' ? MENU : MENU.filter(m => m.cat === cat);
    grid.innerHTML = list.map(cardHTML).join('') ||
      '<p style="color:var(--muted)">Menu untuk kategori ini belum tersedia.</p>';
  }

  if (tabsEl) {
    tabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.tab');
      if (!btn) return;
      $$('.tab', tabsEl).forEach(t => {
        t.classList.toggle('is-active', t === btn);
        t.setAttribute('aria-selected', String(t === btn));
      });
      renderMenu(btn.dataset.cat);
    });
  }

  /* ---------------------------------------------------------
     5. CART
     --------------------------------------------------------- */
  let cart = store.get();

  const cartEl      = $('#cart');
  const overlay     = $('#overlay');
  const cartBody    = $('#cartBody');
  const cartCount   = $('#cartCount');
  const cartSub     = $('#cartSubtotal');
  const cartTax     = $('#cartTax');
  const cartTotal   = $('#cartTotal');
  const checkoutBtn = $('#checkout');

  const subtotal = () => cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const countAll = () => cart.reduce((sum, i) => sum + i.qty, 0);

  function renderCart() {
    if (!cartBody) return;

    if (!cart.length) {
      cartBody.innerHTML =
        '<p class="cart__empty">Keranjang masih kosong.<br /><small>Pilih menu favoritmu dulu ya.</small></p>';
    } else {
      cartBody.innerHTML = cart.map(i => `
        <div class="cart-item">
          <img src="${i.img}" alt="" width="54" height="54" />
          <div>
            <p class="cart-item__name">${i.name}</p>
            <p class="cart-item__price">${rupiah(i.price * i.qty)}</p>
          </div>
          <div class="qty">
            <button data-dec="${i.id}" aria-label="Kurangi ${i.name}">−</button>
            <span>${i.qty}</span>
            <button data-inc="${i.id}" aria-label="Tambah ${i.name}">+</button>
          </div>
        </div>`).join('');
    }

    const sub = subtotal();
    const tax = Math.round(sub * TAX_RATE);
    if (cartSub) cartSub.textContent = rupiah(sub);
    if (cartTax) cartTax.textContent = rupiah(tax);
    if (cartTotal) cartTotal.textContent = rupiah(sub + tax);
    if (checkoutBtn) checkoutBtn.disabled = cart.length === 0;

    const n = countAll();
    if (cartCount) {
      cartCount.textContent = n;
      cartCount.classList.toggle('is-on', n > 0);
    }
    store.set(cart);
  }

  function addToCart(id) {
    const item = byId(id);
    if (!item) return;
    const line = cart.find(i => i.id === id);
    if (line) line.qty += 1;
    else cart.push({ id: item.id, name: item.name, price: item.price, img: item.img, qty: 1 });

    renderCart();
    toast(`<b>${item.name}</b> ditambahkan`);
  }

  function changeQty(id, delta) {
    const line = cart.find(i => i.id === id);
    if (!line) return;
    line.qty += delta;
    if (line.qty <= 0) cart = cart.filter(i => i.id !== id);
    renderCart();
  }

  function openCart(open) {
    if (!cartEl || !overlay) return;
    cartEl.classList.toggle('is-on', open);
    cartEl.setAttribute('aria-hidden', String(!open));
    overlay.hidden = !open;
    requestAnimationFrame(() => overlay.classList.toggle('is-on', open));
    document.body.classList.toggle('is-locked', open);
    if (open) cartEl.querySelector('.cart__close')?.focus();
  }

  /* delegated clicks: add / qty */
  document.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (add) { addToCart(add.dataset.add); return; }

    const inc = e.target.closest('[data-inc]');
    if (inc) { changeQty(inc.dataset.inc, 1); return; }

    const dec = e.target.closest('[data-dec]');
    if (dec) { changeQty(dec.dataset.dec, -1); }
  });

  $('#cartOpen')?.addEventListener('click', () => openCart(true));
  $('#cartClose')?.addEventListener('click', () => openCart(false));
  overlay?.addEventListener('click', () => openCart(false));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') openCart(false);
  });

  /* checkout → WhatsApp */
  checkoutBtn?.addEventListener('click', () => {
    if (!cart.length) return;
    const sub = subtotal();
    const tax = Math.round(sub * TAX_RATE);
    const lines = cart.map(i => `• ${i.name} x${i.qty} — ${rupiah(i.price * i.qty)}`).join('\n');
    const text =
      `Halo nine9 corner, saya mau pesan:\n\n${lines}\n\n` +
      `Subtotal: ${rupiah(sub)}\nPajak & layanan: ${rupiah(tax)}\n` +
      `Total: ${rupiah(sub + tax)}\n\nNama: \nAmbil di tempat / diantar: `;
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });

  /* ---------------------------------------------------------
     6. NAV / MOBILE MENU
     --------------------------------------------------------- */
  const nav = $('#nav');
  const burger = $('#burger');
  const navLinks = $('#navLinks');

  const onScroll = () => nav?.classList.toggle('is-stuck', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true });

  burger?.addEventListener('click', () => {
    const open = !navLinks.classList.contains('is-on');
    navLinks.classList.toggle('is-on', open);
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('is-locked', open);
  });

  navLinks?.addEventListener('click', (e) => {
    if (e.target.tagName !== 'A') return;
    navLinks.classList.remove('is-on');
    burger?.classList.remove('is-open');
    burger?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
  });

  /* ---------------------------------------------------------
     7. REVEAL ON SCROLL
     --------------------------------------------------------- */
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const siblings = [...(el.parentElement?.children || [])].filter(c => c.classList.contains('reveal'));
        const idx = Math.max(0, siblings.indexOf(el));
        el.style.setProperty('--d', `${Math.min(idx, 5) * 70}ms`);
        el.classList.add('in');
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* ---------------------------------------------------------
     8. TESTIMONIAL SLIDER
     --------------------------------------------------------- */
  const quotes = $$('.quote');
  const dotsWrap = $('#quoteDots');
  let qIndex = 0;
  let qTimer;

  function showQuote(i) {
    qIndex = (i + quotes.length) % quotes.length;
    quotes.forEach((q, idx) => q.classList.toggle('is-active', idx === qIndex));
    $$('button', dotsWrap).forEach((d, idx) => d.classList.toggle('is-on', idx === qIndex));
  }

  if (quotes.length && dotsWrap) {
    quotes.forEach((_, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', `Ulasan ${idx + 1}`);
      b.addEventListener('click', () => { showQuote(idx); restartQuotes(); });
      dotsWrap.appendChild(b);
    });
    showQuote(0);

    const restartQuotes = () => {
      clearInterval(qTimer);
      qTimer = setInterval(() => showQuote(qIndex + 1), 6000);
    };
    restartQuotes();
  }

  /* ---------------------------------------------------------
     9. OPEN / CLOSED STATUS
     --------------------------------------------------------- */
  /* jam operasional: index 0 = Senin … 6 = Minggu.
     close = 24 berarti tutup tengah malam. */
  const hours = [
    { open: 8,  close: 10 }, // Senin
    { open: 8,  close: 10 }, // Selasa
    { open: 8,  close: 10 }, // Rabu
    { open: 8,  close: 10 }, // Kamis
    { open: 8,  close: 10 }, // Jumat
    { open: 9,  close: 24 }, // Sabtu
    { open: 9,  close: 24 }  // Minggu
  ];

  const fmtHour = (h) => `${String(h % 24).padStart(2, '0')}.00`;

  function renderOpenStatus() {
    const el = $('#openNow');
    if (!el) return;
    const now = new Date();
    const day = now.getDay(); // 0 = Minggu
    const idx = day === 0 ? 6 : day - 1;
    const { open, close } = hours[idx];
    const h = now.getHours() + now.getMinutes() / 60;
    const isOpen = h >= open && h < close;
    const value = el.lastElementChild;

    if (value) {
      value.textContent = isOpen
        ? `Buka sekarang · tutup ${fmtHour(close)}`
        : `Tutup · buka ${fmtHour(open)}`;
    }
    el.classList.toggle('is-closed', !isOpen);
  }

  /* ---------------------------------------------------------
     10. NEWSLETTER
     --------------------------------------------------------- */
  const form = $('#newsletter');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = $('#email');
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
    input.classList.toggle('is-error', !ok);
    if (!ok) {
      toast('Email belum valid — cek lagi ya');
      input.focus();
      return;
    }
    toast('Terdaftar! <b>Diskon 15%</b> dikirim ke emailmu');
    form.reset();
  });

  /* ---------------------------------------------------------
     11. YEAH, FOOTER YEAR
     --------------------------------------------------------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------------------------------------------------------
     12. BOOT
     --------------------------------------------------------- */
  renderMenu('all');
  renderCart();
  onScroll();
  renderOpenStatus();
  setInterval(renderOpenStatus, 60_000);
})();
