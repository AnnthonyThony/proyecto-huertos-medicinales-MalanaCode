(function () {
  const themeBtn = document.getElementById('themeBtn');
  const themeIcon = document.getElementById('themeIcon');
  const savedTheme = localStorage.getItem('kawsapacha_doc_theme') || 'dark';

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('kawsapacha_doc_theme', theme);
    if (themeIcon) {
      themeIcon.className = theme === 'dark' ? 'bi bi-sun' : 'bi bi-moon-stars';
    }
  }

  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
    });
  }

  const links = document.querySelectorAll('.docs-nav-link');
  const sections = document.querySelectorAll('main section[id]');

  function updateActiveNav() {
    let current = '';
    sections.forEach(function (section) {
      if (window.scrollY >= section.offsetTop - 110) {
        current = section.getAttribute('id') || '';
      }
    });
    links.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();
})();
