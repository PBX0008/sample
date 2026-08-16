(() => {
  'use strict';

  const launchButton = document.getElementById('launchButton');
  if (!launchButton) return;

  const source = document.currentScript && document.currentScript.src
    ? new URL('open-app.mp3', document.currentScript.src).href
    : 'assets/open-app.mp3';
  const sound = new Audio(source);
  sound.preload = 'auto';

  launchButton.addEventListener('click', event => {
    // The authentication handler runs first and cancels locked launches.
    if (event.defaultPrevented || launchButton.getAttribute('aria-disabled') === 'true') return;
    if (launchButton.dataset.opening === 'true') {
      event.preventDefault();
      return;
    }

    event.preventDefault();
    launchButton.dataset.opening = 'true';
    launchButton.setAttribute('aria-busy', 'true');
    const label = launchButton.querySelector('.button-text');
    if (label) label.textContent = 'OPENING…';

    let completed = false;
    const destination = launchButton.href;
    const openApp = () => {
      if (completed) return;
      completed = true;
      window.location.href = destination;
    };

    sound.currentTime = 0;
    sound.addEventListener('ended', openApp, { once: true });
    const fallback = window.setTimeout(openApp, 8000);
    const playback = sound.play();
    if (playback && typeof playback.catch === 'function') {
      playback.catch(() => {
        window.clearTimeout(fallback);
        openApp();
      });
    }
  });
})();
