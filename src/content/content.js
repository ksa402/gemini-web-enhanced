/**
 * Gemini Web Enhanced: marks the page with the parts the user wants to see again.
 * The hiding itself is in content.css. It also opens the sidebar when the mouse
 * moves over it and closes it on a click outside it.
 */
(() => {
  'use strict';

  const DEFAULTS = { note: true, rating: true, sources: true, position: true, glow: true };

  let closeSidebar = true;
  let openSidebar = true;

  function apply(hidden) {
    if ('sidebar' in hidden) closeSidebar = hidden.sidebar;
    if ('hover' in hidden) openSidebar = hidden.hover;
    for (const part of Object.keys(DEFAULTS)) {
      if (!(part in hidden)) continue;
      if (hidden[part]) document.documentElement.removeAttribute(`data-gcv-${part}`);
      else document.documentElement.setAttribute(`data-gcv-${part}`, 'show');
    }
  }

  chrome.storage.local.get({ ...DEFAULTS, hover: true, sidebar: true }).then(apply);

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local') return;
    apply(Object.fromEntries(Object.entries(changes).map(([key, { newValue }]) => [key, newValue ?? true])));
  });

  const OPEN_BUTTON = '.side-nav-menu-button button.side-nav-sparkle-button';
  const CLOSE_BUTTON = 'bard-sidenav.sidenav-open .close-sidenav-button button';
  // Gemini's own menus and dialogs open in an overlay: a click there is not a click on the page
  const NOT_PAGE = 'bard-sidenav, .side-nav-menu-button, .cdk-overlay-container';

  let openedAt = -Infinity; // when the mouse opened the sidebar

  /** Presses one of the sidebar's own buttons; Gemini then moves the focus there, so it is put back. */
  function press(selector) {
    const button = document.querySelector(selector);
    if (!button) return;
    const focused = document.activeElement;
    const keepFocus = (e) => {
      if (!e.target.closest('bard-sidenav, .side-nav-menu-button')) return;
      if (focused === document.body) e.target.blur();
      else focused.focus({ preventScroll: true });
    };
    document.addEventListener('focusin', keepFocus);
    setTimeout(() => document.removeEventListener('focusin', keepFocus), 600);
    button.click();
  }

  document.addEventListener(
    'click',
    (event) => {
      if (!event.isTrusted) return;
      const path = event.composedPath().filter((node) => node instanceof Element);
      // the "open sidebar" button has just turned into the logo, which would leave this chat
      if (performance.now() - openedAt < 1000 && path.some((node) => node.matches('.side-nav-menu-button'))) {
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
      }
      if (!closeSidebar) return;
      if (!path.some((node) => node.matches('chat-app')) || path.some((node) => node.matches(NOT_PAGE)))
        return;
      // the click that ends a text selection should not move the text
      if (!getSelection().isCollapsed) return;
      setNear(false);
      // after the page has handled the click itself
      setTimeout(() => press(CLOSE_BUTTON));
    },
    true,
  );

  const NEAR = 12; // px beside the closed sidebar that already count
  const REST = 120; // ms the mouse stays there, so passing by does not open it
  let near = false;
  let timer = 0;

  function isNear(x) {
    if (x > 400 && x < innerWidth - 400) return false;
    const box = document.querySelector('bard-sidenav')?.getBoundingClientRect();
    return Boolean(box?.width) && x >= box.left - NEAR && x <= box.right + NEAR;
  }

  function setNear(value) {
    if (value === near) return;
    near = value;
    clearTimeout(timer);
    // only on the way in: closing it with its own button leaves it closed until the mouse comes back
    if (near && openSidebar && !document.querySelector('bard-sidenav.sidenav-open'))
      timer = setTimeout(() => {
        if (document.querySelector('.cdk-overlay-backdrop-showing')) return;
        openedAt = performance.now();
        press(OPEN_BUTTON);
      }, REST);
  }

  document.addEventListener(
    'pointermove',
    (event) => {
      // a pressed button means text is being selected or something is being dragged
      if (event.pointerType === 'mouse' && !event.buttons) setNear(isNear(event.clientX));
    },
    { passive: true },
  );
  document.documentElement.addEventListener('mouseleave', () => setNear(false));
})();
