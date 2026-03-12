// background.js — TextAI Booster service worker (Manifest V3)
// This script is the controller: it holds API keys securely (never sent to popup/content),
// handles all AI API calls, manages storage, and coordinates context menus.

// ─────────────────────────────────────────────
// Defaults & Constants
// ─────────────────────────────────────────────

const DEFAULT_SETTINGS = {
  provider: "openai",
  openaiModel: "gpt-3.5-turbo",
  geminiModel: "gemini-pro",
  promptTemplates: {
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
  },
  analyticsOptIn: false
};

const HISTORY_KEY = "history";
const CONTEXT_SELECTION_KEY = "contextSelection";
const HISTORY_LIMIT = 10;

// ─────────────────────────────────────────────
// Storage helpers
// ─────────────────────────────────────────────

/**
 * Get all chrome.storage.sync settings, merged with defaults.
 * @returns {Promise<Object>}
 */
function getSyncSettings() {
  return new Promise((resolve) => {
    chrome.storage.sync.get(null, (items) => {
      const merged = {
        ...DEFAULT_SETTINGS,
        ...items,
        promptTemplates: {
          ...DEFAULT_SETTINGS.promptTemplates,
          ...(items.promptTemplates || {})
        }
      };
      resolve(merged);
    });
  });
}

/**
 * Save settings object to chrome.storage.sync.
 * @param {Object} settings
 * @returns {Promise<void>}
 */
function saveSyncSettings(settings) {
  return new Promise((resolve, reject) => {
    chrome.storage.sync.set(settings, () => {
      if (chrome.runtime.lastError) {
        reject(new Error(chrome.runtime.lastError.message));
      } else {
        resolve();
      }
    });
  });
}

/**
 * Get a value from chrome.storage.local.
 * @param {string|null} key - pass null to get all keys
 * @returns {Promise<any>}
 */
function getLocal(key) {
  return new Promise((resolve) => {
    const query = key ? [key] : null;
    chrome.storage.local.get(query, (items) => {
      resolve(key ? items[key] : items);
    });
  });
}

/**
 * Set values in chrome.storage.local.
 * @param {Object} obj
 * @returns {Promise<void>}
 */
function setLocal(obj) {
  return new Promise((resolve) => {
    chrome.storage.local.set(obj, () => resolve());
  });
}

// ─────────────────────────────────────────────
// History helpers
// ─────────────────────────────────────────────

/**
 * Append an entry to the local history (capped at HISTORY_LIMIT).
 * @param {{ provider: string, model: string, action: string, input: string, output: string }} entry
 */
async function addToHistory(entry) {
  const existing = (await getLocal(HISTORY_KEY)) || [];
  const newEntry = {
    timestamp: Date.now(),
    provider: entry.provider,
    model: entry.model,
    action: entry.action,
    inputSnippet: trimSnippet(entry.input, 300),
    outputSnippet: trimSnippet(entry.output, 300)
  };
  const updated = [newEntry, ...existing].slice(0, HISTORY_LIMIT);
  await setLocal({ [HISTORY_KEY]: updated });
}

/** @returns {Promise<Array>} */
async function getHistory() {
  return (await getLocal(HISTORY_KEY)) || [];
}

/** @returns {Promise<void>} */
async function clearHistory() {
  await setLocal({ [HISTORY_KEY]: [] });
}

// ─────────────────────────────────────────────
// Prompt builder & utilities
// ─────────────────────────────────────────────

/**
 * Build a final prompt by substituting {{text}} in the template.
 * Falls back to the default template if no custom one exists.
 * @param {string} action - one of: improve, summarize, humanize, enhance, elaborate
 * @param {string} text - the user's input
 * @param {Object} templates - custom templates from storage
 * @returns {string}
 */
function buildPrompt(action, text, templates) {
  const key = action.toLowerCase();
  const template =
    (templates && templates[key]) ||
    DEFAULT_SETTINGS.promptTemplates[key] ||
    "Process the following text:\n\n{{text}}";
  return template.replace("{{text}}", text);
}

