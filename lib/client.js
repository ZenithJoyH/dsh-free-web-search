window.__ModuleLoader__.load({ id: "dsh-free-web-search", factory: (require) => {
var module = { exports: {} }; var exports = module.exports;
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// ../../../../../private/tmp/dsh-compat.AJ7ztV/free-upstream/src/client/index.ts
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);

// ../../../../../private/tmp/dsh-compat.AJ7ztV/free-upstream/src/client/FreeSearchCard.tsx
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
var BRIDGE_PREFIX = "/api/dsh-free-web-search-settings";
var NS = "free-web-search";
var LEGACY_NS = "web-search-free";
function findView(namespaces) {
  return namespaces.find((n) => n.ns === NS) ?? namespaces.find((n) => n.ns === LEGACY_NS);
}
var CSS = [
  ".dshfs-card{border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);border-radius:8px;min-width:0;list-style:none;transition:border-color .16s,background .16s;overflow:hidden;margin-bottom:8px}",
  ".dshfs-cardOpen{background:var(--dsw-alias-bg-layer-2);border-color:var(--dsw-alias-label-dimmed)}",
  ".dshfs-header{width:100%;color:inherit;cursor:pointer;text-align:left;font:inherit;background:0 0;border:0;align-items:center;gap:8px;padding:10px 14px;display:flex}",
  ".dshfs-header:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}",
  ".dshfs-headText{flex-direction:column;flex:1;gap:2px;min-width:0;display:flex;overflow:hidden}",
  ".dshfs-name{color:var(--dsw-alias-label-primary);white-space:nowrap;text-overflow:ellipsis;font-weight:600;overflow:hidden}",
  ".dshfs-description{color:var(--dsw-alias-label-tertiary);white-space:nowrap;text-overflow:ellipsis;font-size:12px;overflow:hidden}",
  ".dshfs-pending{color:var(--dsw-alias-state-warn-primary);white-space:nowrap;flex:none;font-size:12px}",
  ".dshfs-chevron{color:var(--dsw-alias-label-tertiary);flex:none;font-size:13px;transition:transform .12s}",
  ".dshfs-chevronOpen{transform:rotate(180deg)}",
  ".dshfs-body{flex-direction:column;gap:14px;padding:0 14px 14px;display:flex}",
  ".dshfs-legacy{color:var(--dsw-alias-state-warn-primary);font-size:12px;line-height:18px}",
  ".dshfs-footer{justify-content:space-between;align-items:center;gap:8px;display:flex;flex-wrap:wrap}",
  ".dshfs-footerLeft{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0}",
  ".dshfs-footerRight{display:flex;align-items:center;gap:8px;flex-wrap:wrap}",
  ".dshfs-failed{color:var(--dsw-alias-state-error-primary);font-size:12px}",
  ".dshfs-testOk{color:#7ddb9c;font-size:12px;line-height:1.5}",
  ".dshfs-resultRow{display:flex;flex-direction:column;align-items:flex-start;gap:4px;min-width:0;margin-top:2px}",
  ".dshfs-field{flex-direction:column;gap:4px;min-width:0;display:flex}",
  ".dshfs-label{color:var(--dsw-alias-label-primary);font-size:13px;font-weight:500}",
  ".dshfs-select{border:1px solid var(--dsw-alias-border-l2);font:inherit;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-primary);background:var(--dsw-specific-input-major);border-radius:6px;padding:6px 8px;font-size:13px;transition:border-color .13s,box-shadow .13s;width:100%}",
  ".dshfs-select:hover:not(:disabled){border-color:var(--dsw-alias-label-dimmed)}",
  ".dshfs-input{border:1px solid var(--dsw-alias-border-l2);font:inherit;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-primary);background:var(--dsw-specific-input-major);border-radius:6px;padding:6px 8px;font-size:13px;transition:border-color .13s,box-shadow .13s;width:100%}",
  ".dshfs-ttl{width:88px}",
  ".dshfs-input:hover:not(:disabled){border-color:var(--dsw-alias-label-dimmed)}",
  ".dshfs-input:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary);outline-offset:1px}",
  ".dshfs-input:disabled{opacity:.6;cursor:default}",
  ".dshfs-hint{color:var(--dsw-alias-label-secondary);margin:0;font-size:12px}",
  ".dshfs-platforms{display:flex;gap:10px;flex-wrap:wrap}",
  ".dshfs-platform{display:flex;align-items:center;gap:5px;color:var(--dsw-alias-label-primary);font-size:13px;cursor:pointer}",
  ".dshfs-platform input{accent-color:var(--dsw-alias-state-business-primary)}",
  ".dshfs-link{color:var(--dsw-alias-state-business-primary);font-size:12px;text-decoration:none;align-self:flex-start;padding:2px 0}",
  ".dshfs-link:hover{text-decoration:underline}",
  ".dshfs-btn{font:inherit;cursor:pointer;border-radius:6px;padding:5px 12px;font-size:13px;transition:background-color .13s,border-color .13s,color .13s}",
  ".dshfs-disabled{opacity:.5;cursor:default;pointer-events:none}",
  ".dshfs-save{border:1px solid var(--dsw-alias-button-info-fill);background:var(--dsw-alias-button-info-fill);color:var(--dsw-alias-label-primary-foreground)}",
  ".dshfs-save:hover:not(:disabled){border-color:var(--dsw-alias-button-info-hover);background:var(--dsw-alias-button-info-hover)}",
  ".dshfs-save:disabled{opacity:.5;cursor:default}",
  ".dshfs-badge{background:var(--dsw-alias-interactive-bg-hover-accent);color:var(--dsw-alias-state-business-primary);white-space:nowrap;border-radius:999px;flex:none;padding:1px 6px;font-size:11px}",
  ".dshfs-badgeFree{background:rgba(80,200,120,.15);color:#7ddb9c;border:1px solid rgba(80,200,120,.3);white-space:nowrap;border-radius:999px;flex:none;padding:1px 6px;font-size:11px}",
  ".dshfs-badgeKey{background:rgba(240,170,80,.15);color:#f0b060;border:1px solid rgba(240,170,80,.3);white-space:nowrap;border-radius:999px;flex:none;padding:1px 6px;font-size:11px}",
  ".dshfs-langToggle{border:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary);background:transparent;flex:none;padding:2px 8px;font-size:11px;border-radius:6px}",
  ".dshfs-version{color:var(--dsw-alias-label-tertiary);font-size:11px;font-variant-numeric:tabular-nums;white-space:nowrap}"
].join("");
var TAG_ID = "dsh-free-web-search/card.css";
if (typeof document !== "undefined" && document.querySelector(`style[data-plugin-css=${JSON.stringify(TAG_ID)}]`) === null) {
  const tag = document.createElement("style");
  tag.dataset.plugin = "dsh-free-web-search";
  tag.dataset.pluginCss = TAG_ID;
  tag.textContent = CSS;
  document.head.appendChild(tag);
}
var ENGINES = [
  { id: "ddg", label: "DuckDuckGo \xB7 HTML", badge: "FREE", link: "https://duckduckgo.com" },
  { id: "ddg-lite", label: "DuckDuckGo \xB7 Lite", badge: "FREE", link: "https://duckduckgo.com" },
  { id: "bing", label: "Bing", badge: "FREE", link: "https://www.bing.com" },
  { id: "anysearch", label: "AnySearch \xB7 AI", badge: "FREE", link: "https://anysearch.com" },
  { id: "searxng", label: "SearXNG", badge: "FREE", link: "https://github.com/searxng/searxng" },
  { id: "exa", label: "Exa", badge: "FREE", link: "https://dashboard.exa.ai/api-keys" },
  { id: "tavily", label: "Tavily", badge: "FREE", link: "https://app.tavily.com/home" },
  { id: "keenable", label: "Keenable", badge: "FREE", link: "https://keenable.ai/login" },
  { id: "perplexity", label: "Perplexity", badge: "API KEY", link: "https://www.perplexity.ai/settings/api" },
  { id: "deepseek-official", label: "DeepSeek Official", badge: "API KEY", link: "https://platform.deepseek.com/api_keys" }
];
var I18N = {
  zh: {
    description: "\u514D\u8D39\u641C\u7D22 \u2014\u2014 \u65E0\u9700 API key\uFF08Bing / DuckDuckGo / AnySearch / Exa / Tavily / Keenable\uFF09",
    unsaved: "\u672A\u4FDD\u5B58",
    legacyNotice: `\u914D\u7F6E\u9879 id\u300C${LEGACY_NS}\u300D\u5DF2\u5F03\u7528\uFF0C\u8BF7\u5728 profile \u4E2D\u6539\u540D\u4E3A\u300C${NS}\u300D\u3002`,
    searchEngine: "\u641C\u7D22\u5F15\u64CE",
    visit: "\u8BBF\u95EE\u5B98\u7F51 \u2192",
    getKey: "\u83B7\u53D6 API Key \u2192",
    engineHint: "Bing \u662F\u6700\u7A33\u5B9A\u7684\u514D\u8D39\u5F15\u64CE\u3002DuckDuckGo \u5728\u5171\u4EAB IP \u4E0A\u53EF\u80FD\u9650\u6D41\u3002API KEY \u5F15\u64CE\u9700\u5728\u4E0B\u65B9\u586B\u5199\u51ED\u636E\u3002",
    apiKeys: "API \u5BC6\u94A5\uFF08\u53EF\u9009\uFF09",
    exaPh: (c) => c ? "Exa API \u5BC6\u94A5\uFF08\u5DF2\u914D\u7F6E\uFF09" : "Exa API \u5BC6\u94A5\uFF08\u53EF\u9009\uFF09",
    tavilyPh: (c) => c ? "Tavily API \u5BC6\u94A5\uFF08\u5DF2\u914D\u7F6E\uFF09" : "Tavily API \u5BC6\u94A5\uFF08\u53EF\u9009\uFF09",
    keenablePh: (c) => c ? "Keenable API \u5BC6\u94A5\uFF08\u5DF2\u914D\u7F6E\uFF09" : "Keenable API \u5BC6\u94A5\uFF08\u53EF\u9009\uFF09",
    perplexityPh: (c) => c ? "Perplexity API \u5BC6\u94A5\uFF08\u5DF2\u914D\u7F6E\uFF09" : "Perplexity API \u5BC6\u94A5\uFF08pplx-...\uFF09",
    deepseekPh: (c) => c ? "DeepSeek API \u5BC6\u94A5\uFF08\u5DF2\u914D\u7F6E\uFF09" : "DeepSeek API \u5BC6\u94A5\uFF08sk-...\uFF09",
    keysHint: "\u5BC6\u94A5\u4FDD\u5B58\u5728 settings.yaml\uFF08\u754C\u9762\u8131\u654F\u663E\u793A\uFF09\u3002\u4E3A\u67D0\u5F15\u64CE\u586B\u5199\u5BC6\u94A5\u540E\u5373\u53EF\u4F7F\u7528\u3002",
    platformSearch: "\u5E73\u53F0\u641C\u7D22\uFF08platform_search \u5DE5\u5177\uFF09",
    platformHint: "\u4E3A agent \u7684 platform_search \u5DE5\u5177\u542F\u7528\u5E73\u53F0\u3002\u7981\u7528\u7684\u5E73\u53F0\u4F1A\u88AB\u8DF3\u8FC7\u3002",
    cacheTtl: "\u7ED3\u679C\u7F13\u5B58\u65F6\u957F\uFF08\u5206\u949F\uFF09",
    cacheTtlHint: "0 \u5173\u95ED\u7F13\u5B58\uFF0C\u6700\u957F 5 \u5206\u949F\u3002",
    unavailable: "\u8BBE\u7F6E\u4E0D\u53EF\u7528",
    saveFailed: "\u4FDD\u5B58\u5931\u8D25",
    testing: "\u6D4B\u8BD5\u4E2D\u2026",
    testEngine: "\u6D4B\u8BD5\u5F15\u64CE",
    useBing: "\u6062\u590D Bing \u9ED8\u8BA4",
    discard: "\u64A4\u9500\u672A\u4FDD\u5B58\u7684\u66F4\u6539",
    discardConfirm: "\u8981\u653E\u5F03\u5C1A\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u5417\uFF1F",
    discardCancel: "\u8FD4\u56DE\u7F16\u8F91",
    saving: "\u4FDD\u5B58\u4E2D\u2026",
    save: "\u4FDD\u5B58",
    testOk: (r) => `\u2713 ${r.count} \u6761\u7ED3\u679C\uFF08\u5F15\u64CE: ${r.engine}\uFF09${r.content ? ` \u2014 ${r.content}` : ""}${r.sample ? ` \xB7 e.g. "${r.sample.slice(0, 40)}"` : ""}`,
    testFail: (e) => `\u2717 ${e}`,
    toggleLang: "EN"
  },
  en: {
    description: "Free web search \u2014 no API key needed (Bing / DuckDuckGo / AnySearch / Exa / Tavily / Keenable)",
    unsaved: "unsaved",
    legacyNotice: `The profile entry id "${LEGACY_NS}" is deprecated. Rename it to "${NS}" in your profile.`,
    searchEngine: "Search engine",
    visit: "Visit website \u2192",
    getKey: "Get API Key \u2192",
    engineHint: "Bing is the most stable FREE engine. DuckDuckGo may rate-limit on shared IPs. API KEY engines need credentials below.",
    apiKeys: "API keys (optional)",
    exaPh: (c) => c ? "Exa API key (configured)" : "Exa API key (optional, free without)",
    tavilyPh: (c) => c ? "Tavily API key (configured)" : "Tavily API key (optional, free without)",
    keenablePh: (c) => c ? "Keenable API key (configured)" : "Keenable API key (optional, free without)",
    perplexityPh: (c) => c ? "Perplexity API key (configured)" : "Perplexity API key (pplx-...)",
    deepseekPh: (c) => c ? "DeepSeek API key (configured)" : "DeepSeek API key (sk-...)",
    keysHint: "Keys are stored in settings.yaml (redacted in the UI). Enter a key for an engine to use it.",
    platformSearch: "Platform search (platform_search tool)",
    platformHint: "Enable platforms for the agent's platform_search tool. Disabled platforms are skipped.",
    cacheTtl: "Result cache TTL (minutes)",
    cacheTtlHint: "0 disables caching, max 5 minutes. Lower = fresher results, higher = less rate-limiting.",
    unavailable: "Settings unavailable \u2014 the bridge is not exposed.",
    saveFailed: "save failed",
    testing: "Testing\u2026",
    testEngine: "Test engine",
    useBing: "Use Bing default",
    discard: "Discard unsaved changes",
    discardConfirm: "Discard your unsaved changes?",
    discardCancel: "Back to editing",
    saving: "Saving\u2026",
    save: "Save",
    testOk: (r) => `\u2713 ${r.count} results (engine: ${r.engine})${r.content ? ` \u2014 ${r.content}` : ""}${r.sample ? ` \xB7 e.g. "${r.sample.slice(0, 40)}"` : ""}`,
    testFail: (e) => `\u2717 ${e}`,
    toggleLang: "\u4E2D\u6587"
  }
};
function tt(lang) {
  return I18N[lang];
}
async function bridgeDescribe() {
  const response = await fetch(`${BRIDGE_PREFIX}/describe`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{}"
  });
  return response.json();
}
async function bridgeMutate(payload) {
  const response = await fetch(`${BRIDGE_PREFIX}/mutate`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload)
  });
  return response.json();
}
async function bridgeRawSearch(payload) {
  const response = await fetch(`${BRIDGE_PREFIX}/raw-search`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload)
  });
  return response.json();
}
function FreeSearchCard() {
  const [open, setOpen] = (0, import_react.useState)(false);
  const [revision, setRevision] = (0, import_react.useState)();
  const [confirmDiscard, setConfirmDiscard] = (0, import_react.useState)(false);
  const [ns, setNs] = (0, import_react.useState)(NS);
  const [status, setStatus] = (0, import_react.useState)("loading");
  const [writable, setWritable] = (0, import_react.useState)(false);
  const [provider, setProvider] = (0, import_react.useState)("bing");
  const [exaKey, setExaKey] = (0, import_react.useState)("");
  const [tavilyKey, setTavilyKey] = (0, import_react.useState)("");
  const [keenableKey, setKeenableKey] = (0, import_react.useState)("");
  const [perplexityKey, setPerplexityKey] = (0, import_react.useState)("");
  const [deepseekKey, setDeepseekKey] = (0, import_react.useState)("");
  const [platforms, setPlatforms] = (0, import_react.useState)(["github", "reddit"]);
  const [cacheTtl, setCacheTtl] = (0, import_react.useState)(5);
  const [keysConfigured, setKeysConfigured] = (0, import_react.useState)({});
  const [lang, setLang] = (0, import_react.useState)("en");
  const [dirty, setDirty] = (0, import_react.useState)(false);
  const [saving, setSaving] = (0, import_react.useState)(false);
  const [draftToken, setDraftToken] = (0, import_react.useState)(0);
  const [failed, setFailed] = (0, import_react.useState)(false);
  const [testing, setTesting] = (0, import_react.useState)(false);
  const [testResult, setTestResult] = (0, import_react.useState)(null);
  const load = (0, import_react.useCallback)(async (resetting = false) => {
    if (resetting) setFailed(false);
    try {
      const result = await bridgeDescribe();
      if (!result.ok || !result.value) {
        setWritable(false);
        setFailed(false);
        setStatus("unavailable");
        return;
      }
      const view = findView(result.value.namespaces);
      if (!view) {
        setWritable(false);
        setFailed(false);
        setStatus("unavailable");
        return;
      }
      setNs(view.ns);
      setRevision(typeof view.revision === "number" ? view.revision : void 0);
      const v = view.value ?? {};
      setProvider(v.provider ?? "bing");
      setLang(v.lang === "zh" ? "zh" : "en");
      setExaKey(v.exaApiKey ?? "");
      setTavilyKey(v.tavilyApiKey ?? "");
      setKeenableKey(v.keenableApiKey ?? "");
      setPerplexityKey(v.perplexityApiKey ?? "");
      setDeepseekKey(v.deepseekApiKey ?? "");
      setPlatforms(
        Array.isArray(v.platforms) && v.platforms.length > 0 ? v.platforms : ["github", "reddit"]
      );
      setCacheTtl(
        v.cacheTtl === void 0 ? 5 : Math.min(Math.max(Number(v.cacheTtl) || 5, 0), 5)
      );
      const configured = {};
      for (const secret of view.secrets ?? []) {
        if (!secret.set) continue;
        const path = secret.path.join(".");
        if (path === "exaApiKey") configured.exa = true;
        if (path === "tavilyApiKey") configured.tavily = true;
        if (path === "keenableApiKey") configured.keenable = true;
        if (path === "perplexityApiKey") configured.perplexity = true;
        if (path === "deepseekApiKey") configured.deepseek = true;
      }
      setKeysConfigured(configured);
      setWritable(result.value.writable);
      setDirty(false);
      setConfirmDiscard(false);
      setStatus("ready");
    } catch {
      setStatus("unavailable");
    }
  }, []);
  (0, import_react.useEffect)(() => {
    void load();
  }, [load]);
  const ready = status === "ready";
  const t = tt(lang);
  const currentEngine = ENGINES.find((e) => e.id === provider) ?? ENGINES[0];
  const badgeClass = currentEngine.badge === "FREE" ? "dshfs-badge dshfs-badgeFree" : "dshfs-badge dshfs-badgeKey";
  const select = (value) => {
    setDraftToken((token) => token + 1);
    setProvider(value);
    setDirty(true);
    setFailed(false);
  };
  const save = async () => {
    if (!ready || saving) return;
    const token = draftToken;
    const pending = { provider, lang, platforms: [...platforms], cacheTtl, exaKey, tavilyKey, keenableKey, perplexityKey, deepseekKey };
    setSaving(true);
    setFailed(false);
    try {
      const ops = [
        { op: "set", path: ["provider"], value: provider },
        { op: "set", path: ["lang"], value: lang }
      ];
      if (exaKey.trim()) ops.push({ op: "set", path: ["exaApiKey"], value: exaKey.trim() });
      if (tavilyKey.trim()) ops.push({ op: "set", path: ["tavilyApiKey"], value: tavilyKey.trim() });
      if (keenableKey.trim()) ops.push({ op: "set", path: ["keenableApiKey"], value: keenableKey.trim() });
      if (perplexityKey.trim()) ops.push({ op: "set", path: ["perplexityApiKey"], value: perplexityKey.trim() });
      if (deepseekKey.trim()) ops.push({ op: "set", path: ["deepseekApiKey"], value: deepseekKey.trim() });
      ops.push({ op: "set", path: ["platforms"], value: platforms });
      ops.push({ op: "set", path: ["cacheTtl"], value: Math.min(Math.max(Number(cacheTtl) || 5, 0), 5) });
      const result = await bridgeMutate({ ns, ops, expectedRevision: revision });
      if (result.ok) {
        setFailed(false);
        if (result.value?.value) {
          setNs(result.value.ns);
          setRevision(typeof result.value.revision === "number" ? result.value.revision : void 0);
          if (draftToken === token) {
            setProvider(pending.provider);
            setLang(pending.lang);
            setDirty(false);
          }
        } else {
          await load(true);
        }
      } else if (result.code === "settings-conflict") {
        await load();
      } else {
        setFailed(true);
      }
    } catch {
      setFailed(true);
    } finally {
      setSaving(false);
    }
  };
  const discard = () => {
    setDraftToken((token) => token + 1);
    setDirty(false);
    setConfirmDiscard(false);
    void load(true);
  };
  const runTest = async () => {
    if (!ready || saving || testing) return;
    setTesting(true);
    setTestResult(null);
    setFailed(false);
    try {
      const result = await bridgeRawSearch({ query: "DeepSeek Harness", maxResults: 2, engine: provider });
      if (result.ok && result.value) {
        const sources = result.value.sources ?? [];
        setTestResult({
          ok: true,
          count: sources.length,
          engine: result.value.provider ?? provider,
          content: result.value.content ?? "",
          sample: sources[0]?.title ?? ""
        });
      } else {
        setTestResult({ ok: false, error: result.message ?? "unknown error" });
      }
    } catch {
      setTestResult({ ok: false, error: "request failed" });
    } finally {
      setTesting(false);
    }
  };
  const toggleLang = () => {
    setDraftToken((token) => token + 1);
    setLang((prev) => prev === "en" ? "zh" : "en");
    setDirty(true);
    setFailed(false);
  };
  if (status === "loading") return null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { "aria-busy": saving, className: open ? "dshfs-card dshfs-cardOpen" : "dshfs-card", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "div",
      {
        role: "button",
        tabIndex: saving ? -1 : 0,
        className: "dshfs-header",
        "aria-expanded": confirmDiscard ? false : open,
        onClick: () => {
          if (saving) return;
          setConfirmDiscard(false);
          setOpen(!open);
        },
        onKeyDown: (e) => {
          if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            setConfirmDiscard(false);
            setOpen(!open);
          }
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "dshfs-headText", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dshfs-name", children: "Free Web Search" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dshfs-description", children: t.description })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: badgeClass, children: currentEngine.badge }),
          dirty ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dshfs-pending", "aria-live": "polite", children: saving ? t.saving : t.unsaved }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "span",
            {
              className: `dshfs-btn dshfs-langToggle${ready ? "" : " dshfs-disabled"}`,
              role: "button",
              tabIndex: ready ? 0 : -1,
              "aria-disabled": !ready || saving,
              "aria-label": `${t.searchEngine}: ${lang === "en" ? "English" : "\u4E2D\u6587"}`,
              title: `${t.searchEngine}: ${lang === "en" ? "English" : "\u4E2D\u6587"}`,
              onKeyDown: (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  e.stopPropagation();
                  if (ready && !saving) toggleLang();
                }
              },
              onClick: (e) => {
                e.stopPropagation();
                if (ready && !saving) toggleLang();
              },
              children: t.toggleLang
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: open && !confirmDiscard ? "dshfs-chevron dshfs-chevronOpen" : "dshfs-chevron", children: "\u25BE" })
        ]
      }
    ),
    confirmDiscard ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dshfs-body", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "dshfs-hint", role: "alert", children: t.discardConfirm }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dshfs-footer", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "dshfs-btn", onClick: () => {
          setConfirmDiscard(false);
          setOpen(true);
        }, children: t.discardCancel }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "dshfs-btn", onClick: discard, children: t.discard })
      ] })
    ] }) : open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dshfs-body", children: [
      ns === LEGACY_NS ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dshfs-legacy", role: "alert", children: t.legacyNotice }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dshfs-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dshfs-label", children: [
          t.searchEngine,
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: badgeClass, children: currentEngine.badge })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "select",
          {
            className: "dshfs-select",
            value: provider,
            disabled: !ready || saving,
            onChange: (e) => select(e.target.value),
            children: ENGINES.map((engine) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", { value: engine.id, children: [
              engine.label,
              " (",
              engine.badge,
              ")"
            ] }, engine.id))
          }
        ),
        currentEngine.link ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "a",
          {
            className: "dshfs-link",
            href: currentEngine.link,
            target: "_blank",
            rel: "noopener noreferrer",
            children: currentEngine.badge === "FREE" ? t.visit : t.getKey
          }
        ) : null,
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "dshfs-hint", children: t.engineHint })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dshfs-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dshfs-label", children: t.apiKeys }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            className: "dshfs-input",
            type: "password",
            placeholder: t.exaPh(!!keysConfigured.exa),
            value: exaKey,
            disabled: !ready || saving,
            onChange: (e) => {
              setExaKey(e.target.value);
              setDirty(true);
              setFailed(false);
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            className: "dshfs-input",
            type: "password",
            placeholder: t.tavilyPh(!!keysConfigured.tavily),
            value: tavilyKey,
            disabled: !ready || saving,
            onChange: (e) => {
              setTavilyKey(e.target.value);
              setDirty(true);
              setFailed(false);
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            className: "dshfs-input",
            type: "password",
            placeholder: t.keenablePh(!!keysConfigured.keenable),
            value: keenableKey,
            disabled: !ready || saving,
            onChange: (e) => {
              setKeenableKey(e.target.value);
              setDirty(true);
              setFailed(false);
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            className: "dshfs-input",
            type: "password",
            placeholder: t.perplexityPh(!!keysConfigured.perplexity),
            value: perplexityKey,
            disabled: !ready || saving,
            onChange: (e) => {
              setPerplexityKey(e.target.value);
              setDirty(true);
              setFailed(false);
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            className: "dshfs-input",
            type: "password",
            placeholder: t.deepseekPh(!!keysConfigured.deepseek),
            value: deepseekKey,
            disabled: !ready || saving,
            onChange: (e) => {
              setDeepseekKey(e.target.value);
              setDirty(true);
              setFailed(false);
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "dshfs-hint", children: t.keysHint })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dshfs-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dshfs-label", children: t.platformSearch }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dshfs-platforms", children: [["github", "GitHub"], ["reddit", "Reddit"]].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "dshfs-platform", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "input",
            {
              type: "checkbox",
              checked: platforms.includes(id),
              disabled: !ready || saving,
              onChange: (e) => {
                setPlatforms((prev) => e.target.checked ? [...prev, id] : prev.filter((p) => p !== id));
                setDirty(true);
                setFailed(false);
              }
            }
          ),
          label
        ] }, id)) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "dshfs-hint", children: t.platformHint })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dshfs-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dshfs-label", children: t.cacheTtl }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            className: "dshfs-input dshfs-ttl",
            type: "number",
            min: 0,
            max: 5,
            step: 1,
            value: cacheTtl,
            disabled: !ready || saving,
            onChange: (e) => {
              setCacheTtl(Number(e.target.value));
              setDirty(true);
              setFailed(false);
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "dshfs-hint", children: t.cacheTtlHint })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dshfs-resultRow", children: [
        failed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dshfs-failed", children: t.saveFailed }) : null,
        testResult ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: testResult.ok ? "dshfs-testOk" : "dshfs-failed", children: testResult.ok ? t.testOk(testResult) : t.testFail(testResult.error) }) : null
      ] }),
      !ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "dshfs-hint", children: t.unavailable }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dshfs-footer", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dshfs-footerLeft", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dshfs-version", children: "dsh-free-web-search" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dshfs-footerRight", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              className: "dshfs-btn",
              type: "button",
              onClick: runTest,
              disabled: testing || saving || !ready,
              children: testing ? t.testing : t.testEngine
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              className: "dshfs-btn",
              type: "button",
              onClick: () => {
                setProvider("bing");
                setDirty(true);
                setFailed(false);
              },
              disabled: saving || !ready || provider === "bing",
              children: t.useBing
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              className: "dshfs-btn",
              type: "button",
              onClick: () => {
                if (dirty) {
                  setConfirmDiscard(true);
                  setOpen(false);
                } else void load(true);
              },
              disabled: saving || !ready || !dirty && !failed,
              children: t.discard
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              className: "dshfs-btn dshfs-save",
              type: "button",
              onClick: save,
              disabled: saving || !dirty || !ready || !writable,
              children: saving ? t.saving : t.save
            }
          )
        ] })
      ] })
    ] }) : null
  ] });
}
function FreeSearchTab() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { style: { margin: 0, padding: 0, listStyle: "none", maxWidth: 760 }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FreeSearchCard, {}) });
}

