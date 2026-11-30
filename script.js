// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const links = document.getElementById('nav-links');
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  toggle.setAttribute('aria-label', open ? 'فتح القائمة' : 'قفل القائمة');
  links.classList.toggle('open', !open);
});
links.addEventListener('click', (e) => {
  if (e.target.closest('a') && links.classList.contains('open')) toggle.click();
});

// Header border + reading progress on scroll
const header = document.querySelector('.site-header');
const root = document.documentElement;
const onScroll = () => {
  header.classList.toggle('scrolled', window.scrollY > 8);
  const max = root.scrollHeight - window.innerHeight;
  root.style.setProperty('--p', max > 0 ? (window.scrollY / max).toFixed(4) : 0);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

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
    // RTL: ArrowLeft moves forward
    const dir = { ArrowLeft: 1, ArrowRight: -1 }[e.key];
    if (!dir) return;
    const next = tabs[(i + dir + tabs.length) % tabs.length];
    next.focus();
    selectTab(next);
  });
});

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

document.getElementById('year').textContent = new Date().getFullYear();
