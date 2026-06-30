/* ============================================================
   PORTFOLIO SCRIPT — Pravish Misra
   Pure Vanilla JavaScript — no dependencies
   ============================================================ */

'use strict';

/* ============================================================
   THEME MANAGEMENT
   ============================================================ */
const THEME_KEY = 'theme';

const SUN_ICON = `<svg class="icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;

const MOON_ICON = `<svg class="icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;

function applyTheme(isDark) {
  const html = document.documentElement;
  if (isDark) {
    html.classList.add('dark');
  } else {
    html.classList.remove('dark');
  }
  const desktopIcon = document.getElementById('theme-icon-desktop');
  const mobileIcon  = document.getElementById('theme-icon-mobile');
  if (desktopIcon) desktopIcon.innerHTML = isDark ? SUN_ICON : MOON_ICON;
  if (mobileIcon)  mobileIcon.innerHTML  = isDark ? SUN_ICON : MOON_ICON;
}

function toggleTheme() {
  const isDark = document.documentElement.classList.contains('dark');
  const next = !isDark;
  localStorage.setItem(THEME_KEY, next ? 'dark' : 'light');
  applyTheme(next);
  showToast(
    next ? 'Dark Mode Activated' : 'Light Mode Activated',
    next ? 'Switched to monochrome dark theme.' : 'Switched to monochrome light theme.'
  );
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  let isDark;
  if (saved === 'dark') {
    isDark = true;
  } else if (saved === 'light') {
    isDark = false;
  } else {
    isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  applyTheme(isDark);
}

/* ============================================================
   SCROLL PROGRESS BAR
   ============================================================ */
function updateScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  const totalScrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = totalScrollable > 0 ? window.scrollY / totalScrollable : 0;
  bar.style.transform = `scaleX(${progress})`;
}

/* ============================================================
   BACK TO TOP BUTTON
   ============================================================ */
function updateBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  if (window.scrollY > 300) {
    btn.classList.add('visible');
  } else {
    btn.classList.remove('visible');
  }
}

/* ============================================================
   MOBILE MENU
   ============================================================ */
function openMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const openBtn = document.getElementById('menu-open-btn');
  if (menu) {
    menu.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
}

function closeMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const openBtn = document.getElementById('menu-open-btn');
  if (menu) {
    menu.classList.remove('open');
    document.body.style.overflow = '';
  }
  if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
}

/* ============================================================
   SMOOTH SCROLL
   ============================================================ */
function scrollToSection(id) {
  closeMobileMenu();
  const el = document.getElementById(id);
  if (el) {
    const navHeight = 64; // 4rem
    const top = el.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

/* ============================================================
   TOAST NOTIFICATIONS
   ============================================================ */
function showToast(title, description = '', duration = 3500) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span class="toast-title">${title}</span>
    ${description ? `<span class="toast-desc">${description}</span>` : ''}
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('removing');
    toast.addEventListener('animationend', () => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, { once: true });
  }, duration);
}

/* ============================================================
   RESUME DOWNLOAD
   ============================================================ */
function downloadResume() {
  const link = document.createElement('a');
  link.href = 'public/resume.pdf';
  link.download = 'Pravish_Misra_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast('Download Started', 'Your resume download is in progress.');
}

/* ============================================================
   CONTACT FORM
   ============================================================ */
function handleContactSubmit(event) {
  event.preventDefault();

  const nameEl    = document.getElementById('contact-name');
  const emailEl   = document.getElementById('contact-email');
  const messageEl = document.getElementById('contact-message');
  const submitBtn = document.getElementById('contact-submit-btn');
  const submitText = document.getElementById('submit-text');
  const submitIcon = document.getElementById('submit-icon');

  const name    = nameEl ? nameEl.value.trim() : '';
  const email   = emailEl ? emailEl.value.trim() : '';
  const message = messageEl ? messageEl.value.trim() : '';

  // Validation
  if (!name || !email || !message) {
    showToast('Validation Error', 'Please fill in all contact form fields.');
    return;
  }

  // Simple email format check
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    showToast('Invalid Email', 'Please enter a valid email address.');
    return;
  }

  // Submitting state
  if (submitBtn) submitBtn.disabled = true;
  if (submitText) submitText.textContent = 'Sending Message...';
  if (submitIcon) submitIcon.style.display = 'none';

  // Simulate async send
  setTimeout(() => {
    if (submitBtn) submitBtn.disabled = false;
    if (submitText) submitText.textContent = 'Send Message';
    if (submitIcon) submitIcon.style.display = '';
    showToast('Message Sent!', 'Thank you, Pravish will get back to you shortly.');
    // Clear form
    if (nameEl)    nameEl.value = '';
    if (emailEl)   emailEl.value = '';
    if (messageEl) messageEl.value = '';
  }, 1500);
}

/* ============================================================
   INTERSECTION OBSERVER — SCROLL ANIMATIONS
   ============================================================ */
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Once visible, unobserve so it doesn't reset
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -60px 0px' }
  );

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

/* ============================================================
   KEYBOARD ACCESSIBILITY — close mobile menu on Escape
   ============================================================ */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const menu = document.getElementById('mobile-menu');
    if (menu && menu.classList.contains('open')) {
      closeMobileMenu();
    }
  }
});

/* ============================================================
   CLOSE MOBILE MENU ON OUTSIDE CLICK
   ============================================================ */
document.addEventListener('click', (e) => {
  const menu = document.getElementById('mobile-menu');
  const openBtn = document.getElementById('menu-open-btn');
  if (
    menu &&
    menu.classList.contains('open') &&
    !menu.contains(e.target) &&
    openBtn &&
    !openBtn.contains(e.target)
  ) {
    closeMobileMenu();
  }
});

/* ============================================================
   SCROLL EVENT HANDLER
   ============================================================ */
let scrollRafPending = false;
window.addEventListener('scroll', () => {
  if (!scrollRafPending) {
    scrollRafPending = true;
    requestAnimationFrame(() => {
      updateScrollProgress();
      updateBackToTop();
      scrollRafPending = false;
    });
  }
}, { passive: true });

/* ============================================================
   HERO ANIMATE-IN ON LOAD
   ============================================================ */
function animateHeroIn() {
  // Hero elements animate in sequence on page load
  const heroFadeEls = document.querySelectorAll('#hero .fade-up');
  heroFadeEls.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('visible');
    }, i * 120 + 100);
  });
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initScrollAnimations();
  animateHeroIn();
  updateScrollProgress();
  updateBackToTop();
});
