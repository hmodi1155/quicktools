/**
 * QuickToolls Android Native Bridge (Capacitor + Google AdMob Test Mode)
 * - Initializes AdMob in test mode
 * - Displays an adaptive bottom banner ad
 * - Exposes a throttled (2-minute minimum interval) interstitial ad helper
 * - Handles Android hardware back button navigation
 */
(function () {
  'use strict';

  var TEST_BANNER_AD_ID = 'ca-app-pub-3940256099942544/6300978111';
  var TEST_INTERSTITIAL_AD_ID = 'ca-app-pub-3940256099942544/1033173712';
  var INTERSTITIAL_COOLDOWN_MS = 2 * 60 * 1000; // 2 minutes
  var INTERSTITIAL_STORAGE_KEY = 'qt_admob_last_interstitial_at';

  var adMobInitialized = false;
  var interstitialBusy = false;

  function getCapacitor() {
    return typeof window !== 'undefined' ? window.Capacitor : null;
  }

  function isNativeApp() {
    var cap = getCapacitor();
    if (!cap) return false;
    if (typeof cap.isNativePlatform === 'function') {
      return cap.isNativePlatform();
    }
    return Boolean(cap.Plugins && (cap.Plugins.AdMob || cap.Plugins.App));
  }

  function getPlugin(name) {
    var cap = getCapacitor();
    return cap && cap.Plugins ? cap.Plugins[name] : null;
  }

  function getLastInterstitialTimestamp() {
    try {
      var raw = window.localStorage.getItem(INTERSTITIAL_STORAGE_KEY);
      var parsed = raw ? parseInt(raw, 10) : 0;
      return isNaN(parsed) ? 0 : parsed;
    } catch (_) {
      return 0;
    }
  }

  function setLastInterstitialTimestamp(ts) {
    try {
      window.localStorage.setItem(INTERSTITIAL_STORAGE_KEY, String(ts));
    } catch (_) {
      // Ignore storage errors
    }
  }

  async function initAdMobAndShowBanner() {
    var AdMob = getPlugin('AdMob');
    if (!AdMob) return;

    try {
      if (!adMobInitialized) {
        await AdMob.initialize({
          initializeForTesting: true
        });
        adMobInitialized = true;
      }

      await AdMob.showBanner({
        adId: TEST_BANNER_AD_ID,
        adSize: 'ADAPTIVE_BANNER',
        position: 'BOTTOM_CENTER',
        margin: 0,
        isTesting: true
      });
    } catch (err) {
      console.warn('[QuickToollsApp] AdMob banner error:', err);
    }
  }

  async function showInterstitialAd() {
    var AdMob = getPlugin('AdMob');
    if (!AdMob || interstitialBusy) return false;

    var now = Date.now();
    var lastShown = getLastInterstitialTimestamp();
    if (lastShown > 0 && now - lastShown < INTERSTITIAL_COOLDOWN_MS) {
      return false;
    }

    interstitialBusy = true;
    try {
      if (!adMobInitialized) {
        await AdMob.initialize({
          initializeForTesting: true
        });
        adMobInitialized = true;
      }

      await AdMob.prepareInterstitial({
        adId: TEST_INTERSTITIAL_AD_ID,
        isTesting: true
      });

      await AdMob.showInterstitial();
      setLastInterstitialTimestamp(Date.now());
      return true;
    } catch (err) {
      console.warn('[QuickToollsApp] AdMob interstitial error:', err);
      return false;
    } finally {
      interstitialBusy = false;
    }
  }

  function isHomePage() {
    var pathname = (window.location && window.location.pathname) || '/';
    var normalized = pathname.replace(/\/+$/, '') || '/';
    var hasHash = Boolean(window.location && window.location.hash && window.location.hash !== '#');
    if (hasHash) return false;
    return normalized === '/' || normalized === '/index.html';
  }

  function setupAndroidBackButton() {
    var App = getPlugin('App');
    if (!App || typeof App.addListener !== 'function') return;

    App.addListener('backButton', function (event) {
      if (isHomePage()) {
        App.exitApp();
        return;
      }

      if ((event && event.canGoBack) || window.history.length > 1) {
        window.history.back();
      } else {
        window.location.href = '/index.html';
      }
    });
  }

  // Expose helper globally for any tool/action to trigger an interstitial safely
  window.QuickToollsApp = {
    isNative: isNativeApp,
    showInterstitialAd: showInterstitialAd,
    INTERSTITIAL_COOLDOWN_MS: INTERSTITIAL_COOLDOWN_MS
  };
  window.showInterstitialAd = showInterstitialAd;

  function boot() {
    if (!isNativeApp()) return;
    setupAndroidBackButton();
    initAdMobAndShowBanner();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
