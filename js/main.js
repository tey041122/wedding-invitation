/**
 * Main Application Bootstrap (compatible with both file:// and GitHub Pages)
 */
(function (global) {
  'use strict';

  var loadedEvents = [];
  var loadedSettings = null;
  var activeScheduleDay = 'all';

  function resolveLocalizedField(field, lang) {
    if (field && typeof field === 'object') {
      return field[lang] || field.kh || field.en || '';
    }
    return field || '';
  }

  function renderScheduleEvents() {
    var grid = document.getElementById('events-grid');
    if (!grid) return;

    var cfg = global.WeddingApp.CONFIG;
    var Lang = global.WeddingApp.Language;
    var escapeHtml = global.WeddingApp.RSVP.escapeHtml;
    var lang = Lang.getCurrentLanguage();

    var filtered = loadedEvents.filter(function (ev) {
      return activeScheduleDay === 'all' || (ev.day_group || 'day2') === activeScheduleDay;
    });

    var previousDayGroup = null;
    grid.innerHTML = filtered
      .map(function (ev, index) {
        var title = lang === 'kh' ? ev.event_name_kh : ev.event_name_en;
        var dateStr = resolveLocalizedField(ev.event_date, lang);
        var timeStr = resolveLocalizedField(ev.start_time, lang);
        var dayGroup = ev.day_group || 'day2';
        var dayTitle =
          dayGroup === 'day1'
            ? Lang.t('scheduleFilterDay1')
            : dayGroup === 'day2'
              ? Lang.t('scheduleFilterDay2')
              : dateStr;
        var dayHeading = '';
        if (dayGroup !== previousDayGroup) {
          dayHeading = '<h3 class="event-day-heading">' + escapeHtml(dayTitle) + '</h3>';
          previousDayGroup = dayGroup;
        }
        var locStr =
          lang === 'kh'
            ? ev.location_kh || resolveLocalizedField(ev.location, 'kh')
            : resolveLocalizedField(ev.location, 'en');
        var desc = lang === 'kh' ? ev.description_kh : ev.description_en;
        var mapUrl = ev.map_url || cfg.venue.googleMapsUrl;
        var badgeNumber = String(index + 1).padStart(2, '0');

        var mapActionHtml = mapUrl
          ? '<a href="' + escapeHtml(mapUrl) + '" target="_blank" rel="noopener noreferrer" class="btn-luxury btn-luxury--outline" style="width: auto; min-height: 38px; padding: 0.45rem 0.9rem; font-size: 0.82rem;">' + escapeHtml(Lang.t('eventMapOpen')) + '</a>'
          : '<span style="display: inline-block; font-size: 0.84rem; color: var(--ink-muted); font-style: italic;">' + escapeHtml(Lang.t('eventMapPending')) + '</span>';

        return (
          dayHeading +
          '<article class="event-card">' +
          '<div>' +
          '<div class="event-card__index">' + badgeNumber + '</div>' +
          '<h4 class="event-card__title">' + escapeHtml(title) + '</h4>' +
          '<ul class="event-card__meta">' +
          '<li><span class="event-card__icon" aria-hidden="true">&#128197;</span><span><strong>' + escapeHtml(Lang.t('eventDateLabel')) + ':</strong> ' + escapeHtml(dateStr) + '</span></li>' +
          '<li><span class="event-card__icon" aria-hidden="true">&#128338;</span><span><strong>' + escapeHtml(Lang.t('eventTimeLabel')) + ':</strong> ' + escapeHtml(timeStr) + '</span></li>' +
          '<li><span class="event-card__icon" aria-hidden="true">&#128205;</span><span><strong>' + escapeHtml(Lang.t('eventLocationLabel')) + ':</strong> ' + escapeHtml(locStr) + '</span></li>' +
          '</ul>' +
          '<p class="event-card__desc">' + escapeHtml(desc) + '</p>' +
          '</div>' +
          '<div class="event-card__action">' + mapActionHtml + '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  function initScheduleFilters() {
    var filterBtns = document.querySelectorAll('[data-schedule-filter]');
    if (!filterBtns.length) return;

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeScheduleDay = btn.getAttribute('data-schedule-filter') || 'all';
        filterBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        renderScheduleEvents();
      });
    });
  }

  function applyVenueSettings() {
    var venueNameEl = document.getElementById('venue-name');
    var venueAddressEl = document.getElementById('venue-address');
    var directionsBtn = document.getElementById('directions-btn');
    var mapFrame = document.getElementById('location-map-frame');

    if (!venueNameEl || !directionsBtn) return;

    var cfg = global.WeddingApp.CONFIG;
    var Lang = global.WeddingApp.Language;
    var escapeHtml = global.WeddingApp.RSVP.escapeHtml;
    var lang = Lang.getCurrentLanguage();

    var venueName =
      lang === 'kh'
        ? (loadedSettings && loadedSettings.wedding_location_kh) || cfg.venue.nameKh
        : (loadedSettings && loadedSettings.wedding_location) || cfg.venue.nameEn;

    var venueAddress = lang === 'kh' ? cfg.venue.addressKh : cfg.venue.addressEn;
    var mapUrl = (loadedSettings && loadedSettings.map_url) || cfg.venue.googleMapsUrl;
    var embedUrl = cfg.venue.googleMapsEmbedUrl;

    venueNameEl.textContent = venueName;
    if (venueAddressEl) venueAddressEl.textContent = venueAddress;

    var btnTextEl = directionsBtn.querySelector('span');
    if (mapUrl) {
      directionsBtn.href = mapUrl;
      directionsBtn.target = '_blank';
      directionsBtn.rel = 'noopener noreferrer';
      directionsBtn.removeAttribute('aria-disabled');
      if (btnTextEl) btnTextEl.textContent = Lang.t('directionsBtnReady');
    } else {
      directionsBtn.href = '#location';
      directionsBtn.removeAttribute('target');
      directionsBtn.setAttribute('aria-disabled', 'true');
      if (btnTextEl) btnTextEl.textContent = Lang.t('directionsBtnPending');
    }

    if (mapFrame && embedUrl && !mapFrame.querySelector('iframe')) {
      mapFrame.innerHTML =
        '<iframe src="' +
        escapeHtml(embedUrl) +
        '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen title="Wedding Venue Google Map"></iframe>';
    }
  }

  function hydrateRemoteWeddingData() {
    var Supa = global.WeddingApp.Supabase;
    var Countdown = global.WeddingApp.Countdown;

    Promise.all([Supa.fetchWeddingSettings(), Supa.fetchWeddingEvents()])
      .then(function (results) {
        var settings = results[0];
        var events = results[1];

        if (settings) {
          loadedSettings = settings;
          if (settings.wedding_date) {
            Countdown.setWeddingCountdownDate(settings.wedding_date);
          }
          applyVenueSettings();
        }

        if (events && events.length) {
          loadedEvents = events;
          renderScheduleEvents();
        }
      })
      .catch(function () {});
  }

  document.addEventListener('DOMContentLoaded', function () {
    var App = global.WeddingApp;
    loadedEvents = App.CONFIG.defaultEvents.slice();

    App.Language.initLanguage();
    App.Animation.initFloatingPetals();
    App.Animation.initScrollReveal();
    App.Animation.initHeaderAndScrollTop();
    if (typeof App.Animation.initHeroSlideshow === 'function') {
      App.Animation.initHeroSlideshow();
    }
    App.Animation.initNavigationDrawer();
    App.Animation.initBackgroundMusic();
    App.Animation.initEntranceNavigation(App.Language.getCurrentLanguage);
    App.Countdown.initCountdown();
    App.Gallery.initGallery();
    initScheduleFilters();

    renderScheduleEvents();
    applyVenueSettings();

    App.RSVP.initRsvpForm();
    App.RSVP.initWishesSection();

    global.addEventListener('wedding:langchange', function () {
      renderScheduleEvents();
      applyVenueSettings();
    });

    hydrateRemoteWeddingData();
  });
})(window);
