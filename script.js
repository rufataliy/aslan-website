// Mobile navigation toggle
window.addEventListener('DOMContentLoaded', function() {
  const burger = document.querySelector('.burger');
  const navLinks = document.querySelector('.nav-links');

  // Close button for mobile menu
  function closeMenu() {
    navLinks.classList.remove('active');
  }

  const closeBtn = document.querySelector('.menu-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', closeMenu);
    closeBtn.addEventListener('touchstart', function(e) {
      closeMenu();
      e.preventDefault();
    });
  }

  if (burger && navLinks) {
    burger.addEventListener('click', function() {
      navLinks.classList.toggle('active');
    });
    // Also support touch events for mobile
    burger.addEventListener('touchstart', function(e) {
      navLinks.classList.toggle('active');
      e.preventDefault();
    });
  }
});