/**
 * Trim text to maxLen, appending "..." if truncated.
 * @param {string} text
 * @param {number} maxLen
 * @returns {string}
 */
function trimSnippet(text, maxLen) {
  if (!text) return "";
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen - 3) + "...";
}

// ─────────────────────────────────────────────
// AI Provider: OpenAI
// ─────────────────────────────────────────────

/**
 * Call OpenAI chat completions endpoint.
 * @param {string} prompt
 * @param {string} model
 * @param {string} apiKey
 * @returns {Promise<string>} - the AI-generated text
 */
async function callOpenAI(prompt, model, apiKey) {
  // To test without real API: uncomment the next line and comment the fetch block
  // return "Mock OpenAI response for testing: " + prompt.slice(0, 80);

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model,
      messages: [
        {
          role: "system",
          content: "You are a helpful writing assistant. Respond with only the processed text, no explanations or meta-commentary."
        },
        {
          role: "user",
          content: prompt
        }
      ]
    })
  });

  if (!res.ok) {
    let message = `OpenAI API error (HTTP ${res.status}).`;
    if (res.status === 401 || res.status === 403) {
      message = "OpenAI API key is invalid or unauthorized. Please check your settings.";
    } else if (res.status === 429) {
      message = "OpenAI rate limit reached. Please wait a moment and try again.";
    } else if (res.status >= 500) {
      message = "OpenAI service is temporarily unavailable. Please try again later.";
    }
    throw new Error(message);
  }

  let data;
  try {
    data = await res.json();
  } catch {
    throw new Error("Failed to parse OpenAI response.");
  }

  const content =
    data &&
    data.choices &&
    data.choices[0] &&
    data.choices[0].message &&
    data.choices[0].message.content;

  if (!content) {
    throw new Error("OpenAI returned an empty or unexpected response.");
  }

  return content.trim();
}

// ─────────────────────────────────────────────
// AI Provider: Google Gemini
// ─────────────────────────────────────────────

/**
 * Call Gemini generateContent endpoint.
 * @param {string} prompt
 * @param {string} model
 * @param {string} apiKey
 * @returns {Promise<string>} - the AI-generated text
 */
async function callGemini(prompt, model, apiKey) {
  // To test without real API: uncomment the next line and comment the fetch block
  // return "Mock Gemini response for testing: " + prompt.slice(0, 80);

  const encodedModel = encodeURIComponent(model);
  const encodedKey = encodeURIComponent(apiKey);
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodedModel}:generateContent?key=${encodedKey}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: prompt }]
        }
      ]
    })
  });

  if (!res.ok) {
    let message = `Gemini API error (HTTP ${res.status}).`;
    if (res.status === 401 || res.status === 403) {
      message = "Gemini API key is invalid or unauthorized. Please check your settings.";
    } else if (res.status === 429) {
      message = "Gemini rate limit reached. Please wait a moment and try again.";
    } else if (res.status >= 500) {
      message = "Gemini service is temporarily unavailable. Please try again later.";
    }
    throw new Error(message);
  }

  let data;
  try {
    data = await res.json();
  } catch {
    throw new Error("Failed to parse Gemini response.");
  }

  const text =
    data &&
    data.candidates &&
    data.candidates[0] &&
    data.candidates[0].content &&
    data.candidates[0].content.parts &&
    data.candidates[0].content.parts[0] &&
    data.candidates[0].content.parts[0].text;

  if (!text) {
    throw new Error("Gemini returned an empty or unexpected response.");
  }

  return text.trim();
}

// ─────────────────────────────────────────────
// Message handler: PROCESS_TEXT
// ─────────────────────────────────────────────

