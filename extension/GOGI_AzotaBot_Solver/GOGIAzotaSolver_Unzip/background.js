// background.js - GOGi bot V1 Service Worker
// Kiến trúc: CacheManager (v4), ImageResolver, AIProvider (Auto Failover),
// ReasoningEngine (Đọc code F12 + Tra từng câu 1 lượt tốc độ cao), VerificationEngine

const DEFAULT_API_KEY = "";

const CACHE_PREFIX = "cache_v4_";

// Thứ tự ưu tiên nội bộ theo hiệu năng & tốc độ thực tế (~1-3s/câu)
const MODEL_PROFILES = {
  fast: [
    { name: "gemini-3-flash-preview", thinkingBudget: 0, timeoutMs: 10000 },
    { name: "gemini-3.5-flash", thinkingBudget: 0, timeoutMs: 9000 },
    { name: "gemini-flash-latest", thinkingBudget: 0, timeoutMs: 8500 },
    { name: "gemini-3.5-flash-lite", thinkingBudget: 0, timeoutMs: 8500 },
    { name: "gemini-3.1-flash-lite", thinkingBudget: 0, timeoutMs: 8500 },
    { name: "gemini-3.1-flash-lite-preview", thinkingBudget: 0, timeoutMs: 8500 },
    { name: "gemini-flash-lite-latest", thinkingBudget: 0, timeoutMs: 8500 }
  ],
  deep: [
    { name: "gemini-3-flash-preview", thinkingBudget: 2048, timeoutMs: 30000 },
    { name: "gemini-3.5-flash", thinkingBudget: 2048, timeoutMs: 30000 },
    { name: "gemini-flash-latest", thinkingBudget: 2048, timeoutMs: 28000 },
    { name: "gemini-flash-lite-latest", thinkingBudget: 0, timeoutMs: 18000 },
    { name: "gemini-3.5-flash-lite", thinkingBudget: 0, timeoutMs: 18000 },
    { name: "gemini-3.1-flash-lite", thinkingBudget: 0, timeoutMs: 18000 }
  ]
};

const RANKING_ORDER = {
  fast: [
    "gemini-3-flash-preview",
    "gemini-3.5-flash",
    "gemini-flash-latest",
    "gemini-3.5-flash-lite",
    "gemini-3.1-flash-lite",
    "gemini-3.1-flash-lite-preview",
    "gemini-flash-lite-latest",
    "gemini-3.8-flash"
  ],
  deep: [
    "gemini-3-flash-preview",
    "gemini-3.5-flash",
    "gemini-2.5-flash",
    "gemini-flash-latest",
    "gemini-flash-lite-latest",
    "gemini-3.5-flash-lite",
    "gemini-3.1-flash-lite",
    "gemini-3.1-pro-preview",
    "gemini-pro-latest"
  ]
};

function normalizeAccuracyMode(mode) {
  if (mode === "deep" || mode === "flash_thinking") return "deep";
  return "fast";
}

// ============================================================================
// 1. MODULE CACHE MANAGER V4 (BĂM CODE F12 + ĐÁP ÁN + HÌNH ẢNH + CHẾ ĐỘ)
// ============================================================================
class CacheManager {
  static async get(key) {
    try {
      const storageKey = `${CACHE_PREFIX}${key}`;
      const data = await chrome.storage.local.get([storageKey]);
      const entry = data[storageKey];
      if (!entry) return null;
      if (entry.expiresAt && Date.now() > entry.expiresAt) {
        await chrome.storage.local.remove([storageKey]);
        return null;
      }
      return entry.value || entry;
    } catch (_) {
      return null;
    }
  }

  static async set(key, value) {
    try {
      const storageKey = `${CACHE_PREFIX}${key}`;
      await chrome.storage.local.set({
        [storageKey]: {
          value,
          createdAt: Date.now(),
          expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000
        }
      });
    } catch (_) {}
  }

  static async clearAll() {
    try {
      const allData = await chrome.storage.local.get(null);
      const keysToRemove = Object.keys(allData).filter((k) => k.startsWith("cache_"));
      if (keysToRemove.length > 0) {
        await chrome.storage.local.remove(keysToRemove);
      }
      return keysToRemove.length;
    } catch (_) {
      return 0;
    }
  }

  static buildQuestionSignature(q, accuracyMode = "fast") {
    const mode = normalizeAccuracyMode(accuracyMode);
    const bodySig = (q.rawHtml || q.questionText || q.content || "").trim();
    const optionsSig = Array.isArray(q.options)
      ? q.options.map((o) => `${o.label}:${(o.text || "").trim()}`).join("|")
      : "";
    const statementsSig = Array.isArray(q.statements)
      ? q.statements.map((s) => `${s.label}:${(s.text || "").trim()}`).join("|")
      : "";
    const imgSig = Array.isArray(q.images)
      ? q.images.map((im) => (typeof im === "string" ? im.slice(0, 120) + im.length : "")).join("|")
      : "";
    const raw = `${mode}__${q.part || "I"}__${q.type || "mc"}__${bodySig}__${optionsSig}__${statementsSig}__${imgSig}`;
    return this.generateHash(raw);
  }

  static generateHash(str) {
    let h1 = 0xdeadbeef ^ str.length;
    let h2 = 0x41c6ce57 ^ str.length;
    for (let i = 0, ch; i < str.length; i++) {
      ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
  }
}

// ============================================================================
// 2. MODULE IMAGE RESOLVER (CHUYỂN MỌI ẢNH URL / CANVAS / BASE64 CHO AI)
// ============================================================================
class ImageResolver {
  static arrayBufferToBase64(buffer) {
    const bytes = new Uint8Array(buffer);
    const chunkSize = 0x8000;
    let binary = "";
    for (let i = 0; i < bytes.length; i += chunkSize) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
    }
    return btoa(binary);
  }

  static async resolveImageToInlineData(imgSource) {
    if (!imgSource || typeof imgSource !== "string") return null;

    if (imgSource.startsWith("data:image/")) {
      const m = imgSource.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/s);
      if (!m) return null;
      if (m[1] === "image/svg+xml") return null;
      return {
        mime_type: m[1],
        data: m[2].replace(/\s+/g, "")
      };
    }

