/**
 * Wedding Countdown Module
 * Counts down live to the configured weddingDateISO (17 Jan 2027, 5:00 PM ICT).
 */
(function (global) {
  'use strict';

  var countdownInterval = null;
  var configuredDateISO = null;

  var padTwo = function (n) {
    return String(Math.max(0, n)).padStart(2, '0');
  };

  function updateDisplay(days, hours, minutes, seconds) {
    var elDays = document.getElementById('cd-days');
    var elHours = document.getElementById('cd-hours');
    var elMinutes = document.getElementById('cd-minutes');
    var elSeconds = document.getElementById('cd-seconds');

    if (!elDays || !elHours || !elMinutes || !elSeconds) return;

    elDays.textContent = String(days).padStart(2, '0');
    elHours.textContent = padTwo(hours);
    elMinutes.textContent = padTwo(minutes);

    if (elSeconds.textContent !== padTwo(seconds)) {
      elSeconds.textContent = padTwo(seconds);
      elSeconds.classList.add('is-ticking');
      global.setTimeout(function () {
        elSeconds.classList.remove('is-ticking');
      }, 180);
    }
  }

  function syncDateLabels() {
    var cfg = global.WeddingApp.CONFIG;
    var Lang = global.WeddingApp.Language;
    var lang = Lang.getCurrentLanguage();
    var isDefaultConfirmed = configuredDateISO && configuredDateISO === cfg.weddingDateISO;

    var formatted = isDefaultConfirmed
      ? cfg.dateDisplay[lang]
      : configuredDateISO
        ? new Intl.DateTimeFormat(lang === 'kh' ? 'km-KH' : 'en-US', { dateStyle: 'full' }).format(new Date(configuredDateISO))
        : cfg.dateDisplay[lang];

    document.querySelectorAll('[data-wedding-date]').forEach(function (el) {
      var isMini = el.classList.contains('card-date-mini');
      if (isMini && isDefaultConfirmed) {
        el.textContent = lang === 'kh' ? cfg.dateDisplay.shortKh : cfg.dateDisplay.shortEn;
      } else {
        el.textContent = formatted;
      }
    });

    var khEl = document.querySelector('[data-wedding-date-kh]');
    var enEl = document.querySelector('[data-wedding-date-en]');
    if (khEl) {
      khEl.textContent = isDefaultConfirmed
        ? cfg.dateDisplay.kh
        : configuredDateISO
          ? new Intl.DateTimeFormat('km-KH', { dateStyle: 'full' }).format(new Date(configuredDateISO))
          : cfg.dateDisplay.kh;
    }
    if (enEl) {
      enEl.textContent = isDefaultConfirmed
        ? cfg.dateDisplay.en
        : configuredDateISO
          ? new Intl.DateTimeFormat('en-US', { dateStyle: 'full' }).format(new Date(configuredDateISO))
          : cfg.dateDisplay.en;
    }
  }

  function renderCountdown() {
    var Lang = global.WeddingApp.Language;
    if (countdownInterval) {
      global.clearInterval(countdownInterval);
      countdownInterval = null;
    }

    var statusEl = document.getElementById('countdown-status');
    if (!document.getElementById('countdown-grid')) return;

    if (!configuredDateISO) {
      updateDisplay(0, 0, 0, 0);
      if (statusEl) statusEl.textContent = Lang.t('countdownPending');
      return;
    }

    var targetMs = new Date(configuredDateISO).getTime();
    if (Number.isNaN(targetMs)) {
      updateDisplay(0, 0, 0, 0);
      if (statusEl) statusEl.textContent = Lang.t('countdownPending');
      return;
    }

    var tick = function () {
      var diff = targetMs - Date.now();
      if (diff <= 0) {
        updateDisplay(0, 0, 0, 0);
        if (statusEl) statusEl.textContent = Lang.t('countdownPassed');
        if (countdownInterval) global.clearInterval(countdownInterval);
        return;
      }

      var days = Math.floor(diff / (1000 * 60 * 60 * 24));
      var hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      var minutes = Math.floor((diff / (1000 * 60)) % 60);
      var seconds = Math.floor((diff / 1000) % 60);

      updateDisplay(days, hours, minutes, seconds);
      if (statusEl) statusEl.textContent = Lang.t('countdownActive');
    };

    tick();
    countdownInterval = global.setInterval(tick, 1000);
  }

  function setWeddingCountdownDate(isoString) {
    configuredDateISO = isoString || null;
    renderCountdown();
    syncDateLabels();
  }

  function initCountdown() {
    configuredDateISO = global.WeddingApp.CONFIG.weddingDateISO;
    renderCountdown();
    syncDateLabels();
    global.addEventListener('wedding:langchange', function () {
      renderCountdown();
      syncDateLabels();
    });
  }

  global.WeddingApp = global.WeddingApp || {};
  global.WeddingApp.Countdown = {
    setWeddingCountdownDate: setWeddingCountdownDate,
    initCountdown: initCountdown,
  };
})(window);
