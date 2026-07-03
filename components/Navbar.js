export class Navbar extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="topbar">
        <div class="wrap">
          <a href="index.html" class="brand">
            <span class="dot"></span>
            AlphaSEO
          </a>
          <nav>
            <a href="index.html#about">Agency</a>
            <a href="index.html#capabilities">Services</a>
            <a href="index.html#case-1">Case Studies</a>
            <a href="contact.html" class="btn-lime">Let's Talk &rarr;</a>
          </nav>
          <div class="topbar-actions">
            <button class="theme-toggle-btn" aria-label="Toggle dark/light theme">
              <!-- Sun icon (shows in dark mode) -->
              <svg class="sun-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="4"></circle>
                <path d="M12 2v2"></path>
                <path d="M12 20v2"></path>
                <path d="m4.93 4.93 1.41 1.41"></path>
                <path d="m17.66 17.66 1.41 1.41"></path>
                <path d="M2 12h2"></path>
                <path d="M20 12h2"></path>
                <path d="m6.34 17.66-1.41 1.41"></path>
                <path d="m19.07 4.93-1.41 1.41"></path>
              </svg>
              <!-- Moon icon (shows in light mode) -->
              <svg class="moon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
              </svg>
            </button>
            <button class="hamburger" aria-label="Toggle navigation menu" aria-expanded="false">
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </div>
      <div class="nav-drawer">
        <a href="index.html#about" class="drawer-link">Agency</a>
        <a href="index.html#capabilities" class="drawer-link">Services</a>
        <a href="index.html#case-1" class="drawer-link">Case Studies</a>
        <a href="contact.html" class="btn-lime drawer-link">Let's Talk &rarr;</a>
      </div>
    `;

    const brand = this.querySelector('.brand');
    const hamburger = this.querySelector('.hamburger');
    const drawer = this.querySelector('.nav-drawer');
    const drawerLinks = this.querySelectorAll('.drawer-link');
    const themeBtn = this.querySelector('.theme-toggle-btn');

    // Initialize theme state
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);

    // Brand click handler: Scroll to top if on homepage, else redirect
    brand.addEventListener('click', (e) => {
      const currentPath = window.location.pathname;
      const isHomePage = currentPath === '/' || currentPath.endsWith('index.html');
      
      if (isHomePage) {
        e.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
        if (window.location.hash) {
          history.pushState('', document.title, window.location.pathname);
        }
      }
    });

    // Theme toggle click handler
    themeBtn.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', activeTheme);
      localStorage.setItem('theme', activeTheme);
    });

    const toggleMenu = () => {
      const isOpen = hamburger.classList.toggle('active');
      drawer.classList.toggle('active', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    hamburger.addEventListener('click', toggleMenu);

    drawerLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        drawer.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }
}

customElements.define('acceio-navbar', Navbar);
