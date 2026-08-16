(function (window, document) {
  'use strict';

  const SOUND_URL = 'assets/gta-menu.mp3';
  const CLICKABLE_SELECTOR = [
    'button',
    'input[type="button"]',
    'input[type="submit"]',
    '[role="button"]',
    'a.launch-button',
    'a.action',
    'a.teacher-console-end-btn',
    'a[class*="btn"]'
  ].join(',');

  const pool = Array.from({ length: 5 }, function () {
    const audio = new Audio(SOUND_URL);
    audio.preload = 'auto';
    return audio;
  });
  let poolIndex = 0;

  function hasExcludedHandler(control) {
    const inlineHandler = String(control.getAttribute('onclick') || '')
      .replace(/\s+/g, '')
      .toLowerCase();
    return inlineHandler.includes('prevq(') ||
      inlineHandler.includes('nextq(') ||
      inlineHandler.includes('check(');
  }

  function isExcludedControl(control) {
    if (!control || control.disabled || control.getAttribute('aria-disabled') === 'true') return true;
    if (control.matches('[data-no-button-sound]')) return true;
    if (hasExcludedHandler(control)) return true;
    if (control.matches('#mobileCheckBtn, .mobile-check-btn')) return true;
    if (control.closest('#desktopCheckWrap, .check-btn')) return true;

    const idAndClass = `${control.id || ''} ${control.className || ''}`.toLowerCase();
    if (/\b(?:previous|prev|next|check)(?:[-_ ]?btn|[-_ ]?button)?\b/.test(idAndClass)) return true;

    return false;
  }

  function playClickSound() {
    const audio = pool[poolIndex];
    poolIndex = (poolIndex + 1) % pool.length;
    try {
      audio.pause();
      audio.currentTime = 0;
      const playback = audio.play();
      if (playback && typeof playback.catch === 'function') playback.catch(function () {});
    } catch (_) {}
  }

  document.addEventListener('click', function (event) {
    if (!event.target || !event.target.closest) return;
    const control = event.target.closest(CLICKABLE_SELECTOR);
    if (!control || isExcludedControl(control)) return;
    playClickSound();
  }, true);
})(window, document);