async function handleProcessText(message, sendResponse) {
  const { text, action, providerOverride, modelOverride } = message.payload || {};

  if (!text || !text.trim()) {
    sendResponse({
      ok: false,
      code: "EMPTY_INPUT",
      message: "Please enter some text to process."
    });
    return;
  }

  if (!action) {
    sendResponse({
      ok: false,
      code: "NO_ACTION",
      message: "No action specified."
    });
    return;
  }

  try {
    const settings = await getSyncSettings();
    const provider = providerOverride || settings.provider || "openai";

    if (!navigator.onLine) {
      sendResponse({
        ok: false,
        code: "OFFLINE",
        message: "You appear to be offline. Please check your internet connection."
      });
      return;
    }

    const prompt = buildPrompt(action, text.trim(), settings.promptTemplates);
    let model;
    let output;

    if (provider === "openai") {
      const apiKey = settings.openaiApiKey;
      if (!apiKey) {
        sendResponse({
          ok: false,
          code: "NO_API_KEY",
          message: 'No OpenAI API key set. Please open Settings and add your key.'
        });
        return;
      }
      model = modelOverride || settings.openaiModel || "gpt-3.5-turbo";
      output = await callOpenAI(prompt, model, apiKey);

    } else if (provider === "gemini") {
      const apiKey = settings.geminiApiKey;
      if (!apiKey) {
        sendResponse({
          ok: false,
          code: "NO_API_KEY",
          message: "No Gemini API key set. Please open Settings and add your key."
        });
        return;
      }
      model = modelOverride || settings.geminiModel || "gemini-pro";
      output = await callGemini(prompt, model, apiKey);

    } else {
      sendResponse({
        ok: false,
        code: "UNKNOWN_PROVIDER",
        message: `Unknown provider "${provider}". Please check your settings.`
      });
      return;
    }

    await addToHistory({ provider, model, action, input: text, output });

    sendResponse({ ok: true, data: { output, provider, model } });

  } catch (err) {
    console.error("[TextAI Booster] PROCESS_TEXT error:", err);
    // Detect network errors
    const networkError =
      err.message && (
        err.message.includes("Failed to fetch") ||
        err.message.includes("NetworkError") ||
        err.message.includes("network")
      );
    sendResponse({
      ok: false,
      code: networkError ? "NETWORK_ERROR" : "API_ERROR",
      message: networkError
        ? "Network error. Please check your internet connection and try again."
        : err.message || "An unexpected error occurred while calling the AI API."
    });
  }
}

// ─────────────────────────────────────────────
// Message handler: VERIFY_KEY
// ─────────────────────────────────────────────

async function handleVerifyKey(message, sendResponse) {
  const { provider } = message.payload || {};

  try {
    const settings = await getSyncSettings();

    if (provider === "openai") {
      const apiKey = settings.openaiApiKey;
      if (!apiKey) {
        sendResponse({ ok: false, code: "NO_API_KEY", message: "No OpenAI API key is configured." });
        return;
      }
      await callOpenAI(
        "Reply with the single word: OK",
        settings.openaiModel || "gpt-3.5-turbo",
        apiKey
      );
      sendResponse({ ok: true, message: "OpenAI key is valid." });

    } else if (provider === "gemini") {
      const apiKey = settings.geminiApiKey;
      if (!apiKey) {
        sendResponse({ ok: false, code: "NO_API_KEY", message: "No Gemini API key is configured." });
        return;
      }
      await callGemini(
        "Reply with the single word: OK",
        settings.geminiModel || "gemini-pro",
        apiKey
      );
      sendResponse({ ok: true, message: "Gemini key is valid." });

    } else {
      sendResponse({ ok: false, code: "UNKNOWN_PROVIDER", message: "Unknown provider." });
    }
  } catch (err) {
    console.error("[TextAI Booster] VERIFY_KEY error:", err);
    sendResponse({
      ok: false,
      code: "VERIFY_FAILED",
      message: err.message || "Key verification failed."
    });
  }
}

// ─────────────────────────────────────────────
// Message handler: GET_SETTINGS / SAVE_SETTINGS
// ─────────────────────────────────────────────

