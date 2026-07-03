// Import and register all Web Components
import '../components/Navbar.js';
import '../components/Hero.js';
import '../components/PlatformPeek.js';
import '../components/About.js';
import '../components/Capabilities.js';
import '../components/CaseStudy.js';
import '../components/Tools.js';
import '../components/CTA.js';
import '../components/Footer.js';

document.addEventListener('DOMContentLoaded', () => {
  // ── 1. Scroll Reveal Animations (Intersection Observer) ──
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Unobserve once animated
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // ── 2. Metrics Progress Bars Animation ──
  const metricsContainers = document.querySelectorAll('.metrics');

  const metricsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const progressFills = entry.target.querySelectorAll('.fill');
        progressFills.forEach(fill => {
          const targetWidth = fill.getAttribute('data-fill');
          if (targetWidth) {
            fill.style.width = `${targetWidth}%`;
          }
        });
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  metricsContainers.forEach(container => {
    metricsObserver.observe(container);
  });

  // ── 3. Smooth anchor link scrolling fallback ──
  // Ensures any newly generated navigation links scroll smoothly across breakpoints
  document.querySelectorAll('a[href*="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      const hashIndex = href.indexOf('#');
      if (hashIndex === -1) return;
      
      const targetId = href.substring(hashIndex);
      if (targetId === '#' || targetId === '') return;
      
      const path = href.substring(0, hashIndex);
      const currentPath = window.location.pathname;
      const isHomePage = currentPath === '/' || currentPath.endsWith('index.html');
      const isTargetHome = path === '' || path === 'index.html';
      const isSamePage = isTargetHome ? isHomePage : currentPath.endsWith(path);
      
      if (isSamePage) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          const topOffset = 60; // topbar height
          const elementPosition = targetElement.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - topOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // ── 4. Scroll to Top Floating Button ──
  const scrollTopBtn = document.createElement('button');
  scrollTopBtn.id = 'scrollTopBtn';
  scrollTopBtn.className = 'scroll-top-btn';
  scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
  scrollTopBtn.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="18 15 12 9 6 15"></polyline>
    </svg>
  `;
  document.body.appendChild(scrollTopBtn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
});
