(function() {
  'use strict';

  // ==================== STATE ====================
  var state = {
    currentIndex: 0,
    totalSlides: 3,
  };

  // ==================== DOM REFS ====================
  var carousel = null;
  var dots = null;

  function init() {
    carousel = document.querySelector('.carousel');
    dots = document.querySelectorAll('.fixed-nav .dot');
    
    setupKeyboardEvents();
  }

  // ==================== NAVIGATION ====================
  function goToSlide(index) {
    if (index < 0 || index >= state.totalSlides) return;

    state.currentIndex = index;

    // Translate carousel
    var offset = -index * 600;
    carousel.style.transform = 'translateX(' + offset + 'px)';

    // Update dots
    dots.forEach(function(dot, i) {
      if (i === index) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  function nextSlide() {
    if (state.currentIndex < state.totalSlides - 1) {
      goToSlide(state.currentIndex + 1);
    }
  }

  function prevSlide() {
    if (state.currentIndex > 0) {
      goToSlide(state.currentIndex - 1);
    }
  }

  // ==================== KEYBOARD EVENTS ====================
  function setupKeyboardEvents() {
    document.addEventListener('keydown', function(e) {
      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
          nextSlide();
          e.preventDefault();
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
          prevSlide();
          e.preventDefault();
          break;
        case 'Enter':
          // Enter doesn't do anything in this simple app
          e.preventDefault();
          break;
      }
    });

    // Dot click support
    dots.forEach(function(dot, index) {
      dot.addEventListener('click', function() {
        goToSlide(index);
      });
    });
  }

  // ==================== INITIALIZATION ====================
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
