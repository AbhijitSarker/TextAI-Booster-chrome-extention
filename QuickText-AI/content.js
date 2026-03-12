// content.js — TextAI Booster content script
//
// Minimal script injected into all pages.
// Primary context-menu flow: background.js reads selectionText directly from
// the contextMenus API event (info.selectionText) and stores it in
// chrome.storage.local so the popup can pre-fill its textarea on open.
//
// This content script provides:
//   1. A GET_SELECTION handler so the background/popup can request the
//      current selection programmatically if needed.
//   2. Stubs for future in-page features (e.g. highlighting processed text).

(function () {
  "use strict";

  // Guard: only inject once per document
  if (window.__textaiBoosterInjected) return;
  window.__textaiBoosterInjected = true;

  /**
   * Safely get the current text selection on the page.
   * @returns {string}
   */
  function getSelection() {
    try {
      return window.getSelection().toString();
    } catch {
      return "";
    }
  }

  // ── Message listener ────────────────────────────

  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (!message || !message.type) return false;

    switch (message.type) {
      /**
       * GET_SELECTION
       * Returns the current text selected on the page.
       * Useful if the background script needs to ask content.js for selection
       * after a scripting injection rather than relying on contextMenus.
       */
      case "GET_SELECTION": {
        const selection = getSelection();
        sendResponse({ ok: true, selection });
        return false; // synchronous
      }

      /**
       * HIGHLIGHT_TEXT  (stub – for future implementation)
       * Could be used to visually highlight/annotate processed text in the page.
       */
      case "HIGHLIGHT_TEXT": {
        // TODO: implement in-page highlighting if desired
        sendResponse({ ok: true, message: "HIGHLIGHT_TEXT not yet implemented." });
        return false;
      }

      default:
        return false;
    }
  });
})();

