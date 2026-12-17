<div align="center">

<img src="src/icons/icon128.png" width="96" alt="">

# Gemini Web Enhanced

Hides the extras around Gemini's answers, and opens and closes the sidebar for you.

**Completely free and open source** (MIT): no ads, no accounts, no paid version.

<a href="https://chromewebstore.google.com/detail/cjbjoomhgdnahndnnnaehimbefkollef">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="store/chrome-web-store-dark.png">
    <img src="store/chrome-web-store-light.png" width="280" alt="Available in the Chrome Web Store">
  </picture>
</a>

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-Support-FFDD00?logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/ksa402)

</div>

![Before and after](store/screenshot1_1280x800.png)

## What it hides

- **The mistakes notice** under the message box. A small gap stays, so the box does not touch the bottom of the window.
- **Like and dislike** under every answer. The copy button and the rest stay.
- **Source names** after paragraphs (a file, a picture or a site). They are also left out when you select text and copy it.
- **The label beside the scrollbar** that names the part of the chat you are in. The scrollbar itself stays.
- **The glow** behind a new chat, which turns grey and stays there in a temporary chat.

## The sidebar, without the button

- **Opens by itself** when the mouse rests on the closed sidebar, or right beside it. In a narrow window, where Gemini has
  no sidebar on the page, rest it at the edge the sidebar slides in from.
- **Closes by itself** when you click anywhere on the page outside it. Click the message box and you can type straight away.

It stays open while you select text, so the text does not move under the mouse.

![The sidebar](store/screenshot2_1280x800.png)

## Temporary chats, marked

Optional, off to begin with: a clear label stays beside the new chat button in a temporary chat, so you always know this one is not saved
in your chats. Gemini writes the same in small letters, but they scroll away.

## Your choice

Each of the eight has its own switch. All but the label on temporary chats are on to begin with, and an open Gemini page follows a switch at once.

The popup comes in 18 languages (Arabic, English, Spanish, Portuguese, French, German, Italian, Turkish, Indonesian,
Filipino, Russian, Chinese, Japanese, Korean, Hindi, Bengali, Urdu and Persian), light or dark with your system. The
hiding does not depend on the language Gemini is in.

Gemini also writes a console warning for every Arabic letter in a formula, again each time it redraws the answer. Those
are dropped; every other message stays.

![The popup](store/screenshot3_1280x800.png)

## Install

From the [Chrome Web Store](https://chromewebstore.google.com/detail/cjbjoomhgdnahndnnnaehimbefkollef) (Chrome, Edge, Brave and other Chromium browsers).

Or by hand:

1. Download the zip from the [latest release](https://github.com/ksa402/gemini-web-enhanced/releases/latest) and extract it to a folder you will keep.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Press **Load unpacked** and choose that folder (`src` if you cloned the repository).
4. Refresh any Gemini page that was already open.

## Permissions and privacy

| Access | Why |
| --- | --- |
| `storage` | Saves your eight switches and the popup language |
| `gemini.google.com` | Runs only on Gemini |

The extension makes no network requests, collects nothing and does not read your chats. It only hides parts of the page
with a style sheet and skips two kinds of console warning. Gemini can still make mistakes, so check important answers.

## Project structure

```text
src/                 # the extension
├── manifest.json
├── _locales/        # store name and description translations
├── content/         # content.css hides the parts; content.js follows the switches and opens and closes the sidebar; page.js drops the log noise
├── icons/           # extension icons
├── popup/           # toolbar popup
└── shared/          # the design and code every popup shares
tools/package.py     # builds the release zip (and the Firefox copy)
```

If a Gemini update brings a hidden part back, its element name has probably changed: the names are all in
`src/content/content.css`.

## Development

```sh
npm install
npm run lint
npm run format
npm run package
```

## Support

If this saves you time, you can [buy me a coffee](https://buymeacoffee.com/ksa402).

This is an independent project, not affiliated with or endorsed by Google.
