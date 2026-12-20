(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const icon = toggle.querySelector('.theme-icon');
  const label = toggle.querySelector('.theme-label');
  const savedTheme = localStorage.getItem('wasif-portfolio-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') root.dataset.theme = savedTheme;
  const updateToggle = () => {
    const light = root.dataset.theme === 'light';
    icon.textContent = light ? '☾' : '☀';
    label.textContent = light ? 'Dark mode' : 'Light mode';
    toggle.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
    document.querySelector('meta[name="theme-color"]').content = light ? '#fbf6ec' : '#141726';
  };
  updateToggle();
  toggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('wasif-portfolio-theme', root.dataset.theme);
    updateToggle();
  });

  const menuButton = document.getElementById('menuToggle');
  const nav = document.querySelector('.main-nav');
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  }));

  // Reveal sections as they scroll into view. Content stays visible without JS.
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('js-motion');
    const targets = document.querySelectorAll('.intro-strip, .section-heading, .project-feature, .project-row, .more-projects, .timeline-item, .research-copy, .research-visual, .writing-card, .about-grid, .contact-layout');
    targets.forEach((el, index) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${(index % 3) * 75}ms`;
    });
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    targets.forEach(el => observer.observe(el));
  }
  document.getElementById('year').textContent = new Date().getFullYear();
})();
