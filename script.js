(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const icon = toggle.querySelector('.theme-icon');
  const label = toggle.querySelector('.theme-label');
  // Same key as the blog, so the theme choice carries across both. The inline script in <head>
  // already applied it before first paint; this keeps the toggle in sync with it.
  const THEME_KEY = 'theme';
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === 'light' || savedTheme === 'dark') root.dataset.theme = savedTheme;
  const updateToggle = () => {
    const light = root.dataset.theme === 'light';
    icon.textContent = light ? '☾' : '☀';
    label.textContent = light ? 'Dark mode' : 'Light mode';
    toggle.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = light ? '#fbf6ec' : '#141726';
  };
  updateToggle();
  toggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem(THEME_KEY, root.dataset.theme);
    updateToggle();
  });

  const menuButton = document.getElementById('menuToggle');
  const nav = document.querySelector('.main-nav');
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  const closeMenu = () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  };
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menuButton.focus(); }
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  }));

  // Project screenshots: drop assets/projects/<slug>.webp, .png or .jpg and it replaces the CSS
  // mockup automatically. With no file, the mockup stays.
  document.querySelectorAll('.project-visual[data-shot]').forEach(box => {
    const slug = box.dataset.shot;
    const tryNext = (exts) => {
      if (!exts.length) return;
      const img = new Image();
      img.onload = () => {
        box.querySelectorAll(':scope > :not(.visual-label):not(.visual-caption)').forEach(el => el.remove());
        img.alt = box.dataset.alt || '';
        img.className = 'visual-shot';
        img.loading = 'lazy';
        box.classList.add('has-shot');
        box.insertBefore(img, box.querySelector('.visual-caption'));
        box.querySelector('.visual-caption')?.remove();
      };
      img.onerror = () => tryNext(exts.slice(1));
      img.src = `assets/projects/${slug}.${exts[0]}`;
    };
    tryNext(['webp', 'png', 'jpg']);
  });

  // Latest posts come from the blog's JSON feed, so this list never goes stale. The three cards
  // already in the HTML stay as the fallback if the feed cannot be loaded (offline, local preview).
  const grid = document.getElementById('writingGrid');
  if (grid && window.fetch) {
    fetch('blog/posts/index.json').then(r => r.ok ? r.json() : Promise.reject()).then(posts => {
      if (!Array.isArray(posts) || !posts.length) return;
      const fmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
      grid.replaceChildren(...posts.slice(0, 3).map(post => {
        const a = document.createElement('a');
        a.className = 'writing-card';
        a.href = post.url.replace(/^https?:\/\/[^/]+/, '');
        const add = (tag, cls, text) => { const el = document.createElement(tag); if (cls) el.className = cls; el.textContent = text; a.append(el); };
        add('span', 'writing-date', fmt.format(new Date(post.date)));
        add('h3', '', post.title);
        add('p', '', post.description);
        add('span', 'writing-more', 'Read post →');
        return a;
      }));
    }).catch(() => {});
  }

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
