/**
 * Gemini Clean View: marks the page with the parts the user wants to see again.
 * The hiding itself is in content.css.
 */
(() => {
  'use strict';

  const DEFAULTS = { note: true, rating: true, sources: true, position: true, glow: true };

  function apply(hidden) {
    for (const part of Object.keys(DEFAULTS)) {
      if (!(part in hidden)) continue;
      if (hidden[part]) document.documentElement.removeAttribute(`data-gcv-${part}`);
      else document.documentElement.setAttribute(`data-gcv-${part}`, 'show');
    }
  }

  chrome.storage.local.get(DEFAULTS).then(apply);

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local') return;
    apply(Object.fromEntries(Object.entries(changes).map(([key, { newValue }]) => [key, newValue ?? true])));
  });
})();
