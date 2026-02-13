/**
 * main.js - Islamic Fiqh Educational Website
 * Interactive features for an Arabic/English bilingual Fiqh learning platform.
 * Pure vanilla JavaScript, no frameworks or dependencies.
 */
document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // 1. ACCORDION FUNCTIONALITY
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  accordionHeaders.forEach((header) => {
    header.addEventListener('click', () => {
      const parentItem = header.closest('.accordion-item');
      if (!parentItem) return;
      const content = parentItem.querySelector('.accordion-content');
      if (!content) return;
      const group = parentItem.parentElement;
      const isCurrentlyOpen = parentItem.classList.contains('active');
      if (group) {
        group.querySelectorAll('.accordion-item').forEach((item) => {
          item.classList.remove('active');
          const itemContent = item.querySelector('.accordion-content');
          if (itemContent) { itemContent.style.maxHeight = null; }
        });
      }
      if (!isCurrentlyOpen) {
        parentItem.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });

  // 2. LANGUAGE TOGGLE (Arabic / English)
  const langToggleBtn = document.getElementById('lang-toggle');
  const LANG_STORAGE_KEY = 'fiqh-preferred-lang';

  function applyLanguage(lang) {
    const arElements = document.querySelectorAll('.content-ar');
    const enElements = document.querySelectorAll('.content-en');
    if (lang === 'ar') {
      arElements.forEach((el) => (el.style.display = ''));
      enElements.forEach((el) => (el.style.display = 'none'));
    } else {
      arElements.forEach((el) => (el.style.display = 'none'));
      enElements.forEach((el) => (el.style.display = ''));
    }
    if (langToggleBtn) {
      langToggleBtn.textContent = lang === 'ar' ? 'English' : '\u0627\u0644\u0639\u0631\u0628\u064A\u0629';
      langToggleBtn.setAttribute('aria-label',
        lang === 'ar' ? 'Switch to English' : '\u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0625\u0644\u0649 \u0627\u0644\u0639\u0631\u0628\u064A\u0629');
    }
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  }

  const hasBilingualContent = document.querySelectorAll('.content-ar').length > 0
    && document.querySelectorAll('.content-en').length > 0;
  if (hasBilingualContent) {
    const savedLang = localStorage.getItem(LANG_STORAGE_KEY) || 'en';
    applyLanguage(savedLang);
    if (langToggleBtn) {
      langToggleBtn.addEventListener('click', () => {
        const current = localStorage.getItem(LANG_STORAGE_KEY) || 'en';
        applyLanguage(current === 'ar' ? 'en' : 'ar');
      });
    }
  }

  // 3. SMOOTH SCROLL & BACK-TO-TOP
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  const backToTopBtn = document.getElementById('back-to-top');
  function handleBackToTopVisibility() {
    if (!backToTopBtn) return;
    backToTopBtn.classList.toggle('visible', window.scrollY > 300);
  }
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 4. MOBILE MENU TOGGLE
  const menuToggleBtn = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  if (menuToggleBtn && navLinks) {
    menuToggleBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggleBtn.classList.toggle('active', isOpen);
      menuToggleBtn.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggleBtn.classList.remove('active');
        menuToggleBtn.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        menuToggleBtn.classList.remove('active');
        menuToggleBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 5. READING PROGRESS BAR
  const progressBar = document.getElementById('progress-bar');
  function updateProgressBar() {
    if (!progressBar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = progress + '%';
  }

  // 6. TABLE SEARCH / FILTER
  document.querySelectorAll('.table-filter').forEach((input) => {
    input.addEventListener('input', () => {
      const query = input.value.toLowerCase().trim();
      let table = null;
      const tableSelector = input.getAttribute('data-table');
      if (tableSelector) { table = document.querySelector(tableSelector); }
      if (!table) {
        const parent = input.closest('.table-container') || input.parentElement;
        if (parent) { table = parent.querySelector('table'); }
      }
      if (!table) return;
      table.querySelectorAll('tbody tr').forEach((row) => {
        row.style.display = row.textContent.toLowerCase().includes(query) ? '' : 'none';
      });
    });
  });

  // 7. SECTION REVEAL ON SCROLL
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length > 0 && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
    revealElements.forEach((el) => revealObserver.observe(el));
  }

  // 8. TOPIC CARD HOVER (Parallax Tilt)
  document.querySelectorAll('.topic-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const xNorm = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const yNorm = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      card.style.transform = `perspective(600px) rotateX(${-yNorm * 6}deg) rotateY(${xNorm * 6}deg) scale3d(1.02,1.02,1.02)`;
      card.style.transition = 'transform 0.1s ease-out';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(600px) rotateX(0) rotateY(0) scale3d(1,1,1)';
      card.style.transition = 'transform 0.4s ease-out';
    });
  });

  // 9. ACTIVE SIDEBAR LINK HIGHLIGHTING
  const sidebarLinks = document.querySelectorAll('.sidebar-nav a[href^="#"]');
  const sectionElements = [];
  sidebarLinks.forEach((link) => {
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;
    const section = document.querySelector(targetId);
    if (section) { sectionElements.push({ element: section, link: link }); }
  });
  function highlightActiveSidebarLink() {
    if (sectionElements.length === 0) return;
    const scrollPos = window.scrollY + window.innerHeight / 3;
    let activeLink = null;
    sectionElements.forEach(({ element, link }) => {
      if (element.offsetTop <= scrollPos) { activeLink = link; }
    });
    sidebarLinks.forEach((link) => link.classList.remove('active'));
    if (activeLink) { activeLink.classList.add('active'); }
  }

  // 10. PRINT BUTTON
  document.querySelectorAll('.print-btn').forEach((btn) => {
    btn.addEventListener('click', () => { window.print(); });
  });

  // 11. ARABIC NUMERAL CONVERSION
  // Converts Western digits (0-9) to Eastern Arabic-Indic digits (٠-٩) in Arabic mode
  const ARABIC_DIGITS = '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669';
  const NUM_SELECTORS = [
    '.section-number', '.row-num', '.stat-number', '.section-count',
    '.hero-badge', '.badge', '.accordion__question-badge', '.state-num'
  ].join(', ');

  function toArabicDigits(str) {
    return str.replace(/\d/g, function(d) { return ARABIC_DIGITS[d]; });
  }
  function toWesternDigits(str) {
    return str.replace(/[\u0660-\u0669]/g, function(d) {
      return String(ARABIC_DIGITS.indexOf(d));
    });
  }
  function convertPageNumbers(lang) {
    document.querySelectorAll(NUM_SELECTORS).forEach(function(el) {
      // Skip elements that are children of the opposite language container
      // (they're hidden anyway, but avoid unnecessary conversion)
      if (lang === 'ar' && el.closest('.content-en, .lang-en')) return;
      if (lang === 'en' && el.closest('.content-ar, .lang-ar')) return;
      if (lang === 'ar') {
        el.textContent = toArabicDigits(el.textContent);
      } else {
        el.textContent = toWesternDigits(el.textContent);
      }
    });
  }

  // Run initial conversion based on current body class
  var initialLang = document.body.classList.contains('lang-ar') ? 'ar' : 'en';
  convertPageNumbers(initialLang);

  // Watch for language changes via body class mutations
  var langObserver = new MutationObserver(function(mutations) {
    mutations.forEach(function(mutation) {
      if (mutation.attributeName === 'class') {
        var lang = document.body.classList.contains('lang-ar') ? 'ar' : 'en';
        convertPageNumbers(lang);
      }
    });
  });
  langObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });

  // UNIFIED SCROLL HANDLER (Throttled)
  let ticking = false;
  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        handleBackToTopVisibility();
        updateProgressBar();
        highlightActiveSidebarLink();
        ticking = false;
      });
      ticking = true;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  handleBackToTopVisibility();
  updateProgressBar();
  highlightActiveSidebarLink();
});
