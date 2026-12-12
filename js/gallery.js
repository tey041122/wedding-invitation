/**
 * Responsive Gallery Filtering & Interactive Lightbox Viewer
 */
(function (global) {
  'use strict';

  function initGallery() {
    var grid = document.getElementById('gallery-grid');
    var lightbox = document.getElementById('gallery-lightbox');
    if (!grid || !lightbox) return;

    var items = Array.prototype.slice.call(grid.querySelectorAll('.gallery-item'));
    var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.filter-pill[data-filter]'));
    var lightboxImg = document.getElementById('lightbox-img');
    var lightboxCaption = document.getElementById('lightbox-caption');
    var closeBtn = document.getElementById('lightbox-close');
    var prevBtn = document.getElementById('lightbox-prev');
    var nextBtn = document.getElementById('lightbox-next');

    var visibleItems = items.slice();
    var currentIndex = 0;

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var category = btn.getAttribute('data-filter');
        filterBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });

        visibleItems = items.filter(function (item) {
          var match = category === 'all' || item.getAttribute('data-category') === category;
          item.style.display = match ? '' : 'none';
          return match;
        });
      });
    });

    var showImage = function (index) {
      if (!visibleItems.length) return;
      currentIndex = (index + visibleItems.length) % visibleItems.length;
      var item = visibleItems[currentIndex];
      var img = item.querySelector('img');
      var caption = item.querySelector('figcaption');

      if (img) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt || '';
      }
      lightboxCaption.textContent = caption ? caption.textContent : '';
    };

    var openLightbox = function (item) {
      var idx = visibleItems.indexOf(item);
      showImage(idx >= 0 ? idx : 0);
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    var closeLightbox = function () {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    items.forEach(function (item) {
      item.addEventListener('click', function () { openLightbox(item); });
      item.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(item);
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', function () { showImage(currentIndex - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { showImage(currentIndex + 1); });

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
      if (e.key === 'ArrowRight') showImage(currentIndex + 1);
    });

    var touchStartX = 0;
    lightbox.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });

    lightbox.addEventListener('touchend', function (e) {
      var delta = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(delta) > 45) {
        showImage(delta > 0 ? currentIndex - 1 : currentIndex + 1);
      }
    }, { passive: true });
  }

  global.WeddingApp = global.WeddingApp || {};
  global.WeddingApp.Gallery = {
    initGallery: initGallery,
  };
})(window);
