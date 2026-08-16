(() => {
  'use strict';

  const SELECTOR = '.material-symbols-outlined, .material-symbols-rounded, .google-icon';
  const common = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  const icons = {
    arrow_back: `<path ${common} d="M19 12H5m7-7-7 7 7 7"/>`,
    arrow_forward: `<path ${common} d="M5 12h14m-7-7 7 7-7 7"/>`,
    auto_awesome: `<path ${common} d="m12 3 1.3 3.7L17 8l-3.7 1.3L12 13l-1.3-3.7L7 8l3.7-1.3L12 3Zm6 10 .8 2.2L21 16l-2.2.8L18 19l-.8-2.2L15 16l2.2-.8L18 13ZM5 14l1 2.8L9 18l-3 1.2L5 22l-1-2.8L1 18l3-1.2L5 14Z"/>`,
    calculate: `<rect ${common} x="4" y="2.5" width="16" height="19" rx="2"/><path ${common} d="M7 6h10v4H7zM8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"/>`,
    chat_bubble_outline: `<path ${common} d="M4 4h16v12H8l-4 4V4Z"/>`,
    check_circle: `<circle ${common} cx="12" cy="12" r="9"/><path ${common} d="m8 12 2.5 2.5L16 9"/>`,
    close: `<path ${common} d="m6 6 12 12M18 6 6 18"/>`,
    dark_mode: `<path ${common} d="M20 15.5A8 8 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z"/>`,
    dashboard: `<rect ${common} x="3" y="3" width="7" height="7"/><rect ${common} x="14" y="3" width="7" height="7"/><rect ${common} x="3" y="14" width="7" height="7"/><rect ${common} x="14" y="14" width="7" height="7"/>`,
    edit_note: `<path ${common} d="M4 6h10M4 11h8M4 16h6m7.5-6.5 3 3L14 19l-4 1 1-4 6.5-6.5Z"/>`,
    edit_square: `<rect ${common} x="3" y="3" width="18" height="18" rx="2"/><path ${common} d="m8 16 1-4 7.5-7.5 3 3L12 15l-4 1Z"/>`,
    fiber_new: `<rect ${common} x="2" y="5" width="20" height="14" rx="3"/><path ${common} d="M6 15V9l4 6V9m3 6V9h4m-4 3h3m3-3 1 6 1-3 1 3 1-6"/>`,
    flag: `<path ${common} d="M5 21V4m0 1h11l-2 3 2 3H5"/>`,
    outlined_flag: `<path ${common} d="M5 21V4m0 1h11l-2 3 2 3H5"/>`,
    format_size: `<path ${common} d="M4 7V4h16v3M9 20h6M12 4v16"/>`,
    forum: `<path ${common} d="M3 4h14v10H7l-4 4V4Zm6 4h12v10h-4l-4 3v-3"/>`,
    fullscreen: `<path ${common} d="M8 3H3v5m13-5h5v5M8 21H3v-5m13 5h5v-5"/>`,
    highlight: `<path ${common} d="m6 3 12 12-4 4L2 7l4-4Zm-1 13-2 5h18"/>`,
    home: `<path ${common} d="m3 11 9-8 9 8v10h-6v-6H9v6H3V11Z"/>`,
    logout: `<path ${common} d="M10 4H4v16h6m5-4 4-4-4-4m4 4H9"/>`,
    medical_services: `<rect ${common} x="3" y="6" width="18" height="15" rx="2"/><path ${common} d="M9 6V3h6v3m-3 4v7m-3.5-3.5h7"/>`,
    note_alt: `<path ${common} d="M5 3h10l4 4v14H5V3Zm10 0v5h5M8 12h8M8 16h6"/>`,
    pause_circle: `<circle ${common} cx="12" cy="12" r="9"/><path ${common} d="M10 9v6m4-6v6"/>`,
    play_arrow: `<path ${common} d="m9 7 8 5-8 5V7Z"/>`,
    quiz: `<rect ${common} x="4" y="3" width="16" height="18" rx="2"/><path ${common} d="M9 9a3 3 0 1 1 4.2 2.7c-.8.4-1.2.8-1.2 1.8M12 17h.01"/>`,
    rate_review: `<path ${common} d="M4 4h16v13H8l-4 4V4Zm4 5h8m-8 4h6"/>`,
    refresh: `<path ${common} d="M20 6v5h-5M4 18v-5h5m10.5-2A8 8 0 0 0 6 7L4 11m16 2-2 4a8 8 0 0 1-13.5-4"/>`,
    restart_alt: `<path ${common} d="M4 4v6h6M5.5 9A8 8 0 1 1 5 16"/>`,
    rocket_launch: `<path ${common} d="M14 4c3-2 6-1 6-1s1 3-1 6l-5 5-4-4 4-6Zm-5 7-4 1-2 3 6 1m4-1 1 6 3-2 1-4M8 16l-3 3"/>`,
    save: `<path ${common} d="M4 3h14l2 2v16H4V3Zm4 0v6h8V3M8 21v-7h8v7"/>`,
    school: `<path ${common} d="m2 9 10-5 10 5-10 5L2 9Zm4 3v5c3 3 9 3 12 0v-5m4-3v7"/>`,
    search: `<circle ${common} cx="10.5" cy="10.5" r="6.5"/><path ${common} d="m16 16 5 5"/>`,
    speed: `<path ${common} d="M4 18a8 8 0 1 1 16 0M12 18l5-7M7 15h.01M12 10h.01M17 15h.01"/>`,
    star: `<path ${common} d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/>`,
    timer: `<circle ${common} cx="12" cy="13" r="8"/><path ${common} d="M9 2h6m-3 3v8l4 2"/>`,
    verified: `<path ${common} d="m12 2 2 2.1 2.9-.4.9 2.8 2.6 1.4-1.4 2.6.4 2.9-2.8.9L12 22l-2.1-2-2.8.4-.9-2.8-2.6-1.4L5 13.6l-.4-2.9 2.8-.9.9-2.8 2.9.4L12 2Z"/><path ${common} d="m8.5 12 2.2 2.2 4.8-5"/>`,
    verified_user: `<path ${common} d="M12 2 4 5v6c0 5 3.4 8.7 8 11 4.6-2.3 8-6 8-11V5l-8-3Z"/><path ${common} d="m8.5 12 2.2 2.2 4.8-5"/>`,
    volume_up: `<path ${common} d="M4 10v4h4l5 4V6L8 10H4Zm12-1a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12"/>`,
    zoom_in: `<circle ${common} cx="10.5" cy="10.5" r="6.5"/><path ${common} d="m16 16 5 5M10.5 7.5v6m-3-3h6"/>`,
    zoom_out: `<circle ${common} cx="10.5" cy="10.5" r="6.5"/><path ${common} d="m16 16 5 5m-8.5-10.5h-6"/>`
  };

  function render(node) {
    if (!(node instanceof Element) || node.dataset.pbxOfflineIcon) return;
    const name = (node.textContent || '').trim();
    const drawing = icons[name];
    if (!drawing) return;
    node.dataset.pbxOfflineIcon = name;
    node.setAttribute('aria-hidden', node.getAttribute('aria-hidden') || 'true');
    node.innerHTML = `<svg class="pbx-local-icon" viewBox="0 0 24 24" focusable="false" aria-hidden="true">${drawing}</svg>`;
  }

  function scan(root) {
    if (!root) return;
    if (root.matches && root.matches(SELECTOR)) render(root);
    if (root.querySelectorAll) root.querySelectorAll(SELECTOR).forEach(render);
  }

  const style = document.createElement('style');
  style.textContent = `
    ${SELECTOR}{font-family:inherit!important;text-transform:none!important;}
    ${SELECTOR} .pbx-local-icon{width:1em;height:1em;display:block;overflow:visible;color:inherit;pointer-events:none;}
  `;
  (document.head || document.documentElement).appendChild(style);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => scan(document), { once:true });
  else scan(document);

  new MutationObserver(records => {
    for (const record of records) {
      record.addedNodes.forEach(node => { if (node.nodeType === 1) scan(node); });
    }
  }).observe(document.documentElement, { childList:true, subtree:true });
})();
