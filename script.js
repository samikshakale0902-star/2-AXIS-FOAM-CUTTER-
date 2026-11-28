/**
 * FOAM CUTTING 2-AXIS DEVICE - INTERACTIVE APPLICATION SCRIPT
 * Sanjivani University | Department of Mechanical Engineering | Makerspace
 * Authors: Krushna Jamdar, Samiksha Kale, Sanket Gujar, Sujay Jamdar
 */

document.addEventListener('DOMContentLoaded', () => {
  initCyberCanvas();
  initThemeSwitcher();
  initMobileMenu();
  initHeaderScroll();
  initActiveNavigation();
  initGalleryFilter();
  initLazyImages();
  initFirmwarePreview();
  initCodeCopy();
  initBackToTop();
});

function initThemeSwitcher() {
  const themeToggle = document.getElementById('themeToggle');
  if (!themeToggle) return;

  const root = document.documentElement;
  const themeStatus = document.getElementById('themeStatus');
  const storageKey = 'foam-cutter-theme-v2';
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const themeColor = document.querySelector('meta[name="theme-color"]');
  let hasSavedPreference = root.dataset.themeSource === 'saved';

  function applyTheme(theme, savePreference) {
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
    themeToggle.title = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    themeToggle.setAttribute('aria-label', themeToggle.title);
    themeToggle.querySelector('[data-theme-icon="light"]').toggleAttribute('hidden', theme !== 'light');
    themeToggle.querySelector('[data-theme-icon="dark"]').toggleAttribute('hidden', theme !== 'dark');

    if (themeColor) themeColor.content = theme === 'dark' ? '#0b1120' : '#e9e6df';
    window.dispatchEvent(new CustomEvent('foampalettechange', { detail: { theme } }));

    if (!savePreference) return;
    hasSavedPreference = true;
    try {
      localStorage.setItem(storageKey, theme);
      root.dataset.themeSource = 'saved';
      if (themeStatus) themeStatus.textContent = `${theme === 'dark' ? 'Dark' : 'Light'} mode enabled.`;
    } catch (error) {
      root.dataset.themeSource = 'session';
      console.warn('Theme changed, but the browser could not save the preference.', error);
      if (themeStatus) themeStatus.textContent = 'Theme changed for this visit only; browser storage is unavailable.';
    }
  }

  applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light', false);
  themeToggle.addEventListener('click', () => {
    applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
  });

  const handleSystemThemeChange = event => {
    if (!hasSavedPreference && root.dataset.themeSource === 'system') {
      applyTheme(event.matches ? 'dark' : 'light', false);
    }
  };
  if (typeof mediaQuery.addEventListener === 'function') {
    mediaQuery.addEventListener('change', handleSystemThemeChange);
  } else if (typeof mediaQuery.addListener === 'function') {
    mediaQuery.addListener(handleSystemThemeChange);
  }

  window.addEventListener('storage', event => {
    if (event.key !== storageKey) return;
    hasSavedPreference = event.newValue === 'dark' || event.newValue === 'light';
    root.dataset.themeSource = hasSavedPreference ? 'saved' : 'default';
    applyTheme(hasSavedPreference ? event.newValue : 'light', false);
  });
}

function initLazyImages() {
  document.querySelectorAll('img:not([loading])').forEach(image => {
    image.loading = image.fetchPriority === 'high' ? 'eager' : 'lazy';
    image.decoding = 'async';
  });
}

/* ====================================================================
   1. SUBTLE TECHNICAL BACKDROP CANVAS
   ==================================================================== */
function initCyberCanvas() {
  const canvas = document.getElementById('cyberCanvas');
  if (!canvas) return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let rafId = null;
  const particles = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const particleCount = Math.min(width < 768 ? 18 : 34, 40);
  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      radius: Math.random() * 1.2 + 0.7
    });
  }

  function draw() {
    const isDark = document.documentElement.dataset.theme === 'dark';
    const dotColor = isDark ? 'rgba(56, 189, 248, 0.22)' : 'rgba(15, 92, 122, 0.14)';
    const lineRgb = isDark ? '56, 189, 248' : '15, 92, 122';
    const maxLineAlpha = isDark ? 0.08 : 0.06;

    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 1;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      ctx.fillStyle = dotColor;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          ctx.strokeStyle = `rgba(${lineRgb}, ${maxLineAlpha * (1 - dist / 130)})`;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    }
    rafId = requestAnimationFrame(draw);
  }

  draw();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !rafId) {
      draw();
    }
  });
}

