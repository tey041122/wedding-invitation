/**
 * Animations, Floating Petals, Section Reveals, Drawer & Ambient Wedding Music
 */
(function (global) {
  'use strict';

  var prefersReducedMotion = function () {
    return global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
  };

  function initFloatingPetals() {
    var layer = document.getElementById('petals-layer');
    if (!layer || prefersReducedMotion()) return;

    var isMobile = global.innerWidth < 640;
    var count = isMobile ? 10 : 18;
    var variants = ['petal--rose', 'petal--lotus', 'petal--gold'];

    layer.innerHTML = '';
    for (var i = 0; i < count; i += 1) {
      var petal = document.createElement('span');
      var variant = variants[i % variants.length];
      petal.className = 'petal ' + variant;

      var left = Math.random() * 100;
      var duration = 11 + Math.random() * 11;
      var delay = -(Math.random() * 18);
      var drift = Math.round((Math.random() - 0.5) * 140) + 'px';
      var spin = Math.round(180 + Math.random() * 320) + 'deg';
      var scale = 0.75 + Math.random() * 0.6;

      petal.style.left = left + '%';
      petal.style.animationDuration = duration + 's';
      petal.style.animationDelay = delay + 's';
      petal.style.setProperty('--drift', drift);
      petal.style.setProperty('--spin', spin);
      petal.style.transform = 'scale(' + scale + ')';

      layer.appendChild(petal);
    }
  }

  function initScrollReveal() {
    var elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (prefersReducedMotion() || !('IntersectionObserver' in global)) {
      elements.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    document.documentElement.classList.add('js-reveal-ready');

    var revealInOrAboveViewport = function () {
      var vh = global.innerHeight || document.documentElement.clientHeight || 900;
      elements.forEach(function (el) {
        if (el.classList.contains('is-visible')) return;
        var rect = el.getBoundingClientRect();
        if (rect.top <= vh + 80) {
          el.classList.add('is-visible');
        }
      });
    };

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '80px 0px 80px 0px' }
    );

    elements.forEach(function (el) { observer.observe(el); });

    revealInOrAboveViewport();
    global.addEventListener('scroll', revealInOrAboveViewport, { passive: true });
    global.addEventListener('hashchange', function () {
      global.setTimeout(revealInOrAboveViewport, 120);
    });

    // Safety fallback: ensure all sections become visible even if observer stalls
    global.setTimeout(function () {
      elements.forEach(function (el) { el.classList.add('is-visible'); });
    }, 1500);
  }

  function initHeaderAndScrollTop() {
    var header = document.getElementById('main-header');
    var backToTop = document.getElementById('back-to-top');
    var progressBar = document.getElementById('scroll-progress-bar');
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.header-nav a[href^="#"]'));
    var sections = navLinks
      .map(function (link) {
        var id = link.getAttribute('href').slice(1);
        return document.getElementById(id);
      })
      .filter(Boolean);

    var onScroll = function () {
      var y = global.scrollY || global.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (backToTop) backToTop.classList.toggle('is-visible', y > 420);

      if (progressBar) {
        var docH = document.documentElement.scrollHeight - (global.innerHeight || 0);
        var ratio = docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 0;
        progressBar.style.transform = 'scaleX(' + ratio + ')';
      }

      if (sections.length) {
        var currentId = sections[0].id;
        sections.forEach(function (sec) {
          if (sec.getBoundingClientRect().top <= 140) {
            currentId = sec.id;
          }
        });
        navLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('href') === '#' + currentId);
        });
      }
    };

    global.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener('click', function () {
        global.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      });
    }
  }

  function initHeroSlideshow() {
    var bgSlides = document.querySelectorAll('#hero-slideshow .hero-slide');
    var cardSlides = document.querySelectorAll('#hero-card-slideshow .hero-card-slide');
    if ((!bgSlides.length && !cardSlides.length) || prefersReducedMotion()) return;

    var idx = 0;
    global.setInterval(function () {
      idx += 1;
      if (bgSlides.length) {
        bgSlides.forEach(function (el, i) {
          el.classList.toggle('is-active', i === idx % bgSlides.length);
        });
      }
      if (cardSlides.length) {
        cardSlides.forEach(function (el, i) {
          el.classList.toggle('is-active', i === idx % cardSlides.length);
        });
      }
    }, 4800);
  }

  function initNavigationDrawer() {
    var openBtn = document.getElementById('drawer-open-btn');
    var closeBtn = document.getElementById('drawer-close-btn');
    var drawer = document.getElementById('nav-drawer');
    var backdrop = document.getElementById('nav-drawer-backdrop');

    if (!openBtn || !drawer || !backdrop) return;

    var setOpen = function (isOpen) {
      drawer.classList.toggle('is-open', isOpen);
      backdrop.classList.toggle('is-open', isOpen);
      drawer.setAttribute('aria-hidden', String(!isOpen));
      openBtn.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    openBtn.addEventListener('click', function () { setOpen(true); });
    if (closeBtn) closeBtn.addEventListener('click', function () { setOpen(false); });
    backdrop.addEventListener('click', function () { setOpen(false); });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setOpen(false); });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
      }
    });
  }

  function extractYouTubeId(input) {
    if (!input || typeof input !== 'string') return '';
    var trimmed = input.trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
    var match = trimmed.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : '';
  }

  function initBackgroundMusic() {
    var btn = document.getElementById('music-toggle-btn');
    if (!btn) return;

    var isPlaying = false;
    var audioEl = null;
    var audioCtx = null;
    var chimeTimer = null;
    var ytPlayer = null;
    var ytReady = false;
    var ytFailed = false;
    var ytApiPromise = null;

    var cfg = global.WeddingApp.CONFIG || {};
    var ytVideoId = extractYouTubeId(cfg.youtubeVideoId);
    var isHttpOrigin = global.location.protocol === 'http:' || global.location.protocol === 'https:';

    if (cfg.audioSrc) {
      audioEl = new Audio(cfg.audioSrc);
      audioEl.loop = true;
      audioEl.volume = 0.45;
      audioEl.preload = 'metadata';
    }

    // Gentle 6/8 romantic wedding arpeggio fallback (G major / Em / C / D)
    var waltzFreqs = [
      392.0, 493.88, 587.33, 493.88, 392.0, 493.88,
      329.63, 392.0, 493.88, 392.0, 329.63, 392.0,
      261.63, 329.63, 392.0, 329.63, 261.63, 329.63,
      293.66, 369.99, 440.0, 369.99, 293.66, 369.99,
    ];
    var noteStep = 0;

    var playSoftNote = function () {
      if (!audioCtx || !isPlaying) return;
      var now = audioCtx.currentTime;
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();

      var freq = waltzFreqs[noteStep % waltzFreqs.length];
      noteStep += 1;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.038, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 1.55);
    };

    var setUiPlaying = function (playing) {
      isPlaying = playing;
      btn.classList.toggle('is-playing', playing);
      btn.setAttribute('aria-pressed', String(playing));
    };

    var startWebAudioFallback = function () {
      var AudioContextClass = global.AudioContext || global.webkitAudioContext;
      if (!AudioContextClass) return;

      if (!audioCtx) {
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      setUiPlaying(true);
      playSoftNote();
      if (!chimeTimer) {
        chimeTimer = global.setInterval(playSoftNote, 620);
      }
    };

    var startLocalAudioOrFallback = function () {
      if (cfg.audioSrc) {
        if (!audioEl) {
          audioEl = new Audio(cfg.audioSrc);
          audioEl.loop = true;
          audioEl.volume = 0.45;
        }
        audioEl.play().then(function () {
          setUiPlaying(true);
        }).catch(function () {
          startWebAudioFallback();
        });
        return;
      }
      startWebAudioFallback();
    };

    var ensureYouTubePlayer = function () {
      if (!ytVideoId || !isHttpOrigin || ytFailed) {
        return Promise.reject(new Error('YouTube unavailable'));
      }
      if (ytPlayer && ytReady) {
        return Promise.resolve(ytPlayer);
      }
      if (ytApiPromise) return ytApiPromise;

      ytApiPromise = new Promise(function (resolve, reject) {
        var holder = document.getElementById('yt-music-holder');
        if (!holder) {
          holder = document.createElement('div');
          holder.id = 'yt-music-holder';
          holder.style.cssText = 'position:fixed;width:1px;height:1px;left:-9999px;top:-9999px;opacity:0;pointer-events:none;';
          var inner = document.createElement('div');
          inner.id = 'yt-music-player';
          holder.appendChild(inner);
          document.body.appendChild(holder);
        }

        var createPlayer = function () {
          ytPlayer = new global.YT.Player('yt-music-player', {
            height: '1',
            width: '1',
            videoId: ytVideoId,
            playerVars: {
              autoplay: 0,
              controls: 0,
              loop: 1,
              playlist: ytVideoId,
              playsinline: 1,
              rel: 0,
              origin: global.location.origin,
            },
            events: {
              onReady: function () {
                ytReady = true;
                resolve(ytPlayer);
              },
              onError: function () {
                ytFailed = true;
                if (isPlaying) {
                  setUiPlaying(false);
                  startLocalAudioOrFallback();
                }
                reject(new Error('YouTube embed blocked or unavailable'));
              },
            },
          });
        };

        if (global.YT && typeof global.YT.Player === 'function') {
          createPlayer();
          return;
        }

        var prevReady = global.onYouTubeIframeAPIReady;
        global.onYouTubeIframeAPIReady = function () {
          if (typeof prevReady === 'function') prevReady();
          createPlayer();
        };

        var tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.async = true;
        tag.onerror = function () {
          ytFailed = true;
          reject(new Error('YouTube API script failed'));
        };
        document.head.appendChild(tag);
      });

      return ytApiPromise;
    };

    var startMusic = function () {
      if (isPlaying) return;

      if (ytVideoId && isHttpOrigin && !ytFailed) {
        setUiPlaying(true);
        ensureYouTubePlayer()
          .then(function (player) {
            if (!isPlaying) return;
            player.setVolume(65);
            player.playVideo();
          })
          .catch(function () {
            setUiPlaying(false);
            startLocalAudioOrFallback();
          });
        return;
      }

      startLocalAudioOrFallback();
    };

    var stopMusic = function () {
      setUiPlaying(false);
      if (ytPlayer && ytReady && typeof ytPlayer.pauseVideo === 'function') {
        ytPlayer.pauseVideo();
      }
      if (audioEl) audioEl.pause();
      if (chimeTimer) {
        global.clearInterval(chimeTimer);
        chimeTimer = null;
      }
    };

    btn.addEventListener('click', function () {
      if (isPlaying) stopMusic();
      else startMusic();
    });

    global.WeddingApp.Animation.startMusicOnGesture = startMusic;
    global.WeddingApp.Animation.extractYouTubeId = extractYouTubeId;
  }

  function initEntranceNavigation(getLang) {
    var gatefold = document.getElementById('gatefold-overlay');
    var openBtn = document.getElementById('gatefold-open-btn');
    var waxSealBtn = document.getElementById('wax-seal-btn');
    var replayBtn = document.getElementById('replay-cover-btn');
    var enterFullBtn = document.getElementById('enter-invitation-btn');

    // Sync language param on full-invitation links when navigating to invitation.html
    if (enterFullBtn) {
      enterFullBtn.addEventListener('click', function (e) {
        e.preventDefault();
        var lang = typeof getLang === 'function' ? getLang() : 'kh';
        global.location.href = 'invitation.html?lang=' + encodeURIComponent(lang);
      });
    }

    if (!gatefold) return;

    gatefold.querySelectorAll('img').forEach(function (image) {
      var markImageReady = function () {
        image.classList.add('is-loaded');
      };

      var reportImageError = function () {
        markImageReady();
        console.error('Cover image failed to load:', image.currentSrc || image.src);
      };

      var decodeImage = function () {
        if (!image.naturalWidth) {
          reportImageError();
          return;
        }

        if (typeof image.decode !== 'function') {
          markImageReady();
          return;
        }

        image.decode().then(markImageReady).catch(reportImageError);
      };

      if (image.complete) {
        decodeImage();
        return;
      }

      image.addEventListener('load', decodeImage, { once: true });
      image.addEventListener('error', reportImageError, { once: true });
    });

    var finishTimer = null;

    var openGatefold = function (e) {
      if (e) e.preventDefault();
      if (gatefold.classList.contains('is-opening') || gatefold.classList.contains('is-finished')) {
        return;
      }

      if (prefersReducedMotion()) {
        gatefold.classList.add('is-opening', 'is-finished');
        document.body.classList.add('gatefold-revealing');
        document.body.classList.remove('gatefold-locked');
        if (typeof global.WeddingApp.Animation.startMusicOnGesture === 'function') {
          global.WeddingApp.Animation.startMusicOnGesture();
        }
        return;
      }

      // Trigger pre-warmed music directly inside the user gesture
      if (typeof global.WeddingApp.Animation.startMusicOnGesture === 'function') {
        global.WeddingApp.Animation.startMusicOnGesture();
      }

      // Kick off hardware-composited opening sequence cleanly on next paint frame
      global.requestAnimationFrame(function () {
        document.body.classList.add('gatefold-revealing');
        gatefold.classList.add('is-opening');
      });

      finishTimer = global.setTimeout(function () {
        gatefold.classList.add('is-finished');
        document.body.classList.remove('gatefold-locked');
      }, 1340);
    };

    var replayGatefold = function () {
      if (finishTimer) {
        global.clearTimeout(finishTimer);
        finishTimer = null;
      }
      gatefold.classList.remove('is-finished', 'is-opening');
      document.body.classList.remove('gatefold-revealing');
      document.body.classList.add('gatefold-locked');
      global.scrollTo({ top: 0, behavior: 'auto' });
    };

    if (openBtn) openBtn.addEventListener('click', openGatefold);
    if (waxSealBtn) waxSealBtn.addEventListener('click', openGatefold);
    if (replayBtn) replayBtn.addEventListener('click', replayGatefold);
  }

  global.WeddingApp = global.WeddingApp || {};
  global.WeddingApp.Animation = {
    initFloatingPetals: initFloatingPetals,
    initScrollReveal: initScrollReveal,
    initHeaderAndScrollTop: initHeaderAndScrollTop,
    initHeroSlideshow: initHeroSlideshow,
    initNavigationDrawer: initNavigationDrawer,
    initBackgroundMusic: initBackgroundMusic,
    initEntranceNavigation: initEntranceNavigation,
  };
})(window);
