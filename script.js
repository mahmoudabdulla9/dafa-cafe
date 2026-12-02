/* ═══════════════════════════════════════════════
   DAFA SETTINGS — change these when the real details arrive
   ═══════════════════════════════════════════════ */
const DAFA = {
  whatsapp: '',              // café WhatsApp number with country code, digits only, e.g. '201001234567'
  maps: 'https://maps.google.com/?q=Cairo,Egypt', // Google Maps link of the café (sample: Cairo)
  hours: { open: '08:00', close: '24:00' }, // daily hours (24h). Sample hours for now.
  timezone: 'Africa/Cairo',
};

const AR = document.documentElement.lang !== 'en';
const T = AR ? {
  open: 'مفتوح دلوقتي',
  closed: (t) => `مقفول · بنفتح ${t}`,
  hours: (o, c) => `كل يوم من ${o} لحد ${c}`,
  order: 'اطلب',
  orderAria: (n) => `اطلب ${n} على واتساب`,
  sizeGroup: 'المقاس',
  hello: 'أهلاً دفا 👋 عايز أطلب',
  line: (n, s) => `أهلاً دفا 👋 عايز أطلب: ${n}${s ? ` (${s})` : ''}`,
  cur: 'ج.م',
  am: 'الصبح', pm: 'بالليل', noon: 'الضهر', eve: 'العصر',
} : {
  open: 'Open now',
  closed: (t) => `Closed · opens ${t}`,
  hours: (o, c) => `Daily, ${o} – ${c}`,
  order: 'Order',
  orderAria: (n) => `Order ${n} on WhatsApp`,
  sizeGroup: 'Size',
  hello: 'Hi Dafa 👋 I’d like to order',
  line: (n, s) => `Hi Dafa 👋 I’d like to order: ${n}${s ? ` (${s})` : ''}`,
  cur: 'EGP',
};

const waLink = (text) => `https://wa.me/${DAFA.whatsapp}?text=${encodeURIComponent(text)}`;

// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const links = document.getElementById('nav-links');
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  toggle.setAttribute('aria-label', open ? (AR ? 'فتح القائمة' : 'Open menu') : (AR ? 'قفل القائمة' : 'Close menu'));
  links.classList.toggle('open', !open);
});
links.addEventListener('click', (e) => {
  if (e.target.closest('a') && links.classList.contains('open')) toggle.click();
});

// Header: capsule on scroll, hide going down, reading progress
const header = document.querySelector('.site-header');
const root = document.documentElement;
let lastY = window.scrollY;
const onScroll = () => {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 8);
  const max = root.scrollHeight - window.innerHeight;
  root.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);
  const delta = y - lastY;
  if (Math.abs(delta) > 6) {
    header.classList.toggle('hide', delta > 0 && y > 240 && !links.classList.contains('open'));
    lastY = y;
  }
};
window.addEventListener('scroll', onScroll, { passive: true });
header.addEventListener('focusin', () => header.classList.remove('hide'));
onScroll();

// Highlight the nav link of the section on screen
const navMap = new Map([...links.querySelectorAll('a[href^="#"]:not(.btn)')].map((a) => [a.getAttribute('href').slice(1), a]));
if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navMap.forEach((a, id) => a.classList.toggle('active', id === en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach((s) => spy.observe(s));
}

// Menu tabs (with arrow-key support)
const tabs = [...document.querySelectorAll('.tab')];
function selectTab(tab) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', (e) => {
    const step = AR ? { ArrowLeft: 1, ArrowRight: -1 } : { ArrowRight: 1, ArrowLeft: -1 };
    const dir = step[e.key];
    if (!dir) return;
    const next = tabs[(i + dir + tabs.length) % tabs.length];
    next.focus();
    selectTab(next);
  });
});