    if (imgSource.startsWith("http://") || imgSource.startsWith("https://")) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000);
        const res = await fetch(imgSource, { signal: controller.signal, credentials: "omit" });
        clearTimeout(timeoutId);

        if (!res.ok) return null;
        const contentType = (res.headers.get("content-type") || "image/jpeg").split(";")[0].trim();
        if (!contentType.startsWith("image/") || contentType.includes("svg")) {
          return null;
        }

        const buffer = await res.arrayBuffer();
        if (buffer.byteLength < 100 || buffer.byteLength > 10 * 1024 * 1024) return null;

        return {
          mime_type: contentType,
          data: this.arrayBufferToBase64(buffer)
        };
      } catch (_) {
        return null;
      }
    }

    return null;
  }

  static async resolveQuestionImages(imagesArray) {
    if (!Array.isArray(imagesArray) || imagesArray.length === 0) return [];
    const resolved = [];
    for (const img of imagesArray.slice(0, 5)) {
      const inlineData = await this.resolveImageToInlineData(img);
      if (inlineData) {
        resolved.push(inlineData);
      }
    }
    return resolved;
  }
}

// ============================================================================
// 3. MODULE AI PROVIDER (FAILOVER TỨC THÌ + COOLDOWN + HỌC KÊNH NHANH THEO PHIÊN)
// ============================================================================
class AIProvider {
  static _SESSION_STATE_KEY = "gogi_ai_router_state_v1";
  static _discoveredCache = new Map();
  static _blockedModels = new Set();
  static _cooldownMap = new Map();
  static _lastFastModel = {};
  static _stateLoaded = false;
  static _loadPromise = null;

  static async loadRouterState() {
    if (this._stateLoaded) return;
    if (this._loadPromise) return this._loadPromise;

    this._loadPromise = (async () => {
      try {
        if (!chrome?.storage?.session?.get) return;
        const stored = await chrome.storage.session.get([this._SESSION_STATE_KEY]).catch(() => ({}));
        const state = stored?.[this._SESSION_STATE_KEY];
        if (!state || typeof state !== "object") return;

        const now = Date.now();

        if (state.cooldowns && typeof state.cooldowns === "object") {
          for (const [name, until] of Object.entries(state.cooldowns)) {
            if (typeof until === "number" && until > now) {
              const cur = this._cooldownMap.get(name) || 0;
              if (until > cur) {
                this._cooldownMap.set(name, until);
              }
            }
          }
        }

        if (Array.isArray(state.blocked)) {
          for (const name of state.blocked) {
            if (typeof name === "string" && name) {
              this._blockedModels.add(name);
            }
          }
        }

        if (state.lastFastModel && typeof state.lastFastModel === "object") {
          for (const [modeKey, entry] of Object.entries(state.lastFastModel)) {
            if (
              entry &&
              typeof entry.name === "string" &&
              typeof entry.ts === "number" &&
              now - entry.ts < 30 * 60 * 1000
            ) {
              const cur = this._lastFastModel[modeKey];
              if (!cur || cur.ts < entry.ts) {
                this._lastFastModel[modeKey] = {
                  name: entry.name,
                  latencyMs: Number(entry.latencyMs) || 0,
                  ts: entry.ts
                };
              }
            }
          }
        }

        if (state.discovered && typeof state.discovered === "object") {
          for (const [cacheKey, entry] of Object.entries(state.discovered)) {
            if (
              entry &&
              typeof entry.ts === "number" &&
              now - entry.ts < 30 * 60 * 1000 &&
              Array.isArray(entry.models) &&
              entry.models.length > 0
            ) {
              const cur = this._discoveredCache.get(cacheKey);
              if (!cur || cur.ts < entry.ts) {
                this._discoveredCache.set(cacheKey, { ts: entry.ts, models: entry.models });
              }
            }
          }
        }
      } catch (_) {
      } finally {
        this._stateLoaded = true;
        this._loadPromise = null;
      }
    })();

    return this._loadPromise;
  }

  static saveRouterState() {
    try {
      if (!chrome?.storage?.session?.set) return;
      const now = Date.now();

      const cooldowns = {};
      for (const [name, until] of this._cooldownMap.entries()) {
        if (typeof until === "number" && until > now) {
          cooldowns[name] = until;
        } else {
          this._cooldownMap.delete(name);
        }
      }

      const discovered = {};
      for (const [cacheKey, entry] of this._discoveredCache.entries()) {
        if (
          entry &&
          typeof entry.ts === "number" &&
          now - entry.ts < 30 * 60 * 1000 &&
          Array.isArray(entry.models) &&
          entry.models.length > 0
        ) {
          discovered[cacheKey] = entry;
        } else {
          this._discoveredCache.delete(cacheKey);
        }
      }

      const lastFastModel = {};
      for (const [modeKey, entry] of Object.entries(this._lastFastModel)) {
        if (entry && entry.name && typeof entry.ts === "number" && now - entry.ts < 30 * 60 * 1000) {
          lastFastModel[modeKey] = entry;
        } else {
          delete this._lastFastModel[modeKey];
        }
      }

      const payload = {
        cooldowns,
        blocked: Array.from(this._blockedModels),
        lastFastModel,
        discovered
      };
      Promise.resolve(chrome.storage.session.set({ [this._SESSION_STATE_KEY]: payload })).catch(() => {});
    } catch (_) {}
  }

  static clearPinnedModel(modelName) {
    if (!modelName) return;
    for (const modeKey of Object.keys(this._lastFastModel)) {
      if (this._lastFastModel[modeKey]?.name === modelName) {
        delete this._lastFastModel[modeKey];
      }
    }
  }

  static isInCooldown(modelName) {
    const until = this._cooldownMap.get(modelName);
    if (!until) return false;
    if (Date.now() >= until) {
      this._cooldownMap.delete(modelName);
      return false;
    }
    return true;
  }

  static setCooldown(modelName, ms) {
    this._cooldownMap.set(modelName, Date.now() + ms);
  }

