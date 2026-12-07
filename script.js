'use strict';

(function () {
  const menuToggle = document.getElementById('mobileMenuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const orderCountEl = document.getElementById('orderCount');
  const toastEl = document.getElementById('toast');
  const addButtons = document.querySelectorAll('.btn-card-add');
  const directionsBtn = document.getElementById('directionsBtn');

  let orderCount = 0;
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.hidden = true;
    }, 2400);
  }

  // Mobile navigation toggle
  if (menuToggle && mobileNav) {
    function setMenuOpen(isOpen) {
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation menu' : 'Open navigation menu'
      );
      mobileNav.hidden = !isOpen;
    }

    menuToggle.addEventListener('click', function () {
      const currentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!currentlyOpen);
    });

    // Close mobile menu when any nav link is clicked
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });

    // Close mobile menu on Escape key
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !mobileNav.hidden) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  // Add to order interaction
  addButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      const itemName = button.getAttribute('data-item') || 'Item';
      orderCount += 1;

      if (orderCountEl) {
        orderCountEl.textContent = String(orderCount);
        orderCountEl.hidden = false;
      }

      const originalLabel = 'ADD TO ORDER +';
      button.textContent = 'ADDED \u2713';
      window.setTimeout(function () {
        button.textContent = originalLabel;
      }, 900);

      showToast(itemName + ' added to order (' + orderCount + ')');
    });
  });

  // Directions button feedback (fictional flagship)
  if (directionsBtn) {
    directionsBtn.addEventListener('click', function (event) {
      event.preventDefault();
      showToast('42 Espresso Alley, Neon District — Brewtown');
    });
  }
})();