/* ====================================================================
   2. MOBILE NAVIGATION DRAWER
   ==================================================================== */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const hamburgerIcon = document.getElementById('hamburgerIcon');
  const closeIcon = document.getElementById('closeIcon');
  const links = document.querySelectorAll('.mobile-nav-link');

  if (!menuBtn || !mobileMenu) return;

  function setMenuOpen(open) {
    mobileMenu.classList.toggle('hidden', !open);
    hamburgerIcon?.classList.toggle('hidden', open);
    closeIcon?.classList.toggle('hidden', !open);
    menuBtn.setAttribute('aria-expanded', String(open));
  }

  menuBtn.addEventListener('click', () => {
    setMenuOpen(mobileMenu.classList.contains('hidden'));
  });

  links.forEach(link => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
      setMenuOpen(false);
      menuBtn.focus();
    }
  });
}

/* ====================================================================
   3. HEADER SCROLL DETECTION & ACTIVE NAVIGATION
   ==================================================================== */
function initHeaderScroll() {
  const header = document.getElementById('mainHeader');
  if (!header) return;

  const update = () => {
    header.classList.toggle('scrolled', window.scrollY > 24);
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
}

function initActiveNavigation() {
  const links = Array.from(document.querySelectorAll('#mainHeader nav a[href^="#"], .mobile-nav-link'));
  const sections = links
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter((section, index, list) => section && list.indexOf(section) === index);

  if (!links.length || !sections.length) return;

  function setCurrentSection(sectionId) {
    links.forEach(link => {
      const isCurrent = link.getAttribute('href') === `#${sectionId}`;
      if (isCurrent) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(entries => {
    const visibleSection = entries
      .filter(entry => entry.isIntersecting)
      .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top)[0];
    if (visibleSection) setCurrentSection(visibleSection.target.id);
  }, { rootMargin: '-24% 0px -66% 0px', threshold: 0 });

  sections.forEach(section => observer.observe(section));
}

/* ====================================================================
   4. GALLERY FILTERING
   ==================================================================== */
function initGalleryFilter() {
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      const filter = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const categories = (item.getAttribute('data-category') || '').split(/\s+/);
        if (filter === 'all' || categories.includes(filter)) {
          item.style.display = 'block';
          item.style.opacity = '1';
        } else {
          item.style.display = 'none';
          item.style.opacity = '0';
        }
      });
    });
  });

  galleryItems.forEach(item => {
    const caption = item.querySelector('h4')?.textContent.trim() || 'Open project image';
    item.setAttribute('role', 'button');
    item.setAttribute('tabindex', '0');
    item.setAttribute('aria-label', `${caption}, open image preview`);
    item.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        item.click();
      }
    });
  });
}

function initFirmwarePreview() {
  const codeBlock = document.getElementById('firmwareCodeBlock');
  if (!codeBlock) return;
  fetch('assets/documents/arduino_foam_cutter_firmware.ino')
    .then(response => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.text();
    })
    .then(source => {
      codeBlock.textContent = source;
    })
    .catch(error => {
      codeBlock.textContent = `Unable to load the firmware source (${error.message}). Use the download link above.`;
    });
}

/* ====================================================================
   5. LIGHTBOX MODAL FUNCTIONALITY
   ==================================================================== */
let lightboxGalleryIndex = -1;
let lightboxPreviousFocus = null;

function getVisibleGalleryImages() {
  return Array.from(document.querySelectorAll('#galleryGrid .gallery-item, #teamWork .team-work-card, #solidworksAssembly .solidworks-assembly-card'))
    .filter(item => item.style.display !== 'none')
    .map(item => ({
      src: item.querySelector('img')?.src,
      caption: item.querySelector('h4, h3, figcaption')?.textContent.trim() || 'Project image',
      alt: item.querySelector('img')?.alt || 'Project image'
    }))
    .filter(item => item.src);
}