  static rankModels(availableNames, mode) {
    const normMode = normalizeAccuracyMode(mode);
    const preferred = RANKING_ORDER[normMode] || RANKING_ORDER.fast;
    const isThinking = normMode === "deep";

    const specs = availableNames.map((name) => {
      const prefIdx = preferred.indexOf(name);
      const isLite = name.toLowerCase().includes("lite");
      const baseTimeout = isThinking
        ? isLite
          ? 18000
          : 30000
        : name === "gemini-3-flash-preview"
        ? 10000
        : name === "gemini-3.5-flash"
        ? 9000
        : 8500;
      const budget = isThinking && !isLite ? 2048 : 0;

      // Tính điểm ưu tiên theo thứ tự danh sách nội bộ
      let rankScore = prefIdx !== -1 ? 1000 - prefIdx * 20 : 100;
      if (/gemini-3\.[67]-flash/i.test(name) && prefIdx === -1) {
        rankScore -= 50;
      }

      return {
        name,
        thinkingBudget: budget,
        timeoutMs: baseTimeout,
        rankScore
      };
    });

    return specs.sort((a, b) => b.rankScore - a.rankScore);
  }

  static async getCandidateModels(apiKey, accuracyMode = "fast") {
    await this.loadRouterState();
    const normMode = normalizeAccuracyMode(accuracyMode);
    const cacheKey = `${apiKey.slice(-8)}_${normMode}`;
    const cached = this._discoveredCache.get(cacheKey);
    if (cached && Date.now() - cached.ts < 30 * 60 * 1000 && cached.models.length > 0) {
      return cached.models;
    }

    const fallbackList = MODEL_PROFILES[normMode] || MODEL_PROFILES.fast;

    try {
      const listUrl = "https://generativelanguage.googleapis.com/v1beta/models";
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      let res = null;
      let data = null;
      try {
        res = await fetch(listUrl, { signal: controller.signal, headers: { "x-goog-api-key": apiKey }, cache: "no-store" });
        if (res.ok) {
          data = await res.json();
        }
      } finally {
        clearTimeout(timeoutId);
      }

      if (res && res.ok && data) {
        const rawModels = Array.isArray(data?.models) ? data.models : [];
        const validNames = rawModels
          .filter((m) => {
            const name = (m.name || "").replace(/^models\//, "").toLowerCase();
            const methods = m.supportedGenerationMethods || [];
            if (!methods.includes("generateContent")) return false;
            if (!name.startsWith("gemini-")) return false;
            if (
              /customtools|live|deep-research|embedding|aqa|imagen|veo|tts|audio|robotics|computer-use|nano|gemma|transcribe|omni|argon|carbon|hydrogen|neon|-image/i.test(
                name
              )
            ) {
              return false;
            }
            return true;
          })
          .map((m) => m.name.replace(/^models\//, ""));

        if (validNames.length > 0) {
          const ranked = this.rankModels(validNames, normMode).slice(0, 8);
          this._discoveredCache.set(cacheKey, { ts: Date.now(), models: ranked });
          this.saveRouterState();
          return ranked;
        }
      }
    } catch (_) {}

    return fallbackList;
  }

  static async executeWithRetry(apiKey, requestPayload, accuracyMode = "fast", onStatusUpdate = null) {
    const normMode = normalizeAccuracyMode(accuracyMode);
    await this.loadRouterState();
    const rawModels = await this.getCandidateModels(apiKey, normMode);

    // Ưu tiên các kênh khả dụng chưa trong thời gian cooldown; nếu tất cả đang cooldown thì thử fallback
    let candidates = rawModels.filter((m) => !this._blockedModels.has(m.name) && !this.isInCooldown(m.name));
    if (candidates.length === 0) {
      candidates = rawModels.filter((m) => !this._blockedModels.has(m.name));
    }
    if (candidates.length === 0) {
      this._blockedModels.clear();
      this._cooldownMap.clear();
      this._lastFastModel = {};
      this.saveRouterState();
      candidates = [...rawModels];
    }

    const pinned = this._lastFastModel[normMode];
    if (pinned && pinned.name && Date.now() - pinned.ts < 30 * 60 * 1000 && candidates.length > 1) {
      const pIdx = candidates.findIndex((m) => m.name === pinned.name);
      if (pIdx > 0) {
        const [pinnedSpec] = candidates.splice(pIdx, 1);
        candidates.unshift(pinnedSpec);
      }
    }

    let lastError = null;
    let sawOnlyTransient = true;

    for (let pass = 0; pass < 2; pass++) {
      if (pass === 1) {
        if (!sawOnlyTransient) break;
        if (typeof onStatusUpdate === "function") {
          onStatusUpdate("Hệ thống đang bận nhẹ, tự động thử lại sau ít giây...");
        }
        await new Promise((r) => setTimeout(r, 2500));
        candidates = rawModels.filter((m) => !this._blockedModels.has(m.name));
      }

      for (const modelSpec of candidates) {
        const modelName = modelSpec.name;
        if (this._blockedModels.has(modelName)) continue;

        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent`;
        let disableThinking = modelSpec.thinkingBudget <= 0;

        for (let localTry = 0; localTry < 2; localTry++) {
          const reqStart = Date.now();
          try {
            if (typeof onStatusUpdate === "function") {
              onStatusUpdate("Đang tra câu hỏi...");
            }

            const body = JSON.parse(JSON.stringify(requestPayload));
            if (!disableThinking && modelSpec.thinkingBudget > 0) {
              body.generationConfig = {
                ...body.generationConfig,
                thinkingConfig: { thinkingBudget: modelSpec.thinkingBudget }
              };
            }

            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), modelSpec.timeoutMs || 8500);
            let response = null;
            let data = null;
            try {
              response = await fetch(endpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
                body: JSON.stringify(body),
                signal: controller.signal,
                cache: "no-store"
              });
              data = await response.json().catch(() => null);
            } finally {
              clearTimeout(timeoutId);
            }

            if (!response.ok) {
              const msg = data?.error?.message || "";

              if (response.status === 401 || response.status === 403 || /API_KEY_INVALID|API key not valid/i.test(msg)) {
                throw new Error("API Key không hợp lệ hoặc đã bị khóa. Vui lòng kiểm tra lại API Key!");
              }

              if (response.status === 404 || /not found|not supported|no longer available|deprecated/i.test(msg)) {
                this._blockedModels.add(modelName);
                this.clearPinnedModel(modelName);
                this.saveRouterState();
                lastError = new Error("Không thể kết nối máy chủ xử lý, vui lòng thử lại.");
                break;
              }

              if (response.status === 400 && !disableThinking && /thinking/i.test(msg)) {
                disableThinking = true;
                continue;
              }
              if (response.status === 400) {
                sawOnlyTransient = false;
                lastError = new Error("Dữ liệu câu hỏi không hợp lệ để xử lý.");
                break;
              }

              if (response.status === 429 || response.status === 503) {
                const isZeroQuota = /limit:\s*0\b/i.test(msg);
                const isDailyExhausted = /per day|daily/i.test(msg);
                if (isZeroQuota || isDailyExhausted) {
                  this._blockedModels.add(modelName);
                  this.clearPinnedModel(modelName);
                  this.saveRouterState();
                  lastError = new Error(
                    response.status === 429
                      ? "Hệ thống đang quá tải yêu cầu, vui lòng thử lại sau ít giây."
                      : "Máy chủ xử lý đang bận, vui lòng thử lại sau ít giây."
                  );
                  break;
                }
                if (response.status === 503) {
                  lastError = new Error("Máy chủ xử lý đang bận, vui lòng thử lại sau ít giây.");
                  this.setCooldown(modelName, 8 * 60 * 1000);
                  this.clearPinnedModel(modelName);
                  this.saveRouterState();
                  break;
                }
                lastError = new Error("Hệ thống đang quá tải yêu cầu, vui lòng thử lại sau ít giây.");
                this.setCooldown(modelName, 25 * 1000);
                this.clearPinnedModel(modelName);
                this.saveRouterState();
                break;
              }

              lastError = new Error("Không thể kết nối máy chủ xử lý, vui lòng thử lại.");
              break;
            }

            const candidate = data?.candidates?.[0];
            const parts = candidate?.content?.parts || [];
            // Nối toàn bộ các parts không phải thought
            const text = parts
              .filter((p) => typeof p.text === "string" && !p.thought)
              .map((p) => p.text)
              .join("")
              .trim();

            if (!text) {
              if (candidate?.finishReason === "SAFETY") {
                throw new Error("Nội dung bị chặn bởi bộ lọc an toàn.");
              }
              throw new Error("Không nhận được kết quả xử lý.");
            }

            const elapsed = Date.now() - reqStart;
            const fastThreshold = normMode === "deep" ? 18000 : 7500;
            const slowThreshold = normMode === "deep" ? 22000 : 9000;
            if (elapsed <= fastThreshold) {
              this._lastFastModel[normMode] = { name: modelName, latencyMs: elapsed, ts: Date.now() };
              this.saveRouterState();
            } else if (elapsed > slowThreshold && this._lastFastModel[normMode]?.name === modelName) {
              this.clearPinnedModel(modelName);
              this.saveRouterState();
            }

            return { text };
          } catch (err) {
            const errMsg = err?.message || "";
            if (/API Key không hợp lệ/i.test(errMsg)) {
              throw err;
            }
            if (err.name === "AbortError") {
              lastError = new Error("Yêu cầu xử lý quá thời gian phản hồi.");
              this.setCooldown(modelName, 8 * 60 * 1000);
              this.clearPinnedModel(modelName);
              this.saveRouterState();
              break;
            }
            if (
              errMsg === "Nội dung bị chặn bởi bộ lọc an toàn." ||
              errMsg === "Không nhận được kết quả xử lý."
            ) {
              lastError = err;
            } else {
              lastError = new Error("Lỗi kết nối mạng khi xử lý câu hỏi.");
            }
            this.setCooldown(modelName, 60 * 1000);
            this.clearPinnedModel(modelName);
            this.saveRouterState();
            break;
          }
        }
      }
    }

    throw lastError || new Error("Hệ thống hiện không thể phản hồi, vui lòng thử lại.");
  }
}

// ============================================================================
// 4. MODULE REASONING ENGINE (ĐỌC CODE F12 + TRA 1 LƯỢT TRỰC TIẾP)
// ============================================================================
const WEB_FAST_SYSTEM_INSTRUCTION = `Bạn là trợ lý giải bài tập trực tiếp cho học sinh Việt Nam: NHANH, GỌN, CHÍNH XÁC TUYỆT ĐỐI.
Đầu vào là đoạn code HTML hiển thị trực tiếp (F12 Elements) của MỘT câu hỏi (có thể kèm ảnh đính kèm tương ứng <img data-img="1">, <img data-img="2">...).

QUY TẮC ĐỌC CODE F12 & GIẢI CHUẨN XÁC:
1. Đọc kỹ toàn bộ cấu trúc HTML: công thức toán $LaTeX$, bảng <table>/<tr>/<td>, số mũ <sup>, chỉ số dưới <sub>, và từ khóa in đậm/nhấn mạnh (SAI, KHÔNG, KHÔNG ĐÚNG, NGOẠI TRỪ, ĐÚNG NHẤT).
2. Nếu có <img data-img="k">, đối chiếu đúng với Ảnh đính kèm số #k (xem kỹ hình nằm ở đề bài hay ở từng phương án A, B, C, D).
3. Với Trắc nghiệm (A, B, C, D): Ghép đúng chữ cái A/B/C/D đi cặp với nội dung trong code HTML (kể cả khi không có dấu chấm sau A/B/C/D). Tính nhẩm/giải nhanh rồi đối chiếu chốt đúng chữ cái.
4. Với Đúng / Sai: Phân tích độc lập từng mệnh đề a), b), c), d) là Đ (Đúng) hay S (Sai). Không đánh đồng các ý với nhau.
5. Với Trả lời ngắn (TLN): Tính ra đáp số cuối cùng gọn sạch (số nguyên, thập phân dùng dấu chấm, phân số rút gọn hoặc biểu thức ngắn), chú ý đơn vị và yêu cầu làm tròn.

ĐỊNH DẠNG KẾT QUẢ BẮT BUỘC Ở CUỐI CÂU TRẢ LỜI (KHÔNG in đậm tên nhãn, viết đúng tên nhãn ở đầu dòng):
LOI_GIAI: <giải thích ngắn gọn 1-4 dòng; với Đúng/Sai giải ngắn từng ý a, b, c, d>
DAP_AN: <chỉ 1 chữ cái A/B/C/D cho trắc nghiệm; hoặc "a-Đ, b-S, c-Đ, d-S" cho Đúng/Sai; hoặc đáp số gọn cho Trả lời ngắn>
NOI_DUNG: <chép ngắn gọn biểu thức/nội dung của phương án đúng (giữ nguyên LaTeX $...$ nếu có phân số/căn/mũ/ký hiệu tập hợp) khi là Trắc nghiệm, để trống nếu Đúng/Sai hoặc Trả lời ngắn>`;

const SNIP_EXTRA_INSTRUCTION = `
Với câu hỏi khoanh vùng ảnh chụp màn hình, bổ sung thêm 3 nhãn ở cuối:
SO_CAU: <số thứ tự câu đọc được từ ảnh/đề, ví dụ 1>
PHAN: <I, II hoặc III>
DANG_CAU: <multiple_choice, true_false hoặc short_answer>`;

class ReasoningEngine {
  static buildWebStylePromptParts(q, resolvedImages) {
    const parts = [];
    const lines = [];

    if (q.isSnip) {
      lines.push(`Hãy đọc kỹ câu hỏi trong ảnh chụp đính kèm và giải nhanh, chính xác.`);
      if (q.detectedQuestion) {
        lines.push(`Gợi ý vị trí từ trang: Phần ${q.detectedPart || "I"} - Câu ${q.detectedQuestion}`);
      }
      if (q.questionText && !q.questionText.startsWith("Đọc kỹ toàn bộ đề bài")) {
        lines.push(`Text phụ trợ quanh vùng chụp:\n${q.questionText}`);
      }
    } else {
      const partLabel = q.part || "I";
      const typeLabel =
        q.type === "true_false"
          ? "Đúng/Sai (4 mệnh đề a, b, c, d)"
          : q.type === "short_answer"
          ? "Trả lời ngắn"
          : q.type === "essay"
          ? "Tự luận"
          : "Trắc nghiệm 4 phương án A, B, C, D";
      lines.push(`[Phần ${partLabel} - Câu ${q.question || 1}] (Dạng nhận diện: ${typeLabel})`);

      if (q.rawHtml && q.rawHtml.trim().length > 0) {
        lines.push(`\nCode HTML hiển thị (F12) của câu hỏi:\n\`\`\`html\n${q.rawHtml}\n\`\`\``);
      } else {
        lines.push(`\nNội dung câu hỏi:\n${q.questionText || q.content || "(Xem ảnh đính kèm)"}`);
        if (q.type === "true_false" && Array.isArray(q.statements) && q.statements.length > 0) {
          lines.push(`\nCác mệnh đề:`);
          q.statements.forEach((st) => lines.push(`  ${st.label}) ${st.text}`));
        } else if (Array.isArray(q.options) && q.options.length > 0) {
          lines.push(`\nCác phương án:`);
          q.options.forEach((opt) => lines.push(`  ${opt.label}: ${opt.text}`));
        }
      }
    }

    parts.push({ text: lines.join("\n") });

    if (Array.isArray(resolvedImages) && resolvedImages.length > 0) {
      resolvedImages.forEach((imgData, idx) => {
        parts.push({
          text: `[Ảnh đính kèm #${idx + 1}${q.isSnip ? "" : ` (tương ứng <img data-img="${idx + 1}"> nếu có trong HTML)`}]:`
        });
        parts.push({
          inline_data: imgData
        });
      });
    }

    return parts;
  }

  /**
   * Tra nhanh 1 câu hỏi qua Gemini API trực tiếp (không qua server bản quyền)
   */
  static async solveSingleQuestionWebStyle(apiKey, q, accuracyMode = "fast", onStatusUpdate = null) {
    const mode = normalizeAccuracyMode(accuracyMode);
    const logs = [];
    const emitLog = (msg) => {
      const ts = new Date().toLocaleTimeString("vi-VN", { hour12: false });
      logs.push(`[${ts}] ${msg}`);
      if (typeof onStatusUpdate === "function") {
        onStatusUpdate(msg);
      }
    };

    emitLog(`Đọc câu hỏi [Phần ${q.part || "I"}] Câu ${q.question || 1}...`);

    const resolvedImages =
      Array.isArray(q.images) && q.images.length > 0
        ? await ImageResolver.resolveQuestionImages(q.images)
        : [];

    const parts = this.buildWebStylePromptParts(q, resolvedImages).map((p) =>
      p.inline_data
        ? { inlineData: { mimeType: p.inline_data.mime_type, data: p.inline_data.data } }
        : p
    );

    emitLog("Đang phân tích đáp án...");

    const payload = {
      systemInstruction: {
        parts: [{ text: WEB_FAST_SYSTEM_INSTRUCTION + (q.isSnip ? SNIP_EXTRA_INSTRUCTION : "") }]
      },
      contents: [{ role: "user", parts }],
      generationConfig: { temperature: 0.15, maxOutputTokens: 8192 }
    };

    const { text } = await AIProvider.executeWithRetry(apiKey, payload, mode, onStatusUpdate);

    const parsed = VerificationEngine.parseWebStyleResponse(text, q);
    parsed.logs = logs;
    emitLog(`Hoàn tất → ${parsed.answer}`);
    return parsed;
  }
}

