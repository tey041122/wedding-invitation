/**
 * RSVP & Guest Wishes Controller
 */
(function (global) {
  'use strict';

  var RSVP_STORAGE_KEY = 'sk_rsvp_submitted_entries';
  var WISH_RATE_LIMIT_KEY = 'sk_last_wish_timestamp';
  var WISH_COOLDOWN_MS = 30000;

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizePhone(phone) {
    return String(phone || '').replace(/[^0-9+]/g, '');
  }

  function makeDuplicateKey(name, phone) {
    return name.trim().toLowerCase() + '::' + normalizePhone(phone);
  }

  function hasLocalDuplicateRsvp(name, phone) {
    try {
      var raw = localStorage.getItem(RSVP_STORAGE_KEY);
      if (!raw) return false;
      var entries = JSON.parse(raw);
      return Array.isArray(entries) && entries.indexOf(makeDuplicateKey(name, phone)) !== -1;
    } catch (e) {
      return false;
    }
  }

  function rememberLocalRsvp(name, phone) {
    try {
      var raw = localStorage.getItem(RSVP_STORAGE_KEY);
      var entries = raw ? JSON.parse(raw) : [];
      var key = makeDuplicateKey(name, phone);
      if (Array.isArray(entries) && entries.indexOf(key) === -1) {
        entries.push(key);
        localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(entries.slice(-10)));
      }
    } catch (e) {}
  }

  function showFeedback(el, type, message) {
    if (!el) return;
    el.textContent = message;
    el.className = 'form-feedback is-visible form-feedback--' + type;
  }

  function clearFeedback(el) {
    if (!el) return;
    el.textContent = '';
    el.className = 'form-feedback';
  }

  function setLoading(button, isLoading) {
    if (!button) return;
    button.disabled = isLoading;
    button.classList.toggle('is-loading', isLoading);
  }

  function initRsvpForm() {
    var form = document.getElementById('rsvp-form');
    if (!form) return;

    var Lang = global.WeddingApp.Language;
    var Supa = global.WeddingApp.Supabase;

    var nameInput = document.getElementById('rsvp-name');
    var phoneInput = document.getElementById('rsvp-phone');
    var guestSelect = document.getElementById('rsvp-guests');
    var guestGroup = document.getElementById('guest-count-group');
    var messageInput = document.getElementById('rsvp-message');
    var shareWishCheckbox = document.getElementById('rsvp-share-wish');
    var honeypotInput = document.getElementById('rsvp-website');
    var submitBtn = document.getElementById('rsvp-submit-btn');
    var feedbackEl = document.getElementById('rsvp-feedback');

    var syncAttendanceState = function () {
      var selected = form.querySelector('input[name="attendance_status"]:checked');
      var isAttending = !selected || selected.value === 'attending';
      if (guestSelect) guestSelect.disabled = !isAttending;
      if (guestGroup) guestGroup.style.opacity = isAttending ? '1' : '0.55';
    };

    form.querySelectorAll('input[name="attendance_status"]').forEach(function (radio) {
      radio.addEventListener('change', syncAttendanceState);
    });
    syncAttendanceState();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      clearFeedback(feedbackEl);

      if (honeypotInput && honeypotInput.value.trim() !== '') {
        showFeedback(feedbackEl, 'error', Lang.t('errSpamDetected'));
        return;
      }

      var guestName = nameInput.value.trim();
      var phone = phoneInput.value.trim();
      var attendanceRadio = form.querySelector('input[name="attendance_status"]:checked');
      var attendanceStatus = attendanceRadio ? attendanceRadio.value : 'attending';
      var guestCount = attendanceStatus === 'attending' ? Number(guestSelect.value || 1) : 1;
      var message = messageInput.value.trim();

      if (guestName.length < 2) {
        showFeedback(feedbackEl, 'error', Lang.t('errNameRequired'));
        nameInput.focus();
        return;
      }

      if (phone) {
        var digits = phone.replace(/\D/g, '');
        if (digits.length < 8 || digits.length > 15) {
          showFeedback(feedbackEl, 'error', Lang.t('errPhoneInvalid'));
          phoneInput.focus();
          return;
        }
      }

      if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 10) {
        showFeedback(feedbackEl, 'error', Lang.t('errGuestCountInvalid'));
        return;
      }

      if (hasLocalDuplicateRsvp(guestName, phone)) {
        showFeedback(feedbackEl, 'error', Lang.t('errDuplicateRsvp'));
        return;
      }

      setLoading(submitBtn, true);

      Supa.insertRsvpRecord({
        guest_name: guestName,
        phone: phone,
        attendance_status: attendanceStatus,
        guest_count: guestCount,
        message: message,
      })
        .then(function (result) {
          if (!result.ok) {
            showFeedback(
              feedbackEl,
              'error',
              result.duplicate ? Lang.t('errDuplicateRsvp') : Lang.t('errGeneric')
            );
            return null;
          }

          var wishPromise =
            shareWishCheckbox && shareWishCheckbox.checked && message.length >= 3
              ? Supa.insertGuestWish({ guest_name: guestName, message: message })
              : Promise.resolve();

          return wishPromise.then(function () {
            rememberLocalRsvp(guestName, phone);
            form.reset();
            syncAttendanceState();
            showFeedback(
              feedbackEl,
              'success',
              result.mode === 'demo' ? Lang.t('successRsvpDemo') : Lang.t('successRsvp')
            );
          });
        })
        .catch(function (err) {
          console.error('RSVP submission error:', err);
          showFeedback(feedbackEl, 'error', Lang.t('errGeneric'));
        })
        .finally(function () {
          setLoading(submitBtn, false);
        });
    });
  }

  function loadAndRenderWishes() {
    var listEl = document.getElementById('wishes-list');
    if (!listEl) return;

    var Lang = global.WeddingApp.Language;
    var Supa = global.WeddingApp.Supabase;

    Supa.fetchApprovedWishes().then(function (wishes) {
      var lang = Lang.getCurrentLanguage();

      if (!wishes || !wishes.length) {
        listEl.innerHTML =
          '<div class="wish-card"><p class="wish-card__message" style="color: var(--ink-muted); text-align: center;">' +
          escapeHtml(Lang.t('wishesEmpty')) +
          '</p></div>';
        return;
      }

      var formatter = new Intl.DateTimeFormat(lang === 'kh' ? 'km-KH' : 'en-US', {
        dateStyle: 'medium',
      });

      listEl.innerHTML = wishes
        .map(function (wish) {
          var dateStr = wish.created_at ? formatter.format(new Date(wish.created_at)) : '';
          return (
            '<article class="wish-card">' +
            '<div class="wish-card__header">' +
            '<span class="wish-card__author">' + escapeHtml(wish.guest_name) + '</span>' +
            '<span class="wish-card__date">' + escapeHtml(dateStr) + '</span>' +
            '</div>' +
            '<p class="wish-card__message">' + escapeHtml(wish.message) + '</p>' +
            '</article>'
          );
        })
        .join('');
    });
  }

  function initWishesSection() {
    var form = document.getElementById('wish-form');
    var listEl = document.getElementById('wishes-list');
    if (!listEl) return;

    var Lang = global.WeddingApp.Language;
    var Supa = global.WeddingApp.Supabase;

    loadAndRenderWishes();
    global.addEventListener('wedding:langchange', loadAndRenderWishes);

    if (!form) return;

    var nameInput = document.getElementById('wish-name');
    var messageInput = document.getElementById('wish-message');
    var honeypotInput = document.getElementById('wish-company');
    var submitBtn = document.getElementById('wish-submit-btn');
    var feedbackEl = document.getElementById('wish-feedback');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      clearFeedback(feedbackEl);

      if (honeypotInput && honeypotInput.value.trim() !== '') {
        showFeedback(feedbackEl, 'error', Lang.t('errSpamDetected'));
        return;
      }

      try {
        var lastSubmit = Number(localStorage.getItem(WISH_RATE_LIMIT_KEY) || 0);
        if (Date.now() - lastSubmit < WISH_COOLDOWN_MS) {
          showFeedback(feedbackEl, 'error', Lang.t('errRateLimit'));
          return;
        }
      } catch (err) {}

      var guestName = nameInput.value.trim();
      var message = messageInput.value.trim();

      if (guestName.length < 2 || message.length < 3) {
        showFeedback(feedbackEl, 'error', Lang.t('errWishRequired'));
        return;
      }

      setLoading(submitBtn, true);

      Supa.insertGuestWish({ guest_name: guestName, message: message })
        .then(function (result) {
          if (!result.ok) {
            showFeedback(feedbackEl, 'error', Lang.t('errGeneric'));
            return;
          }

          try {
            localStorage.setItem(WISH_RATE_LIMIT_KEY, String(Date.now()));
          } catch (err) {}

          form.reset();
          showFeedback(
            feedbackEl,
            'success',
            result.mode === 'demo' ? Lang.t('successWishDemo') : Lang.t('successWish')
          );
        })
        .catch(function (err) {
          console.error('Wish submission error:', err);
          showFeedback(feedbackEl, 'error', Lang.t('errGeneric'));
        })
        .finally(function () {
          setLoading(submitBtn, false);
        });
    });
  }

  global.WeddingApp = global.WeddingApp || {};
  global.WeddingApp.RSVP = {
    escapeHtml: escapeHtml,
    initRsvpForm: initRsvpForm,
    initWishesSection: initWishesSection,
  };
})(window);
