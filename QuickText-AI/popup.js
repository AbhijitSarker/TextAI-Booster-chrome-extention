// popup.js — TextAI Booster UI logic

document.addEventListener("DOMContentLoaded", () => {
  // ── Element refs ─────────────────────────────
  const inputTextEl       = document.getElementById("inputText");
  const charCountEl       = document.getElementById("charCount");
  const contextHintEl     = document.getElementById("contextHint");
  const actionButtons     = Array.from(document.querySelectorAll(".action-btn"));
  const statusMsgEl       = document.getElementById("statusMsg");
  const outputSection     = document.getElementById("outputSection");
  const outputTextEl      = document.getElementById("outputText");
  const copyBtn           = document.getElementById("copyBtn");
  const exportBtn         = document.getElementById("exportBtn");
  const shareBtn          = document.getElementById("shareBtn");
  const providerLabelEl   = document.getElementById("providerLabel");
  const historyListEl     = document.getElementById("historyList");
  const clearHistoryBtn   = document.getElementById("clearHistoryBtn");
  const loadingOverlay    = document.getElementById("loadingOverlay");
  const openOptionsBtn    = document.getElementById("openOptionsBtn");

  // ── State ─────────────────────────────────────
  let lastOutput = "";
  let isProcessing = false;

  // ── Helpers: UI ───────────────────────────────

  function setLoading(active) {
    isProcessing = active;
    if (active) {
      loadingOverlay.classList.remove("hidden");
      loadingOverlay.setAttribute("aria-hidden", "false");
      actionButtons.forEach((b) => (b.disabled = true));
      inputTextEl.disabled = true;
    } else {
      loadingOverlay.classList.add("hidden");
      loadingOverlay.setAttribute("aria-hidden", "true");
      inputTextEl.disabled = false;
      syncActionButtons();
    }
  }

  /**
   * Show a status message.
   * @param {"success"|"warning"|"error"|""} type - empty string hides it
   * @param {string} text
   */
  function setStatus(type, text) {
    if (!type || !text) {
      statusMsgEl.className = "status-msg hidden";
      statusMsgEl.textContent = "";
      return;
    }
    statusMsgEl.className = `status-msg ${type}`;
    statusMsgEl.textContent = text;
    statusMsgEl.classList.remove("hidden");
  }

  function updateCharCount() {
    const len = inputTextEl.value.length;
    charCountEl.textContent = `${len.toLocaleString()} character${len === 1 ? "" : "s"}`;
  }

  function syncActionButtons() {
    const hasText = !isProcessing && inputTextEl.value.trim().length > 0;
    actionButtons.forEach((btn) => {
      btn.disabled = !hasText;
    });
  }

  function showOutput(text) {
    lastOutput = text || "";
    if (lastOutput) {
      outputSection.classList.remove("hidden");
      outputTextEl.textContent = lastOutput;
    } else {
      outputSection.classList.add("hidden");
      outputTextEl.textContent = "";
    }
  }

  function renderHistory(history) {
    historyListEl.innerHTML = "";
    if (!Array.isArray(history) || history.length === 0) {
      const p = document.createElement("p");
      p.className = "history-empty";
      p.style.cssText = "font-size:11px;color:var(--text-muted);margin:4px 0;";
      p.textContent = "No history yet.";
      historyListEl.appendChild(p);
      return;
    }

    history.forEach((entry) => {
      const el = document.createElement("div");
      el.className = "history-entry";

      const meta = document.createElement("div");
      meta.className = "history-meta";

      const left = document.createElement("span");
      const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
      left.textContent = `${cap(entry.action || "Action")} · ${entry.provider || ""}`;

      const right = document.createElement("span");
      const ts = entry.timestamp ? new Date(entry.timestamp) : null;
      right.textContent = ts
        ? ts.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        : "";

      meta.appendChild(left);
      meta.appendChild(right);

      const snippet = document.createElement("div");
      snippet.className = "history-snippet";
      snippet.textContent = entry.outputSnippet || entry.inputSnippet || "";

      el.appendChild(meta);
      el.appendChild(snippet);
      historyListEl.appendChild(el);
    });
  }

  // ── Helpers: clipboard/file/share ─────────────

  async function copyToClipboard(text) {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setStatus("success", "Copied to clipboard!");
      setTimeout(() => setStatus("", ""), 2500);
    } catch {
      // Fallback for restricted contexts
      const tmp = document.createElement("textarea");
      tmp.value = text;
      tmp.style.cssText =
        "position:fixed;opacity:0;pointer-events:none;top:0;left:0;";
      document.body.appendChild(tmp);
      tmp.focus();
      tmp.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      document.body.removeChild(tmp);
      if (ok) {
        setStatus("success", "Copied to clipboard!");
        setTimeout(() => setStatus("", ""), 2500);
      } else {
        setStatus("error", "Could not copy. Please select and copy manually.");
      }
    }
  }

  function exportAsTextFile(text) {
    if (!text) return;
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const ts = new Date()
      .toISOString()
      .replace(/:/g, "-")
      .replace(/\..+/, "");
    a.href = url;
    a.download = `textai-output-${ts}.txt`;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    // Revoke after small delay to allow download initiation
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function shareViaEmail(text) {
    if (!text) return;
    const subject = encodeURIComponent("TextAI Booster – processed text");
    const body = encodeURIComponent(text);
    const mailto = `mailto:?subject=${subject}&body=${body}`;
    window.location.href = mailto;
  }

  // ── Helpers: messaging ─────────────────────────

  function sendMessage(message) {
    return new Promise((resolve) => {
      try {
        chrome.runtime.sendMessage(message, (response) => {
          if (chrome.runtime.lastError) {
            console.error(
              "[TextAI Booster popup] sendMessage error:",
              chrome.runtime.lastError.message
            );
            resolve(null);
          } else {
            resolve(response);
          }
        });
      } catch (err) {
        console.error("[TextAI Booster popup] sendMessage threw:", err);
        resolve(null);
      }
    });
  }

  async function loadSettings() {
    const res = await sendMessage({ type: "GET_SETTINGS" });
    return res && res.ok ? res.data : null;
  }

  async function loadHistory() {
    const res = await sendMessage({ type: "GET_HISTORY" });
    return res && res.ok ? res.data || [] : [];
  }

  // ── Core action: process text ─────────────────

  async function processText(action) {
    const text = inputTextEl.value.trim();
    if (!text) {
      setStatus("warning", "Please enter some text first.");
      return;
    }
    setStatus("", "");
    setLoading(true);

    const res = await sendMessage({
      type: "PROCESS_TEXT",
      payload: { text, action }
    });

    setLoading(false);

    if (!res) {
      setStatus(
        "error",
        "Could not reach the background script. Try reloading the extension."
      );
      return;
    }

    if (!res.ok) {
      const msg =
        res.message ||
        "An error occurred. Please check your settings and try again.";
      // Append a helpful hint when the API key is missing
      const extra =
        res.code === "NO_API_KEY"
          ? " Click ⚙ to open Settings."
          : "";
      setStatus("error", msg + extra);
      return;
    }

    const output = res.data && res.data.output;
    if (!output) {
      setStatus("warning", "The AI returned an empty response. Please try again.");
      return;
    }

    showOutput(output);
    setStatus("success", "Done! Your text has been processed.");

    // Refresh history display
    const history = await loadHistory();
    renderHistory(history);
  }

  // ── Event wiring ──────────────────────────────

  inputTextEl.addEventListener("input", () => {
    updateCharCount();
    syncActionButtons();
    // Clear status once user starts editing
    if (statusMsgEl.classList.contains("error")) {
      setStatus("", "");
    }
  });

  actionButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.getAttribute("data-action");
      if (action) processText(action);
    });
  });

  copyBtn.addEventListener("click", () => copyToClipboard(lastOutput));
  exportBtn.addEventListener("click", () => exportAsTextFile(lastOutput));
  shareBtn.addEventListener("click", () => shareViaEmail(lastOutput));

  clearHistoryBtn.addEventListener("click", async () => {
    const res = await sendMessage({ type: "CLEAR_HISTORY" });
    if (res && res.ok) {
      renderHistory([]);
    }
  });

  openOptionsBtn.addEventListener("click", () => {
    if (chrome.runtime && chrome.runtime.openOptionsPage) {
      chrome.runtime.openOptionsPage();
    } else {
      window.open(chrome.runtime.getURL("options.html"), "_blank");
    }
  });

  // ── Initialisation ─────────────────────────────

  (async function init() {
    updateCharCount();
    syncActionButtons();

    // 1. Check for context-menu selection pre-fill
    chrome.storage.local.get("contextSelection", (items) => {
      if (chrome.runtime.lastError) return;
      const selection = items.contextSelection;
      if (selection && typeof selection === "string" && !inputTextEl.value) {
        inputTextEl.value = selection;
        updateCharCount();
        syncActionButtons();
        contextHintEl.classList.remove("hidden");
        // Clear it so it doesn't re-appear on next popup open
        chrome.storage.local.remove("contextSelection");
        // Hide hint after a few seconds
        setTimeout(() => contextHintEl.classList.add("hidden"), 4000);
      }
    });

    // 2. Load and display provider label
    const settings = await loadSettings();
    if (settings) {
      const provider = settings.provider || "openai";
      let label;
      if (provider === "openai") {
        label = `Provider: OpenAI (${settings.openaiModel || "gpt-3.5-turbo"})`;
      } else if (provider === "gemini") {
        label = `Provider: Gemini (${settings.geminiModel || "gemini-pro"})`;
      } else {
        label = "Provider: Unknown";
      }
      providerLabelEl.textContent = label;
    } else {
      providerLabelEl.textContent = "Provider: not configured";
    }

    // 3. Load and render history
    const history = await loadHistory();
    renderHistory(history);
  })();
});