// ============================================================================
// 5. MODULE VERIFICATION ENGINE (BÓC TÁCH NHÃN WEB & KIỂM TRA NHẤT QUÁN)
// ============================================================================
class VerificationEngine {
  static normalizeMathString(str) {
    if (!str) return "";
    return String(str)
      .toLowerCase()
      .replace(/\$/g, "")
      .replace(/\\(?:mathrm|text|mathbf|left|right|displaystyle)\b/g, "")
      .replace(/\s+/g, "")
      .replace(/[.,;]+$/, "");
  }

  static extractLabeledField(text, label, stopLabels) {
    const stopGroup = stopLabels.join("|");
    const regex = new RegExp(
      `(?:^|\\n)\\s*(?:[-*]\\s*)?(?:\\*\\*)?${label}(?:\\*\\*)?\\s*[:\\-]\\s*([\\s\\S]*?)(?=\\n\\s*(?:[-*]\\s*)?(?:\\*\\*)?(?:${stopGroup})(?:\\*\\*)?\\s*[:\\-]|$)`,
      "i"
    );
    const m = text.match(regex);
    if (!m) return "";
    return m[1].replace(/^\*\*|\*\*$/g, "").trim();
  }

  static parseWebStyleResponse(rawText, sourceQ) {
    const raw = String(rawText || "").trim();
    const ALL_LABELS = ["LOI_GIAI", "DAP_AN", "NOI_DUNG", "SO_CAU", "PHAN", "DANG_CAU"];

    let loiGiai = this.extractLabeledField(raw, "LOI_GIAI", ALL_LABELS);
    let dapAnRaw = this.extractLabeledField(raw, "DAP_AN", ALL_LABELS);
    let noiDungRaw = this.extractLabeledField(raw, "NOI_DUNG", ALL_LABELS);
    const soCauRaw = this.extractLabeledField(raw, "SO_CAU", ALL_LABELS);
    const phanRaw = this.extractLabeledField(raw, "PHAN", ALL_LABELS);
    const dangCauRaw = this.extractLabeledField(raw, "DANG_CAU", ALL_LABELS);

    // Fallback nếu phản hồi tự nhiên nhưng không gắn nhãn LOI_GIAI / DAP_AN
    if (!dapAnRaw) {
      const altMatch =
        raw.match(/(?:đáp\s*án(?:\s*đúng)?(?:\s*là)?|chọn(?:\s*phương\s*án)?|kết\s*luận)\s*[:\-]?\s*\*?\*?\s*([^\n*]+)/i) ||
        raw.match(/\n\s*([A-D])\s*$/i);
      if (altMatch) {
        dapAnRaw = altMatch[1].trim();
      }
    }
    if (!loiGiai && raw) {
      // Lấy phần giải thích trước DAP_AN
      const beforeAns = raw.split(/\n\s*(?:\*\*)?DAP_AN(?:\*\*)?\s*[:\-]/i)[0].trim();
      loiGiai = beforeAns.replace(/^(?:\*\*)?LOI_GIAI(?:\*\*)?\s*[:\-]\s*/i, "").trim();
    }

    // Xác định loại câu hỏi thực tế
    let type = sourceQ.type || "multiple_choice";
    if (sourceQ.isSnip) {
      if (/true_false|đúng\s*\/?\s*sai/i.test(dangCauRaw)) {
        type = "true_false";
      } else if (/short_answer|trả\s*lời\s*ngắn/i.test(dangCauRaw)) {
        type = "short_answer";
      } else if (/multiple_choice|trắc\s*nghiệm/i.test(dangCauRaw)) {
        type = "multiple_choice";
      } else if (/\ba\s*-\s*[ĐSđs]/i.test(dapAnRaw)) {
        type = "true_false";
      }
    }

    // Xác định Phần & Số câu
    let part = sourceQ.part || (type === "true_false" ? "II" : type === "short_answer" ? "III" : "I");
    if (sourceQ.isSnip) {
      const candPart = (sourceQ.detectedPart || phanRaw || "").toUpperCase().replace(/[^I1-3]/g, "");
      if (candPart === "II" || candPart === "2") part = "II";
      else if (candPart === "III" || candPart === "3") part = "III";
      else if (candPart === "I" || candPart === "1") part = "I";
      else part = type === "true_false" ? "II" : type === "short_answer" ? "III" : "I";
    }

    let qNum = Number(sourceQ.question) || 1;
    if (sourceQ.isSnip) {
      const domQ = Number(sourceQ.detectedQuestion);
      const aiQ = parseInt((soCauRaw || "").replace(/[^0-9]/g, ""), 10);
      if (domQ > 0 && domQ <= 200) qNum = domQ;
      else if (aiQ > 0 && aiQ <= 200) qNum = aiQ;
    }

    const canonicalId = `P${part}_Q${qNum}`;
    let ans = dapAnRaw.replace(/[`*]/g, "").trim();
    let snippet = noiDungRaw.replace(/[`*]/g, "").trim();
    let confidence = "high";
    let subAnswers = null;

    if (type === "multiple_choice") {
      // Trích duy nhất 1 chữ cái A, B, C hoặc D (loại bỏ mọi dấu chấm ở đầu/cuối)
      const directMatch = ans.match(/^\s*([A-D])(?:\b|[.\):])/i) || ans.match(/\b([A-D])\b/i);
      let letter = directMatch
        ? directMatch[1].toUpperCase()
        : ans.replace(/[^A-Da-d]/g, "").slice(0, 1).toUpperCase();

      // Đối chiếu nhanh với danh sách options để đồng bộ snippet (và phát hiện nếu AI ghi nhầm chữ cái)
      if (Array.isArray(sourceQ.options) && sourceQ.options.length > 0) {
        if (snippet) {
          const normSnip = this.normalizeMathString(snippet);
          const matchedOpts = sourceQ.options.filter((o) => {
            const no = this.normalizeMathString(o.text);
            return no && normSnip && no === normSnip;
          });
          if (matchedOpts.length === 1 && matchedOpts[0].label.toUpperCase() !== letter) {
            letter = matchedOpts[0].label.toUpperCase();
          }
        }
        const chosenObj = sourceQ.options.find((o) => o.label.toUpperCase() === letter);
        if (chosenObj && chosenObj.text) {
          snippet = chosenObj.text;
        }
      }

      if (letter) {
        ans = letter;
      } else {
        ans = "Cần kiểm tra";
        confidence = "needs_review";
      }
    } else if (type === "true_false") {
      subAnswers = {};
      const tfRegex = /(?:^|[\s,;|(\[])([a-d])\s*[\)\.\-:=]?\s*(đúng|sai|true|false|đ|s)(?=$|[\s,;.|\)\]!?])/gim;
      if (dapAnRaw) {
        for (const am of dapAnRaw.matchAll(tfRegex)) {
          subAnswers[am[1].toLowerCase()] = /^(?:đ|đúng|true)$/i.test(am[2]) ? "Đ" : "S";
        }
      }
      if (Object.keys(subAnswers).length < 4) {
        const fallbackStr = `${loiGiai}\n${raw}`;
        for (const m of fallbackStr.matchAll(tfRegex)) {
          const k = m[1].toLowerCase();
          if (!subAnswers[k]) {
            subAnswers[k] = /^(?:đ|đúng|true)$/i.test(m[2]) ? "Đ" : "S";
          }
        }
      }

