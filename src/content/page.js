/**
 * Gemini Web Enhanced: runs inside the page itself, before Gemini's own code.
 * Gemini logs a warning for every Arabic (or other non-Latin) letter in a formula, again each time
 * the answer is redrawn while it is being written. Those lines are dropped; everything else is kept.
 */
(() => {
  'use strict';

  const NOISE = ['LaTeX-incompatible input and strict mode is set to', 'No ID or name found in config.'];
  const warn = console.warn;

  console.warn = function (first, ...rest) {
    if (typeof first === 'string' && NOISE.some((text) => first.startsWith(text))) return;
    warn.call(this, first, ...rest);
  };
})();
