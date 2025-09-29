// Minimal progressive enhancement (no frameworks)
(function(){
  const qs = s => document.querySelector(s);
  const qsa = s => Array.from(document.querySelectorAll(s));

  // Mobile menu toggle
  const toggle = qs('[data-menu-toggle]');
  const panel = qs('[data-mobile-menu]');
  if(toggle && panel){
    toggle.addEventListener('click', ()=>{
      panel.hidden = !panel.hidden;
      toggle.setAttribute('aria-expanded', String(!panel.hidden));
    });
  }

  // Active nav link on scroll
  const sections = qsa('section[id]');
  const navLinks = new Map(qsa('a[href^="#"]').map(a => [a.getAttribute('href')?.slice(1), a]));
  const onScroll = () => {
    let current = null;
    sections.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      if(rect.top <= 120 && rect.bottom >= 200){ current = sec.id; }
    });
    navLinks.forEach((a, id) => a.classList.toggle('active', id === current));
  };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Scroll reveal
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(e.isIntersecting){ e.target.classList.add('is-visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  qsa('.reveal').forEach(el => io.observe(el));

  // Theme toggle (light/dark)
  const btn = qs('[data-theme-toggle]');
  const root = document.documentElement;
  const KEY = 'site-theme';
  const apply = (mode) => {
    root.classList.toggle('theme-light', mode === 'light');
    root.classList.toggle('theme-dark', mode === 'dark');
  };
  const saved = localStorage.getItem(KEY);
  if(saved){ apply(saved); }
  if(btn){
    btn.addEventListener('click', () => {
      const next = root.classList.contains('theme-dark') ? 'light' : 'dark';
      apply(next); localStorage.setItem(KEY, next);
    });
  }
})();