      if (Object.keys(subAnswers).length < 4) {
        confidence = "needs_review";
      }

      ans = ["a", "b", "c", "d"]
        .filter((k) => subAnswers[k])
        .map((k) => `${k}-${subAnswers[k]}`)
        .join(", ");
      if (!ans) ans = dapAnRaw || "Cần kiểm tra";
      snippet = "";
    } else if (type === "short_answer") {
      // Giữ con số / phân số gọn ở đầu
      ans = ans.replace(/^(?:đáp\s*án|đáp\s*số)\s*[:\-]?\s*/i, "").trim();
      const firstLine = ans.split(/\r?\n/)[0].trim();
      if (firstLine) ans = firstLine;
      if (!ans) {
        ans = "Cần kiểm tra";
        confidence = "needs_review";
      }
      snippet = "";
    } else {
      // Tự luận / điền khuyết
      if (!ans) ans = loiGiai.slice(0, 120) || "Xem giải thích";
      snippet = "";
    }

    return {
      id: canonicalId,
      part,
      question: qNum,
      type,
      answer: ans,
      subAnswers,
      snippet,
      summary: loiGiai || raw,
      confidence
    };
  }
}

// ============================================================================
// 7. MESSAGE ROUTER & ORCHESTRATION
// ============================================================================
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.get(
    ["accuracyMode", "enableEsp", "enableHud", "enableStatusBanner", "ui_theme", "hud_opacity", "marker_dot_color"],
    (res) => {
      const updates = {};
      if (!res.accuracyMode || res.accuracyMode === "pro_max" || res.accuracyMode === "web_fast") {
        updates.accuracyMode = "fast";
      } else if (res.accuracyMode === "flash_thinking") {
        updates.accuracyMode = "deep";
      }
      if (typeof res.enableEsp !== "boolean") updates.enableEsp = true;
      if (typeof res.enableHud !== "boolean") updates.enableHud = true;
      if (typeof res.enableStatusBanner !== "boolean") updates.enableStatusBanner = true;
      if (res.ui_theme !== "light" && res.ui_theme !== "dark") updates.ui_theme = "dark";
      if (typeof res.hud_opacity !== "number" || res.hud_opacity < 0.1 || res.hud_opacity > 1) {
        updates.hud_opacity = 0.85;
      }
      if (!["default", "gray-white", "matte-black"].includes(res.marker_dot_color)) {
        updates.marker_dot_color = "default";
      }
      if (Object.keys(updates).length > 0) {
        chrome.storage.local.set(updates);
      }
    }
  );
});