// ../../../../../private/tmp/dsh-compat.AJ7ztV/free-upstream/src/client/index.ts
var inject = ["slots", "commandUi"];
function apply(ctx) {
  ctx.slots.inject(
    "settings.plugins.tab",
    () => ctx.slots.register(
      {
        name: "settings.plugins.tab",
        id: "free-web-search",
        order: 120,
        label: () => "Free Web Search",
        inject: () => ({})
      },
      FreeSearchTab
    )
  );
  ctx.inject(["commandUi"], (sctx) => {
    const command = sctx.get("commandUi");
    sctx.effect(() => {
      const dispose = command.register({
        name: "free-search-engine",
        description: () => "Switch web search engine",
        available: () => true,
        ui: {
          kind: "popupSelect",
          options: async () => {
            const result = await bridgeDescribe();
            const view = result.ok ? findView(result.value?.namespaces ?? []) : void 0;
            const current = view?.value?.provider ?? "bing";
            return ENGINES.map((e) => ({
              id: e.id,
              label: `${e.label}${e.badge === "FREE" ? " \xB7 Free" : " \xB7 API Key"}`,
              detail: e.id === current ? "current" : void 0,
              active: e.id === current
            }));
          },
          onSelect: async (option) => {
            const current = await bridgeDescribe();
            const view = current.ok ? findView(current.value?.namespaces ?? []) : void 0;
            if (!view) return "Web search settings are unavailable; nothing was changed.";
            const result = await bridgeMutate({ ns: view.ns, expectedRevision: view.revision, ops: [{ op: "set", path: ["provider"], value: option.id }] });
            if (!result.ok) return result.message ?? result.code ?? "Could not save the web search engine.";
            return `Saved ${option.id} in Free Web Search. Built-in web_search still uses the DSH Web provider selection; configure or disable the native web search provider separately.`;
          }
        }
      });
      return dispose;
    }, "free-web-search: /free-search-engine command");
  });
}
return module.exports; } });
