// content.js - GOGi bot V1 Content Script
// Module: PageScanner (F12 DOM & Image Extractor), EspLocator, AreaSnipper (Alt+C), HUDManager, StatusBanner

(() => {
  if (window.__GOGI_BOT_V1_INJECTED__ || window.__GOGI_BOT_V2_INJECTED__) return;
  window.__GOGI_BOT_V1_INJECTED__ = true;

  let scannedQuestions = [];
  let solvedResults = [];
  let isProcessing = false;
  let activeTabFilter = "all";
  const debugExpandedIds = new Set();
  let stopRequested = false;
  let hostElement = null;
  const liveQuestionDomMap = new Map(); // canonicalId -> Element | Element[] (chỉ nằm trong RAM content.js)
  let espRepositionCallback = null;
  const uiSettings = {
    enableEsp: true,
    enableHud: true,
    enableStatusBanner: true,
    ui_theme: "dark",
    hud_opacity: 0.85,
    marker_dot_color: "default"
  };

  function normalizeMarkerDotColor(color) {
    return ["default", "gray-white", "matte-black"].includes(color) ? color : "default";
  }

  function normalizeHudOpacity(val) {
    const n = parseFloat(val);
    if (!Number.isFinite(n)) return 0.85;
    return Math.min(1, Math.max(0.1, Math.round(n * 100) / 100));
  }

  const HUD_SVG_ATTRS =
    'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  const HUD_ICONS = {
    zap: (s = 14) =>
      `<svg width="${s}" height="${s}" ${HUD_SVG_ATTRS}><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>`,
    sun: (s = 13) =>
      `<svg width="${s}" height="${s}" ${HUD_SVG_ATTRS}><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
    moon: (s = 13) =>
      `<svg width="${s}" height="${s}" ${HUD_SVG_ATTRS}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    droplet: (s = 12) =>
      `<svg width="${s}" height="${s}" ${HUD_SVG_ATTRS}><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></svg>`,
    copy: (s = 12) =>
      `<svg width="${s}" height="${s}" ${HUD_SVG_ATTRS}><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
    check: (s = 12) =>
      `<svg width="${s}" height="${s}" ${HUD_SVG_ATTRS}><path d="M20 6 9 17l-5-5"/></svg>`,
    x: (s = 14) =>
      `<svg width="${s}" height="${s}" ${HUD_SVG_ATTRS}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    crop: (s = 13) =>
      `<svg width="${s}" height="${s}" ${HUD_SVG_ATTRS}><path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/></svg>`,
    rotateCw: (s = 12) =>
      `<svg width="${s}" height="${s}" ${HUD_SVG_ATTRS}><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>`,
    square: (s = 11) =>
      `<svg width="${s}" height="${s}" ${HUD_SVG_ATTRS}><rect width="14" height="14" x="5" y="5" rx="2"/></svg>`,
    bookOpen: (s = 12) =>
      `<svg width="${s}" height="${s}" ${HUD_SVG_ATTRS}><path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></svg>`,
    chevronUp: (s = 12) =>
      `<svg width="${s}" height="${s}" ${HUD_SVG_ATTRS}><path d="m18 15-6-6-6 6"/></svg>`,
    code: (s = 12) =>
      `<svg width="${s}" height="${s}" ${HUD_SVG_ATTRS}><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`
  };

  // ============================================================================
  // 0. DYNAMIC FULLSCREEN CONTAINER RE-PARENTING & MAIN WORLD OVERRIDE FALLBACK
  // ============================================================================
  const getFullscreenContainer = () => {
    return (
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.mozFullScreenElement ||
      document.msFullscreenElement ||
      null
    );
  };

  const ensureHostMounted = () => {
    try {
      if (!hostElement) {
        hostElement = document.getElementById("gogi-host-root");
      }
      if (!hostElement) {
        hostElement = document.createElement("div");
        hostElement.id = "gogi-host-root";
        hostElement.style.cssText =
          "position: fixed; inset: 0; width: 0; height: 0; overflow: visible; z-index: 2147483647; pointer-events: none;";
      }
      const fsElement = getFullscreenContainer();
      const targetParent = fsElement || document.body || document.documentElement;
      if (!targetParent) return hostElement;
      if (hostElement.parentElement !== targetParent) {
        targetParent.appendChild(hostElement);
      }
      if (typeof espRepositionCallback === "function") {
        espRepositionCallback();
      }
      return hostElement;
    } catch (_) {
      return document.body || document.documentElement;
    }
  };

  const injectMainWorldOverrideFallback = () => {
    try {
      if (document.getElementById("gogi-main-override-script")) return;
      const root = document.head || document.documentElement;
      if (!root) return;
      const script = document.createElement("script");
      script.id = "gogi-main-override-script";
      script.src = chrome.runtime.getURL("page_override.js");
      script.onload = () => script.remove();
      root.appendChild(script);
    } catch (_) {}
  };

  injectMainWorldOverrideFallback();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      injectMainWorldOverrideFallback();
      ensureHostMounted();
    });
  } else {
    ensureHostMounted();
  }

  [
    "fullscreenchange",
    "webkitfullscreenchange",
    "mozfullscreenchange",
    "MSFullscreenChange",
    "resize"
  ].forEach((evt) => {
    document.addEventListener(evt, ensureHostMounted, true);
    window.addEventListener(evt, ensureHostMounted, true);
  });

  function sendMessageAsync(payload) {
    return new Promise((resolve, reject) => {
      chrome.runtime.sendMessage(payload, (res) => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message || "Lỗi kết nối Extension."));
        } else {
          resolve(res);
        }
      });
    });
  }

  function persistUiSettings(partial) {
    try {
      if (chrome?.storage?.local?.set) {
        chrome.storage.local.set(partial);
      }
    } catch (_) {}
  }

  function applyUiSettings(partial) {
    if (!partial || typeof partial !== "object") return;
    const prevEsp = uiSettings.enableEsp;
    const prevHud = uiSettings.enableHud;
    const prevBanner = uiSettings.enableStatusBanner;
    const prevTheme = uiSettings.ui_theme;
    const prevOpacity = uiSettings.hud_opacity;
    const prevDotColor = uiSettings.marker_dot_color;

    if (typeof partial.enableEsp === "boolean") {
      uiSettings.enableEsp = partial.enableEsp;
    }
    if (typeof partial.enableHud === "boolean") {
      uiSettings.enableHud = partial.enableHud;
    }
    if (typeof partial.enableStatusBanner === "boolean") {
      uiSettings.enableStatusBanner = partial.enableStatusBanner;
    }
    if (partial.ui_theme === "light" || partial.ui_theme === "dark") {
      uiSettings.ui_theme = partial.ui_theme;
    }
    if (partial.hud_opacity !== undefined && partial.hud_opacity !== null) {
      uiSettings.hud_opacity = normalizeHudOpacity(partial.hud_opacity);
    }
    if (typeof partial.marker_dot_color === "string") {
      uiSettings.marker_dot_color = normalizeMarkerDotColor(partial.marker_dot_color);
    }

    if (uiSettings.enableEsp !== prevEsp && typeof EspLocator !== "undefined") {
      if (uiSettings.enableEsp) {
        EspLocator.sync(solvedResults);
      } else {
        EspLocator.clearAll();
      }
    }

    if (uiSettings.marker_dot_color !== prevDotColor && typeof EspLocator !== "undefined") {
      EspLocator.refreshDotColors();
    }

    if (uiSettings.ui_theme !== prevTheme || uiSettings.hud_opacity !== prevOpacity) {
      if (typeof applyHudThemeAndOpacity === "function") {
        applyHudThemeAndOpacity();
      }
      if (typeof applyBannerTheme === "function") {
        applyBannerTheme();
      }
    }

    if (uiSettings.enableHud !== prevHud) {
      if (!uiSettings.enableHud) {
        hideHud();
      } else if (solvedResults.length > 0 || isProcessing) {
        showHud(true);
      }
    }

    if (uiSettings.enableStatusBanner !== prevBanner) {
      if (!uiSettings.enableStatusBanner) {
        hideStatusBanner(true);
      }
    }
  }

  function initUiSettings() {
    try {
      if (chrome?.storage?.local?.get) {
        chrome.storage.local.get(
          ["enableEsp", "enableHud", "enableStatusBanner", "ui_theme", "hud_opacity", "marker_dot_color"],
          (res) => {
            if (!res) return;
            applyUiSettings({
              enableEsp: res.enableEsp !== false,
              enableHud: res.enableHud !== false,
              enableStatusBanner: res.enableStatusBanner !== false,
              ui_theme: res.ui_theme === "light" ? "light" : "dark",
              hud_opacity: res.hud_opacity !== undefined ? normalizeHudOpacity(res.hud_opacity) : 0.85,
              marker_dot_color: normalizeMarkerDotColor(res.marker_dot_color)
            });
          }
        );
      }
      if (chrome?.storage?.onChanged?.addListener) {
        chrome.storage.onChanged.addListener((changes, areaName) => {
          if (areaName !== "local" || !changes) return;
          const next = {};
          if (changes.enableEsp && typeof changes.enableEsp.newValue === "boolean") {
            next.enableEsp = changes.enableEsp.newValue;
          }
          if (changes.enableHud && typeof changes.enableHud.newValue === "boolean") {
            next.enableHud = changes.enableHud.newValue;
          }
          if (changes.enableStatusBanner && typeof changes.enableStatusBanner.newValue === "boolean") {
            next.enableStatusBanner = changes.enableStatusBanner.newValue;
          }
          if (changes.ui_theme && (changes.ui_theme.newValue === "light" || changes.ui_theme.newValue === "dark")) {
            next.ui_theme = changes.ui_theme.newValue;
          }
          if (changes.hud_opacity && changes.hud_opacity.newValue !== undefined) {
            next.hud_opacity = changes.hud_opacity.newValue;
          }
          if (changes.marker_dot_color && typeof changes.marker_dot_color.newValue === "string") {
            next.marker_dot_color = changes.marker_dot_color.newValue;
          }
          if (Object.keys(next).length > 0) {
            applyUiSettings(next);
          }
        });
      }
    } catch (_) {}
  }

  initUiSettings();

  // ============================================================================
  // 1. LẮNG NGHE PHÍM TẮT TOÀN CỤC & THÔNG ĐIỆP EXTENSION
  // ============================================================================
  window.addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Escape") {
        cancelAreaSnipper();
        hideHud();
        hideStatusBanner();
        return;
      }

      if (e.altKey && !e.ctrlKey && !e.metaKey) {
        const key = e.key.toUpperCase();

        // Alt + H: Bật/Tắt HUD bảng đáp án
        if (key === "H") {
          e.preventDefault();
          e.stopPropagation();
          toggleHud();
          return;
        }

        // Alt + E: Bật/Tắt đánh dấu đáp án
        if (key === "E") {
          e.preventDefault();
          e.stopPropagation();
          const nextEsp = !uiSettings.enableEsp;
          applyUiSettings({ enableEsp: nextEsp });
          persistUiSettings({ enableEsp: nextEsp });
          showStatusBanner(
            nextEsp ? "Đã bật đánh dấu đáp án" : "Đã tắt đánh dấu đáp án",
            "info",
            2200
          );
          return;
        }

        // Alt + S: Quét và giải toàn bộ bài tập
        if (key === "S") {
          e.preventDefault();
          e.stopPropagation();
          startFullScanAndSolve(false);
          return;
        }

        // Alt + C: Kéo chuột chụp 1 vùng câu hỏi bất kỳ trên màn hình
        if (key === "C") {
          e.preventDefault();
          e.stopPropagation();
          startAreaSnipper();
          return;
        }
      }
    },
    true
  );

  chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (!msg || !msg.action) return false;
    ensureHostMounted();

    if (msg.action === "TOGGLE_HUD") {
      toggleHud();
      sendResponse({ status: "toggled" });
    } else if (msg.action === "UI_SETTINGS_UPDATED") {
      applyUiSettings(msg.settings || msg);
      sendResponse({ status: "updated", settings: { ...uiSettings } });
    } else if (msg.action === "TOGGLE_ESP") {
      const nextEsp =
        typeof msg.enabled === "boolean" ? msg.enabled : !uiSettings.enableEsp;
      applyUiSettings({ enableEsp: nextEsp });
      persistUiSettings({ enableEsp: nextEsp });
      sendResponse({ status: "toggled", enableEsp: nextEsp });
    } else if (msg.action === "TRIGGER_FULL_SOLVE_FROM_POPUP") {
      startFullScanAndSolve(Boolean(msg.forceRefresh));
      sendResponse({ status: "started" });
    } else if (msg.action === "TRIGGER_AREA_SNIP_FROM_POPUP") {
      startAreaSnipper();
      sendResponse({ status: "snipper_started" });
    } else if (msg.action === "PROGRESS_UPDATE") {
      handleRealtimeProgressUpdate(msg);
      sendResponse({ status: "received" });
    } else if (msg.action === "STATUS_HEARTBEAT") {
      if (msg.statusText) {
        showStatusBanner("Đang tra trực tiếp từng câu...", "loading", 20000);
        updateQuestionStatusInHud(msg.questionId, msg.statusText);
      }
      sendResponse({ status: "ack" });
    }
    return false;
  });

  // ============================================================================
  // 2. MODULE PAGE SCANNER & F12 HTML EXTRACTOR (ĐỌC TRỰC TIẾP CODE HIỂN THỊ F12)
  // ============================================================================
  class PageScanner {
    /**
     * Thu thập toàn bộ phần tử theo thứ tự cây DOM (bao gồm open Shadow DOM và same-origin iframe)
     */
    static collectAllElementsDeep(rootNode = document.body, out = []) {
      if (!rootNode) return out;
      const rootEl = rootNode.body || rootNode;
      const doc = rootEl.ownerDocument || document;
      const NodeFilterSafe = doc.defaultView?.NodeFilter || NodeFilter;

      try {
        const walker = doc.createTreeWalker(rootEl, NodeFilterSafe.SHOW_ELEMENT, {
          acceptNode(node) {
            const tag = node.tagName;
            if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT" || tag === "TEMPLATE") {
              return NodeFilterSafe.FILTER_REJECT;
            }
            if (
              node.id === "gogi-host-root" ||
              node.id === "gogi-hud-root" ||
              node.id === "gogi-status-banner" ||
              node.id === "gogi-snipper-overlay" ||
              node.id === "gogi-esp-layer" ||
              node.hasAttribute?.("data-gogi-esp") ||
              node.classList?.contains("gogi-esp-dot")
            ) {
              return NodeFilterSafe.FILTER_REJECT;
            }
            return NodeFilterSafe.FILTER_ACCEPT;
          }
        });

        let curr = walker.nextNode();
        while (curr) {
          out.push(curr);
          if (curr.shadowRoot) {
            this.collectAllElementsDeep(curr.shadowRoot, out);
          }
          if (curr.tagName === "IFRAME") {
            try {
              const iDoc = curr.contentDocument || curr.contentWindow?.document;
              if (iDoc && iDoc.body) {
                this.collectAllElementsDeep(iDoc.body, out);
              }
            } catch (_) {
              // Bỏ qua iframe khác origin (CORS)
            }
          }
          curr = walker.nextNode();
        }
      } catch (_) {
        const fallback = Array.from((rootEl || document.body).querySelectorAll("*"));
        for (const el of fallback) {
          if (
            !el.closest?.(
              "#gogi-host-root, #gogi-hud-root, #gogi-status-banner, #gogi-snipper-overlay, #gogi-esp-layer, [data-gogi-esp]"
            )
          ) {
            out.push(el);
          }
        }
      }

      return out;
    }

    static isNavigationElement(el, text) {
      if (!el || typeof el.closest !== "function") return false;
      if (
        el.closest(
          "#gogi-host-root, #gogi-hud-root, #gogi-status-banner, #gogi-snipper-overlay, #gogi-esp-layer, [data-gogi-esp], nav, aside, .pagination, .question-palette, .question-nav, .list-question-nav, .answer-sheet, [class*='palette'], [class*='question-grid'], [class*='danh-sach-cau']"
        )
      ) {
        return true;
      }
      if (el.closest("button, a[href], .ant-btn") && text.length < 30) {
        return true;
      }
      return false;
    }

    static collectHeadingBasedCandidates() {
      const candidates = [];
      const allEls = this.collectAllElementsDeep(document.body);

      let currentPart = "I";
      const rawMarkers = [];
      const partHeaderSet = new Set();

      const strictPartHeadingRegex = /^(?:phần|phan|part|mục)\s*(i{1,3}|iv|[1-4])(?:\b|[\s:.\-–])/i;
      const partKeywordRegex =
        /(?:phần|phan)\s*(i{1,3}|iv|[1-4])\s*[:.\-–]?\s*(?:trắc\s*nghiệm|đúng\s*\/?\s*sai|trả\s*lời\s*ngắn|tự\s*luận)/i;
      const qRegex = /^(?:câu|cau|bài|bai|question)\s*([0-9]{1,3})(?:[\s:.\-–\)]|$)/i;

      for (const el of allEls) {
        const rawText = (el.innerText || el.textContent || "").trim();
        if (!rawText) continue;
        if (this.isNavigationElement(el, rawText)) continue;

        const rect = typeof el.getBoundingClientRect === "function" ? el.getBoundingClientRect() : { width: 1, height: 1 };
        if (rect.width === 0 && rect.height === 0) continue;

        const hasBlockChildren = Array.from(el.children || []).some((c) =>
          /^(DIV|P|TABLE|UL|OL|SECTION|ARTICLE|HEADER|FOOTER|MAIN|ASIDE|FORM|BLOCKQUOTE|H[1-6])$/i.test(c.tagName)
        );
        const isAllowedNode = (!hasBlockChildren && rawText.length <= 2000) || (el.children.length <= 5 && rawText.length <= 180);
        if (!isAllowedNode) continue;

        // Kiểm tra tiêu đề Phần I, II, III, IV
        const partMatch = rawText.match(strictPartHeadingRegex) || rawText.match(partKeywordRegex);
        if (partMatch && rawText.length < 130) {
          const rawPart = partMatch[1].toUpperCase();
          if (rawPart === "1" || rawPart === "I") currentPart = "I";
          else if (rawPart === "2" || rawPart === "II") currentPart = "II";
          else if (rawPart === "3" || rawPart === "III") currentPart = "III";
          else if (rawPart === "4" || rawPart === "IV") currentPart = "IV";
          partHeaderSet.add(el);
        }

        // Kiểm tra tiêu đề Câu hỏi
        const qMatch = rawText.match(qRegex);
        if (qMatch) {
          const qNum = parseInt(qMatch[1], 10);
          if (qNum > 0 && qNum <= 200) {
            rawMarkers.push({
              part: currentPart,
              qNum: qNum,
              key: `${currentPart}_${qNum}`,
              element: el
            });
          }
        }
      }

      // Loại bỏ marker cha nếu bên trong nó đã có marker con sâu hơn khớp qRegex
      const headingMarkers = rawMarkers.filter(
        (m, idx) => !rawMarkers.some((other, j) => j !== idx && m.element.contains(other.element))
      );

      // Giữ lại danh sách các phần tử gốc tiêu đề phần để không gom nhầm sang phần kế tiếp ở layout phẳng
      const partRoots = Array.from(partHeaderSet);

      for (let i = 0; i < headingMarkers.length; i++) {
        const m = headingMarkers[i];
        const prevMarker = i > 0 ? headingMarkers[i - 1] : null;
        let nextMarker = null;
        for (let j = i + 1; j < headingMarkers.length; j++) {
          if (headingMarkers[j].key !== m.key && headingMarkers[j].element.ownerDocument === m.element.ownerDocument) {
            nextMarker = headingMarkers[j];
            break;
          }
        }

        const cardOrNodes = this.findCardBetween(
          prevMarker && prevMarker.element.ownerDocument === m.element.ownerDocument ? prevMarker.element : null,
          m.element,
          nextMarker ? nextMarker.element : null,
          partRoots
        );
        if (cardOrNodes) {
          candidates.push({
            id: `P${m.part}_Q${m.qNum}`,
            key: m.key,
            part: m.part,
            qNum: m.qNum,
            cardOrNodes
          });
        }
      }

      return candidates;
    }

    static collectClassFallbackCandidates() {
      const candidates = [];
      const docsToSearch = [document];
      document.querySelectorAll("iframe").forEach((fr) => {
        try {
          if (fr.contentDocument) docsToSearch.push(fr.contentDocument);
        } catch (_) {}
      });

      let fallbackPart = "I";
      let globalIdx = 0;
      for (const doc of docsToSearch) {
        const cardEls = doc.querySelectorAll(
          ".question-item, .item-question, .box-cau-hoi, .card-question, [data-question-id], .quiz-item, .view-question, .que"
        );
        cardEls.forEach((card) => {
          if (this.isNavigationElement(card, "")) return;
          globalIdx++;
          const cardText = (card.innerText || card.textContent || "").trim();
          if (/phần\s*ii\b|trắc\s*nghiệm\s*đúng\s*sai/i.test(cardText)) fallbackPart = "II";
          else if (/phần\s*iii\b|trả\s*lời\s*ngắn/i.test(cardText)) fallbackPart = "III";

          const explicitQMatch = cardText.match(/(?:^|\n|\s)(?:câu|cau|bài|bai|question)\s*([0-9]{1,3})(?:[\s:.\-–\)]|$)/i);
          const actualQNum = explicitQMatch ? parseInt(explicitQMatch[1], 10) : globalIdx;
          const key = `${fallbackPart}_${actualQNum}`;
          candidates.push({
            id: `P${fallbackPart}_Q${actualQNum}`,
            key,
            part: fallbackPart,
            qNum: actualQNum,
            cardOrNodes: card
          });
        });
      }

      return candidates;
    }

    static findLiveNodesForQuestion(targetPart, targetQNum) {
      const part = targetPart || "I";
      const qNum = Number(targetQNum) || 1;
      const targetId = `P${part}_Q${qNum}`;

      const headingCandidates = this.collectHeadingBasedCandidates();
      for (const cand of headingCandidates) {
        if (cand.part === part && cand.qNum === qNum) {
          const nodes = Array.isArray(cand.cardOrNodes) ? cand.cardOrNodes : [cand.cardOrNodes];
          const txt = nodes.map((n) => (n.innerText || n.textContent || "").trim()).join(" ");
          if (txt.length > 10 || nodes.some((n) => n.querySelector?.("img, canvas, svg"))) {
            liveQuestionDomMap.set(targetId, cand.cardOrNodes);
            return cand.cardOrNodes;
          }
        }
      }

      const fallbackCandidates = this.collectClassFallbackCandidates();
      for (const cand of fallbackCandidates) {
        if (cand.part === part && cand.qNum === qNum) {
          liveQuestionDomMap.set(targetId, cand.cardOrNodes);
          return cand.cardOrNodes;
        }
      }

      return null;
    }

    static scanAllQuestions() {
      const questions = [];
      const processedKeys = new Set();
      liveQuestionDomMap.clear();

      const headingCandidates = this.collectHeadingBasedCandidates();
      for (const cand of headingCandidates) {
        if (processedKeys.has(cand.key)) continue;

        const parsedQ = this.parseQuestionCard(cand.cardOrNodes, cand.part, cand.qNum);
        if (!parsedQ) continue;

        const strippedBody = (parsedQ.questionText || "")
          .replace(/^(?:câu|cau|bài|bai|question)\s*[0-9]{1,3}[\s:.\-–\)]*/i, "")
          .trim();
        const hasRealContent =
          strippedBody.length > 4 ||
          parsedQ.options.length > 0 ||
          parsedQ.statements.length > 0 ||
          parsedQ.images.length > 0 ||
          (parsedQ.rawHtml && parsedQ.rawHtml.length > 40);

        if (hasRealContent) {
          processedKeys.add(cand.key);
          liveQuestionDomMap.set(parsedQ.id, cand.cardOrNodes);
          questions.push(parsedQ);
        }
      }

      // Fallback theo class container nếu trang không đánh dấu bằng chữ "Câu 1, Câu 2..."
      if (questions.length === 0) {
        const fallbackCandidates = this.collectClassFallbackCandidates();
        for (const cand of fallbackCandidates) {
          if (processedKeys.has(cand.key)) continue;
          const parsedQ = this.parseQuestionCard(cand.cardOrNodes, cand.part, cand.qNum);
          if (parsedQ && (parsedQ.questionText.length > 2 || parsedQ.images.length > 0)) {
            processedKeys.add(cand.key);
            liveQuestionDomMap.set(parsedQ.id, cand.cardOrNodes);
            questions.push(parsedQ);
          }
        }
      }

      return questions;
    }

    /**
     * Nhận diện chính xác Số câu (Câu mấy) và Phần thi từ vùng khoanh chụp màn hình (rect)
     */
    static detectQuestionFromRect(rect) {
      let detectedQuestion = null;
      let detectedPart = null;
      let matchedText = "";

      try {
        const qRegex = /(?:^|\n|\s)(?:câu|cau|bài|bai|question)\s*([0-9]{1,3})(?:[\s:.\-–\)]|$)/i;
        const partRegex = /(?:phần|phan|part)\s*(i{1,3}|[1-3])(?:\b|[\s:.\-–])/i;

        const allEls = Array.from(document.querySelectorAll("body *"));
        let bestDist = Infinity;

        for (const el of allEls) {
          if (el.closest("#gogi-host-root, #gogi-hud-root, #gogi-status-banner, #gogi-snipper-overlay, #gogi-esp-layer, [data-gogi-esp]")) continue;
          if (el.closest("nav, .pagination, .question-palette, .question-nav, .list-question-nav")) continue;
          if (el.children.length > 6) continue;

          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;

          const text = (el.innerText || el.textContent || "").trim();
          if (!text || text.length > 220) continue;

          if (r.top <= rect.y + rect.h) {
            const pm = text.match(partRegex);
            if (pm && text.length < 110) {
              const rp = pm[1].toUpperCase();
              if (rp === "1" || rp === "I") detectedPart = "I";
              else if (rp === "2" || rp === "II") detectedPart = "II";
              else if (rp === "3" || rp === "III") detectedPart = "III";
            }
          }

          const horizOverlap = r.right >= rect.x - 20 && r.left <= rect.x + rect.w + 20;
          const vertOverlap = r.bottom >= rect.y - 50 && r.top <= rect.y + rect.h + 10;
          if (horizOverlap && vertOverlap) {
            const qm = text.match(qRegex);
            if (qm) {
              const num = parseInt(qm[1], 10);
              if (num > 0 && num <= 200) {
                const dist = Math.abs(r.top - rect.y);
                if (dist < bestDist) {
                  bestDist = dist;
                  detectedQuestion = num;
                  matchedText = text;
                }
              }
            }
          }
        }

        if (!detectedQuestion) {
          const centerX = Math.min(window.innerWidth - 5, Math.max(5, rect.x + rect.w / 2));
          const centerY = Math.min(window.innerHeight - 5, Math.max(5, rect.y + Math.min(60, rect.h / 2)));
          const hitEls = document.elementsFromPoint(centerX, centerY);
          for (const hit of hitEls) {
            if (hit.closest("#gogi-host-root, #gogi-hud-root")) continue;
            const card = hit.closest(
              ".question-item, .item-question, .box-cau-hoi, .card-question, [data-question-id], .quiz-item, .view-question, .que, [class*='question']"
            );
            if (card) {
              const cardText = (card.innerText || card.textContent || "").trim();
              const qm = cardText.match(qRegex);
              if (qm) {
                const num = parseInt(qm[1], 10);
                if (num > 0 && num <= 200) {
                  detectedQuestion = num;
                  matchedText = cardText.slice(0, 600);
                  break;
                }
              }
            }
          }
        }
      } catch (_) {}

      return {
        detectedQuestion,
        detectedPart: detectedPart || "I",
        matchedText
      };
    }

    /**
     * Tìm khối thẻ câu hỏi hoặc chuỗi sibling phẳng giữa prevHeading và nextHeading
     */
    static findCardBetween(prevHeading, currentHeading, nextHeading, partRoots = []) {
      if (!currentHeading) return null;
      const doc = currentHeading.ownerDocument || document;
      let curr = currentHeading;
      let commonParent = null;

      while (curr && curr !== doc.body && curr !== doc.documentElement) {
        const parent = curr.parentElement;
        if (!parent || parent === doc.body || parent === doc.documentElement) {
          commonParent = parent;
          break;
        }

        // Dừng ngay nếu parent bao cả câu kế tiếp HOẶC câu liền trước (tránh câu cuối cùng leo lên body)
        if ((nextHeading && parent.contains(nextHeading)) || (prevHeading && parent.contains(prevHeading))) {
          commonParent = parent;
          break;
        }

        // Chỉ dừng sớm trên trang đơn 1 câu khi thấy đúng class thẻ đơn lẻ (không phải -title / -list / -container)
        if (!prevHeading && !nextHeading) {
          const cls = (parent.className || "").toString().toLowerCase();
          if (
            /\b(question-item|item-question|box-cau-hoi|card-question|quiz-item|view-question|que)\b/.test(cls) &&
            !/title|header|list|group|container|wrapper/.test(cls)
          ) {
            return parent;
          }
        }

        curr = parent;
      }

      if (!curr) return null;
      if (!commonParent) return curr;

      // Kiểm tra xem đây có phải layout phẳng nhiều anh em (Flat Sibling DOM) hay không
      let stopChild = null;
      if (nextHeading && commonParent.contains(nextHeading)) {
        stopChild = Array.from(commonParent.children).find((ch) => ch === nextHeading || ch.contains(nextHeading)) || null;
      }

      // Kiểm tra xem curr đã là một card hoàn chỉnh tách biệt hay chỉ là đoạn mở đầu câu (flat DOM)
      const currText = (curr.innerText || curr.textContent || "").trim();
      const currLooksSelfContained =
        Boolean(curr.querySelector("input, textarea, table, .option, .answer, .choice, [class*='option'], [class*='answer'], [class*='choice'], .ant-radio-wrapper")) ||
        (/\b[A-D]\s*[.\):]/.test(currText) && currText.length > 50);

      // Nếu không có nextSibling trước stopChild, hoặc curr đã là card hoàn chỉnh (trừ khi giữa curr và stopChild có option nằm rời)
      const betweenSibs = [];
      let sib = curr.nextElementSibling;
      let collectedCount = 0;

      while (sib && sib !== stopChild && collectedCount < 25) {
        if (
          sib.id === "gogi-host-root" ||
          sib.id === "gogi-hud-root" ||
          sib.id === "gogi-status-banner" ||
          sib.id === "gogi-esp-layer" ||
          sib.hasAttribute?.("data-gogi-esp")
        ) {
          sib = sib.nextElementSibling;
          continue;
        }
        const tag = sib.tagName;
        if (tag === "FOOTER" || tag === "NAV" || tag === "ASIDE") break;
        if (partRoots.some((pr) => pr === sib || sib.contains(pr))) break;

        const sibCls = (sib.className || "").toString().toLowerCase();
        if (/submit|nop-bai|pagination|footer|comment/.test(sibCls)) break;

        if (!/^(SCRIPT|STYLE|NOSCRIPT)$/.test(tag)) {
          betweenSibs.push(sib);
          collectedCount++;
        }
        sib = sib.nextElementSibling;
      }

      // Nếu curr đã tự chứa đủ câu hỏi + lựa chọn/input VÀ đây là câu cuối cùng (stopChild === null), không nuốt phần thừa bên dưới
      if (currLooksSelfContained && !stopChild) {
        return curr;
      }

      // Nếu có ít nhất 1 sibling hợp lệ nằm trước stopChild (như các dòng <p>A...</p>, <div class="options">...) và curr không phải card đứng cạnh banner cuối trang
      if (betweenSibs.length > 0 && (!currLooksSelfContained || stopChild)) {
        return [curr, ...betweenSibs];
      }

      return curr;
    }

    /**
     * Phục hồi chính xác công thức KaTeX, MathJax, <math>, <sup>, <sub>
     */
    static restoreMathInClone(rootClone) {
      if (!rootClone) return;

      // 1. KaTeX
      rootClone.querySelectorAll(".katex").forEach((katexEl) => {
        const annot = katexEl.querySelector("annotation[encoding*='tex'], annotation");
        let tex = "";
        if (annot && annot.textContent) {
          tex = annot.textContent.trim();
        } else {
          const htmlNode = katexEl.querySelector(".katex-html");
          if (htmlNode) {
            htmlNode.querySelectorAll("sup").forEach((s) => {
              s.textContent = `^{${(s.textContent || "").trim()}}`;
            });
            htmlNode.querySelectorAll("sub").forEach((s) => {
              s.textContent = `_{${(s.textContent || "").trim()}}`;
            });
            tex = (htmlNode.textContent || "").trim();
          } else {
            tex = (katexEl.textContent || "").trim();
          }
        }
        if (tex) {
          const replacement = rootClone.ownerDocument.createTextNode(` $${tex}$ `);
          katexEl.parentNode?.replaceChild(replacement, katexEl);
        }
      });

      // 2. Xóa assistive MathML trùng lặp của MathJax
      rootClone.querySelectorAll(".MJX_Assistive_MathML, mjx-assistive-mml").forEach((assistEl) => {
        const parentMjx = assistEl.closest(".MathJax, mjx-container");
        if (parentMjx && parentMjx.querySelector("annotation, [data-latex]")) {
          assistEl.remove();
        }
      });

      // 3. MathJax & <script type="math/...">
      rootClone.querySelectorAll("mjx-container, .MathJax, script[type*='math']").forEach((mjxEl) => {
        if (!mjxEl.parentNode) return;
        const annot = mjxEl.querySelector("annotation[encoding*='tex'], annotation");
        const latexAttr = mjxEl.getAttribute("data-latex") || mjxEl.getAttribute("alttext");
        let tex = "";
        if (annot && annot.textContent) {
          tex = annot.textContent.trim();
        } else if (latexAttr) {
          tex = latexAttr.trim();
        } else {
          tex = (mjxEl.textContent || "").trim();
        }
        if (tex) {
          const replacement = rootClone.ownerDocument.createTextNode(` $${tex}$ `);
          mjxEl.parentNode.replaceChild(replacement, mjxEl);
        }
      });

      // 4. <math> nguyên bản có annotation
      rootClone.querySelectorAll("math").forEach((mathEl) => {
        if (!mathEl.parentNode) return;
        const annot = mathEl.querySelector("annotation[encoding*='tex'], annotation");
        if (annot && annot.textContent) {
          const replacement = rootClone.ownerDocument.createTextNode(` $${annot.textContent.trim()}$ `);
          mathEl.parentNode.replaceChild(replacement, mathEl);
        }
      });

      // 5. Thẻ <img> công thức có LaTeX
      rootClone.querySelectorAll("img").forEach((img) => {
        const latex = img.getAttribute("data-latex") || img.getAttribute("alt") || "";
        if (latex && !img.hasAttribute("data-img") && (/[\$\\=_\^\{\}]/.test(latex) || /frac|sqrt|int|sum|alpha|beta|pi/i.test(latex))) {
          const replacement = rootClone.ownerDocument.createTextNode(` $${latex.trim()}$ `);
          img.parentNode?.replaceChild(replacement, img);
        }
      });
    }

    static captureLiveMediaElement(media) {
      if (!media) return null;
      if (media.tagName === "CANVAS") {
        try {
          return media.toDataURL("image/jpeg", 0.9);
        } catch (_) {
          return null;
        }
      }
      if (media.tagName === "IMG" && media.src) {
        if (media.src.startsWith("data:image/")) return media.src;
        if (media.complete && media.naturalWidth > 0) {
          try {
            const maxDim = 1200;
            let targetW = media.naturalWidth;
            let targetH = media.naturalHeight;
            if (targetW > maxDim || targetH > maxDim) {
              const scale = maxDim / Math.max(targetW, targetH);
              targetW = Math.round(targetW * scale);
              targetH = Math.round(targetH * scale);
            }
            const canvas = document.createElement("canvas");
            canvas.width = targetW;
            canvas.height = targetH;
            const ctx = canvas.getContext("2d");
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, targetW, targetH);
            ctx.drawImage(media, 0, 0, targetW, targetH);
            return canvas.toDataURL("image/jpeg", 0.9);
          } catch (_) {
            return media.src;
          }
        }
        return media.src;
      }
      if (media.tagName === "SVG" || media.tagName === "svg") {
        try {
          const rect = media.getBoundingClientRect();
          const w = Math.max(rect.width || 0, parseFloat(media.getAttribute("width")) || 300);
          const h = Math.max(rect.height || 0, parseFloat(media.getAttribute("height")) || 200);
          const cloneSvg = media.cloneNode(true);
          if (!cloneSvg.getAttribute("xmlns")) cloneSvg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
          cloneSvg.setAttribute("width", String(Math.round(w)));
          cloneSvg.setAttribute("height", String(Math.round(h)));
          const serialized = new XMLSerializer().serializeToString(cloneSvg);
          return { __pendingSvg: true, svgString: serialized, width: Math.round(w), height: Math.round(h) };
        } catch (_) {
          return null;
        }
      }
      return null;
    }

    /**
     * Chuyển đổi SVG inline lớn (đồ thị/hình học) sang JPEG Base64 bất đồng bộ trước khi gửi AI
     */
    static async resolvePendingSvgImages(questions) {
      if (!Array.isArray(questions)) return;
      for (const q of questions) {
        if (!Array.isArray(q.images) || q.images.length === 0) continue;
        for (let i = 0; i < q.images.length; i++) {
          const item = q.images[i];
          if (item && typeof item === "object" && item.__pendingSvg && item.svgString) {
            q.images[i] = await new Promise((resolve) => {
              let settled = false;
              const timer = setTimeout(() => {
                if (!settled) {
                  settled = true;
                  resolve(null);
                }
              }, 450);
              try {
                const blob = new Blob([item.svgString], { type: "image/svg+xml;charset=utf-8" });
                const url = URL.createObjectURL(blob);
                const img = new Image();
                img.onload = () => {
                  if (settled) return;
                  settled = true;
                  clearTimeout(timer);
                  try {
                    const canvas = document.createElement("canvas");
                    canvas.width = Math.min(1200, Math.max(100, item.width));
                    canvas.height = Math.min(1200, Math.max(100, item.height));
                    const ctx = canvas.getContext("2d");
                    ctx.fillStyle = "#ffffff";
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                    resolve(canvas.toDataURL("image/jpeg", 0.9));
                  } catch (_) {
                    resolve(null);
                  } finally {
                    URL.revokeObjectURL(url);
                  }
                };
                img.onerror = () => {
                  if (settled) return;
                  settled = true;
                  clearTimeout(timer);
                  URL.revokeObjectURL(url);
                  resolve(null);
                };
                img.src = url;
              } catch (_) {
                if (!settled) {
                  settled = true;
                  clearTimeout(timer);
                  resolve(null);
                }
              }
            });
          }
        }
        q.images = q.images.filter(Boolean);
      }
    }

    /**
     * Bóc tách "Code hiển thị F12" sạch gọn cho 1 câu hỏi:
     * giữ nguyên cấu trúc bảng/đoạn/nhãn/mũ-chỉ số/công thức & neo vị trí ảnh <img data-img="k">
     */
    static extractCleanF12Html(cardOrNodes) {
      const nodes = Array.isArray(cardOrNodes) ? cardOrNodes : [cardOrNodes];
      const doc = (nodes[0] && nodes[0].ownerDocument) || document;
      const win = doc.defaultView || window;
      const cloneRoot = doc.createElement("div");

      const images = [];
      const seenImages = new Set();

      // Pass 1: Song song Live DOM & Clone để lọc phần tử ẩn, trạng thái input, và neo vị trí hình ảnh
      const annotatePair = (liveEl, cloneEl) => {
        if (!liveEl || !cloneEl || liveEl.nodeType !== 1) return;
        const tag = liveEl.tagName;

        // Giữ nguyên <script type="math/..."> để restoreMathInClone đọc, còn lại loại bỏ
        if (tag === "SCRIPT") {
          const sType = (liveEl.getAttribute("type") || "").toLowerCase();
          if (!sType.includes("math")) cloneEl.setAttribute("__gogi_drop", "1");
          return;
        }
        if (tag === "STYLE" || tag === "NOSCRIPT" || tag === "TEMPLATE" || tag === "LINK" || tag === "META") {
          cloneEl.setAttribute("__gogi_drop", "1");
          return;
        }
        if (
          liveEl.id === "gogi-host-root" ||
          liveEl.id === "gogi-hud-root" ||
          liveEl.id === "gogi-status-banner" ||
          liveEl.id === "gogi-snipper-overlay" ||
          liveEl.id === "gogi-esp-layer" ||
          liveEl.hasAttribute?.("data-gogi-esp")
        ) {
          cloneEl.setAttribute("__gogi_drop", "1");
          return;
        }

        // Bỏ phần tử ẩn (nhưng bảo toàn cây công thức toán như .katex-mathml / <math>)
        const inMathTree =
          liveEl.closest &&
          liveEl.closest(".katex, .katex-mathml, .MathJax, mjx-container, math");
        if (!inMathTree) {
          try {
            const st = win.getComputedStyle ? win.getComputedStyle(liveEl) : null;
            if (st && (st.display === "none" || st.visibility === "hidden")) {
              cloneEl.setAttribute("__gogi_drop", "1");
              return;
            }
          } catch (_) {}
        }

        // Đồng bộ trạng thái form thực tế
        if (tag === "INPUT") {
          if (liveEl.checked) cloneEl.setAttribute("checked", "");
          if (liveEl.value && liveEl.type !== "radio" && liveEl.type !== "checkbox") {
            cloneEl.setAttribute("value", liveEl.value);
          }
        } else if (tag === "TEXTAREA" && liveEl.value) {
          cloneEl.textContent = liveEl.value;
        }

        // Nhận diện ảnh / canvas / SVG đồ thị thật (không lấy icon trang trí nhỏ)
        const isMathChild = Boolean(liveEl.closest && liveEl.closest(".katex, .MathJax, mjx-container"));
        if (!isMathChild && (tag === "IMG" || tag === "CANVAS" || tag === "SVG" || tag === "svg")) {
          const rect = typeof liveEl.getBoundingClientRect === "function" ? liveEl.getBoundingClientRect() : { width: 0, height: 0 };
          const w = liveEl.offsetWidth || liveEl.naturalWidth || rect.width || liveEl.width?.baseVal?.value || 0;
          const h = liveEl.offsetHeight || liveEl.naturalHeight || rect.height || liveEl.height?.baseVal?.value || 0;

          if (tag === "IMG") {
            const latexAlt = liveEl.getAttribute("data-latex") || liveEl.getAttribute("alt") || "";
            if (latexAlt && /\\frac|\\sqrt|\\int|\\sum|\\alpha|\\beta|\\pi/.test(latexAlt)) {
              return; // để restoreMathInClone biến thành $LaTeX$
            }
            const isFormulaImg = /latex|math|equation|codecogs|mimetex/i.test(`${liveEl.className || ""} ${liveEl.src || ""}`);
            if (!isFormulaImg && (w < 36 || h < 24)) {
              cloneEl.setAttribute("__gogi_drop", "1");
              return;
            }
          } else if (tag === "CANVAS") {
            if (w < 36 || h < 24) {
              cloneEl.setAttribute("__gogi_drop", "1");
              return;
            }
          } else {
            // SVG: chỉ lấy SVG lớn (hình học, đồ thị), còn SVG icon nhỏ trong nút/radio thì bỏ
            const inControl = Boolean(liveEl.closest && liveEl.closest("button, .ant-btn, .icon, [class*='icon']"));
            if (inControl || w < 48 || h < 48) {
              cloneEl.setAttribute("__gogi_drop", "1");
              return;
            }
          }

          const captured = this.captureLiveMediaElement(liveEl);
          if (captured && images.length < 5) {
            const sigKey = typeof captured === "string" ? captured : captured.svgString;
            let idx = images.findIndex((x) => (typeof x === "string" ? x : x.svgString) === sigKey);
            if (idx === -1 && !seenImages.has(sigKey)) {
              seenImages.add(sigKey);
              images.push(captured);
              idx = images.length - 1;
            } else if (idx === -1) {
              idx = images.length - 1;
            }
            if (idx >= 0) {
              cloneEl.setAttribute("__gogi_img_idx", String(idx + 1));
              return;
            }
          }
        }

        const liveChildren = liveEl.children || [];
        const cloneChildren = cloneEl.children || [];
        const count = Math.min(liveChildren.length, cloneChildren.length);
        for (let i = 0; i < count; i++) {
          annotatePair(liveChildren[i], cloneChildren[i]);
        }
      };

      for (const n of nodes) {
        if (!n || n.nodeType !== 1) continue;
        const cl = n.cloneNode(true);
        annotatePair(n, cl);
        cloneRoot.appendChild(cl);
      }

      // Pass 2: Dọn sạch cloneRoot thành mã F12 gọn nhẹ, giàu ngữ nghĩa
      cloneRoot.querySelectorAll("[__gogi_drop='1']").forEach((el) => el.remove());

      // Phục hồi công thức toán
      this.restoreMathInClone(cloneRoot);

      // Thay các node media đã trích xuất thành <img data-img="k" ...>
      cloneRoot.querySelectorAll("[__gogi_img_idx]").forEach((mediaEl) => {
        const idx = mediaEl.getAttribute("__gogi_img_idx");
        const replacement = doc.createElement("img");
        replacement.setAttribute("data-img", idx);
        const altText = mediaEl.getAttribute("alt");
        if (altText) replacement.setAttribute("alt", altText.trim().slice(0, 120));
        mediaEl.parentNode?.replaceChild(replacement, mediaEl);
      });

      // Xóa nhiễu giao diện
      cloneRoot.querySelectorAll("button, .btn, .choose-one, .guidance, [class*='report']").forEach((el) => {
        const t = (el.textContent || "").trim();
        if (/^(?:chọn một đáp án đúng|báo cáo(?:\s*câu hỏi|\s*sai sót)?|xem hướng dẫn|lưu nháp|hướng dẫn)$/i.test(t) || el.tagName === "BUTTON" && /báo cáo/i.test(t)) {
          el.remove();
        }
      });

      // Xóa comment nodes
      try {
        const commentWalker = doc.createTreeWalker(cloneRoot, (doc.defaultView?.NodeFilter || NodeFilter).SHOW_COMMENT);
        const comments = [];
        let cNode;
        while ((cNode = commentWalker.nextNode())) comments.push(cNode);
        comments.forEach((c) => c.parentNode?.removeChild(c));
      } catch (_) {}

      // Loại bỏ mọi thuộc tính trang trí thừa, chỉ giữ thuộc tính ngữ nghĩa quan trọng
      const KEEP_ATTRS = new Set(["data-img", "type", "name", "value", "checked", "colspan", "rowspan", "placeholder", "alt"]);
      cloneRoot.querySelectorAll("*").forEach((el) => {
        if (el.tagName === "SCRIPT") {
          el.remove();
          return;
        }
        const attrs = Array.from(el.attributes || []);
        for (const a of attrs) {
          if (!KEEP_ATTRS.has(a.name.toLowerCase())) {
            el.removeAttribute(a.name);
          }
        }
      });

      // Rút gọn bớt thẻ div/span lồng đơn không thuộc tính và xóa thẻ rỗng
      const VOID_OR_KEEP = new Set(["IMG", "INPUT", "TEXTAREA", "SELECT", "BR", "HR", "TD", "TH", "OPTION"]);
      for (let pass = 0; pass < 3; pass++) {
        cloneRoot.querySelectorAll("div, span").forEach((el) => {
          if (!el.parentNode) return;
          if (el.attributes.length === 0) {
            const hasContent = (el.textContent || "").trim().length > 0 || el.querySelector("img, input, textarea, select, br, table");
            if (!hasContent) {
              el.remove();
              return;
            }
            if (el.children.length === 1 && el.childNodes.length === 1 && el.children[0].tagName === el.tagName) {
              el.replaceWith(el.children[0]);
            }
          }
        });
        cloneRoot.querySelectorAll("p, b, strong, i, em, u, li, label").forEach((el) => {
          if (!el.parentNode || VOID_OR_KEEP.has(el.tagName)) return;
          if ((el.textContent || "").trim().length === 0 && !el.querySelector("img, input, textarea, select, br")) {
            el.remove();
          }
        });
      }

      const rawHtml = cloneRoot.innerHTML
        .replace(/>\s+</g, ">\n<")
        .replace(/[ \t]{2,}/g, " ")
        .trim()
        .slice(0, 12000);

      return {
        rawHtml,
        cleanDomRoot: cloneRoot,
        images
      };
    }

    static getMathAwareText(node) {
      if (!node) return "";
      const c = node.cloneNode(true);
      const doc = c.ownerDocument || document;
      c.querySelectorAll("sup").forEach((s) => {
        const t = (s.textContent || "").trim();
        if (t) s.replaceWith(doc.createTextNode(`^{${t}}`));
      });
      c.querySelectorAll("sub").forEach((s) => {
        const t = (s.textContent || "").trim();
        if (t) s.replaceWith(doc.createTextNode(`_{${t}}`));
      });
      return (c.textContent || "").replace(/\s+/g, " ").trim();
    }

    /**
     * Bóc tách chi tiết 1 câu hỏi gồm Code F12 sạch, text dự phòng, options/statements và ảnh
     */
    static parseQuestionCard(cardOrNodes, part, qNum) {
      if (!cardOrNodes) return null;

      const { rawHtml, cleanDomRoot, images } = this.extractCleanF12Html(cardOrNodes);
      const clone = cleanDomRoot;

      // Trích xuất phương án A/B/C/D hoặc mệnh đề a/b/c/d làm metadata hỗ trợ hiển thị snippet & phân loại
      const options = [];
      const statements = [];
      const matchedOptionNodes = [];

      const nodes = Array.isArray(cardOrNodes) ? cardOrNodes : [cardOrNodes];
      const liveContainer = nodes[0];

      // Tìm các phần tử lá ngắn có dạng phương án hoặc các dòng có dạng A. / A) / A <content>
      const candidateOptionEls = Array.from(clone.querySelectorAll("div, p, li, label, tr"));
      for (const el of candidateOptionEls) {
        if (candidateOptionEls.some((other) => other !== el && el.contains(other) && (other.textContent || "").trim().length > 0 && /^(?:[A-Da-d])\s*(?:[.\):\-]|\r?\n)/.test((other.textContent || "").trim()))) {
          continue;
        }
        const text = this.getMathAwareText(el);
        if (!text || text.length > 500) continue;

        const mWithSep = text.match(/^([A-Da-d])\s*([.\):\-])\s*(.+)$/);
        if (mWithSep) {
          const rawLetter = mWithSep[1];
          const sep = mWithSep[2];
          const contentText = mWithSep[3].trim();

          if (part === "II" || (rawLetter === rawLetter.toLowerCase() && sep === ")")) {
            const stLabel = rawLetter.toLowerCase();
            if (!statements.some((s) => s.label === stLabel)) {
              statements.push({ label: stLabel, text: contentText });
              matchedOptionNodes.push(el);
            }
          } else {
            const optLabel = rawLetter.toUpperCase();
            if (!options.some((o) => o.label === optLabel)) {
              options.push({ label: optLabel, text: contentText });
              matchedOptionNodes.push(el);
            }
          }
        }
      }

      // Hỗ trợ nút đáp án không có dấu chấm của Azota ("A\n2pi/3" hoặc "A 2pi/3" nằm thành 1 cụm 2-4 nút liên tiếp)
      if (options.length === 0 && statements.length === 0 && part !== "II") {
        const siblingsGroups = Array.from(clone.querySelectorAll("div, ul, section"));
        for (const grp of siblingsGroups) {
          const kids = Array.from(grp.children).filter((c) => (c.textContent || "").trim().length > 0);
          if (kids.length >= 2 && kids.length <= 4) {
            const parsedKids = kids
              .map((k) => {
                const firstChild = k.children?.[0];
                const firstChildTxt = firstChild ? (firstChild.textContent || "").trim() : "";
                if (/^[A-D]$/.test(firstChildTxt)) {
                  const kClone = k.cloneNode(true);
                  if (kClone.children?.[0]) kClone.children[0].remove();
                  const restTxt = this.getMathAwareText(kClone);
                  if (restTxt) return { el: k, label: firstChildTxt.toUpperCase(), text: restTxt };
                }
                const kt = this.getMathAwareText(k);
                const km = kt.match(/^([A-D])(?:\s*[.\):\-]?\s+)(.+)$/);
                return km ? { el: k, label: km[1].toUpperCase(), text: km[2].trim() } : null;
              })
              .filter(Boolean);
            const hasAandB = parsedKids.some((x) => x.label === "A") && parsedKids.some((x) => x.label === "B");
            if (parsedKids.length >= 2 && hasAandB) {
              parsedKids.forEach((pk) => {
                if (!options.some((o) => o.label === pk.label)) {
                  options.push({ label: pk.label, text: pk.text });
                  matchedOptionNodes.push(pk.el);
                }
              });
              break;
            }
          }
        }
      }

      // Lấy văn bản dự phòng
      const bodyClone = clone.cloneNode(true);
      matchedOptionNodes.forEach((origNode) => {
        // Chỉ cần lấy full text nếu bodyClone giữ nguyên, tránh xóa nhầm
      });
      void bodyClone;
      let rawBodyText = (clone.textContent || "")
        .replace(/chọn một đáp án đúng|báo cáo câu hỏi|xem hướng dẫn/gi, "")
        .replace(/\n{3,}/g, "\n\n")
        .trim();

      // Dò thêm theo dòng nếu options/statements vẫn rỗng
      if (options.length === 0 && statements.length === 0) {
        const lines = rawBodyText
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter((l) => l.length > 0);

        for (const line of lines) {
          const multiOnLine = [
            ...line.matchAll(/(?:^|\s{2,}|\t)([A-D])\s*[.\):]\s*(.+?)(?=(?:\s{2,}|\t)[A-D]\s*[.\):]|$)/g)
          ];
          if (multiOnLine.length >= 2) {
            for (const mm of multiOnLine) {
              const lbl = mm[1].toUpperCase();
              const txt = mm[2].trim();
              if (!options.some((o) => o.label === lbl)) {
                options.push({ label: lbl, text: txt });
              }
            }
            continue;
          }

          const singleMatch = line.match(/^([A-Da-d])\s*([.\):])\s*(.+)$/);
          if (singleMatch) {
            const letter = singleMatch[1];
            const sep = singleMatch[2];
            const content = singleMatch[3].trim();

            if (part === "II" || (letter === letter.toLowerCase() && sep === ")")) {
              const stKey = letter.toLowerCase();
              if (!statements.some((s) => s.label === stKey)) {
                statements.push({ label: stKey, text: content });
              }
            } else {
              const optKey = letter.toUpperCase();
              if (!options.some((o) => o.label === optKey)) {
                options.push({ label: optKey, text: content });
              }
            }
          }
        }
      }

      // Phân loại dạng thức câu hỏi
      let type = "multiple_choice";
      const lowerFull = rawBodyText.toLowerCase();
      const hasInputBox = Boolean(clone.querySelector("input[type='text'], input[type='number'], textarea"));
      const hasLiveInputBox = Boolean(liveContainer?.querySelector?.("input[type='text'], input[type='number'], textarea"));

      if (part === "II" || statements.length >= 2) {
        type = "true_false";
      } else if (part === "III") {
        type = "short_answer";
      } else if (statements.length === 0 && options.length === 0 && (hasInputBox || hasLiveInputBox)) {
        type = "short_answer";
      } else if (
        lowerFull.includes("đúng") &&
        lowerFull.includes("sai") &&
        /\ba\s*[\.\)]/.test(lowerFull) &&
        /\bb\s*[\.\)]/.test(lowerFull)
      ) {
        type = "true_false";
      } else if (options.length === 0 && statements.length === 0 && !hasInputBox && (lowerFull.includes("chứng minh") || lowerFull.includes("tự luận"))) {
        type = "essay";
      }

      if (type === "true_false" && statements.length === 0 && options.length > 0) {
        options.forEach((opt) => {
          statements.push({
            label: opt.label.toLowerCase(),
            text: opt.text
          });
        });
        options.length = 0;
      }

      return {
        id: `P${part}_Q${qNum}`,
        part: part,
        question: qNum,
        type: type,
        rawHtml: rawHtml,
        questionText: rawBodyText.slice(0, 4000),
        options: options.slice(0, 6),
        statements: statements.slice(0, 6),
        images: images
      };
    }
  }

  // ============================================================================
  // 3. CÔNG CỤ CHỤP VÙNG CÂU HỎI BẤT KỲ TRÊN MÀN HÌNH (ALT + C / AREA SNIPPER)
  // ============================================================================
  let snipperOverlay = null;

  function cancelAreaSnipper() {
    if (snipperOverlay) {
      snipperOverlay.remove();
      snipperOverlay = null;
    }
  }

  function startAreaSnipper() {
    cancelAreaSnipper();
    hideHud();

    snipperOverlay = document.createElement("div");
    snipperOverlay.id = "gogi-snipper-overlay";
    snipperOverlay.style.cssText = `
      position: fixed;
      inset: 0;
      z-index: 2147483646;
      background: rgba(15, 23, 42, 0.35);
      cursor: crosshair;
      user-select: none;
      pointer-events: auto;
    `;

    const selectionBox = document.createElement("div");
    selectionBox.style.cssText = `
      position: fixed;
      border: 2px dashed #38bdf8;
      background: rgba(56, 189, 248, 0.12);
      border-radius: 6px;
      display: none;
      pointer-events: none;
    `;
    snipperOverlay.appendChild(selectionBox);

    showStatusBanner("Kéo chuột khoanh vùng câu hỏi cần giải (Bấm Esc để hủy)", "info", 15000);

    let startX = 0;
    let startY = 0;
    let isDragging = false;

    snipperOverlay.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      selectionBox.style.left = `${startX}px`;
      selectionBox.style.top = `${startY}px`;
      selectionBox.style.width = "0px";
      selectionBox.style.height = "0px";
      selectionBox.style.display = "block";
    });

    snipperOverlay.addEventListener("mousemove", (e) => {
      if (!isDragging) return;
      const x = Math.min(startX, e.clientX);
      const y = Math.min(startY, e.clientY);
      const w = Math.abs(e.clientX - startX);
      const h = Math.abs(e.clientY - startY);
      selectionBox.style.left = `${x}px`;
      selectionBox.style.top = `${y}px`;
      selectionBox.style.width = `${w}px`;
      selectionBox.style.height = `${h}px`;
    });

    snipperOverlay.addEventListener("mouseup", (e) => {
      if (!isDragging) return;
      isDragging = false;

      const rect = {
        x: Math.min(startX, e.clientX),
        y: Math.min(startY, e.clientY),
        w: Math.abs(e.clientX - startX),
        h: Math.abs(e.clientY - startY)
      };

      cancelAreaSnipper();

      if (rect.w < 30 || rect.h < 20) {
        showStatusBanner("Vùng chọn quá nhỏ, đã hủy chụp.", "warning", 3000);
        showHud();
        return;
      }

      // Chờ 80ms để lớp phủ biến mất hoàn toàn trước khi chụp màn hình
      setTimeout(() => {
        captureAndSolveSnippedArea(rect);
      }, 80);
    });

      const container = ensureHostMounted();
      (container || document.documentElement).appendChild(snipperOverlay);
  }

  function captureAndSolveSnippedArea(rect) {
    showStatusBanner("Đang xử lý câu hỏi...", "loading", 60000);

    chrome.runtime.sendMessage({ action: "CAPTURE_VISIBLE_TAB" }, (res) => {
      if (chrome.runtime.lastError || !res || !res.success || !res.dataUrl) {
        showStatusBanner(`Không thể chụp màn hình: ${res?.error || "Lỗi quyền truy cập"}`, "error", 5000);
        showHud();
        return;
      }

      const img = new Image();
      img.onload = () => {
        const dpr = window.devicePixelRatio || 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(rect.w * dpr);
        canvas.height = Math.round(rect.h * dpr);
        const ctx = canvas.getContext("2d");

        ctx.drawImage(
          img,
          Math.round(rect.x * dpr),
          Math.round(rect.y * dpr),
          Math.round(rect.w * dpr),
          Math.round(rect.h * dpr),
          0,
          0,
          canvas.width,
          canvas.height
        );

        const croppedDataUrl = canvas.toDataURL("image/jpeg", 0.95);
        const domInfo = PageScanner.detectQuestionFromRect(rect);
        const initialPart = domInfo.detectedPart || "I";
        const initialQNum = domInfo.detectedQuestion || 1;
        const snipId = domInfo.detectedQuestion
          ? `P${initialPart}_Q${initialQNum}`
          : `SNIP_${Date.now().toString().slice(-4)}`;

        const snipQ = {
          id: snipId,
          isSnip: true,
          detectedQuestion: domInfo.detectedQuestion,
          detectedPart: domInfo.detectedPart,
          part: initialPart,
          question: initialQNum,
          type: "multiple_choice",
          questionText: domInfo.matchedText
            ? `${domInfo.matchedText}\n(Kết hợp đọc toàn bộ công thức, hình vẽ và các phương án trong ảnh chụp đính kèm)`
            : "Đọc kỹ toàn bộ đề bài, số thứ tự câu hỏi (Câu mấy), công thức, hình vẽ và các phương án có trong ảnh chụp này. Giải chi tiết từng bước và đưa ra đáp án chính xác nhất.",
          options: [],
          statements: [],
          images: [croppedDataUrl]
        };

        const ts = new Date().toLocaleTimeString("vi-VN", { hour12: false });
        const pendingItem = {
          id: snipId,
          part: initialPart,
          question: initialQNum,
          type: "multiple_choice",
          answer: "Đang xử lý...",
          subAnswers: null,
          snippet: domInfo.detectedQuestion ? `Đang xử lý Câu ${initialQNum}` : "Đang nhận diện số câu...",
          summary: "Đang xử lý câu hỏi...",
          confidence: "pending",
          logs: [
            `[${ts}] Chụp vùng màn hình (${domInfo.detectedQuestion ? `Nhận diện: [Phần ${initialPart}] Câu ${initialQNum}` : "Đang đọc số câu từ ảnh"}).`
          ]
        };

        upsertQuestionAndResult(snipQ, pendingItem);

        showHud();
        renderHudItems();

        chrome.runtime.sendMessage(
          { action: "SOLVE_SINGLE_QUESTION", question: snipQ, forceRefresh: true },
          (solveRes) => {
            if (solveRes && solveRes.success && solveRes.result) {
              const resObj = solveRes.result;
              const finalPart = resObj.part || initialPart;
              const finalQNum = Number(resObj.question) || initialQNum;
              const canonicalId = `P${finalPart}_Q${finalQNum}`;
              const normalizedResult = {
                ...resObj,
                id: canonicalId,
                part: finalPart,
                question: finalQNum
              };
              const normalizedQ = {
                ...snipQ,
                id: canonicalId,
                part: finalPart,
                question: finalQNum
              };

              upsertQuestionAndResult(normalizedQ, normalizedResult, snipId);
              renderHudItems();
              EspLocator.sync(solvedResults);
              showStatusBanner(`Đã giải xong [Phần ${finalPart}] Câu ${finalQNum}!`, "success", 4000);
            } else {
              showStatusBanner(`Lỗi giải câu hỏi: ${solveRes?.error || "Không xác định"}`, "error", 5000);
            }
          }
        );
      };
      img.src = res.dataUrl;
    });
  }

  function sortQuestionsAndResults() {
    const pOrder = { I: 1, II: 2, III: 3, IV: 4 };
    const cmp = (a, b) => {
      const pa = pOrder[a.part] || 1;
      const pb = pOrder[b.part] || 1;
      if (pa !== pb) return pa - pb;
      return (Number(a.question) || 1) - (Number(b.question) || 1);
    };
    scannedQuestions.sort(cmp);
    solvedResults.sort(cmp);
  }

  function upsertQuestionAndResult(qObj, resultObj, tempIdToRemove = null) {
    if (tempIdToRemove && (!resultObj || tempIdToRemove !== resultObj.id)) {
      scannedQuestions = scannedQuestions.filter((q) => q.id !== tempIdToRemove);
      solvedResults = solvedResults.filter((r) => r.id !== tempIdToRemove);
    }

    if (qObj) {
      const qIdx = scannedQuestions.findIndex(
        (q) => q.id === qObj.id || (!String(qObj.id).startsWith("SNIP_") && q.part === qObj.part && Number(q.question) === Number(qObj.question))
      );
      if (qIdx !== -1) {
        scannedQuestions[qIdx] = qObj;
      } else {
        scannedQuestions.push(qObj);
      }
    }

    if (resultObj) {
      const rIdx = solvedResults.findIndex(
        (r) =>
          r.id === resultObj.id ||
          (!String(resultObj.id).startsWith("SNIP_") &&
            r.part === resultObj.part &&
            Number(r.question) === Number(resultObj.question))
      );
      if (rIdx !== -1) {
        const prevLogs = Array.isArray(solvedResults[rIdx].logs) ? solvedResults[rIdx].logs : [];
        const nextLogs =
          Array.isArray(resultObj.logs) && resultObj.logs.length > 0 ? resultObj.logs : prevLogs;
        solvedResults[rIdx] = { ...resultObj, logs: nextLogs };
      } else {
        solvedResults.push(resultObj);
      }
    }

    sortQuestionsAndResults();
  }

  // ============================================================================
  // 4. QUY TRÌNH THỰC THI CHÍNH: ĐỌC CODE F12 & TRA TUẦN TỰ TỨC THÌ TỪNG CÂU
  // ============================================================================
  async function startFullScanAndSolve(forceRefresh = false) {
    if (isProcessing) {
      showStatusBanner("GOGi bot đang tra cả bài, vui lòng chờ giây lát...", "loading");
      return;
    }

    isProcessing = true;

    try {
      showStatusBanner("Đang đọc code F12, công thức và hình ảnh toàn bài...", "loading", 45000);

      const questions = PageScanner.scanAllQuestions();

      if (!questions || questions.length === 0) {
        showStatusBanner(
          "Không phát hiện cấu trúc câu hỏi tự động. Hãy bấm Alt + C để khoanh vùng câu hỏi trên màn hình!",
          "warning",
          6000
        );
        isProcessing = false;
        return;
      }

      await PageScanner.resolvePendingSvgImages(questions);

      const p1 = questions.filter((q) => q.part === "I").length;
      const p2 = questions.filter((q) => q.part === "II").length;
      const p3 = questions.filter((q) => q.part === "III").length;
      const pCounts = [];
      if (p1 > 0) pCounts.push(`${p1} Trắc nghiệm`);
      if (p2 > 0) pCounts.push(`${p2} Đúng/Sai`);
      if (p3 > 0) pCounts.push(`${p3} TRLN`);

      showStatusBanner(`Bắt đầu tra ${questions.length} câu (${pCounts.join(" • ")})...`, "loading", 90000);

      initHudWithScannedQuestions(questions, forceRefresh);
      updateHudProgress(0, questions.length);
      showHud();
      stopRequested = false;

      const stopBtn = queryHud("#gogi-toolbar-stop-btn");
      if (stopBtn) stopBtn.style.display = "inline-flex";

      let solvedCount = 0;
      for (let i = 0; i < questions.length; i++) {
        if (stopRequested) {
          for (let j = i; j < solvedResults.length; j++) {
            if (solvedResults[j].confidence === "pending") {
              solvedResults[j].answer = "Đã dừng";
              solvedResults[j].summary = "Đã dừng theo yêu cầu. Bấm \"Giải lại\" nếu muốn tra tiếp câu này.";
              solvedResults[j].confidence = "needs_review";
            }
          }
          renderHudItems();
          showStatusBanner(`Đã dừng sau ${solvedCount}/${questions.length} câu.`, "warning", 4000);
          break;
        }

        const q = questions[i];
        updateQuestionStatusInHud(q.id, "Đang tra bài...");
        showStatusBanner(`Đang tra câu ${i + 1}/${questions.length} ([Phần ${q.part}] Câu ${q.question})...`, "loading", 45000);

        try {
          const res = await sendMessageAsync({
            action: "SOLVE_SINGLE_QUESTION",
            question: q,
            forceRefresh
          });

          if (res && res.success && res.result) {
            const finalPart = res.result.part || q.part || "I";
            const finalQNum = Number(res.result.question) || Number(q.question) || 1;
            const canonicalId = `P${finalPart}_Q${finalQNum}`;
            upsertQuestionAndResult(
              { ...q, id: canonicalId, part: finalPart, question: finalQNum },
              { ...res.result, id: canonicalId, part: finalPart, question: finalQNum },
              q.id
            );
            EspLocator.sync(solvedResults);
            solvedCount++;
          } else {
            const errMsg = res?.error || "Không nhận được phản hồi từ hệ thống.";
            const idx = solvedResults.findIndex((r) => r.id === q.id);
            if (idx !== -1) {
              solvedResults[idx] = {
                ...solvedResults[idx],
                answer: "Lỗi kết nối",
                summary: `Lỗi xử lý câu hỏi này: ${errMsg}. Bạn có thể bấm nút "Giải lại" trên bảng HUD.`,
                confidence: "needs_review"
              };
            }
            if (/API Key không hợp lệ|Chưa cấu hình.*API Key/i.test(errMsg)) {
              renderHudItems();
              showStatusBanner(errMsg, "error", 6000);
              break;
            }
          }
        } catch (qErr) {
          const errMsg = qErr?.message || String(qErr);
          if (errMsg.includes("Extension context invalidated")) {
            showStatusBanner("Tiện ích vừa cập nhật. Hãy nhấn F5 tải lại trang để tiếp tục!", "warning", 6000);
            break;
          }
          const idx = solvedResults.findIndex((r) => r.id === q.id);
          if (idx !== -1) {
            solvedResults[idx] = {
              ...solvedResults[idx],
              answer: "Lỗi kết nối",
              summary: `Lỗi xử lý câu hỏi này: ${errMsg}.`,
              confidence: "needs_review"
            };
          }
        }

        updateHudProgress(i + 1, questions.length);
        renderHudItems();

        // Nhường đúng 1 nhịp ngắn để DOM HUD vẽ đáp án câu vừa xong rồi lập tức tra câu tiếp theo
        if (i < questions.length - 1 && !stopRequested) {
          await new Promise((r) => setTimeout(r, 40));
        }
      }

      if (!stopRequested) {
        showStatusBanner(
          `Hoàn tất tra cả bài ${solvedCount}/${questions.length} câu!`,
          "success",
          5000
        );
      }
    } catch (err) {
      const msg = err && err.message ? err.message : String(err);
      showStatusBanner(`Lỗi: ${msg}`, "error", 6000);
    } finally {
      isProcessing = false;
      const stopBtn = queryHud("#gogi-toolbar-stop-btn");
      if (stopBtn) stopBtn.style.display = "none";
    }
  }

  function reSolveSingleQuestionById(questionId) {
    const sourceQ = scannedQuestions.find((q) => q.id === questionId);
    if (!sourceQ) {
      showStatusBanner("Không tìm thấy dữ liệu gốc của câu này. Hãy bấm Quét lại đề!", "warning", 3500);
      return;
    }

    const idx = solvedResults.findIndex((r) => r.id === questionId);
    if (idx !== -1) {
      solvedResults[idx] = {
        ...solvedResults[idx],
        answer: "Đang tra...",
        summary: "Đang tra lại câu hỏi...",
        confidence: "pending"
      };
      renderHudItems();
      EspLocator.sync(solvedResults);
    }

    showStatusBanner(`Đang tra lại Câu ${sourceQ.question}...`, "loading", 45000);

    chrome.runtime.sendMessage(
      { action: "SOLVE_SINGLE_QUESTION", question: sourceQ, forceRefresh: true },
      (res) => {
        if (res && res.success && res.result) {
          const targetIdx = solvedResults.findIndex((r) => r.id === questionId);
          if (targetIdx !== -1) {
            solvedResults[targetIdx] = res.result;
          } else {
            solvedResults.push(res.result);
          }
          renderHudItems();
          EspLocator.sync(solvedResults);
          showStatusBanner(`Đã tra xong lại Câu ${sourceQ.question}!`, "success", 3500);
        } else {
          showStatusBanner(`Lỗi khi tra lại: ${res?.error || "Không xác định"}`, "error", 4500);
        }
      }
    );
  }

  function updateQuestionStatusInHud(questionId, statusText) {
    if (!questionId) return;
    const idx = solvedResults.findIndex((r) => r.id === questionId);
    if (idx !== -1) {
      if (!Array.isArray(solvedResults[idx].logs)) {
        solvedResults[idx].logs = [];
      }
      const ts = new Date().toLocaleTimeString("vi-VN", { hour12: false });
      solvedResults[idx].logs.push(`[${ts}] ${statusText}`);
      if (solvedResults[idx].confidence === "pending") {
        solvedResults[idx].summary = statusText;
      }
      renderHudItems();
    }
  }

  function handleRealtimeProgressUpdate(msg) {
    if (msg && msg.currentBatchResults && Array.isArray(msg.currentBatchResults)) {
      msg.currentBatchResults.forEach((newRes) => {
        const idx = solvedResults.findIndex((r) => r.id === newRes.id);
        if (idx !== -1) {
          const existingLogs = Array.isArray(solvedResults[idx].logs) ? solvedResults[idx].logs : [];
          const mergedLogs =
            Array.isArray(newRes.logs) && newRes.logs.length > 0 ? newRes.logs : existingLogs;
          solvedResults[idx] = { ...newRes, logs: mergedLogs };
        } else {
          solvedResults.push(newRes);
        }
      });
      updateHudProgress(msg.completed, msg.total);
      renderHudItems();
      EspLocator.sync(solvedResults);
    }
  }

  // ============================================================================
  // 4B. MODULE MATH RENDERER (CHUYỂN KÝ HIỆU TOÁN HỌC / LATEX -> HIỂN THỊ SẮC NÉT)
  // ============================================================================
  class MathRenderer {
    static SYMBOL_MAP = {
      Leftrightarrow: "⇔",
      iff: "⇔",
      Rightarrow: "⇒",
      implies: "⇒",
      Leftarrow: "⇐",
      leftrightarrow: "↔",
      rightarrow: "→",
      to: "→",
      leftarrow: "←",
      mapsto: "↦",
      leqslant: "≤",
      leq: "≤",
      le: "≤",
      geqslant: "≥",
      geq: "≥",
      ge: "≥",
      neq: "≠",
      ne: "≠",
      approx: "≈",
      equiv: "≡",
      sim: "∼",
      propto: "∝",
      pm: "±",
      mp: "∓",
      times: "×",
      div: "÷",
      cdot: "·",
      bullet: "•",
      infty: "∞",
      setminus: " \\ ",
      notin: "∉",
      in: "∈",
      subseteq: "⊆",
      subset: "⊂",
      supseteq: "⊇",
      supset: "⊃",
      cup: "∪",
      cap: "∩",
      emptyset: "∅",
      varnothing: "∅",
      forall: "∀",
      exists: "∃",
      nexists: "∄",
      land: "∧",
      lor: "∨",
      neg: "¬",
      angle: "∠",
      triangle: "△",
      perp: "⊥",
      parallel: "∥",
      int: "∫",
      iint: "∬",
      oint: "∮",
      sum: "∑",
      prod: "∏",
      partial: "∂",
      nabla: "∇",
      ldots: "…",
      cdots: "…",
      dots: "…",
      degree: "°",
      alpha: "α",
      beta: "β",
      gamma: "γ",
      Gamma: "Γ",
      delta: "δ",
      Delta: "Δ",
      varepsilon: "ε",
      epsilon: "ε",
      zeta: "ζ",
      eta: "η",
      theta: "θ",
      Theta: "Θ",
      lambda: "λ",
      Lambda: "Λ",
      mu: "μ",
      pi: "π",
      Pi: "Π",
      rho: "ρ",
      sigma: "σ",
      Sigma: "Σ",
      tau: "τ",
      varphi: "φ",
      phi: "φ",
      Phi: "Φ",
      chi: "χ",
      psi: "ψ",
      Psi: "Ψ",
      omega: "ω",
      Omega: "Ω"
    };

    static BB_MAP = {
      R: "ℝ",
      Z: "ℤ",
      N: "ℕ",
      Q: "ℚ",
      C: "ℂ"
    };

    static readBraceOrTokenArg(str, idx) {
      let i = idx;
      while (i < str.length && (str[i] === " " || str[i] === "\t" || str[i] === "\n")) {
        i++;
      }
      if (i >= str.length) return { arg: "", nextIndex: i };
      if (str[i] === "{") {
        let depth = 1;
        let j = i + 1;
        while (j < str.length && depth > 0) {
          if (str[j] === "{") depth++;
          else if (str[j] === "}") depth--;
          j++;
        }
        return { arg: str.slice(i + 1, j - 1), nextIndex: j };
      }
      if (str[i] === "\\") {
        const m = str.slice(i).match(/^\\([a-zA-Z]+|.)/);
        if (m) return { arg: m[0], nextIndex: i + m[0].length };
      }
      return { arg: str[i], nextIndex: i + 1 };
    }

    static readBracketOptArg(str, idx) {
      let i = idx;
      while (i < str.length && str[i] === " ") i++;
      if (str[i] !== "[") return null;
      const closeIdx = str.indexOf("]", i + 1);
      if (closeIdx === -1) return null;
      return { opt: str.slice(i + 1, closeIdx), nextIndex: closeIdx + 1 };
    }

    static convertMathFragment(escapedExpr) {
      let s = escapedExpr
        .replace(/\\\{/g, "\uE000")
        .replace(/\\\}/g, "\uE001")
        .replace(/\\\\/g, "<br>");

      const convertRec = (input) => {
        let out = "";
        let i = 0;

        while (i < input.length) {
          const ch = input[i];

          // Lệnh LaTeX bắt đầu bằng "\"
          if (ch === "\\") {
            const cmdMatch = input.slice(i).match(/^\\([a-zA-Z]+|[,;:! ])/);
            if (cmdMatch) {
              const cmd = cmdMatch[1];
              const afterCmd = i + cmdMatch[0].length;

              if (cmd === "frac" || cmd === "dfrac" || cmd === "tfrac") {
                const a1 = this.readBraceOrTokenArg(input, afterCmd);
                const a2 = this.readBraceOrTokenArg(input, a1.nextIndex);
                out += `<span class="gogi-frac"><span class="gogi-frac-num">${convertRec(a1.arg)}</span><span class="gogi-frac-den">${convertRec(a2.arg)}</span></span>`;
                i = a2.nextIndex;
                continue;
              }

              if (cmd === "binom") {
                const a1 = this.readBraceOrTokenArg(input, afterCmd);
                const a2 = this.readBraceOrTokenArg(input, a1.nextIndex);
                out += `C<sup class="gogi-sup">${convertRec(a2.arg)}</sup><sub class="gogi-sub">${convertRec(a1.arg)}</sub>`;
                i = a2.nextIndex;
                continue;
              }

              if (cmd === "sqrt") {
                const opt = this.readBracketOptArg(input, afterCmd);
                const bodyRes = this.readBraceOrTokenArg(input, opt ? opt.nextIndex : afterCmd);
                const degHtml = opt ? `<sup class="gogi-root-deg">${convertRec(opt.opt)}</sup>` : "";
                out += `${degHtml}<span class="gogi-sqrt-wrap"><span class="gogi-sqrt-sign">√</span><span class="gogi-sqrt-body">${convertRec(bodyRes.arg)}</span></span>`;
                i = bodyRes.nextIndex;
                continue;
              }

              if (cmd === "overrightarrow" || cmd === "vec") {
                const a = this.readBraceOrTokenArg(input, afterCmd);
                out += `<span class="gogi-vec"><span class="gogi-vec-arrow">→</span><span>${convertRec(a.arg)}</span></span>`;
                i = a.nextIndex;
                continue;
              }

              if (cmd === "widehat" || cmd === "hat") {
                const a = this.readBraceOrTokenArg(input, afterCmd);
                out += `<span class="gogi-vec"><span class="gogi-vec-arrow">^</span><span>${convertRec(a.arg)}</span></span>`;
                i = a.nextIndex;
                continue;
              }

              if (cmd === "overline" || cmd === "bar") {
                const a = this.readBraceOrTokenArg(input, afterCmd);
                out += `<span class="gogi-overline">${convertRec(a.arg)}</span>`;
                i = a.nextIndex;
                continue;
              }

              if (cmd === "mathbb") {
                const a = this.readBraceOrTokenArg(input, afterCmd);
                const key = a.arg.trim();
                out += `<b>${this.BB_MAP[key] || convertRec(a.arg)}</b>`;
                i = a.nextIndex;
                continue;
              }

              if (cmd === "text" || cmd === "mathrm" || cmd === "mathbf" || cmd === "textbf" || cmd === "mathit") {
                const a = this.readBraceOrTokenArg(input, afterCmd);
                const inner = convertRec(a.arg);
                out += cmd === "mathbf" || cmd === "textbf" ? `<b>${inner}</b>` : `<span>${inner}</span>`;
                i = a.nextIndex;
                continue;
              }

              if (cmd === "left" || cmd === "right" || cmd === "displaystyle" || cmd === "limits" || cmd === "nolimits") {
                i = afterCmd;
                continue;
              }

              if (cmd === "," || cmd === ";" || cmd === ":" || cmd === " " || cmd === "quad" || cmd === "qquad") {
                out += " ";
                i = afterCmd;
                continue;
              }

              if (cmd === "!") {
                i = afterCmd;
                continue;
              }

              if (cmd === "circ") {
                out += "∘";
                i = afterCmd;
                continue;
              }

              if (this.SYMBOL_MAP[cmd]) {
                const needsPad = /^[a-zA-Z0-9]$/.test(this.SYMBOL_MAP[cmd].slice(-1)) ? " " : "";
                out += this.SYMBOL_MAP[cmd] + needsPad;
                i = afterCmd;
                continue;
              }

              if (
                /^(?:sin|cos|tan|cot|arcsin|arccos|arctan|sec|csc|log|ln|lg|lim|max|min|sup|inf|det|gcd|deg)$/i.test(cmd)
              ) {
                const needLeadSpace = out.length > 0 && /[a-zA-Z0-9\)\u0370-\u03FF]$/.test(out);
                const nextCh = input[afterCmd] || "";
                const needTrailSpace = /^[a-zA-Z0-9\\]/.test(nextCh);
                out += `${needLeadSpace ? " " : ""}${cmd}${needTrailSpace ? " " : ""}`;
                i = afterCmd;
                continue;
              }

              // Lệnh khác không nằm trong danh sách: bỏ backslash giữ tên
              out += cmd;
              i = afterCmd;
              continue;
            }
          }

          // Số mũ ^... (hỗ trợ ^{\circ}, ^{2n+1}, ^2)
          if (ch === "^") {
            const a = this.readBraceOrTokenArg(input, i + 1);
            const trimmedArg = a.arg.trim();
            if (trimmedArg === "\\circ" || trimmedArg === "\\degree") {
              out += "°";
            } else if (trimmedArg === "\\prime") {
              out += "′";
            } else {
              out += `<sup class="gogi-sup">${convertRec(a.arg)}</sup>`;
            }
            i = a.nextIndex;
            continue;
          }

          // Chỉ số dưới _... (hỗ trợ _{n}, _1, _{x \to 2})
          if (ch === "_") {
            const a = this.readBraceOrTokenArg(input, i + 1);
            out += `<sub class="gogi-sub">${convertRec(a.arg)}</sub>`;
            i = a.nextIndex;
            continue;
          }

          out += ch;
          i++;
        }

        return out;
      };

      s = convertRec(s)
        .replace(/\uE000/g, "{")
        .replace(/\uE001/g, "}")
        .replace(/&lt;=&gt;/g, " ⇔ ")
        .replace(/=&gt;/g, " ⇒ ")
        .replace(/&lt;=/g, " ≤ ")
        .replace(/&gt;=/g, " ≥ ")
        .replace(/!=/g, " ≠ ")
        .replace(/\+-/g, "±")
        .replace(/-\&gt;/g, " → ")
        .replace(/[ \t]{2,}/g, " ")
        .trim();

      return s;
    }

    static formatProseSegment(escapedText) {
      let s = escapedText;

      // Nếu đoạn văn bản thường có chứa lệnh LaTeX trần (vd \frac, \sqrt, \pi, \mathbb...)
      if (/\\(?:frac|dfrac|tfrac|sqrt|pi|mathbb|in|notin|setminus|le|leq|ge|geq|neq|pm|times|cdot|infty|alpha|beta|gamma|Delta|theta|varphi|omega|Omega|rightarrow|Rightarrow|Leftrightarrow|vec|overrightarrow|overline|sin|cos|tan|cot|log|lim|sum|int)\b/.test(s)) {
        s = this.convertMathFragment(s);
      } else {
        s = s
          .replace(/&lt;=&gt;/g, " ⇔ ")
          .replace(/=&gt;/g, " ⇒ ")
          .replace(/&lt;=/g, " ≤ ")
          .replace(/&gt;=/g, " ≥ ")
          .replace(/!=/g, " ≠ ")
          .replace(/\+-/g, "±")
          .replace(/-&gt;/g, " → ")
          .replace(/sqrt\(([^()]+)\)/gi, '<span class="gogi-sqrt-wrap"><span class="gogi-sqrt-sign">√</span><span class="gogi-sqrt-body">$1</span></span>')
          .replace(/([a-zA-Z0-9\)\]])\^\{([^}]+)\}/g, '$1<sup class="gogi-sup">$2</sup>')
          .replace(/([a-zA-Z0-9\)\]])\^([0-9]+|[a-zA-Z])(?![a-zA-Z0-9])/g, '$1<sup class="gogi-sup">$2</sup>')
          .replace(/([a-zA-Z0-9])_\{([^}]+)\}/g, '$1<sub class="gogi-sub">$2</sub>')
          .replace(/([a-zA-Z])_([0-9]+)(?![a-zA-Z0-9])/g, '$1<sub class="gogi-sub">$2</sub>')
          .replace(/(^|[\s(+\-*/=<>])([0-9]*)pi(?=$|[\s)+,\-*/=.<>;:])/gi, "$1$2π");
      }

      return s.replace(/\r?\n/g, "<br>");
    }

    /**
     * Hàm chính: chuyển text có công thức toán / ký hiệu sang HTML an toàn và dễ đọc
     */
    static renderToHtml(rawStr) {
      if (!rawStr) return "";
      const escaped = escapeHtml(String(rawStr));

      // Tách các khối công thức $$...$$, \[...\], \(...\), $...$
      const tokenRegex = /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$(?:\\.|[^$\\])+\$)/g;
      let result = "";
      let lastIndex = 0;
      let m;

      while ((m = tokenRegex.exec(escaped)) !== null) {
        if (m.index > lastIndex) {
          result += this.formatProseSegment(escaped.slice(lastIndex, m.index));
        }

        const fullToken = m[0];
        let inner = fullToken;
        if (fullToken.startsWith("$$") && fullToken.endsWith("$$")) {
          inner = fullToken.slice(2, -2);
        } else if (
          (fullToken.startsWith("\\[") && fullToken.endsWith("\\]")) ||
          (fullToken.startsWith("\\(") && fullToken.endsWith("\\)"))
        ) {
          inner = fullToken.slice(2, -2);
        } else if (fullToken.startsWith("$") && fullToken.endsWith("$")) {
          inner = fullToken.slice(1, -1);
        }

        const renderedExpr = this.convertMathFragment(inner);
        result += `<span class="gogi-math">${renderedExpr}</span>`;
        lastIndex = tokenRegex.lastIndex;
      }

      if (lastIndex < escaped.length) {
        result += this.formatProseSegment(escaped.slice(lastIndex));
      }

      return result;
    }
  }

  // ============================================================================
  // 4C. MODULE ESP LOCATOR (ĐỊNH VỊ DẤU CHẤM BÊN TRÁI ĐÁP ÁN ĐÚNG - ĐỘC LẬP)
  // ============================================================================
  class EspLocator {
    static DOT_SIZE = 6;
    static _markers = [];
    static _rafPending = false;
    static _listenersAttached = false;
    static _attachedIframeWins = new WeakSet();

    static ensureLayer() {
      ensureHostMounted();
      let layer = document.getElementById("gogi-esp-layer");
      if (!layer) {
        layer = document.createElement("div");
        layer.id = "gogi-esp-layer";
        layer.setAttribute("data-gogi-esp", "1");
        layer.style.cssText =
          "position: fixed; inset: 0; width: 0; height: 0; overflow: visible; pointer-events: none; z-index: 2147483645;";
        const container = ensureHostMounted();
        (container || document.body || document.documentElement).appendChild(layer);
      }
      return layer;
    }

    static ensureListeners() {
      if (this._listenersAttached) return;
      this._listenersAttached = true;
      const onViewportChange = () => this.scheduleReposition();
      window.addEventListener("scroll", onViewportChange, { capture: true, passive: true });
      document.addEventListener("scroll", onViewportChange, { capture: true, passive: true });
      window.addEventListener("resize", onViewportChange, { passive: true });
      espRepositionCallback = onViewportChange;
    }

    static attachIframeScrollListener(doc) {
      try {
        if (!doc || doc === document) return;
        const win = doc.defaultView;
        if (win && !this._attachedIframeWins.has(win)) {
          this._attachedIframeWins.add(win);
          const onViewportChange = () => this.scheduleReposition();
          win.addEventListener("scroll", onViewportChange, { passive: true });
          doc.addEventListener("scroll", onViewportChange, { capture: true, passive: true });
        }
      } catch (_) {}
    }

    static scheduleReposition() {
      if (this._rafPending || !uiSettings.enableEsp || this._markers.length === 0) return;
      this._rafPending = true;
      requestAnimationFrame(() => {
        this._rafPending = false;
        this.repositionAll();
      });
    }

    static clearAll() {
      this._markers = [];
      const layer = document.getElementById("gogi-esp-layer");
      if (layer) {
        layer.innerHTML = "";
      }
    }

    static hasValidAnswer(result) {
      if (!result || result.confidence === "pending") return false;
      const ans = String(result.answer || "").trim();
      if (!ans) return false;
      if (
        ans === "Đang chờ..." ||
        ans === "⚡ Đang chờ..." ||
        ans === "Đang tra..." ||
        ans === "⚡ Đang tra..." ||
        ans === "Đang xử lý..." ||
        ans === "Lỗi kết nối" ||
        ans === "Cần kiểm tra" ||
        ans === "Đã dừng" ||
        ans === "Xem giải thích"
      ) {
        return false;
      }

      const type = result.type || (result.subAnswers ? "true_false" : "multiple_choice");
      if (type === "true_false") {
        return Boolean(
          result.subAnswers &&
            typeof result.subAnswers === "object" &&
            ["a", "b", "c", "d"].some((k) => Boolean(result.subAnswers[k]))
        );
      }
      if (type === "short_answer" || type === "essay") {
        return false;
      }
      return /^[A-D]/i.test(ans) || Boolean(result.snippet && String(result.snippet).trim());
    }

    static applyDotAppearance(dotEl, isFalseRow = false) {
      if (!dotEl) return;
      const mode = normalizeMarkerDotColor(uiSettings.marker_dot_color);
      dotEl.style.boxSizing = "border-box";
      dotEl.style.borderRadius = "50%";

      if (mode === "gray-white") {
        if (isFalseRow) {
          dotEl.style.background = "transparent";
          dotEl.style.border = "1.5px solid rgba(180, 180, 188, 0.85)";
        } else {
          dotEl.style.background = "rgba(212, 212, 218, 0.85)";
          dotEl.style.border = "0.5px solid rgba(0, 0, 0, 0.15)";
        }
        dotEl.style.boxShadow = "none";
      } else if (mode === "matte-black") {
        if (isFalseRow) {
          dotEl.style.background = "transparent";
          dotEl.style.border = "1.5px solid rgba(28, 28, 30, 0.78)";
        } else {
          dotEl.style.background = "rgba(28, 28, 30, 0.85)";
          dotEl.style.border = "none";
        }
        dotEl.style.boxShadow = "none";
      } else {
        dotEl.style.background = isFalseRow ? "#ef4444" : "#22c55e";
        dotEl.style.border = "none";
        dotEl.style.boxShadow = "0 0 0 1px rgba(255, 255, 255, 0.78), 0 1px 2px rgba(15, 23, 42, 0.25)";
      }
    }

    static refreshDotColors() {
      if (!uiSettings.enableEsp) return;
      const mode = normalizeMarkerDotColor(uiSettings.marker_dot_color);
      for (const m of this._markers) {
        if (!m.dotEl) continue;
        this.applyDotAppearance(m.dotEl, Boolean(m.isFalseRow));
        if (parseFloat(m.dotEl.style.opacity || "0") > 0) {
          m.dotEl.style.opacity = mode === "default" ? "0.9" : "1";
        }
      }
    }

    static resolveLiveQuestionNodes(result) {
      const canonicalId = result.id || `P${result.part || "I"}_Q${result.question || 1}`;
      const existing = liveQuestionDomMap.get(canonicalId);
      if (existing) {
        const arr = Array.isArray(existing) ? existing : [existing];
        const connected = arr.filter((n) => n && n.isConnected);
        if (connected.length > 0) return connected;
      }

      const found = PageScanner.findLiveNodesForQuestion(result.part || "I", Number(result.question) || 1);
      if (!found) return [];
      const arr = Array.isArray(found) ? found : [found];
      return arr.filter((n) => n && n.isConnected);
    }

    static isVisibleElement(el) {
      if (!el || el.nodeType !== 1 || !el.isConnected) return false;
      if (
        el.id === "gogi-esp-layer" ||
        el.hasAttribute?.("data-gogi-esp") ||
        el.classList?.contains("gogi-esp-dot") ||
        el.closest?.("#gogi-host-root")
      ) {
        return false;
      }
      try {
        const win = el.ownerDocument?.defaultView || window;
        const st = win.getComputedStyle(el);
        if (!st || st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity) === 0) {
          return false;
        }
        const r = el.getBoundingClientRect();
        return Boolean(r && r.width >= 2 && r.height >= 2);
      } catch (_) {
        return false;
      }
    }

    static getDomDepth(el) {
      let depth = 0;
      let curr = el;
      while (curr && depth < 50) {
        depth++;
        curr = curr.parentElement || curr.parentNode?.host || null;
      }
      return depth;
    }

    static collectSubtreeVisibleElements(nodes) {
      const result = [];
      const seen = new Set();
      const visit = (root) => {
        if (!root || seen.has(root) || !this.isVisibleElement(root)) return;
        seen.add(root);
        result.push(root);
        const kids = root.children || [];
        for (let i = 0; i < kids.length; i++) {
          visit(kids[i]);
        }
      };
      for (const n of nodes) visit(n);
      return result;
    }

    static extractOptionLeadingInfo(el) {
      if (!el || el.nodeType !== 1) return null;
      const tag = el.tagName;
      if (/^(SCRIPT|STYLE|SVG|CANVAS|IMG|INPUT|TEXTAREA|SELECT)$/i.test(tag)) return null;

      const rawOwnText = (el.innerText || el.textContent || "").trim();
      const hasMediaContent = Boolean(el.querySelector("img, svg, canvas, .katex, mjx-container, math"));
      if (/^[A-D](?:\s*[.\):\-])?$/i.test(rawOwnText) && !hasMediaContent) {
        return null;
      }

      const visKids = Array.from(el.children || []).filter((c) => this.isVisibleElement(c));
      if (visKids.length >= 2) {
        const directLabels = new Set();
        for (const k of visKids) {
          const kt = (k.innerText || k.textContent || "").trim();
          const km = kt.match(/^([A-D])(?:\s*[.\):\-]|\s|$)/);
          if (km && kt.length > 1) {
            directLabels.add(km[1].toUpperCase());
          }
        }
        if (directLabels.size >= 2) return null;
      }

      // 1. Dạng badge đầu dòng kiểu Azota (vd <span class="azota-circle">A</span> + công thức)
      const firstContentKid = visKids.find((c) => c.tagName !== "INPUT");
      if (firstContentKid) {
        let hasTextBeforeBadge = false;
        for (const childNode of el.childNodes) {
          if (childNode === firstContentKid) break;
          if (childNode.nodeType === 3 && childNode.textContent.trim().length > 0) {
            hasTextBeforeBadge = true;
            break;
          }
        }
        if (!hasTextBeforeBadge) {
          let badgeCand = firstContentKid;
          for (let depth = 0; depth < 3 && badgeCand; depth++) {
            const bt = (badgeCand.innerText || badgeCand.textContent || "").trim();
            const bm = bt.match(/^([A-D])([.\):\-])?$/);
            if (bm) {
              const hasRest = rawOwnText.length > bt.length || hasMediaContent;
              if (hasRest) {
                let safeBoundary = Boolean(bm[2]) || visKids.filter((c) => c.tagName !== "INPUT").length >= 2;
                if (!safeBoundary) {
                  const ns = badgeCand.nextSibling;
                  if (!ns || ns.nodeType === 1) {
                    safeBoundary = true;
                  } else if (ns.nodeType === 3) {
                    safeBoundary = /^[\s.\):\-]/.test(ns.textContent || "") || ns.textContent.trim().length === 0;
                  }
                }
                if (safeBoundary) {
                  return { label: bm[1].toUpperCase(), badgeEl: badgeCand };
                }
              }
              break;
            }
            const innerVis = Array.from(badgeCand.children || []).filter(
              (c) => c.tagName !== "INPUT" && this.isVisibleElement(c)
            );
            if (innerVis.length === 1) {
              badgeCand = innerVis[0];
            } else {
              break;
            }
          }
        }
      }

      // 2. Dạng văn bản truyền thống: A. / A) / A: / A- / A\n...
      const fullTxt = rawOwnText;
      const mSep = fullTxt.match(/^([A-D])\s*([.\):\-])\s*(.+)$/s);
      if (mSep && mSep[3].trim().length > 0) {
        return { label: mSep[1].toUpperCase(), badgeEl: null };
      }

      const mLine = fullTxt.match(/^([A-D])\r?\n\s*(.+)$/s);
      if (mLine && mLine[2].trim().length > 0) {
        return { label: mLine[1].toUpperCase(), badgeEl: null };
      }

      return null;
    }

    static normalizeCompareText(str) {
      if (!str) return "";
      return String(str)
        .toLowerCase()
        .replace(/\$/g, "")
        .replace(/\\(?:mathrm|text|mathbf|left|right|displaystyle)\b/g, "")
        .replace(/\s+/g, "")
        .replace(/[.,;]+$/, "");
    }

    static findOptionElementForMC(nodes, answerLetter, snippet) {
      const letter = String(answerLetter || "").trim().charAt(0).toUpperCase();
      if (!letter && !snippet) return null;

      const allVis = this.collectSubtreeVisibleElements(nodes);

      // Chiến lược 1: Nhóm anh em 2-5 phương án cùng cha (ưu tiên container sâu nhất như .azota-opts, 2x2 row, ul)
      if (letter) {
        const siblingContainers = allVis
          .filter((grp) => {
            const kids = Array.from(grp.children || []).filter((c) => this.isVisibleElement(c));
            return kids.length >= 2 && kids.length <= 5;
          })
          .sort((a, b) => this.getDomDepth(b) - this.getDomDepth(a));

        for (const grp of siblingContainers) {
          const kids = Array.from(grp.children || []).filter((c) => this.isVisibleElement(c));
          const parsed = [];
          const distinctLabels = new Set();
          for (const k of kids) {
            const info = this.extractOptionLeadingInfo(k);
            if (info) {
              parsed.push({ targetEl: k, label: info.label, badgeEl: info.badgeEl });
              distinctLabels.add(info.label);
            }
          }
          if (distinctLabels.size >= 2) {
            const hit = parsed.find((p) => p.label === letter);
            if (hit) return { targetEl: hit.targetEl, badgeEl: hit.badgeEl };
          }
        }
      }

      // Chiến lược 2: Flat sibling nodes trực tiếp (<p>Câu 1...</p>, <p>A. ...</p>...)
      if (letter && nodes.length >= 2) {
        const directParsed = [];
        const distinctDirect = new Set();
        for (const n of nodes) {
          if (!this.isVisibleElement(n)) continue;
          const info = this.extractOptionLeadingInfo(n);
          if (info) {
            directParsed.push({ targetEl: n, label: info.label, badgeEl: info.badgeEl });
            distinctDirect.add(info.label);
          }
        }
        if (distinctDirect.size >= 2) {
          const hit = directParsed.find((p) => p.label === letter);
          if (hit) return { targetEl: hit.targetEl, badgeEl: hit.badgeEl };
        }
      }

      // Chiến lược 3: Tìm phần tử sâu nhất khớp nhãn phương án trong cây câu hỏi
      if (letter) {
        const allOptMatches = [];
        for (const el of allVis) {
          const txtLen = (el.innerText || el.textContent || "").trim().length;
          if (txtLen > 600) continue;
          const info = this.extractOptionLeadingInfo(el);
          if (info) {
            allOptMatches.push({ el, label: info.label, badgeEl: info.badgeEl });
          }
        }
        const deepestTarget = allOptMatches.filter(
          (cand) =>
            cand.label === letter &&
            !allOptMatches.some((other) => other !== cand && cand.el.contains(other.el))
        );
        if (deepestTarget.length > 0) {
          return { targetEl: deepestTarget[0].el, badgeEl: deepestTarget[0].badgeEl };
        }
      }

      // Chiến lược 4: Fallback theo nội dung phương án nếu đề không gắn chữ cái A/B/C/D
      if (snippet) {
        const normSnip = this.normalizeCompareText(snippet);
        if (normSnip) {
          const candEls = allVis.filter((el) => {
            const tag = el.tagName;
            if (!/^(DIV|P|LI|LABEL|BUTTON|SPAN|TD)$/i.test(tag)) return false;
            const txt = (el.innerText || el.textContent || "").trim();
            return txt.length > 0 && txt.length <= 350;
          });
          const matched = candEls
            .filter((el) => {
              const normEl = this.normalizeCompareText(PageScanner.getMathAwareText(el));
              return normEl && (normEl === normSnip || normEl.endsWith(normSnip));
            })
            .sort((a, b) => this.getDomDepth(b) - this.getDomDepth(a));
          if (matched.length > 0) {
            return { targetEl: matched[0], badgeEl: null };
          }
        }
      }

      return null;
    }

    static extractStatementLabel(el) {
      if (!el || el.nodeType !== 1) return null;
      const raw = (el.innerText || el.textContent || "").trim();
      if (!raw || raw.length > 700) return null;
      if (/^[a-d]\s*[\.\):\-]?$/i.test(raw)) return null;

      const visKids = Array.from(el.children || []).filter((c) => this.isVisibleElement(c));
      if (visKids.length >= 2) {
        const firstKidTxt = (visKids[0].innerText || visKids[0].textContent || "").trim();
        const mk = firstKidTxt.match(/^([a-d])\s*[\.\):\-]?$/i);
        if (mk && raw.length > firstKidTxt.length) {
          return mk[1].toLowerCase();
        }
      }

      const m = raw.match(/^([a-d])\s*[\.\):\-]\s*\S/i);
      return m ? m[1].toLowerCase() : null;
    }

    static findStatementTargetsForTF(nodes, subAnswers) {
      if (!subAnswers || typeof subAnswers !== "object") return [];
      const targets = [];
      const allVis = this.collectSubtreeVisibleElements(nodes).filter((el) =>
        /^(TR|LI|DIV|P|LABEL)$/i.test(el.tagName)
      );

      const candidatesByLabel = new Map();
      for (const el of allVis) {
        const stLabel = this.extractStatementLabel(el);
        if (stLabel) {
          candidatesByLabel.set(el, stLabel);
        }
      }

      for (const k of ["a", "b", "c", "d"]) {
        const val = subAnswers[k];
        if (!val) continue;
        const isTrue = /^(?:đ|đúng|true)$/i.test(String(val).trim());

        const matchingRows = Array.from(candidatesByLabel.entries())
          .filter(([el, lbl]) => {
            if (lbl !== k) return false;
            return !Array.from(candidatesByLabel.entries()).some(
              ([otherEl, otherLbl]) =>
                otherEl !== el && el.contains(otherEl) && otherLbl !== k
            );
          })
          .map(([el]) => el)
          .sort((a, b) => this.getDomDepth(b) - this.getDomDepth(a));

        if (matchingRows.length === 0) continue;
        const rowEl = matchingRows[0];

        // Kiểm tra xem dòng này có ô chọn Đúng / Sai tách biệt không
        const choiceRegex = isTrue ? /^(?:đúng|true)$/i : /^(?:sai|false)$/i;
        const oppositeRegex = isTrue ? /^(?:sai|false)$/i : /^(?:đúng|true)$/i;
        const rowInner = this.collectSubtreeVisibleElements([rowEl]);
        const hasOpposite = rowInner.some((c) => {
          const ct = (c.innerText || c.textContent || "").trim();
          return ct.length <= 8 && oppositeRegex.test(ct);
        });
        const chosenControls = hasOpposite
          ? rowInner
              .filter((c) => {
                if (!/^(BUTTON|LABEL|TD|TH|SPAN|DIV)$/i.test(c.tagName) && c.getAttribute("role") !== "radio") {
                  return false;
                }
                const ct = (c.innerText || c.textContent || "").trim();
                return ct.length <= 8 && choiceRegex.test(ct);
              })
              .sort((a, b) => this.getDomDepth(b) - this.getDomDepth(a))
          : [];

        if (chosenControls.length > 0) {
          targets.push({
            targetEl: chosenControls[0],
            badgeEl: null,
            isFalseRow: false
          });
        } else {
          targets.push({
            targetEl: rowEl,
            badgeEl: null,
            isFalseRow: !isTrue
          });
        }
      }

      return targets;
    }

    static getElementViewportRect(el) {
      if (!el || !el.isConnected) return null;
      try {
        const r = el.getBoundingClientRect();
        if (!r || (r.width === 0 && r.height === 0)) return null;
        let left = r.left;
        let top = r.top;
        const width = r.width;
        const height = r.height;
        let clippedOut = false;

        let doc = el.ownerDocument;
        while (doc && doc !== document) {
          const win = doc.defaultView;
          const frameEl = win && win.frameElement;
          if (!frameEl) break;
          const fr = frameEl.getBoundingClientRect();
          if (r.bottom < 0 || r.top > fr.height || r.right < 0 || r.left > fr.width) {
            clippedOut = true;
          }
          left += fr.left + (frameEl.clientLeft || 0);
          top += fr.top + (frameEl.clientTop || 0);
          doc = frameEl.ownerDocument;
        }
        return { left, top, width, height, clippedOut };
      } catch (_) {
        return null;
      }
    }

    static repositionAll() {
      if (!uiSettings.enableEsp) return;
      const DOT = this.DOT_SIZE;

      for (const m of this._markers) {
        if (!m.dotEl || !m.targetEl || !m.targetEl.isConnected) {
          if (m.dotEl) m.dotEl.style.opacity = "0";
          continue;
        }

        const rect = this.getElementViewportRect(m.targetEl);
        if (
          !rect ||
          rect.clippedOut ||
          rect.top + rect.height < -20 ||
          rect.top > window.innerHeight + 20 ||
          rect.left + rect.width < -20 ||
          rect.left > window.innerWidth + 20
        ) {
          m.dotEl.style.opacity = "0";
          continue;
        }

        const badgeRect = m.badgeEl && m.badgeEl.isConnected ? this.getElementViewportRect(m.badgeEl) : null;
        let x = rect.left - DOT - 5;
        if (x < 2) {
          try {
            const win = m.targetEl.ownerDocument?.defaultView || window;
            const cs = win.getComputedStyle(m.targetEl);
            const padLeft = parseFloat(cs?.paddingLeft || "0") || 0;
            if (padLeft >= DOT + 4) {
              x = rect.left + Math.max(2, Math.min(4, padLeft - DOT - 2));
            } else {
              x = Math.max(2, rect.left - DOT - 1);
            }
          } catch (_) {
            x = 2;
          }
        }

        const centerRef = badgeRect && !badgeRect.clippedOut ? badgeRect : rect;
        const effectiveH = Math.min(centerRef.height, 36);
        const y = Math.round((centerRef.top + effectiveH / 2 - DOT / 2) * 10) / 10;
        x = Math.round(x * 10) / 10;

        m.dotEl.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        m.dotEl.style.opacity = normalizeMarkerDotColor(uiSettings.marker_dot_color) === "default" ? "0.9" : "1";
      }
    }

    static sync(results) {
      this.ensureListeners();
      if (!uiSettings.enableEsp) {
        this.clearAll();
        return;
      }

      const layer = this.ensureLayer();
      const nextMarkers = [];
      const frag = document.createDocumentFragment();

      for (const res of results || []) {
        if (!this.hasValidAnswer(res)) continue;
        const nodes = this.resolveLiveQuestionNodes(res);
        if (!nodes || nodes.length === 0) continue;

        if (nodes[0]?.ownerDocument && nodes[0].ownerDocument !== document) {
          this.attachIframeScrollListener(nodes[0].ownerDocument);
        }

        const type = res.type || (res.subAnswers ? "true_false" : "multiple_choice");
        let resolvedTargets = [];

        if (type === "true_false") {
          resolvedTargets = this.findStatementTargetsForTF(nodes, res.subAnswers);
        } else if (type === "multiple_choice") {
          const hit = this.findOptionElementForMC(nodes, res.answer, res.snippet);
          if (hit && hit.targetEl) {
            resolvedTargets.push({ targetEl: hit.targetEl, badgeEl: hit.badgeEl, isFalseRow: false });
          }
        }

        for (const t of resolvedTargets) {
          const dotEl = document.createElement("div");
          dotEl.className = "gogi-esp-dot";
          dotEl.setAttribute("data-gogi-esp", "1");
          dotEl.setAttribute("data-qid", String(res.id || ""));
          dotEl.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: ${this.DOT_SIZE}px;
            height: ${this.DOT_SIZE}px;
            border-radius: 50%;
            box-sizing: border-box;
            pointer-events: none;
            opacity: 0;
            will-change: transform;
          `;
          this.applyDotAppearance(dotEl, Boolean(t.isFalseRow));
          frag.appendChild(dotEl);
          nextMarkers.push({
            qid: res.id,
            targetEl: t.targetEl,
            badgeEl: t.badgeEl || null,
            isFalseRow: Boolean(t.isFalseRow),
            dotEl
          });
        }
      }

      layer.innerHTML = "";
      layer.appendChild(frag);
      this._markers = nextMarkers;
      this.repositionAll();
    }
  }

  EspLocator.ensureListeners();

  // ============================================================================
  // 5. GIAO DIỆN HUD BẢNG ĐÁP ÁN & LỜI GIẢI CHI TIẾT (LIQUID GLASS SHADOW DOM)
  // ============================================================================
  function getHudRootNode() {
    const hud = document.getElementById("gogi-hud-root");
    if (!hud) return null;
    return hud.shadowRoot || hud;
  }

  function queryHud(selector) {
    const root = getHudRootNode();
    return root ? root.querySelector(selector) : null;
  }

  function applyHudThemeAndOpacity() {
    const root = getHudRootNode();
    if (!root) return;
    const shell = root.querySelector("#gogi-hud-shell");
    const themeBtn = root.querySelector("#gogi-hud-theme-btn");
    const slider = root.querySelector("#gogi-hud-opacity-slider");
    const theme = uiSettings.ui_theme === "light" ? "light" : "dark";
    const opacityVal = normalizeHudOpacity(uiSettings.hud_opacity);

    if (shell) {
      shell.setAttribute("data-theme", theme);
      shell.style.setProperty("--hud-idle-opacity", String(opacityVal));
    }
    if (themeBtn) {
      themeBtn.innerHTML = theme === "light" ? HUD_ICONS.moon(13) : HUD_ICONS.sun(13);
      themeBtn.title = theme === "light" ? "Chuyển sang giao diện Tối" : "Chuyển sang giao diện Sáng";
    }
    if (slider) {
      slider.value = String(opacityVal);
      slider.title = `Độ mờ khi không di chuột: ${Math.round(opacityVal * 100)}%`;
    }
  }

  function ensureHudElement() {
    ensureHostMounted();
    let hud = document.getElementById("gogi-hud-root");
    if (hud) return hud;

    hud = document.createElement("div");
    hud.id = "gogi-hud-root";
    hud.style.cssText = `
      position: fixed;
      top: 50px;
      right: 20px;
      width: 416px;
      min-width: 300px;
      max-width: 92vw;
      max-height: 88vh;
      min-height: 210px;
      z-index: 2147483647;
      display: none;
      flex-direction: column;
      pointer-events: auto;
      background: transparent;
      border: none;
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    `;

    const shadow = hud.attachShadow({ mode: "open" });
    shadow.innerHTML = `
      <style id="gogi-hud-shadow-style">
        :host {
          all: initial;
          box-sizing: border-box;
        }
        *, *::before, *::after {
          box-sizing: border-box;
        }

        .hud-shell,
        .hud-shell[data-theme="dark"] {
          --hud-glass-bg: rgba(15, 17, 22, 0.68);
          --hud-glass-hover-bg: rgba(15, 17, 22, 0.90);
          --hud-glass-blur: blur(22px) saturate(160%);
          --hud-glass-border: rgba(255, 255, 255, 0.12);
          --hud-glass-shadow: 0 20px 50px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.18);
          --hud-text: #F3F4F6;
          --hud-muted: #9CA3AF;
          --hud-faint: #6B7280;
          --hud-divider: rgba(255, 255, 255, 0.08);
          --hud-card-bg: rgba(255, 255, 255, 0.04);
          --hud-card-border: rgba(255, 255, 255, 0.09);
          --hud-btn-bg: rgba(255, 255, 255, 0.06);
          --hud-btn-hover: rgba(255, 255, 255, 0.12);
          --hud-btn-border: rgba(255, 255, 255, 0.12);
          --hud-primary-bg: #F3F4F6;
          --hud-primary-fg: #0B0D10;
          --hud-primary-hover: #FFFFFF;
          --hud-tab-track: rgba(255, 255, 255, 0.04);
          --hud-tab-active-bg: rgba(255, 255, 255, 0.14);
          --hud-tab-active-fg: #FFFFFF;
          --hud-tech: #60A5FA;
          --hud-mc-bg: rgba(34, 197, 94, 0.15);
          --hud-mc-fg: #4ADE80;
          --hud-mc-border: rgba(74, 222, 128, 0.35);
          --hud-tf-t-bg: rgba(74, 222, 128, 0.12);
          --hud-tf-t-fg: #4ADE80;
          --hud-tf-t-border: rgba(74, 222, 128, 0.30);
          --hud-tf-f-bg: rgba(248, 113, 113, 0.12);
          --hud-tf-f-fg: #F87171;
          --hud-tf-f-border: rgba(248, 113, 113, 0.30);
          --hud-danger-bg: rgba(239, 68, 68, 0.16);
          --hud-danger-fg: #FCA5A5;
          --hud-danger-border: rgba(239, 68, 68, 0.38);
          --hud-snippet-bg: rgba(255, 255, 255, 0.05);
          --hud-code-bg: rgba(0, 0, 0, 0.30);
          --hud-slider-track: rgba(255, 255, 255, 0.20);
          --hud-slider-thumb: #F3F4F6;
        }

        .hud-shell[data-theme="light"] {
          --hud-glass-bg: rgba(255, 255, 255, 0.68);
          --hud-glass-hover-bg: rgba(255, 255, 255, 0.90);
          --hud-glass-blur: blur(22px) saturate(180%);
          --hud-glass-border: rgba(15, 23, 42, 0.12);
          --hud-glass-shadow: 0 20px 50px rgba(15, 23, 42, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.9);
          --hud-text: #0F1115;
          --hud-muted: #64748B;
          --hud-faint: #94A3B8;
          --hud-divider: rgba(15, 23, 42, 0.09);
          --hud-card-bg: rgba(0, 0, 0, 0.03);
          --hud-card-border: rgba(15, 23, 42, 0.09);
          --hud-btn-bg: rgba(15, 23, 42, 0.04);
          --hud-btn-hover: rgba(15, 23, 42, 0.09);
          --hud-btn-border: rgba(15, 23, 42, 0.12);
          --hud-primary-bg: #111827;
          --hud-primary-fg: #FFFFFF;
          --hud-primary-hover: #1F2937;
          --hud-tab-track: rgba(15, 23, 42, 0.04);
          --hud-tab-active-bg: #FFFFFF;
          --hud-tab-active-fg: #0F1115;
          --hud-tech: #2563EB;
          --hud-mc-bg: rgba(22, 163, 74, 0.12);
          --hud-mc-fg: #15803D;
          --hud-mc-border: rgba(22, 163, 74, 0.30);
          --hud-tf-t-bg: rgba(22, 163, 74, 0.10);
          --hud-tf-t-fg: #15803D;
          --hud-tf-t-border: rgba(22, 163, 74, 0.28);
          --hud-tf-f-bg: rgba(220, 38, 38, 0.08);
          --hud-tf-f-fg: #DC2626;
          --hud-tf-f-border: rgba(220, 38, 38, 0.26);
          --hud-danger-bg: rgba(220, 38, 38, 0.10);
          --hud-danger-fg: #DC2626;
          --hud-danger-border: rgba(220, 38, 38, 0.32);
          --hud-snippet-bg: rgba(15, 23, 42, 0.04);
          --hud-code-bg: rgba(15, 23, 42, 0.04);
          --hud-slider-track: rgba(15, 23, 42, 0.18);
          --hud-slider-thumb: #111827;
        }

        .hud-shell {
          position: relative;
          width: 100%;
          flex: 1 1 auto;
          min-height: 0;
          max-height: 88vh;
          border-radius: 12px;
          background: var(--hud-glass-bg);
          backdrop-filter: var(--hud-glass-blur);
          -webkit-backdrop-filter: var(--hud-glass-blur);
          border: 1px solid var(--hud-glass-border);
          box-shadow: var(--hud-glass-shadow);
          color: var(--hud-text);
          font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
          font-size: 13px;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          user-select: text;
          opacity: var(--hud-idle-opacity, 0.85);
          transition: opacity 0.18s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.18s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.18s ease, box-shadow 0.18s ease;
        }

        .hud-shell:hover {
          opacity: 1;
          background: var(--hud-glass-hover-bg);
        }

        .hud-header {
          padding: 9px 11px;
          border-bottom: 1px solid var(--hud-divider);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          cursor: grab;
          flex-shrink: 0;
          user-select: none;
        }

        .hud-brand {
          display: flex;
          align-items: center;
          gap: 7px;
          min-width: 0;
        }

        .hud-brand-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 22px;
          height: 22px;
          border-radius: 6px;
          background: var(--hud-btn-bg);
          border: 1px solid var(--hud-btn-border);
          color: var(--hud-tech);
          flex-shrink: 0;
        }

        .hud-brand-title {
          font-weight: 600;
          font-size: 13px;
          letter-spacing: -0.01em;
          color: var(--hud-text);
          white-space: nowrap;
        }

        .hud-brand-cracked {
          font-weight: 400;
          font-size: 10px;
          letter-spacing: 0.01em;
          color: var(--hud-text);
          opacity: 0.45;
          white-space: nowrap;
        }

        .hud-header-controls {
          display: flex;
          align-items: center;
          gap: 5px;
          flex-shrink: 0;
        }

        .hud-opacity-wrap {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 3px 6px;
          border-radius: 6px;
          background: var(--hud-btn-bg);
          border: 1px solid var(--hud-divider);
          color: var(--hud-muted);
        }

        #gogi-hud-opacity-slider {
          -webkit-appearance: none;
          appearance: none;
          width: 50px;
          height: 3px;
          border-radius: 999px;
          background: var(--hud-slider-track);
          outline: none;
          cursor: pointer;
          margin: 0;
        }

        #gogi-hud-opacity-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--hud-slider-thumb);
          cursor: pointer;
          border: none;
          transition: transform 0.12s ease;
        }

        #gogi-hud-opacity-slider::-webkit-slider-thumb:hover {
          transform: scale(1.18);
        }

        .hud-icon-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 24px;
          height: 24px;
          border-radius: 6px;
          background: var(--hud-btn-bg);
          border: 1px solid var(--hud-divider);
          color: var(--hud-muted);
          cursor: pointer;
          padding: 0;
          transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
        }

        .hud-icon-btn:hover {
          background: var(--hud-btn-hover);
          color: var(--hud-text);
          border-color: var(--hud-btn-border);
        }

        .hud-pill-btn {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          height: 24px;
          padding: 0 8px;
          border-radius: 6px;
          background: var(--hud-btn-bg);
          border: 1px solid var(--hud-btn-border);
          color: var(--hud-text);
          font-family: inherit;
          font-size: 11px;
          font-weight: 500;
          cursor: pointer;
          white-space: nowrap;
          transition: background-color 0.15s ease, border-color 0.15s ease;
        }

        .hud-pill-btn:hover {
          background: var(--hud-btn-hover);
        }

        .hud-toolbar {
          display: flex;
          align-items: center;
          padding: 6px 10px;
          border-bottom: 1px solid var(--hud-divider);
          gap: 6px;
          flex-shrink: 0;
        }

        .hud-tool-btn {
          flex: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          padding: 5px 7px;
          border-radius: 6px;
          border: 1px solid var(--hud-btn-border);
          background: var(--hud-btn-bg);
          color: var(--hud-text);
          font-family: inherit;
          font-size: 11px;
          font-weight: 500;
          cursor: pointer;
          white-space: nowrap;
          transition: background-color 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;
        }

        .hud-tool-btn:hover {
          background: var(--hud-btn-hover);
        }

        .hud-tool-btn.primary {
          flex: 1.1;
          background: var(--hud-primary-bg);
          color: var(--hud-primary-fg);
          border-color: transparent;
          font-weight: 600;
        }

        .hud-tool-btn.primary:hover {
          background: var(--hud-primary-hover);
          opacity: 0.94;
        }

        .hud-tool-btn.danger {
          display: none;
          flex: 0.65;
          background: var(--hud-danger-bg);
          border-color: var(--hud-danger-border);
          color: var(--hud-danger-fg);
          font-weight: 600;
        }

        #gogi-hud-progress-container {
          padding: 6px 12px;
          border-bottom: 1px solid var(--hud-divider);
          display: none;
          flex-shrink: 0;
        }

        .hud-progress-meta {
          display: flex;
          justify-content: space-between;
          font-size: 10.5px;
          color: var(--hud-tech);
          margin-bottom: 4px;
          font-weight: 600;
        }

        .hud-progress-track {
          width: 100%;
          height: 4px;
          background: var(--hud-divider);
          border-radius: 999px;
          overflow: hidden;
        }

        #gogi-progress-fill {
          width: 0%;
          height: 100%;
          background: var(--hud-tech);
          transition: width 0.25s ease;
        }

        #gogi-hud-tabs {
          display: flex;
          background: var(--hud-tab-track);
          border-bottom: 1px solid var(--hud-divider);
          padding: 4px 8px;
          gap: 4px;
          flex-shrink: 0;
        }

        .gogi-tab-btn {
          flex: 1;
          padding: 4px 4px;
          border-radius: 6px;
          border: 1px solid transparent;
          background: transparent;
          color: var(--hud-muted);
          font-family: inherit;
          font-size: 11px;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
        }

        .gogi-tab-btn:hover {
          color: var(--hud-text);
        }

        .gogi-tab-btn.active {
          background: var(--hud-tab-active-bg);
          color: var(--hud-tab-active-fg);
          border-color: var(--hud-card-border);
          font-weight: 600;
        }

        #gogi-hud-body {
          padding: 9px 10px;
          overflow-y: auto;
          flex: 1 1 auto;
          min-height: 85px;
          max-height: calc(88vh - 165px);
        }

        #gogi-hud-body::-webkit-scrollbar {
          width: 5px;
        }
        #gogi-hud-body::-webkit-scrollbar-thumb {
          background: var(--hud-btn-border);
          border-radius: 999px;
        }

        .hud-empty {
          color: var(--hud-muted);
          text-align: center;
          padding: 26px 12px;
          line-height: 1.6;
          font-size: 12px;
        }

        .hud-empty-sub {
          font-size: 11px;
          color: var(--hud-faint);
          display: block;
          margin-top: 4px;
        }

        .hud-summary-bar {
          font-size: 11px;
          color: var(--hud-tech);
          margin-bottom: 8px;
          font-weight: 600;
          padding: 0 2px;
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .hud-q-card {
          background: var(--hud-card-bg);
          border: 1px solid var(--hud-card-border);
          border-radius: 8px;
          padding: 8px 10px;
          margin-bottom: 7px;
          transition: border-color 0.15s ease, background-color 0.15s ease;
        }

        .hud-q-card:hover {
          border-color: var(--hud-btn-border);
        }

        .hud-q-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 5px;
        }

        .hud-q-title {
          font-weight: 600;
          color: var(--hud-text);
          font-size: 12.5px;
          letter-spacing: -0.01em;
        }

        .hud-q-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 6px;
          flex-wrap: wrap;
        }

        .hud-q-actions {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          flex-shrink: 0;
        }

        .hud-mini-btn {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          height: 22px;
          padding: 0 7px;
          border-radius: 5px;
          border: 1px solid var(--hud-card-border);
          background: var(--hud-btn-bg);
          color: var(--hud-muted);
          font-family: inherit;
          font-size: 10.5px;
          font-weight: 500;
          cursor: pointer;
          white-space: nowrap;
          transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
        }

        .hud-mini-btn:hover,
        .hud-mini-btn.active {
          background: var(--hud-btn-hover);
          color: var(--hud-text);
          border-color: var(--hud-btn-border);
        }

        .gogi-ans-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 24px;
          height: 22px;
          padding: 0 7px;
          border-radius: 5px;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-weight: 700;
          font-size: 13px;
          background: var(--hud-mc-bg);
          color: var(--hud-mc-fg);
          border: 1px solid var(--hud-mc-border);
          vertical-align: middle;
        }

        .gogi-ans-label {
          font-size: 11px;
          color: var(--hud-muted);
          margin-right: 5px;
          vertical-align: middle;
        }

        .gogi-ans-short {
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-weight: 700;
          color: var(--hud-tech);
          font-size: 14px;
          letter-spacing: 0.2px;
          vertical-align: middle;
        }

        .gogi-ans-snippet {
          display: inline-block;
          background: var(--hud-snippet-bg);
          border: 1px solid var(--hud-card-border);
          border-radius: 5px;
          padding: 2px 7px;
          color: var(--hud-text);
          font-weight: 500;
          font-size: 12.5px;
          margin-left: 5px;
          line-height: 1.45;
          vertical-align: middle;
        }

        .gogi-tf-chip {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          padding: 2px 6px;
          border-radius: 5px;
          font-size: 11px;
          font-weight: 600;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        }

        .gogi-tf-chip.true {
          background: var(--hud-tf-t-bg);
          border: 1px solid var(--hud-tf-t-border);
          color: var(--hud-tf-t-fg);
        }

        .gogi-tf-chip.false {
          background: var(--hud-tf-f-bg);
          border: 1px solid var(--hud-tf-f-border);
          color: var(--hud-tf-f-fg);
        }

        .hud-explain-box {
          font-size: 11.5px;
          color: var(--hud-muted);
          margin-top: 7px;
          line-height: 1.5;
          border-top: 1px dashed var(--hud-divider);
          padding-top: 7px;
          white-space: normal;
        }

        .hud-f12-details {
          margin-top: 6px;
          background: var(--hud-code-bg);
          border: 1px solid var(--hud-card-border);
          border-radius: 6px;
          padding: 4px 8px;
        }

        .hud-f12-details summary {
          cursor: pointer;
          font-size: 10.5px;
          color: var(--hud-tech);
          font-weight: 600;
          user-select: none;
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .hud-f12-pre {
          margin: 5px 0 2px;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 10px;
          line-height: 1.35;
          color: var(--hud-muted);
          white-space: pre-wrap;
          word-break: break-all;
          max-height: 160px;
          overflow-y: auto;
        }

        .hud-footer {
          padding: 6px 14px 6px 11px;
          border-top: 1px solid var(--hud-divider);
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 11px;
          color: var(--hud-faint);
          flex-shrink: 0;
          position: relative;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          text-align: center;
          user-select: none;
        }

        /* Math Renderer inside Shadow DOM */
        .hud-shell .gogi-math {
          font-family: "Cambria Math", "STIX Two Math", "Times New Roman", Georgia, serif;
          color: var(--hud-text);
          letter-spacing: 0.2px;
        }
        .hud-shell .gogi-frac {
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          vertical-align: middle;
          margin: 1px 2px;
          line-height: 1.08;
          font-size: 0.92em;
        }
        .hud-shell .gogi-frac-num {
          border-bottom: 1px solid currentColor;
          padding: 0 3px 1px;
          text-align: center;
        }
        .hud-shell .gogi-frac-den {
          padding: 1px 3px 0;
          text-align: center;
        }
        .hud-shell .gogi-sqrt-wrap {
          display: inline-flex;
          align-items: baseline;
          vertical-align: baseline;
          margin: 0 1px;
        }
        .hud-shell .gogi-sqrt-sign {
          font-size: 1.05em;
          line-height: 1;
        }
        .hud-shell .gogi-sqrt-body {
          border-top: 1px solid currentColor;
          padding: 0 2px;
          line-height: 1.15;
        }
        .hud-shell .gogi-sup,
        .hud-shell .gogi-root-deg {
          font-size: 0.72em;
          vertical-align: super;
          line-height: 0;
          margin-left: 0.5px;
        }
        .hud-shell .gogi-sub {
          font-size: 0.72em;
          vertical-align: sub;
          line-height: 0;
          margin-left: 0.5px;
        }
        .hud-shell .gogi-vec {
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          vertical-align: middle;
          line-height: 0.9;
          margin: 0 1px;
        }
        .hud-shell .gogi-vec-arrow {
          font-size: 0.65em;
          line-height: 0.6;
        }
        .hud-shell .gogi-overline {
          text-decoration: overline;
        }
      </style>

      <div id="gogi-hud-shell" class="hud-shell" data-theme="dark">
        <!-- Header -->
        <div id="gogi-hud-header" class="hud-header">
          <div class="hud-brand">
            <span class="hud-brand-icon">${HUD_ICONS.zap(13)}</span>
            <span class="hud-brand-title">GOGi bot V1</span>
            <span class="hud-brand-cracked">Cracked by @npdk1</span>
          </div>
          <div class="hud-header-controls hud-no-drag">
            <div class="hud-opacity-wrap" title="Điều chỉnh độ mờ khung HUD">
              ${HUD_ICONS.droplet(12)}
              <input type="range" id="gogi-hud-opacity-slider" min="0.1" max="1" step="0.05" value="0.85" aria-label="Độ mờ khung HUD" />
            </div>
            <button type="button" class="hud-icon-btn" id="gogi-hud-theme-btn" title="Chuyển giao diện Sáng / Tối"></button>
            <button type="button" class="hud-pill-btn" id="gogi-hud-copy-all-btn" title="Sao chép toàn bộ bảng đáp án">
              ${HUD_ICONS.copy(12)}
              <span>Copy tất cả</span>
            </button>
            <button type="button" class="hud-icon-btn" id="gogi-hud-close-btn" title="Đóng HUD (Esc)">
              ${HUD_ICONS.x(13)}
            </button>
          </div>
        </div>

        <!-- Action Toolbar -->
        <div class="hud-toolbar">
          <button type="button" class="hud-tool-btn" id="gogi-toolbar-snip-btn" title="Khoanh vùng chụp 1 câu hỏi bất kỳ trên màn hình (Alt + C)">
            ${HUD_ICONS.crop(13)}
            <span>Chụp 1 câu (Alt+C)</span>
          </button>
          <button type="button" class="hud-tool-btn primary" id="gogi-toolbar-solve-btn" title="Đọc code F12 và tra nhanh toàn bộ bài">
            ${HUD_ICONS.zap(13)}
            <span>Tra cả bài</span>
          </button>
          <button type="button" class="hud-tool-btn" id="gogi-toolbar-force-btn" title="Xóa kết quả cũ và tra lại mới từ đầu">
            ${HUD_ICONS.rotateCw(12)}
            <span>Tra lại mới</span>
          </button>
          <button type="button" class="hud-tool-btn danger" id="gogi-toolbar-stop-btn" title="Dừng giải các câu còn lại">
            ${HUD_ICONS.square(11)}
            <span>Dừng</span>
          </button>
        </div>

        <!-- Thanh tiến trình -->
        <div id="gogi-hud-progress-container">
          <div class="hud-progress-meta">
            <span id="gogi-progress-text">Đang tra từng câu: 0/0 câu</span>
            <span id="gogi-progress-pct">0%</span>
          </div>
          <div class="hud-progress-track">
            <div id="gogi-progress-fill"></div>
          </div>
        </div>

        <!-- Tabs Lọc Phần Thi -->
        <div id="gogi-hud-tabs">
          <button type="button" class="gogi-tab-btn active" data-tab="all">Tất cả</button>
          <button type="button" class="gogi-tab-btn" data-tab="I">Phần I (TN)</button>
          <button type="button" class="gogi-tab-btn" data-tab="II">Phần II (Đ/S)</button>
          <button type="button" class="gogi-tab-btn" data-tab="III">Phần III (TRLN)</button>
        </div>

        <!-- Danh sách câu hỏi cuộn -->
        <div id="gogi-hud-body">
          <div class="hud-empty">
            Chưa có đáp án.
            <span class="hud-empty-sub">
              Bấm <b>Alt + S</b> để đọc code F12 & tra nhanh cả bài.<br>
              Bấm <b>Alt + C</b> để khoanh vùng chụp 1 câu hỏi bất kỳ.
            </span>
          </div>
        </div>

        <!-- Footer -->
        <div class="hud-footer">Alt+S: Giải đề • Alt+C: Chụp vùng • Alt+E: Đánh dấu • Alt+H: HUD • Esc: Đóng</div>
      </div>
    `;

    const container = ensureHostMounted();
    (container || document.documentElement).appendChild(hud);

    const shellEl = shadow.querySelector("#gogi-hud-shell");
    makeDraggable(hud, shadow.querySelector("#gogi-hud-header"));
    makeResizable(hud, shadow, shellEl);

    applyHudThemeAndOpacity();

    const opacitySlider = shadow.querySelector("#gogi-hud-opacity-slider");
    if (opacitySlider) {
      opacitySlider.addEventListener("input", (e) => {
        const val = normalizeHudOpacity(e.target.value);
        uiSettings.hud_opacity = val;
        if (shellEl) shellEl.style.setProperty("--hud-idle-opacity", String(val));
        opacitySlider.title = `Độ mờ khi không di chuột: ${Math.round(val * 100)}%`;
      });
      opacitySlider.addEventListener("change", (e) => {
        const val = normalizeHudOpacity(e.target.value);
        uiSettings.hud_opacity = val;
        persistUiSettings({ hud_opacity: val });
      });
    }

    const hudThemeBtn = shadow.querySelector("#gogi-hud-theme-btn");
    if (hudThemeBtn) {
      hudThemeBtn.addEventListener("click", () => {
        const nextTheme = uiSettings.ui_theme === "light" ? "dark" : "light";
        applyUiSettings({ ui_theme: nextTheme });
        persistUiSettings({ ui_theme: nextTheme });
      });
    }

    shadow.querySelector("#gogi-hud-close-btn").addEventListener("click", hideHud);
    shadow.querySelector("#gogi-toolbar-snip-btn").addEventListener("click", () => startAreaSnipper());
    shadow.querySelector("#gogi-toolbar-solve-btn").addEventListener("click", () => startFullScanAndSolve(false));
    shadow.querySelector("#gogi-toolbar-force-btn").addEventListener("click", () => startFullScanAndSolve(true));

    shadow.querySelector("#gogi-toolbar-stop-btn").addEventListener("click", () => {
      stopRequested = true;
      showStatusBanner("Đang dừng sau câu hiện tại...", "warning", 3500);
    });

    shadow.querySelector("#gogi-hud-copy-all-btn").addEventListener("click", copyAllAnswers);

    shadow.querySelectorAll(".gogi-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        shadow.querySelectorAll(".gogi-tab-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeTabFilter = btn.getAttribute("data-tab");
        renderHudItems();
      });
    });

    return hud;
  }

  function toggleHud() {
    ensureHostMounted();
    const hud = ensureHudElement();
    if (hud.style.display === "none" || !hud.style.display) {
      uiSettings.enableHud = true;
      persistUiSettings({ enableHud: true });
      showHud(true);
    } else {
      hideHud();
    }
  }

  function showHud(forceManual = false) {
    if (!forceManual && !uiSettings.enableHud) return;
    ensureHostMounted();
    const hud = ensureHudElement();
    applyHudThemeAndOpacity();
    hud.style.display = "flex";
  }

  function hideHud() {
    const hud = document.getElementById("gogi-hud-root");
    if (hud) hud.style.display = "none";
  }

  function updateHudProgress(completed, total) {
    ensureHudElement();
    const pContainer = queryHud("#gogi-hud-progress-container");
    const pText = queryHud("#gogi-progress-text");
    const pPct = queryHud("#gogi-progress-pct");
    const pFill = queryHud("#gogi-progress-fill");
    if (!pContainer || !pText || !pPct || !pFill) return;

    if (total > 0 && completed < total) {
      pContainer.style.display = "block";
      const pct = Math.round((completed / total) * 100);
      pText.textContent = `Đang tra từng câu: ${completed}/${total} câu`;
      pPct.textContent = `${pct}%`;
      pFill.style.width = `${pct}%`;
    } else {
      pContainer.style.display = "none";
    }
  }

  function initHudWithScannedQuestions(questions, forceRefresh = false) {
    ensureHudElement();
    if (forceRefresh) {
      scannedQuestions = [];
      solvedResults = [];
      EspLocator.clearAll();
    }
    const ts = new Date().toLocaleTimeString("vi-VN", { hour12: false });
    questions.forEach((q) => {
      const canonicalId = `P${q.part || "I"}_Q${q.question || 1}`;
      const normalizedQ = { ...q, id: canonicalId };

      // Nếu không phải Giải mới và câu này đã tra thành công trước đó thì giữ kết quả đang có
      const existing = solvedResults.find(
        (r) => r.id === canonicalId || (r.part === q.part && Number(r.question) === Number(q.question))
      );
      if (
        !forceRefresh &&
        existing &&
        existing.confidence !== "pending" &&
        existing.answer &&
        existing.answer !== "Lỗi kết nối" &&
        existing.answer !== "Cần kiểm tra" &&
        existing.answer !== "Đã dừng"
      ) {
        upsertQuestionAndResult(normalizedQ, existing);
        return;
      }

      const pendingItem = {
        id: canonicalId,
        part: q.part || "I",
        question: q.question || 1,
        type: q.type,
        answer: "Đang chờ...",
        subAnswers: null,
        snippet: "",
        summary: "Đang chờ đến lượt tra trực tiếp từ code F12...",
        confidence: "pending",
        logs: [
          `[${ts}] Đã đọc F12 [Phần ${q.part || "I"}] Câu ${q.question || 1}: ${(q.rawHtml || "").length} chars HTML, ${Array.isArray(q.images) ? q.images.length : 0} ảnh.`
        ]
      };
      upsertQuestionAndResult(normalizedQ, pendingItem);
    });
    renderHudItems();
    if (!forceRefresh) {
      EspLocator.sync(solvedResults);
    }
  }

  function renderHudItems() {
    ensureHudElement();
    const body = queryHud("#gogi-hud-body");
    if (!body) return;
    const prevScrollTop = body.scrollTop;
    const items = solvedResults || [];

    if (items.length === 0) {
      body.innerHTML = `
        <div class="hud-empty">
          Chưa có đáp án.
          <span class="hud-empty-sub">
            Bấm <b>Alt + S</b> để đọc code F12 & tra nhanh cả bài.<br>
            Bấm <b>Alt + C</b> để khoanh vùng chụp 1 câu hỏi bất kỳ.
          </span>
        </div>`;
      return;
    }

    const filtered = items.filter((it) => {
      if (activeTabFilter === "all") return true;
      if (activeTabFilter === "I") return it.part === "I" || it.type === "multiple_choice";
      if (activeTabFilter === "II") return it.part === "II" || it.type === "true_false";
      if (activeTabFilter === "III") return it.part === "III" || it.type === "short_answer";
      return true;
    });

    if (filtered.length === 0) {
      body.innerHTML = `<div class="hud-empty">Không có câu hỏi nào trong phần này.</div>`;
      return;
    }

    let p1Count = 0;
    let p2Count = 0;
    let p3Count = 0;
    items.forEach((it) => {
      if (it.part === "II" || it.type === "true_false") p2Count++;
      else if (it.part === "III" || it.type === "short_answer") p3Count++;
      else p1Count++;
    });

    const listHtml = filtered
      .map((it) => {
        const type = it.type || (it.subAnswers ? "true_false" : "multiple_choice");
        let answerBlock = "";

        const isExplainOpen = debugExpandedIds.has(it.id);
        const formattedSummary = it.summary
          ? MathRenderer.renderToHtml(it.summary)
          : "";

        const explainBtnHtml = formattedSummary
          ? `
            <button type="button" class="hud-mini-btn gogi-toggle-explain-btn ${isExplainOpen ? "active" : ""}" data-qid="${escapeHtml(it.id)}" title="Xem / Ẩn lời giải chi tiết">
              ${isExplainOpen ? HUD_ICONS.chevronUp(12) : HUD_ICONS.bookOpen(12)}
              <span>${isExplainOpen ? "Thu gọn" : "Giải thích"}</span>
            </button>
          `
          : "";

        const retryBtnHtml = `
          <button type="button" class="hud-mini-btn gogi-retry-q-btn" data-qid="${escapeHtml(it.id)}" title="Giải lại câu này">
            ${HUD_ICONS.rotateCw(11)}
            <span>Giải lại</span>
          </button>
        `;

        if (type === "true_false") {
          let subHtml = "";
          if (it.subAnswers && typeof it.subAnswers === "object") {
            subHtml = Object.entries(it.subAnswers)
              .map(([key, val]) => {
                const isTrue = val === "Đ" || val === "true" || val === true || /đúng|true/i.test(String(val));
                const icon = isTrue ? "✓" : "✗";
                const text = isTrue ? "Đúng" : "Sai";
                return `
                  <div class="gogi-tf-chip ${isTrue ? "true" : "false"}">
                    <span>${key.toUpperCase()}:</span>
                    <span>${icon} ${text}</span>
                  </div>
                `;
              })
              .join("");
          } else {
            subHtml = `<span style="font-weight: 600; color: var(--hud-muted);">${escapeHtml(it.answer)}</span>`;
          }

          answerBlock = `
            <div class="hud-q-row">
              <div style="display: flex; flex-wrap: wrap; gap: 4px;">${subHtml}</div>
              <div class="hud-q-actions">
                ${explainBtnHtml}
                ${retryBtnHtml}
              </div>
            </div>
          `;
        } else if (type === "short_answer") {
          const renderedShortAns = MathRenderer.renderToHtml(it.answer);
          answerBlock = `
            <div class="hud-q-row">
              <div>
                <span class="gogi-ans-label">Đáp số:</span>
                <span class="gogi-ans-short">${renderedShortAns}</span>
              </div>
              <div class="hud-q-actions">
                <button type="button" class="hud-mini-btn gogi-copy-ans-btn" data-ans="${escapeHtml(it.answer)}">
                  ${HUD_ICONS.copy(11)}
                  <span>Copy</span>
                </button>
                ${explainBtnHtml}
                ${retryBtnHtml}
              </div>
            </div>
          `;
        } else {
          const cleanSnippet =
            it.snippet && !/^(n\/a|null|undefined|none)$/i.test(String(it.snippet).trim())
              ? String(it.snippet).trim()
              : "";
          const renderedSnippet = cleanSnippet ? MathRenderer.renderToHtml(cleanSnippet) : "";
          const snippetHtml = renderedSnippet
            ? `<span class="gogi-ans-snippet">${renderedSnippet}</span>`
            : "";

          const cleanAnswerLetter = escapeHtml(it.answer).replace(/^[\.\:\s\-]+/, "");

          answerBlock = `
            <div class="hud-q-row">
              <div style="word-break: break-word; line-height: 1.55;">
                <span class="gogi-ans-label">Đáp án:</span>
                <span class="gogi-ans-badge">${cleanAnswerLetter}</span>
                ${snippetHtml}
              </div>
              <div class="hud-q-actions">
                <button type="button" class="hud-mini-btn gogi-copy-ans-btn" data-ans="${cleanAnswerLetter}">
                  ${HUD_ICONS.copy(11)}
                  <span>Copy</span>
                </button>
                ${explainBtnHtml}
                ${retryBtnHtml}
              </div>
            </div>
          `;
        }

        const srcQForF12 = scannedQuestions.find((sq) => sq.id === it.id);
        const f12HtmlSnippet =
          srcQForF12 && srcQForF12.rawHtml
            ? `<details class="hud-f12-details">
                <summary>${HUD_ICONS.code(11)}<span>Xem code F12 đã đọc (${srcQForF12.rawHtml.length} ký tự)</span></summary>
                <pre class="hud-f12-pre">${escapeHtml(srcQForF12.rawHtml)}</pre>
              </details>`
            : "";

        const summaryHtml =
          isExplainOpen && (formattedSummary || f12HtmlSnippet)
            ? `<div class="hud-explain-box">${formattedSummary}${f12HtmlSnippet}</div>`
            : "";

        return `
          <div class="hud-q-card">
            <div class="hud-q-head">
              <span class="hud-q-title">Câu ${it.question}</span>
            </div>
            ${answerBlock}
            ${summaryHtml}
          </div>
        `;
      })
      .join("");

    const completedCount = items.filter((it) => it.confidence !== "pending").length;

    body.innerHTML = `
      <div class="hud-summary-bar">
        ${HUD_ICONS.check(12)}
        <span>Đã giải ${completedCount}/${items.length} câu (${p1Count} TN • ${p2Count} Đ/S • ${p3Count} TRLN)</span>
      </div>
      <div>${listHtml}</div>
    `;
    body.scrollTop = prevScrollTop;

    body.querySelectorAll(".gogi-copy-ans-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const text = btn.getAttribute("data-ans") || "";
        navigator.clipboard.writeText(text);
        if (!btn.dataset.origHtml) {
          btn.dataset.origHtml = btn.innerHTML;
        }
        btn.innerHTML = `${HUD_ICONS.check(11)}<span>Đã copy</span>`;
        btn.style.color = "var(--hud-mc-fg)";
        btn.style.borderColor = "var(--hud-mc-border)";
        setTimeout(() => {
          btn.innerHTML = btn.dataset.origHtml;
          btn.style.color = "";
          btn.style.borderColor = "";
        }, 1200);
      });
    });

    body.querySelectorAll(".gogi-retry-q-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const qId = btn.getAttribute("data-qid");
        if (qId) reSolveSingleQuestionById(qId);
      });
    });

    body.querySelectorAll(".gogi-toggle-explain-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const qId = btn.getAttribute("data-qid");
        if (!qId) return;
        if (debugExpandedIds.has(qId)) {
          debugExpandedIds.delete(qId);
        } else {
          debugExpandedIds.add(qId);
        }
        renderHudItems();
      });
    });
  }

  function copyAllAnswers() {
    if (!solvedResults || solvedResults.length === 0) return;

    let output = "=== BẢNG ĐÁP ÁN GOGI BOT V1 ===\n\n";

    const p1 = solvedResults.filter((it) => it.part === "I" || it.type === "multiple_choice");
    const p2 = solvedResults.filter((it) => it.part === "II" || it.type === "true_false");
    const p3 = solvedResults.filter((it) => it.part === "III" || it.type === "short_answer");

    if (p1.length > 0) {
      output += "--- PHẦN I: TRẮC NGHIỆM ---\n";
      p1.forEach((it) => {
        output += `Câu ${it.question}: ${it.answer}${it.snippet ? ` (${it.snippet})` : ""}\n`;
      });
      output += "\n";
    }

    if (p2.length > 0) {
      output += "--- PHẦN II: ĐÚNG / SAI ---\n";
      p2.forEach((it) => {
        let sub = it.answer;
        if (it.subAnswers && typeof it.subAnswers === "object") {
          sub = Object.entries(it.subAnswers)
            .map(([k, v]) => `${k.toUpperCase()}-${v === "Đ" ? "Đúng" : "Sai"}`)
            .join(" | ");
        }
        output += `Câu ${it.question}: ${sub}\n`;
      });
      output += "\n";
    }

    if (p3.length > 0) {
      output += "--- PHẦN III: TRẢ LỜI NGẮN ---\n";
      p3.forEach((it) => {
        output += `Câu ${it.question}: ${it.answer}\n`;
      });
      output += "\n";
    }

    navigator.clipboard.writeText(output.trim());
    showStatusBanner("Đã sao chép toàn bộ bảng đáp án vào bộ nhớ tạm!", "success", 3000);
  }

  // ============================================================================
  // 6. BANNER THÔNG BÁO (STATUS BANNER) & TIỆN ÍCH
  // ============================================================================
  let statusBannerTimeout = null;

  function applyBannerTheme(bannerEl = null) {
    const banner = bannerEl || document.getElementById("gogi-status-banner");
    if (!banner) return;
    const type = banner.dataset.type || "info";
    const isLight = uiSettings.ui_theme === "light";

    banner.style.background = isLight ? "rgba(255, 255, 255, 0.88)" : "rgba(15, 17, 22, 0.88)";
    banner.style.backdropFilter = "blur(16px) saturate(160%)";
    banner.style.webkitBackdropFilter = "blur(16px) saturate(160%)";
    banner.style.boxShadow = isLight
      ? "0 10px 30px rgba(15, 23, 42, 0.14)"
      : "0 10px 30px rgba(0, 0, 0, 0.45)";

    if (type === "loading") {
      banner.style.border = isLight ? "1px solid rgba(37, 99, 235, 0.35)" : "1px solid rgba(96, 165, 250, 0.4)";
      banner.style.color = isLight ? "#1D4ED8" : "#60A5FA";
    } else if (type === "success") {
      banner.style.border = isLight ? "1px solid rgba(22, 163, 74, 0.35)" : "1px solid rgba(74, 222, 128, 0.4)";
      banner.style.color = isLight ? "#15803D" : "#4ADE80";
    } else if (type === "warning") {
      banner.style.border = isLight ? "1px solid rgba(217, 119, 6, 0.38)" : "1px solid rgba(251, 191, 36, 0.4)";
      banner.style.color = isLight ? "#B45309" : "#FBBF24";
    } else if (type === "info") {
      banner.style.border = isLight ? "1px solid rgba(15, 23, 42, 0.14)" : "1px solid rgba(255, 255, 255, 0.16)";
      banner.style.color = isLight ? "#0F1115" : "#F3F4F6";
    } else {
      banner.style.border = isLight ? "1px solid rgba(220, 38, 38, 0.35)" : "1px solid rgba(248, 113, 113, 0.4)";
      banner.style.color = isLight ? "#DC2626" : "#F87171";
    }
  }

  function showStatusBanner(text, type = "info", duration = 4000) {
    if (!uiSettings.enableStatusBanner) return;
    let banner = document.getElementById("gogi-status-banner");
    if (!banner) {
      banner = document.createElement("div");
      banner.id = "gogi-status-banner";
      banner.style.cssText = `
        position: fixed;
        bottom: 24px;
        left: 50%;
        transform: translateX(-50%);
        padding: 7px 14px;
        border-radius: 999px;
        font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        font-size: 12px;
        font-weight: 500;
        z-index: 2147483647;
        transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        display: flex;
        align-items: center;
        gap: 8px;
        pointer-events: none;
      `;
      const container = ensureHostMounted();
      (container || document.documentElement).appendChild(banner);
    } else {
      ensureHostMounted();
    }

    banner.dataset.type = type;
    applyBannerTheme(banner);

    banner.textContent = text;
    banner.style.opacity = "1";
    banner.style.display = "flex";

    if (statusBannerTimeout) clearTimeout(statusBannerTimeout);
    if (duration > 0) {
      statusBannerTimeout = setTimeout(() => {
        hideStatusBanner();
      }, duration);
    }
  }

  function hideStatusBanner(immediate = false) {
    if (statusBannerTimeout) {
      clearTimeout(statusBannerTimeout);
      statusBannerTimeout = null;
    }
    const banner = document.getElementById("gogi-status-banner");
    if (banner) {
      banner.style.opacity = "0";
      if (immediate) {
        banner.style.display = "none";
      } else {
        setTimeout(() => {
          const b = document.getElementById("gogi-status-banner");
          if (b && b.style.opacity === "0") {
            b.style.display = "none";
          }
        }, 250);
      }
    }
  }

  function makeDraggable(element, handle) {
    let pos1 = 0,
      pos2 = 0,
      pos3 = 0,
      pos4 = 0;
    handle.onmousedown = dragMouseDown;

    function dragMouseDown(e) {
      if (
        e.target &&
        typeof e.target.closest === "function" &&
        e.target.closest("button, input, label, select, a, .hud-no-drag")
      ) {
        return;
      }
      e.preventDefault();
      pos3 = e.clientX;
      pos4 = e.clientY;
      document.onmouseup = closeDragElement;
      document.onmousemove = elementDrag;
    }

    function elementDrag(e) {
      e.preventDefault();
      pos1 = pos3 - e.clientX;
      pos2 = pos4 - e.clientY;
      pos3 = e.clientX;
      pos4 = e.clientY;

      let newTop = element.offsetTop - pos2;
      let newLeft = element.offsetLeft - pos1;

      newTop = Math.max(10, Math.min(window.innerHeight - 80, newTop));
      newLeft = Math.max(10, Math.min(window.innerWidth - element.offsetWidth - 10, newLeft));

      element.style.top = newTop + "px";
      element.style.left = newLeft + "px";
      element.style.right = "auto";
    }

    function closeDragElement() {
      document.onmouseup = null;
      document.onmousemove = null;
    }
  }

  function makeResizable(element, shadowRoot = null, shellEl = null) {
    const queryRoot = shadowRoot || element;
    const gripHost = shellEl || element;
    const bodyEl = queryRoot.querySelector("#gogi-hud-body");
    const handles = [
      { dir: "r", css: "position:absolute;top:0;right:0;width:6px;height:100%;cursor:ew-resize;z-index:10;" },
      { dir: "l", css: "position:absolute;top:0;left:0;width:6px;height:100%;cursor:ew-resize;z-index:10;" },
      { dir: "b", css: "position:absolute;bottom:0;left:0;width:100%;height:6px;cursor:ns-resize;z-index:10;" },
      {
        dir: "br",
        css: "position:absolute;bottom:0;right:0;width:14px;height:14px;cursor:nwse-resize;z-index:12;display:flex;align-items:flex-end;justify-content:flex-end;padding:1px 2px;color:#64748b;font-size:9px;line-height:1;user-select:none;",
        text: "◢"
      },
      {
        dir: "bl",
        css: "position:absolute;bottom:0;left:0;width:14px;height:14px;cursor:nesw-resize;z-index:12;"
      }
    ];

    handles.forEach((h) => {
      const grip = document.createElement("div");
      grip.style.cssText = h.css;
      if (h.text) grip.textContent = h.text;
      grip.title = "Kéo để thay đổi kích thước bảng";
      gripHost.appendChild(grip);

      grip.addEventListener("mousedown", (e) => {
        e.preventDefault();
        e.stopPropagation();

        const rect = element.getBoundingClientRect();
        const startX = e.clientX;
        const startY = e.clientY;
        const startW = rect.width;
        const startH = rect.height;
        const startLeft = rect.left;
        const startTop = rect.top;

        element.style.left = `${startLeft}px`;
        element.style.top = `${startTop}px`;
        element.style.right = "auto";
        element.style.maxHeight = "none";
        if (shellEl) {
          shellEl.style.maxHeight = "none";
          shellEl.style.height = "100%";
        }
        if (bodyEl) {
          bodyEl.style.maxHeight = "none";
        }

        const onMove = (ev) => {
          ev.preventDefault();
          const dx = ev.clientX - startX;
          const dy = ev.clientY - startY;

          if (h.dir.includes("r")) {
            const newW = Math.max(300, Math.min(window.innerWidth - startLeft - 10, startW + dx));
            element.style.width = `${newW}px`;
          }
          if (h.dir.includes("l")) {
            const maxLeft = startLeft + startW - 300;
            const newLeft = Math.max(10, Math.min(maxLeft, startLeft + dx));
            const newW = startW + (startLeft - newLeft);
            element.style.left = `${newLeft}px`;
            element.style.width = `${newW}px`;
          }
          if (h.dir.includes("b")) {
            const newH = Math.max(210, Math.min(window.innerHeight - startTop - 10, startH + dy));
            element.style.height = `${newH}px`;
          }
        };

        const onUp = () => {
          window.removeEventListener("mousemove", onMove, true);
          window.removeEventListener("mouseup", onUp, true);
        };

        window.addEventListener("mousemove", onMove, true);
        window.addEventListener("mouseup", onUp, true);
      });
    });
  }

  function escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
})();