function sanitizeCachedResult(cached) {
  if (!cached || typeof cached !== "object") return cached;
  const clean = { ...cached };
  delete clean.modelUsed;
  if (Array.isArray(clean.logs)) {
    clean.logs = clean.logs.filter(
      (line) => !/(gemini|flash|pro|lite|model)/i.test(String(line || ""))
    );
  }
  return clean;
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message || !message.action) return false;

  if (message.action === "CLEAR_CACHE") {
    CacheManager.clearAll()
      .then((removedCount) => sendResponse({ success: true, removedCount }))
      .catch((err) => sendResponse({ success: false, error: err.message }));
    return true;
  }

  if (message.action === "CAPTURE_VISIBLE_TAB") {
    captureTab(sender.tab)
      .then((dataUrl) => sendResponse({ success: true, dataUrl }))
      .catch((err) => sendResponse({ success: false, error: err.message }));
    return true;
  }

  if (message.action === "SOLVE_SINGLE_QUESTION") {
    handleSingleQuestionSolve(sender.tab, message)
      .then((res) => sendResponse(res))
      .catch((err) => sendResponse({ success: false, error: err.message || "Lỗi khi tra câu hỏi." }));
    return true;
  }

  if (message.action === "SOLVE_FULL_EXAM_BATCHED") {
    handleBatchedExamSolve(sender.tab, message)
      .then((res) => sendResponse(res))
      .catch((err) => sendResponse({ success: false, error: err.message || "Lỗi không xác định." }));
    return true;
  }

  return false;
});

