
// ============================================
// Ruby Instructional materials
// Shared App Configuration
// Theme, Preferences, Accessibility, Service Worker
// ============================================


// --------------------------------------------
// LOCAL STORAGE
// --------------------------------------------

const Store = {
    get(key, fallback) {
      try {
        return JSON.parse(localStorage.getItem('mlc:' + key)) ?? fallback;
      } catch {
        return fallback;
      }
    },
  
    set(key, value) {
      try {
        localStorage.setItem('mlc:' + key, JSON.stringify(value));
      } catch {}
    }
  };
  
  
  // --------------------------------------------
  // THEME MANAGEMENT
  // --------------------------------------------
  
  (function () {
  
    const root = document.documentElement;
  
    // Load saved theme or use device preference
    const savedTheme = Store.get(
      'theme',
      window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
    );
  
    root.dataset.theme = savedTheme;
  
    // Classroom mode always uses light theme
    const classroomMode = /[?&]class=1/.test(location.search);
  
    if (classroomMode) {
      root.classList.add('classroom');
      root.dataset.theme = 'light';
    }
  
  
    // ------------------------------------------
    // DOM READY
    // ------------------------------------------
  
    document.addEventListener('DOMContentLoaded', () => {
  
      // Restore selected tab from URL hash
      const hash = decodeURIComponent(location.hash.slice(1)).toLowerCase();
  
      if (hash) {
        const tab = [
          ...document.querySelectorAll('#tabs button, .tabs button')
        ].find(button =>
          button.textContent.toLowerCase().startsWith(hash)
        );
  
        if (tab) tab.click();
      }
  
  
      // ----------------------------------------
      // SUN / MOON THEME BUTTON
      // ----------------------------------------
  
      const themeButton = document.getElementById('theme');
  
      if (themeButton) {
  
        const updateThemeIcon = () => {
  
          const isDark = root.dataset.theme === 'dark';
  
          // Dark mode: Sun icon
          // Light mode: Moon icon
          themeButton.innerHTML = isDark ? '☀' : '☾';
  
          themeButton.setAttribute(
            'aria-label',
            isDark
              ? 'Switch to light mode'
              : 'Switch to dark mode'
          );
  
          themeButton.setAttribute(
            'title',
            isDark
              ? 'Switch to light mode'
              : 'Switch to dark mode'
          );
  
          themeButton.setAttribute('aria-pressed', String(isDark));
        };
  
  
        // Set initial icon
        updateThemeIcon();
  
  
        // Toggle theme
        themeButton.addEventListener('click', () => {
  
          if (classroomMode) return;
  
          root.dataset.theme =
            root.dataset.theme === 'dark' ? 'light' : 'dark';
  
          // Save preference
          Store.set('theme', root.dataset.theme);
  
          // Update icon
          updateThemeIcon();
  
        });
  
      }
  
    });
  
  
    // ------------------------------------------
    // SERVICE WORKER
    // ------------------------------------------
  
    if (
      'serviceWorker' in navigator &&
      location.protocol.startsWith('http')
    ) {
  
      navigator.serviceWorker
        .register('service-worker.js')
        .catch(error => console.error('Service Worker:', error));
  
    }
  
  })();
  
  
  // ============================================
  // ACCESSIBILITY HELPERS
  // ============================================
  
  document.addEventListener('DOMContentLoaded', () => {
  
  
    // ------------------------------------------
    // SKIP TO CONTENT LINK
    // ------------------------------------------
  
    const main = document.querySelector('main');
  
    if (main) {
  
      main.id = 'main';
      main.tabIndex = -1;
  
      const skipLink = document.createElement('a');
  
      skipLink.href = '#main';
      skipLink.className = 'skip';
      skipLink.textContent = 'Skip to content';
  
      document.body.prepend(skipLink);
  
    }
  
  
    // ------------------------------------------
    // LAST OPENED TOPIC
    // ------------------------------------------
  
    const currentPage = location.pathname.split('/').pop();
  
    if (
      currentPage &&
      currentPage !== 'index.html' &&
      currentPage !== ''
    ) {
  
      Store.set('last', currentPage);
  
    }
  
  
    // ------------------------------------------
    // ACCESSIBLE INPUT NAMES
    // ------------------------------------------
  
    const addAccessibleName = element => {
  
      if (
        element.getAttribute('aria-label') ||
        element.getAttribute('aria-labelledby') ||
        element.type === 'hidden'
      ) return;
  
  
      if (
        element.id &&
        document.querySelector(
          'label[for="' + element.id + '"]'
        )
      ) return;
  
  
      if (element.closest('label')) return;
  
  
      let text = element.placeholder || '';
  
      let previous = element.previousSibling;
  
      while (!text && previous) {
  
        text = (previous.textContent || '').trim();
  
        previous = previous.previousSibling;
  
      }
  
  
      if (!text) {
  
        const label = element.parentElement &&
          element.parentElement.querySelector('label');
  
        text = label ? label.textContent.trim() : '';
  
      }
  
  
      element.setAttribute(
        'aria-label',
        (
          text ||
          (element.type === 'range' ? 'Slider' : 'Enter a number')
        )
          .slice(0, 60)
          .replace(/[:=]$/, '')
      );
  
    };
  
  
    // Scan existing inputs
    const scanInputs = () => {
  
      document
        .querySelectorAll('input, select, textarea')
        .forEach(addAccessibleName);
  
    };
  
  
    scanInputs();
  
  
    // Watch dynamically created inputs
    const observer = new MutationObserver(scanInputs);
  
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  
  });
  