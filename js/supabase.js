/**
 * Supabase Client & Data Access Layer
 * Works on both file:// and GitHub Pages without ES module CORS blocking.
 * Uses ONLY the public `anon` key protected by PostgreSQL Row Level Security.
 */
(function (global) {
  'use strict';

  var supabaseClient = null;
  var sdkLoadPromise = null;

  function isSupabaseConfigured() {
    var supa = (global.WeddingApp.CONFIG && global.WeddingApp.CONFIG.supabase) || {};
    var url = supa.url;
    var anonKey = supa.anonKey;
    return Boolean(
      url &&
      anonKey &&
      typeof url === 'string' &&
      url.indexOf('https://') === 0 &&
      url.indexOf('YOUR_PROJECT') === -1
    );
  }

  function loadSupabaseSdk() {
    if (global.supabase && typeof global.supabase.createClient === 'function') {
      return Promise.resolve(global.supabase);
    }
    if (sdkLoadPromise) return sdkLoadPromise;

    sdkLoadPromise = new Promise(function (resolve, reject) {
      var script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
      script.async = true;
      script.onload = function () { resolve(global.supabase); };
      script.onerror = function () { reject(new Error('Failed to load Supabase SDK')); };
      document.head.appendChild(script);
    });
    return sdkLoadPromise;
  }

  function getSupabaseClient() {
    if (!isSupabaseConfigured()) return Promise.resolve(null);
    if (supabaseClient) return Promise.resolve(supabaseClient);

    return loadSupabaseSdk().then(function (sdk) {
      var cfg = global.WeddingApp.CONFIG.supabase;
      supabaseClient = sdk.createClient(cfg.url, cfg.anonKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
      return supabaseClient;
    });
  }

  function fetchWeddingSettings() {
    return getSupabaseClient().then(function (client) {
      if (!client) return null;
      return client
        .from('wedding_settings')
        .select('*')
        .limit(1)
        .maybeSingle()
        .then(function (res) {
          if (res.error) return null;
          return res.data;
        });
    });
  }

  function fetchWeddingEvents() {
    return getSupabaseClient().then(function (client) {
      if (!client) return null;
      return client
        .from('wedding_events')
        .select('id, day_group, event_name_kh, event_name_en, event_date, start_time, location, location_kh, description_kh, description_en, map_url, display_order')
        .eq('is_active', true)
        .order('display_order', { ascending: true })
        .then(function (res) {
          if (res.error || !Array.isArray(res.data) || !res.data.length) return null;
          return res.data;
        });
    });
  }

  function insertRsvpRecord(payload) {
    return getSupabaseClient().then(function (client) {
      if (!client) return { ok: true, mode: 'demo' };
      return client
        .from('rsvp')
        .insert([
          {
            guest_name: payload.guest_name,
            phone: payload.phone || null,
            attendance_status: payload.attendance_status,
            guest_count: payload.guest_count,
            message: payload.message || null,
          },
        ])
        .then(function (res) {
          if (res.error) {
            return {
              ok: false,
              duplicate: res.error.code === '23505',
              error: res.error,
            };
          }
          return { ok: true, mode: 'supabase' };
        });
    });
  }

  function fetchApprovedWishes() {
    return getSupabaseClient().then(function (client) {
      if (!client) return [];
      return client
        .from('guest_wishes')
        .select('id, guest_name, message, created_at')
        .eq('approval_status', 'approved')
        .order('created_at', { ascending: false })
        .limit(30)
        .then(function (res) {
          if (res.error) return [];
          return res.data || [];
        });
    });
  }

  function insertGuestWish(payload) {
    return getSupabaseClient().then(function (client) {
      if (!client) return { ok: true, mode: 'demo' };
      return client
        .from('guest_wishes')
        .insert([
          {
            guest_name: payload.guest_name,
            message: payload.message,
            approval_status: 'pending',
          },
        ])
        .then(function (res) {
          if (res.error) return { ok: false, error: res.error };
          return { ok: true, mode: 'supabase' };
        });
    });
  }

  global.WeddingApp = global.WeddingApp || {};
  global.WeddingApp.Supabase = {
    isSupabaseConfigured: isSupabaseConfigured,
    fetchWeddingSettings: fetchWeddingSettings,
    fetchWeddingEvents: fetchWeddingEvents,
    insertRsvpRecord: insertRsvpRecord,
    fetchApprovedWishes: fetchApprovedWishes,
    insertGuestWish: insertGuestWish,
  };
})(window);