async function captureTab(tab) {
  return new Promise((resolve, reject) => {
    const targetWinId = tab && typeof tab.windowId === "number" ? tab.windowId : null;
    chrome.tabs.captureVisibleTab(targetWinId, { format: "jpeg", quality: 92 }, (url) => {
      if (chrome.runtime.lastError) {
        if (targetWinId !== null) {
          chrome.tabs.captureVisibleTab(null, { format: "jpeg", quality: 92 }, (retryUrl) => {
            if (chrome.runtime.lastError || !retryUrl) {
              reject(new Error(chrome.runtime.lastError?.message || "Không thể chụp màn hình tab."));
            } else {
              resolve(retryUrl);
            }
          });
          return;
        }
        reject(new Error(chrome.runtime.lastError.message));
      } else if (!url) {
        reject(new Error("Không thể chụp màn hình tab hiện tại."));
      } else {
        resolve(url);
      }
    });
  });
}

async function getValidatedConfig() {
  const settings = await chrome.storage.local.get(["geminiApiKey", "accuracyMode"]);
  const sessionSettings = chrome.storage.session
    ? await chrome.storage.session.get(["geminiApiKey"]).catch(() => ({}))
    : {};

  const apiKey = (sessionSettings.geminiApiKey || settings.geminiApiKey || DEFAULT_API_KEY).trim();
  const accuracyMode = normalizeAccuracyMode(settings.accuracyMode);

  if (!apiKey) {
    throw new Error("Chưa cấu hình API Key! Hãy mở tiện ích GOGi bot và nhập API Key của bạn.");
  }

  return { apiKey, accuracyMode };
}

