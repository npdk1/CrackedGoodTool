// page_override.js - GOGi bot V2 Main World Override
// Chạy ở chế độ world: "MAIN", run_at: "document_start"
// Nhiệm vụ: Duy trì trạng thái Focus/Visibility hợp lệ và mở khóa chọn văn bản / Copy / Paste / Chuột phải

(() => {
  if (window.__GOGI_MAIN_WORLD_OVERRIDE_ACTIVE__) return;
  window.__GOGI_MAIN_WORLD_OVERRIDE_ACTIVE__ = true;

  const BLOCKED_VISIBILITY_EVENTS = new Set([
    "visibilitychange",
    "webkitvisibilitychange",
    "mozvisibilitychange",
    "msvisibilitychange",
    "pagehide",
    "freeze"
  ]);

  const BLOCKED_FOCUS_EVENTS = new Set(["blur", "focusout", "mouseleave", "mouseout"]);

  const UNLOCKED_CLIPBOARD_EVENTS = new Set([
    "copy",
    "cut",
    "paste",
    "contextmenu",
    "selectstart",
    "dragstart"
  ]);

  function isEditableTarget(target) {
    if (!target || typeof target !== "object") return false;
    const tag = (target.tagName || "").toUpperCase();
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
    if (target.isContentEditable) return true;
    return false;
  }

  function isGlobalTarget(target) {
    return (
      target === window ||
      target === document ||
      target === document.documentElement ||
      target === document.body
    );
  }

  // ============================================================================
  // 1. FOCUS & VISIBILITY SPOOFING
  // ============================================================================
  try {
    const alwaysTrue = () => true;
    const alwaysFalse = () => false;
    const alwaysVisible = () => "visible";

    if (typeof Document !== "undefined" && Document.prototype) {
      Object.defineProperty(Document.prototype, "hasFocus", {
        value: alwaysTrue,
        configurable: true,
        writable: true
      });
      Object.defineProperty(Document.prototype, "hidden", {
        get: alwaysFalse,
        configurable: true
      });
      Object.defineProperty(Document.prototype, "webkitHidden", {
        get: alwaysFalse,
        configurable: true
      });
      Object.defineProperty(Document.prototype, "mozHidden", {
        get: alwaysFalse,
        configurable: true
      });
      Object.defineProperty(Document.prototype, "visibilityState", {
        get: alwaysVisible,
        configurable: true
      });
      Object.defineProperty(Document.prototype, "webkitVisibilityState", {
        get: alwaysVisible,
        configurable: true
      });
    }

    Object.defineProperty(document, "hasFocus", {
      value: alwaysTrue,
      configurable: true,
      writable: true
    });
    Object.defineProperty(window, "hasFocus", {
      value: alwaysTrue,
      configurable: true,
      writable: true
    });
  } catch (_) {}

  // ============================================================================
  // 2. CAN THIỆP EventTarget.prototype.addEventListener
  // ============================================================================
  try {
    const origAddEventListener = EventTarget.prototype.addEventListener;
    EventTarget.prototype.addEventListener = function (type, listener, options) {
      const normalizedType = String(type || "").toLowerCase();

      // Chặn hoàn toàn các sự kiện theo dõi chuyển tab
      if (BLOCKED_VISIBILITY_EVENTS.has(normalizedType)) {
        return;
      }

      // Chặn blur / focusout trên window / document / body nhưng giữ nguyên cho input / textarea
      if (BLOCKED_FOCUS_EVENTS.has(normalizedType) && isGlobalTarget(this)) {
        return;
      }

      return origAddEventListener.call(this, type, listener, options);
    };
  } catch (_) {}

  // ============================================================================
  // 3. MỞ KHÓA COPY / PASTE / CHUỘT PHẢI & CHỌN VĂN BẢN (preventDefault / returnValue)
  // ============================================================================
  try {
    const origPreventDefault = Event.prototype.preventDefault;
    Event.prototype.preventDefault = function () {
      const normalizedType = String(this.type || "").toLowerCase();
      if (UNLOCKED_CLIPBOARD_EVENTS.has(normalizedType)) {
        return;
      }
      return origPreventDefault.apply(this, arguments);
    };

    const returnValueDesc = Object.getOwnPropertyDescriptor(Event.prototype, "returnValue");
    if (returnValueDesc && returnValueDesc.set) {
      Object.defineProperty(Event.prototype, "returnValue", {
        get() {
          return returnValueDesc.get ? returnValueDesc.get.call(this) : true;
        },
        set(val) {
          const normalizedType = String(this.type || "").toLowerCase();
          if (UNLOCKED_CLIPBOARD_EVENTS.has(normalizedType) && val === false) {
            return;
          }
          returnValueDesc.set.call(this, val);
        },
        configurable: true
      });
    }
  } catch (_) {}

  // ============================================================================
  // 4. VÔ HIỆU HÓA THUỘC TÍNH ON-EVENT (onblur, onvisibilitychange, oncopy...)
  // ============================================================================
  const TRAPPED_ON_PROPS = [
    "onblur",
    "onfocusout",
    "onvisibilitychange",
    "onwebkitvisibilitychange",
    "onpagehide",
    "oncopy",
    "oncut",
    "onpaste",
    "oncontextmenu",
    "onselectstart",
    "ondragstart"
  ];

  function trapOnProperties(targetObj, isElementProto = false) {
    if (!targetObj) return;
    for (const prop of TRAPPED_ON_PROPS) {
      try {
        Object.defineProperty(targetObj, prop, {
          get() {
            return null;
          },
          set(fn) {
            // Cho phép onblur/onfocusout trên các ô nhập liệu (<input>, <textarea>)
            if (
              isElementProto &&
              (prop === "onblur" || prop === "onfocusout") &&
              isEditableTarget(this) &&
              typeof fn === "function"
            ) {
              this.addEventListener(prop.slice(2), fn);
            }
          },
          configurable: true
        });
      } catch (_) {}
    }
  }

  trapOnProperties(window, false);
  if (typeof Document !== "undefined" && Document.prototype) {
    trapOnProperties(Document.prototype, false);
  }
  if (typeof HTMLElement !== "undefined" && HTMLElement.prototype) {
    trapOnProperties(HTMLElement.prototype, true);
  }

  // ============================================================================
  // 5. CAPTURE PHASE FIREWALL (CHẶN TỪ TẦNG SÂU NHẤT CỦA TRÌNH DUYỆT)
  // ============================================================================
  try {
    const swallowEvent = (e) => {
      const t = String(e.type || "").toLowerCase();
      if (BLOCKED_VISIBILITY_EVENTS.has(t)) {
        e.stopImmediatePropagation();
        e.stopPropagation();
        return;
      }
      if ((t === "blur" || t === "focusout") && !isEditableTarget(e.target)) {
        e.stopImmediatePropagation();
        e.stopPropagation();
      }
    };

    for (const evtName of [...BLOCKED_VISIBILITY_EVENTS, "blur", "focusout"]) {
      window.addEventListener(evtName, swallowEvent, { capture: true });
      document.addEventListener(evtName, swallowEvent, { capture: true });
    }
  } catch (_) {}

  // ============================================================================
  // 6. MỞ KHÓA CSS USER-SELECT
  // ============================================================================
  function injectUnlockSelectionStyle() {
    try {
      if (document.getElementById("gogi-unlock-select-style")) return;
      const style = document.createElement("style");
      style.id = "gogi-unlock-select-style";
      style.textContent = `
        *:not(#gogi-snipper-overlay):not(#gogi-snipper-overlay *) {
          -webkit-user-select: text !important;
          -moz-user-select: text !important;
          -ms-user-select: text !important;
          user-select: text !important;
        }
      `;
      const root = document.head || document.documentElement;
      if (root) root.appendChild(style);
    } catch (_) {}
  }

  if (document.documentElement) {
    injectUnlockSelectionStyle();
  } else {
    window.addEventListener("DOMContentLoaded", injectUnlockSelectionStyle, { once: true });
  }
})();
