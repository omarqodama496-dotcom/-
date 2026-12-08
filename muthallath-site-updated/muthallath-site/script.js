(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const closeMenu = () => {
    if (!toggle || !nav) return;
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'فتح القائمة');
    toggle.textContent = '☰';
    document.body.classList.remove('menu-open');
  };

  if (toggle && nav) {
    toggle.setAttribute('aria-controls', 'primary-navigation');
    nav.id = 'primary-navigation';
    toggle.addEventListener('click', () => {
      const opened = !nav.classList.contains('open');
      nav.classList.toggle('open', opened);
      toggle.setAttribute('aria-expanded', String(opened));
      toggle.setAttribute('aria-label', opened ? 'إغلاق القائمة' : 'فتح القائمة');
      toggle.textContent = opened ? '×' : '☰';
      document.body.classList.toggle('menu-open', opened);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMenu();
    });
    document.addEventListener('click', event => {
      if (nav.classList.contains('open') && !nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1120) closeMenu();
    }, { passive: true });
  }

  document.documentElement.classList.add('js-enabled');
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Defer below-the-fold images and avoid layout shifts.
  document.querySelectorAll('img').forEach(img => {
    if (!img.hasAttribute('decoding')) img.decoding = 'async';
    if (!img.closest('.hero') && !img.hasAttribute('loading')) img.loading = 'lazy';
  });
})();