function startKeepAlive() {
  const timerId = setInterval(() => {
    chrome.runtime.getPlatformInfo(() => {});
  }, 15000);
  return () => clearInterval(timerId);
}

/**
 * Tra nhanh 1 câu hỏi đơn lẻ (hoặc ảnh khoanh vùng) — gọi Gemini trực tiếp
 */
async function handleSingleQuestionSolve(tab, message) {
  const stopKeepAlive = startKeepAlive();
  try {
    const { apiKey, accuracyMode } = await getValidatedConfig();
    const q = message.question;
    if (!q) throw new Error("Không có dữ liệu câu hỏi cần tra.");

    const effectiveMode = normalizeAccuracyMode(message.accuracyMode || accuracyMode);
    const hashKey = CacheManager.buildQuestionSignature(q, effectiveMode);

    if (!message.forceRefresh) {
      const cached = await CacheManager.get(hashKey);
      if (cached && cached.answer && cached.answer !== "Cần kiểm tra" && cached.answer !== "Lỗi kết nối") {
        const cleanCached = sanitizeCachedResult(cached);
        const finalPart = q.isSnip
          ? q.detectedPart || cleanCached.part || q.part || "I"
          : q.part || cleanCached.part || "I";
        const finalQuestion = q.isSnip
          ? q.detectedQuestion || cleanCached.question || q.question || 1
          : q.question || cleanCached.question || 1;
        const finalId = `P${finalPart}_Q${finalQuestion}`;
        return {
          success: true,
          result: { ...cleanCached, id: finalId, part: finalPart, question: finalQuestion, fromCache: true }
        };
      }
    }

    const statusCallback = (statusText) => {
      if (tab && tab.id) {
        chrome.tabs.sendMessage(tab.id, {
          action: "STATUS_HEARTBEAT",
          questionId: q.id,
          statusText
        }).catch(() => {});
      }
    };

    const result = await ReasoningEngine.solveSingleQuestionWebStyle(
      apiKey,
      q,
      effectiveMode,
      statusCallback
    );

    if (result && result.confidence !== "needs_review") {
      await CacheManager.set(hashKey, result);
    }

    return {
      success: true,
      result
    };
  } finally {
    stopKeepAlive();
  }
}

/**
 * Tra cả bài tuần tự từng câu — gọi Gemini trực tiếp
 */
async function handleBatchedExamSolve(tab, message) {
  const stopKeepAlive = startKeepAlive();
  try {
    const { apiKey, accuracyMode } = await getValidatedConfig();
    const forceRefresh = Boolean(message.forceRefresh);
    const examQuestions = message.examQuestions || [];
    if (!Array.isArray(examQuestions) || examQuestions.length === 0) {
      throw new Error("Danh sách câu hỏi rỗng, không tìm thấy nội dung bài tập.");
    }

    const allResults = [];
    const questionsToSolve = [];

    for (const q of examQuestions) {
      const qHash = CacheManager.buildQuestionSignature(q, accuracyMode);
      const cached = !forceRefresh ? await CacheManager.get(qHash) : null;
      if (cached && cached.answer && cached.answer !== "Cần kiểm tra" && cached.answer !== "Lỗi kết nối") {
        const cleanCached = sanitizeCachedResult(cached);
        allResults.push({ ...cleanCached, id: q.id, part: q.part, question: q.question, fromCache: true });
      } else {
        questionsToSolve.push({ ...q, hashKey: qHash });
      }
    }

    if (allResults.length > 0 && tab && tab.id) {
      chrome.tabs.sendMessage(tab.id, {
        action: "PROGRESS_UPDATE",
        completed: allResults.length,
        total: examQuestions.length,
        currentBatchResults: allResults
      }).catch(() => {});
    }

    for (const q of questionsToSolve) {
      try {
        const solvedItem = await ReasoningEngine.solveSingleQuestionWebStyle(
          apiKey,
          q,
          accuracyMode,
          null
        );
        allResults.push(solvedItem);
        if (q.hashKey && solvedItem.confidence !== "needs_review") {
          await CacheManager.set(q.hashKey, solvedItem);
        }
        if (tab && tab.id) {
          chrome.tabs.sendMessage(tab.id, {
            action: "PROGRESS_UPDATE",
            completed: allResults.length,
            total: examQuestions.length,
            currentBatchResults: [solvedItem]
          }).catch(() => {});
        }
      } catch (qErr) {
        if (/API Key|bản quyền|hết hạn|thu hồi/i.test(qErr.message)) throw qErr;
        const failedItem = {
          id: q.id || `P${q.part || "I"}_Q${q.question}`,
          part: q.part || "I",
          question: q.question,
          type: q.type || "multiple_choice",
          answer: "Cần kiểm tra",
          subAnswers: null,
          snippet: "",
          summary: `Lỗi xử lý câu hỏi: ${qErr.message}`,
          confidence: "needs_review"
        };
        allResults.push(failedItem);
      }
    }

    allResults.sort((a, b) => {
      const pOrder = { I: 1, II: 2, III: 3, IV: 4 };
      const pa = pOrder[a.part] || 1;
      const pb = pOrder[b.part] || 1;
      if (pa !== pb) return pa - pb;
      return a.question - b.question;
    });

    return {
      success: true,
      count: allResults.length,
      results: allResults
    };
  } finally {
    stopKeepAlive();
  }
}