// Opening hours text + open/closed badge (Cairo time)
const toMin = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
function fmtTime(hhmm) {
  const [h0, m] = hhmm.split(':').map(Number);
  const h = h0 % 24;
  const h12 = ((h + 11) % 12) + 1;
  const mm = m ? `:${String(m).padStart(2, '0')}` : '';
  if (!AR) return `${h12}${mm} ${h < 12 ? 'AM' : 'PM'}`;
  const part = h < 5 ? T.pm : h < 12 ? T.am : h < 15 ? T.noon : h < 18 ? T.eve : T.pm; // 12–4 AM reads as "at night"
  return `${h12}${mm} ${part}`;
}
function cairoMinutes() {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: DAFA.timezone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const get = (t) => Number(parts.find((p) => p.type === t).value);
  return get('hour') * 60 + get('minute');
}
function updateOpenStatus() {
  const o = toMin(DAFA.hours.open), c = toMin(DAFA.hours.close), now = cairoMinutes();
  const isOpen = c > o ? now >= o && now < c : now >= o || now < c; // handles closing after midnight
  document.querySelectorAll('[data-open-status]').forEach((el) => {
    el.textContent = isOpen ? T.open : T.closed(fmtTime(DAFA.hours.open));
    el.classList.toggle('is-open', isOpen);
    el.hidden = false;
  });
}
document.querySelectorAll('[data-hours]').forEach((el) => { el.textContent = T.hours(fmtTime(DAFA.hours.open), fmtTime(DAFA.hours.close)); });
updateOpenStatus();
setInterval(updateOpenStatus, 60 * 1000);

// WhatsApp + map links
document.querySelectorAll('[data-wa]').forEach((a) => { a.href = waLink(T.hello); a.target = '_blank'; a.rel = 'noopener'; });
if (DAFA.maps) document.querySelectorAll('[data-map]').forEach((a) => { a.href = DAFA.maps; a.target = '_blank'; a.rel = 'noopener'; });

// Menu: size picker + order on WhatsApp for every item
function orderButton(name, getSize) {
  const a = document.createElement('a');
  a.className = 'order-btn';
  a.target = '_blank';
  a.rel = 'noopener';
  a.setAttribute('aria-label', T.orderAria(name));
  a.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19.1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><span></span>';
  a.querySelector('span').textContent = T.order;
  const refresh = () => { a.href = waLink(T.line(name, getSize())); };
  refresh();
  return { a, refresh };
}

document.querySelectorAll('.dish[data-name]').forEach((li, idx) => {
  const name = li.dataset.name;
  const prices = li.dataset.prices.split('|');
  const sizes = li.dataset.sizes ? li.dataset.sizes.split('|') : [];
  let current = Number(li.dataset.default || 0);
  const priceEl = li.querySelector('.price b');
  const actions = document.createElement('div');
  actions.className = 'dish-actions';
  const order = orderButton(name, () => (sizes.length ? sizes[current] : ''));

  if (sizes.length) {
    const group = document.createElement('div');
    group.className = 'sizes';
    group.setAttribute('role', 'radiogroup');
    group.setAttribute('aria-label', `${T.sizeGroup} — ${name}`);
    const buttons = sizes.map((label, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'size';
      b.textContent = label;
      b.setAttribute('role', 'radio');
      b.addEventListener('click', () => { current = i; paint(); });
      group.appendChild(b);
      return b;
    });
    const paint = () => {
      buttons.forEach((b, i) => { b.setAttribute('aria-checked', String(i === current)); b.tabIndex = i === current ? 0 : -1; });
      priceEl.textContent = prices[current];
      priceEl.classList.remove('bump'); void priceEl.offsetWidth; priceEl.classList.add('bump');
      order.refresh();
    };
    group.addEventListener('keydown', (e) => {
      const step = { ArrowLeft: AR ? 1 : -1, ArrowRight: AR ? -1 : 1 }[e.key];
      if (!step) return;
      e.preventDefault();
      current = (current + step + sizes.length) % sizes.length;
      paint();
      buttons[current].focus();
    });
    paint();
    actions.appendChild(group);
  }
  actions.appendChild(order.a);
  li.querySelector('.dish-body').appendChild(actions);
});

document.querySelectorAll('.sig-card[data-name]').forEach((card) => {
  const order = orderButton(card.dataset.name, () => '');
  order.a.classList.add('order-btn-light');
  card.appendChild(order.a);
});

document.getElementById('year').textContent = new Date().getFullYear();

// Hero parallax: sun, beans and cup follow the pointer a little
const art = document.querySelector('.hero-art');
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (art && !calm && window.matchMedia('(pointer: fine)').matches) {
  const hero = document.querySelector('.hero');
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    art.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    art.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  });
  hero.addEventListener('pointerleave', () => { art.style.setProperty('--px', 0); art.style.setProperty('--py', 0); });
}