function updateLightboxImage(item) {
  const img = document.getElementById('lightboxImg');
  const cap = document.getElementById('lightboxCaption');
  if (!img || !cap || !item) return;
  img.src = item.src;
  img.alt = item.alt;
  cap.textContent = item.caption;
}

function openLightbox(src, caption) {
  const modal = document.getElementById('lightboxModal');
  const img = document.getElementById('lightboxImg');
  const cap = document.getElementById('lightboxCaption');

  if (!modal || !img || !cap) return;

  lightboxPreviousFocus = document.activeElement;
  img.src = src;
  cap.textContent = caption || 'FOAM CUTTING 2-AXIS DEVICE';
  const gallery = getVisibleGalleryImages();
  const openedSource = new URL(src, document.baseURI).href;
  lightboxGalleryIndex = gallery.findIndex(item => new URL(item.src, document.baseURI).href === openedSource);
  const hasGalleryNavigation = lightboxGalleryIndex >= 0 && gallery.length > 1;
  document.querySelectorAll('.lightbox-nav').forEach(button => {
    button.hidden = !hasGalleryNavigation;
  });
  modal.classList.remove('hidden');
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  document.getElementById('lightboxClose')?.focus();
}

function navigateLightbox(direction) {
  const gallery = getVisibleGalleryImages();
  if (lightboxGalleryIndex < 0 || gallery.length < 2) return;
  lightboxGalleryIndex = (lightboxGalleryIndex + direction + gallery.length) % gallery.length;
  updateLightboxImage(gallery[lightboxGalleryIndex]);
}

function closeLightbox() {
  const modal = document.getElementById('lightboxModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('active');
  document.body.style.overflow = '';
  lightboxGalleryIndex = -1;
  if (lightboxPreviousFocus && typeof lightboxPreviousFocus.focus === 'function') {
    lightboxPreviousFocus.focus();
  }
}

document.addEventListener('keydown', (e) => {
  const modal = document.getElementById('lightboxModal');
  if (!modal || !modal.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') navigateLightbox(-1);
  if (e.key === 'ArrowRight') navigateLightbox(1);
});

const lightboxModal = document.getElementById('lightboxModal');
if (lightboxModal) {
  document.getElementById('lightboxPrev')?.addEventListener('click', () => navigateLightbox(-1));
  document.getElementById('lightboxNext')?.addEventListener('click', () => navigateLightbox(1));
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });
}

/* ====================================================================
   6. CODE COPY FUNCTIONALITY
   ==================================================================== */
function initCodeCopy() {
  const copyBtn = document.getElementById('copyCodeBtn');
  const codeBlock = document.getElementById('firmwareCodeBlock');
  const copyText = document.getElementById('copyText');

  if (!copyBtn || !codeBlock || !copyText) return;

  copyBtn.addEventListener('click', () => {
    const textToCopy = codeBlock.textContent || '';
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(textToCopy).then(() => {
      copyText.textContent = 'COPIED';
      copyBtn.classList.add('text-emerald-400', 'border-emerald-500/40');
      setTimeout(() => {
        copyText.textContent = 'COPY CODE';
        copyBtn.classList.remove('text-emerald-400', 'border-emerald-500/40');
      }, 2000);
    }).catch(() => {
      copyText.textContent = 'COPY FAILED';
      setTimeout(() => {
        copyText.textContent = 'COPY CODE';
      }, 2000);
    });
  });
}

/* ====================================================================
   7. BACK TO TOP BUTTON
   ==================================================================== */
function initBackToTop() {
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (!backToTopBtn) return;

  const update = () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
      backToTopBtn.classList.add('opacity-100', 'pointer-events-auto', 'translate-y-0');
    } else {
      backToTopBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
      backToTopBtn.classList.remove('opacity-100', 'pointer-events-auto', 'translate-y-0');
    }
  };
  update();
  window.addEventListener('scroll', update, { passive: true });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
