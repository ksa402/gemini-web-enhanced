/**
 * Gemini Clean View: marks the page with the parts the user wants to see again.
 * The hiding itself is in content.css. It also closes the sidebar on a click outside it.
 */
(() => {
  'use strict';

  const DEFAULTS = { note: true, rating: true, sources: true, position: true, glow: true };

  let closeSidebar = true;

  function apply(hidden) {
    if ('sidebar' in hidden) closeSidebar = hidden.sidebar;
    for (const part of Object.keys(DEFAULTS)) {
      if (!(part in hidden)) continue;
      if (hidden[part]) document.documentElement.removeAttribute(`data-gcv-${part}`);
      else document.documentElement.setAttribute(`data-gcv-${part}`, 'show');
    }
  }

  chrome.storage.local.get({ ...DEFAULTS, sidebar: true }).then(apply);

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local') return;
    apply(Object.fromEntries(Object.entries(changes).map(([key, { newValue }]) => [key, newValue ?? true])));
  });

  // Gemini's own menus and dialogs open in an overlay: a click there is not a click on the page
  const NOT_PAGE = 'bard-sidenav, .side-nav-menu-button, .cdk-overlay-container';

  document.addEventListener(
    'click',
    (event) => {
      if (!closeSidebar || !event.isTrusted) return;
      const path = event.composedPath().filter((node) => node instanceof Element);
      if (!path.some((node) => node.matches('chat-app')) || path.some((node) => node.matches(NOT_PAGE)))
        return;
      // the click that ends a text selection should not move the text
      if (!getSelection().isCollapsed) return;
      // after the page has handled the click itself
      setTimeout(() => {
        const button = document.querySelector('bard-sidenav.sidenav-open .close-sidenav-button button');
        if (!button) return;
        const focused = document.activeElement;
        // Gemini then moves the focus to its "open sidebar" button: keep it in the message box
        const keepFocus = (e) => {
          if (!e.target.closest('bard-sidenav, .side-nav-menu-button')) return;
          if (focused === document.body) e.target.blur();
          else focused.focus({ preventScroll: true });
        };
        document.addEventListener('focusin', keepFocus);
        setTimeout(() => document.removeEventListener('focusin', keepFocus), 600);
        button.click();
      });
    },
    true,
  );
})();