async function handleGetSettings(sendResponse) {
  try {
    const settings = await getSyncSettings();
    sendResponse({ ok: true, data: settings });
  } catch (err) {
    console.error("[TextAI Booster] GET_SETTINGS error:", err);
    sendResponse({ ok: false, code: "GET_FAILED", message: "Failed to load settings." });
  }
}

async function handleSaveSettings(message, sendResponse) {
  const incoming = message.payload || {};
  try {
    const existing = await getSyncSettings();
    const merged = {
      ...existing,
      ...incoming,
      promptTemplates: {
        ...existing.promptTemplates,
        ...(incoming.promptTemplates || {})
      }
    };
    await saveSyncSettings(merged);
    sendResponse({ ok: true });
  } catch (err) {
    console.error("[TextAI Booster] SAVE_SETTINGS error:", err);
    sendResponse({ ok: false, code: "SAVE_FAILED", message: "Failed to save settings." });
  }
}

// ─────────────────────────────────────────────
// Message handler: GET_HISTORY / CLEAR_HISTORY
// ─────────────────────────────────────────────

async function handleGetHistory(sendResponse) {
  const history = await getHistory();
  sendResponse({ ok: true, data: history });
}

async function handleClearHistory(sendResponse) {
  await clearHistory();
  sendResponse({ ok: true });
}

// ─────────────────────────────────────────────
// Context Menu
// ─────────────────────────────────────────────

function createContextMenu() {
  chrome.contextMenus.create(
    {
      id: "textai_booster_process",
      title: "Process with TextAI Booster",
      contexts: ["selection"]
    },
    () => {
      if (chrome.runtime.lastError) {
        // Already exists on reinstall — not a real error
        console.info("[TextAI Booster] Context menu:", chrome.runtime.lastError.message);
      }
    }
  );
}

chrome.contextMenus.onClicked.addListener(async (info) => {
  if (
    info.menuItemId === "textai_booster_process" &&
    info.selectionText &&
    info.selectionText.trim()
  ) {
    // Store the selection so the popup can prefill its textarea on open
    await setLocal({ [CONTEXT_SELECTION_KEY]: info.selectionText.trim() });
  }
});

// ─────────────────────────────────────────────
// Initialisation (on install / update)
// ─────────────────────────────────────────────

chrome.runtime.onInstalled.addListener(() => {
  createContextMenu();

  // Seed defaults only for keys that don't exist yet
  chrome.storage.sync.get(null, (items) => {
    const toSet = {};
    if (items.provider === undefined) toSet.provider = DEFAULT_SETTINGS.provider;
    if (items.openaiModel === undefined) toSet.openaiModel = DEFAULT_SETTINGS.openaiModel;
    if (items.geminiModel === undefined) toSet.geminiModel = DEFAULT_SETTINGS.geminiModel;
    if (items.promptTemplates === undefined)
      toSet.promptTemplates = DEFAULT_SETTINGS.promptTemplates;
    if (items.analyticsOptIn === undefined)
      toSet.analyticsOptIn = DEFAULT_SETTINGS.analyticsOptIn;

    if (Object.keys(toSet).length > 0) {
      chrome.storage.sync.set(toSet, () => {
        console.info("[TextAI Booster] Default settings initialised.");
      });
    }
  });
});

// ─────────────────────────────────────────────
// Message router
// ─────────────────────────────────────────────

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (!message || !message.type) return false;

  switch (message.type) {
    case "PROCESS_TEXT":
      handleProcessText(message, sendResponse);
      return true; // keep channel open for async response

    case "VERIFY_KEY":
      handleVerifyKey(message, sendResponse);
      return true;

    case "GET_SETTINGS":
      handleGetSettings(sendResponse);
      return true;

    case "SAVE_SETTINGS":
      handleSaveSettings(message, sendResponse);
      return true;

    case "GET_HISTORY":
      handleGetHistory(sendResponse);
      return true;

    case "CLEAR_HISTORY":
      handleClearHistory(sendResponse);
      return true;

    default:
      return false;
  }
});

