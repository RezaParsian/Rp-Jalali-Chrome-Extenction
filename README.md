# Rp Jalali Chrome Extension

A simple Chrome extension that replaces `[rpj]`, `[rpj:p]`, and `[rpj:w]` typed inside inputs, textareas, or contenteditable elements with the current Jalali date.

- `[rpj]` → Replaced with Jalali date in normal digits, e.g. `1404-5-12`
- `[rpj:p]` → Replaced with Jalali date in Persian digits, e.g. `۱۴۰۴-۵-۱۲`
- `[rpj:w]` → Replaced with Persian week of the month and month name, e.g. `هفته سوم اردیبهشت`

---

## Installation

> Since this extension is not published in the Chrome Web Store, you need to install it manually.

### Steps:

1. Download or clone this repository.
   
2. Open Google Chrome and go to: `chrome://extensions/`

3. Enable **Developer mode** (toggle switch at the top right).

4. Click on **Load unpacked**.

5. Select the folder containing this extension's files (the folder that includes `manifest.json`).

6. The extension should now be installed and active.

---

## Usage

- Go to any webpage.
- Click inside any input, textarea, or contenteditable area.
- Type `[rpj]` and it will instantly replace with the Jalali date.
- Similarly, `[rpj:p]` will replace with Persian digits, and `[rpj:w]` with the week string.

---

## Notes

- This extension runs as a content script and requires permission to run on pages (`<all_urls>`).
- For full functionality, make sure `jalaali.min.js` is included as described.

---

## License

MIT License © RezaParsian

---

Feel free to contribute or report issues!

