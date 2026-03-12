// options.js — TextAI Booster settings page logic

const DEFAULT_TEMPLATES = {
  improve:
    "Improve the grammar, style, and clarity of this text:\n\n{{text}}",
  summarize:
    "Summarize the following text concisely:\n\n{{text}}",
  humanize:
    "Humanize this text so it sounds natural and written by a human:\n\n{{text}}",
  enhance:
    "Enhance this text by adding vivid detail, engaging phrasing, and creativity while preserving the original meaning:\n\n{{text}}",
  elaborate:
    "Elaborate on the ideas in this text, expanding with helpful explanations and examples:\n\n{{text}}"
};

document.addEventListener("DOMContentLoaded", () => {
  // ── Element refs ─────────────────────────────────
  const form                 = document.getElementById("settingsForm");
  const statusBanner         = document.getElementById("statusBanner");

  const providerOpenAI       = document.getElementById("providerOpenAI");
  const providerGemini       = document.getElementById("providerGemini");
  const openaiModelInput     = document.getElementById("openaiModel");
  const geminiModelInput     = document.getElementById("geminiModel");
  const openaiApiKeyInput    = document.getElementById("openaiApiKey");
  const geminiApiKeyInput    = document.getElementById("geminiApiKey");
  const toggleOpenAIKeyBtn   = document.getElementById("toggleOpenAIKey");
  const toggleGeminiKeyBtn   = document.getElementById("toggleGeminiKey");
  const verifyOpenAIKeyBtn   = document.getElementById("verifyOpenAIKey");
  const verifyGeminiKeyBtn   = document.getElementById("verifyGeminiKey");
  const openaiVerifyStatus   = document.getElementById("openaiVerifyStatus");
  const geminiVerifyStatus   = document.getElementById("geminiVerifyStatus");
  const templateImprove      = document.getElementById("templateImprove");
  const templateSummarize    = document.getElementById("templateSummarize");
  const templateHumanize     = document.getElementById("templateHumanize");
  const templateEnhance      = document.getElementById("templateEnhance");
  const templateElaborate    = document.getElementById("templateElaborate");
  const analyticsOptInCb     = document.getElementById("analyticsOptIn");
  const clearHistoryBtn      = document.getElementById("clearHistoryBtn");
  const resetTemplatesBtn    = document.getElementById("resetTemplatesBtn");
  const saveBtn              = document.getElementById("saveBtn");

  // ── Helpers: banner ───────────────────────────────

  let bannerTimer = null;

  /**
   * Show a page-level status banner.
   * @param {"success"|"warning"|"error"|""} type
   * @param {string} message
   * @param {boolean} [autoHide=true]
   */
  function setBanner(type, message, autoHide = true) {
    clearTimeout(bannerTimer);
    if (!type || !message) {
      statusBanner.className = "status-banner hidden";
      statusBanner.textContent = "";
      return;
    }
    statusBanner.className = `status-banner ${type}`;
    statusBanner.textContent = message;
    statusBanner.classList.remove("hidden");
    statusBanner.scrollIntoView({ behavior: "smooth", block: "nearest" });

    if (autoHide) {
      bannerTimer = setTimeout(() => setBanner("", ""), 4000);
    }
  }

  // ── Helpers: messaging ────────────────────────────

  function sendMessage(msg) {
    return new Promise((resolve) => {
      try {
        chrome.runtime.sendMessage(msg, (response) => {
          if (chrome.runtime.lastError) {
            console.error(
              "[TextAI Booster options] sendMessage error:",
              chrome.runtime.lastError.message
            );
            resolve(null);
          } else {
            resolve(response);
          }
        });
      } catch (err) {
        console.error("[TextAI Booster options] sendMessage threw:", err);
        resolve(null);
      }
    });
  }

  // ── Load settings from background ─────────────────

  async function loadSettings() {
    const res = await sendMessage({ type: "GET_SETTINGS" });
    if (!res || !res.ok) {
      setBanner("error", "Could not load settings. Make sure the extension is enabled.", false);
      return;
    }

    const s = res.data || {};
    const provider = s.provider || "openai";

    // Provider radio
    if (provider === "gemini") {
      providerGemini.checked = true;
    } else {
      providerOpenAI.checked = true;
    }

    // Models
    openaiModelInput.value = s.openaiModel || "gpt-3.5-turbo";
    geminiModelInput.value = s.geminiModel || "gemini-pro";

    // API keys
    openaiApiKeyInput.value = s.openaiApiKey || "";
    geminiApiKeyInput.value = s.geminiApiKey || "";

    // Prompt templates (fall back to defaults)
    const tmpl = s.promptTemplates || {};
    templateImprove.value    = tmpl.improve    || DEFAULT_TEMPLATES.improve;
    templateSummarize.value  = tmpl.summarize  || DEFAULT_TEMPLATES.summarize;
    templateHumanize.value   = tmpl.humanize   || DEFAULT_TEMPLATES.humanize;
    templateEnhance.value    = tmpl.enhance    || DEFAULT_TEMPLATES.enhance;
    templateElaborate.value  = tmpl.elaborate  || DEFAULT_TEMPLATES.elaborate;

    // Extras
    analyticsOptInCb.checked = !!s.analyticsOptIn;
  }

  // ── Save settings ─────────────────────────────────

  async function saveSettings(e) {
    e.preventDefault();
    clearVerifyStatuses();

    const provider    = providerGemini.checked ? "gemini" : "openai";
    const openaiModel = openaiModelInput.value.trim() || "gpt-3.5-turbo";
    const geminiModel = geminiModelInput.value.trim() || "gemini-pro";

    if (!openaiModel) {
      setBanner("warning", "Please enter a valid OpenAI model name.");
      openaiModelInput.focus();
      return;
    }
    if (!geminiModel) {
      setBanner("warning", "Please enter a valid Gemini model name.");
      geminiModelInput.focus();
      return;
    }

    saveBtn.disabled = true;
    saveBtn.textContent = "Saving…";

    const payload = {
      provider,
      openaiModel,
      geminiModel,
      openaiApiKey: openaiApiKeyInput.value.trim(),
      geminiApiKey: geminiApiKeyInput.value.trim(),
      promptTemplates: {
        improve:    templateImprove.value.trim()   || DEFAULT_TEMPLATES.improve,
        summarize:  templateSummarize.value.trim() || DEFAULT_TEMPLATES.summarize,
        humanize:   templateHumanize.value.trim()  || DEFAULT_TEMPLATES.humanize,
        enhance:    templateEnhance.value.trim()   || DEFAULT_TEMPLATES.enhance,
        elaborate:  templateElaborate.value.trim() || DEFAULT_TEMPLATES.elaborate
      },
      analyticsOptIn: analyticsOptInCb.checked
    };

    const res = await sendMessage({ type: "SAVE_SETTINGS", payload });

    saveBtn.disabled = false;
    saveBtn.textContent = "Save settings";

    if (!res || !res.ok) {
      const msg = res && res.message ? res.message : "Failed to save settings. Try again.";
      setBanner("error", msg, false);
      return;
    }

    setBanner("success", "✓ Settings saved successfully.");
  }

  // ── Toggle password visibility ────────────────────

  function toggleVisibility(input, btn) {
    const isHidden = input.type === "password";
    input.type = isHidden ? "text" : "password";
    btn.textContent = isHidden ? "Hide" : "Show";
  }

  // ── Verify key ────────────────────────────────────

  function clearVerifyStatuses() {
    openaiVerifyStatus.textContent = "";
    openaiVerifyStatus.className = "verify-status";
    geminiVerifyStatus.textContent = "";
    geminiVerifyStatus.className = "verify-status";
  }

  /**
   * Verify a provider key via background.
   * @param {"openai"|"gemini"} provider
   * @param {HTMLElement} statusEl
   * @param {HTMLButtonElement} btn
   */
  async function verifyKey(provider, statusEl, btn) {
    statusEl.className = "verify-status spin";
    statusEl.textContent = "Verifying key…";
    btn.disabled = true;

    const res = await sendMessage({ type: "VERIFY_KEY", payload: { provider } });

    btn.disabled = false;

    if (!res) {
      statusEl.className = "verify-status fail";
      statusEl.textContent = "Could not reach background script.";
      return;
    }

    if (!res.ok) {
      statusEl.className = "verify-status fail";
      statusEl.textContent = `✗ ${res.message || "Key verification failed."}`;
      return;
    }

    statusEl.className = "verify-status ok";
    statusEl.textContent = `✓ ${res.message || "Key is valid."}`;
  }

  // ── Reset templates ───────────────────────────────

  function resetTemplates() {
    templateImprove.value   = DEFAULT_TEMPLATES.improve;
    templateSummarize.value = DEFAULT_TEMPLATES.summarize;
    templateHumanize.value  = DEFAULT_TEMPLATES.humanize;
    templateEnhance.value   = DEFAULT_TEMPLATES.enhance;
    templateElaborate.value = DEFAULT_TEMPLATES.elaborate;
    setBanner("success", "Templates reset to defaults. Click Save to apply.");
  }

  // ── Clear history ─────────────────────────────────

  async function clearHistory() {
    const confirmed = confirm(
      "Are you sure you want to clear all TextAI Booster history? This cannot be undone."
    );
    if (!confirmed) return;

    const res = await sendMessage({ type: "CLEAR_HISTORY" });
    if (res && res.ok) {
      setBanner("success", "History cleared.");
    } else {
      setBanner("error", "Failed to clear history.");
    }
  }

  // ── Event wiring ──────────────────────────────────

  form.addEventListener("submit", saveSettings);

  toggleOpenAIKeyBtn.addEventListener("click", () =>
    toggleVisibility(openaiApiKeyInput, toggleOpenAIKeyBtn)
  );
  toggleGeminiKeyBtn.addEventListener("click", () =>
    toggleVisibility(geminiApiKeyInput, toggleGeminiKeyBtn)
  );

  verifyOpenAIKeyBtn.addEventListener("click", () =>
    verifyKey("openai", openaiVerifyStatus, verifyOpenAIKeyBtn)
  );
  verifyGeminiKeyBtn.addEventListener("click", () =>
    verifyKey("gemini", geminiVerifyStatus, verifyGeminiKeyBtn)
  );

  resetTemplatesBtn.addEventListener("click", resetTemplates);
  clearHistoryBtn.addEventListener("click", clearHistory);

  // ── Init ──────────────────────────────────────────
  loadSettings();
});

