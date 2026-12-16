(function() {
  'use strict';

  try {
    const hostname = (window.location.hostname || "").toLowerCase();
    const pathname = (window.location.pathname || "").toLowerCase();
    if (/^(cdn\d*|rs|static|upload|media|img)\./.test(hostname) || pathname.includes("/docviewer/")) {
      return;
    }
    if (window !== window.top && !hostname.includes("partner.olm.vn") && !hostname.includes("enetstudy.vn") && !hostname.includes("qlms.vn")) {
      return;
    }
  } catch (initErr) {}

  function isValidUsername(value) {
    if (!value || typeof value !== "string") {
      return false;
    }
    const trimmed = value.trim();
    if (!trimmed || trimmed.length < 2 || trimmed.length > 80 || /\s/.test(trimmed)) {
      return false;
    }
    const lower = trimmed.toLowerCase();
    return lower !== "null" && lower !== "undefined" && lower !== "guest" && lower !== "khách";
  }

  function injectInpageScript() {
    try {
      if (document.getElementById("olm-inpage-script")) {
        return;
      }
      const scriptEl = document.createElement("script");
      scriptEl.id = "olm-inpage-script";
      scriptEl.src = chrome.runtime.getURL("inpage.js");
      scriptEl.async = false;
      scriptEl.onload = function() {
        this.remove();
      };
      (document.head || document.documentElement).appendChild(scriptEl);
    } catch (injectErr) {
      console.warn("[OLM Content] Inject inpage.js error:", injectErr);
    }
  }
  if (document.head || document.documentElement) {
    injectInpageScript();
  } else {
    document.addEventListener("readystatechange", function() {
      if (document.head || document.documentElement) {
        injectInpageScript();
      }
    });
  }

  function pushConfigToPage() {
    try {
      chrome.storage.local.get({
        enabled: true,
        dotColor: "#10b981",
        dotSize: "8px",
        showPulse: true,
        stealthMode: false,
        hidePill: false,
        antiTab: true,
        antiCopy: true,
        enetstudyUser: null,
        serverUrl: ""
      }, function(config) {
        window.postMessage({
          type: "OLM_CONFIG_UPDATE",
          config: config
        }, "*");
      });
    } catch (configErr) {}
  }

  function decodeJwt(token) {
    try {
      if (!token || typeof token !== "string") {
        return null;
      }
      const parts = token.split(".");
      if (parts.length < 2) {
        return null;
      }
      const payloadB64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
      const padded = payloadB64 + "=".repeat((4 - payloadB64.length % 4) % 4);
      const raw = atob(padded);
      const bytes = Uint8Array.from(raw, ch => ch.charCodeAt(0));
      const jsonText = new TextDecoder("utf-8").decode(bytes);
      return JSON.parse(jsonText);
    } catch (jwtErr) {
      return null;
    }
  }

  function readCookie(name) {
    try {
      const match = document.cookie.match(new RegExp("(?:^|;\\s*)" + name + "=([^;]+)"));
      if (match && match[1]) {
        return decodeURIComponent(match[1]);
      } else {
        return null;
      }
    } catch (cookieErr) {
      return null;
    }
  }

  function extractUserFromObject(obj) {
    if (!obj || typeof obj !== "object") {
      return null;
    }
    const userObj = obj.data && typeof obj.data === "object" ? obj.data : obj.user && typeof obj.user === "object" ? obj.user : obj;
    const candidates = [userObj.numberIdentityCards, userObj.studentCode, userObj.userName, userObj.username, userObj.phone, userObj.user_name, userObj.AccountId, userObj.accountId, userObj.id];
    for (const candidate of candidates) {
      if (candidate !== null && candidate !== undefined) {
        const candidateStr = String(candidate).trim();
        if (isValidUsername(candidateStr)) {
          return candidateStr;
        }
      }
    }
    return null;
  }

  function detectEnetUser() {
    try {
      const host = (window.location.hostname || "").toLowerCase();
      if (host.includes("enetstudy.vn") || host.includes("qlms.vn")) {
        let foundUser = null;
        const storageKeys = ["userInfo", "user-info", "user", "student_info", "studentInfo", "auth_user", "profile", "userData", "token_info", "qiLmsWebToken"];
        for (const key of storageKeys) {
          const rawValue = localStorage.getItem(key) || sessionStorage.getItem(key);
          if (!rawValue) {
            continue;
          }
          try {
            if (key === "qiLmsWebToken" || rawValue.split(".").length === 3) {
              const jwtPayload = decodeJwt(rawValue.replace(/^"|"$/g, ""));
              foundUser = extractUserFromObject(jwtPayload);
              if (foundUser) {
                break;
              }
            }
            const parsed = JSON.parse(rawValue);
            foundUser = extractUserFromObject(parsed);
            if (foundUser) {
              break;
            }
          } catch (parseErr) {}
        }
        if (!foundUser) {
          const userInfoCookie = readCookie("userInfo");
          if (userInfoCookie) {
            try {
              foundUser = extractUserFromObject(JSON.parse(userInfoCookie));
            } catch (cookieParseErr) {}
          }
        }
        if (!foundUser) {
          const tokenCookie = readCookie("qiLmsWebToken");
          if (tokenCookie) {
            const tokenPayload = decodeJwt(tokenCookie);
            if (tokenPayload) {
              foundUser = extractUserFromObject(tokenPayload);
              if (!foundUser) {
                const nameIdClaim = tokenPayload["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"] || tokenPayload.sub || "";
                if (isValidUsername(String(nameIdClaim))) {
                  foundUser = String(nameIdClaim).trim();
                }
              }
            }
          }
        }
        if (!foundUser) {
          const userEl = document.querySelector(".user-info, .header-user, .user-name, .student-name, .profile-name, [data-user]");
          if (userEl && userEl.textContent) {
            const phoneMatch = userEl.textContent.match(/\b(0\d{11}|0\d{9,10}|\d{10,12})\b/);
            if (phoneMatch) {
              foundUser = phoneMatch[1];
            }
          }
        }
        if (foundUser) {
          chrome.storage.local.set({
            enetstudyUser: foundUser,
            activeOlmUser: foundUser
          });
          return foundUser;
        }
      }
    } catch (detectErr) {}
    return null;
  }
  detectEnetUser();
  setInterval(detectEnetUser, 3000);
  pushConfigToPage();
  try {
    chrome.storage.onChanged.addListener(function(changes, areaName) {
      if (areaName === "local") {
        pushConfigToPage();
      }
    });
  } catch (onChangeErr) {}
  window.addEventListener("message", function(event) {
    if (event.source !== window || !event.data || typeof event.data !== "object") {
      return;
    }
    const msg = event.data;
    if (msg.type === "OLM_GET_CONFIG_REQUEST") {
      pushConfigToPage();
    } else if (msg.type === "OLM_SAVE_CONFIG" && msg.config) {
      try {
        chrome.storage.local.set(msg.config);
      } catch (saveErr1) {}
    } else if (msg.type === "OLM_USER_DETECTED" && msg.username) {
      try {
        chrome.storage.local.set({
          activeOlmUser: msg.username
        });
      } catch (saveErr2) {}
    } else if (msg.type === "OLM_SAVE_ENETSTUDY_USER" && msg.username) {
      try {
        chrome.storage.local.set({
          enetstudyUser: msg.username,
          activeOlmUser: msg.username
        });
      } catch (saveErr3) {}
    } else if (msg.type === "OLM_SAVE_ACCOUNT_INFO" && msg.account) {
      try {
        chrome.storage.local.set({
          account: msg.account,
          activeOlmUser: msg.account.username || null
        });
      } catch (saveErr4) {}
    }
    if (msg.type === "OLM_BRIDGE_REQ" && msg.reqId) {
      const reqId = msg.reqId;
      const endpoint = msg.endpoint;
      const data = msg.data;
      try {
        chrome.runtime.sendMessage({
          action: "PROXY_API",
          endpoint: endpoint,
          data: data
        }, function(bridgeResponse) {
          const lastErrMsg = chrome.runtime.lastError ? chrome.runtime.lastError.message : null;
          window.postMessage({
            type: "OLM_BRIDGE_RES",
            reqId: reqId,
            data: bridgeResponse,
            error: lastErrMsg
          }, "*");
        });
      } catch (postErr) {
        window.postMessage({
          type: "OLM_BRIDGE_RES",
          reqId: reqId,
          data: null,
          error: postErr.message
        }, "*");
      }
    }
  });
  window.addEventListener("keydown", function(keyEvt) {
    const isAltToggle = keyEvt.altKey && (keyEvt.code === "KeyX" || keyEvt.code === "KeyH" || keyEvt.key === "x" || keyEvt.key === "X" || keyEvt.key === "h" || keyEvt.key === "H");
    const isCtrlShiftToggle = keyEvt.ctrlKey && keyEvt.shiftKey && (keyEvt.code === "KeyX" || keyEvt.code === "KeyH" || keyEvt.key === "x" || keyEvt.key === "X" || keyEvt.key === "h" || keyEvt.key === "H");
    const isF9 = keyEvt.code === "F9" || keyEvt.key === "F9";
    if (isAltToggle || isCtrlShiftToggle || isF9) {
      chrome.storage.local.get({
        stealthMode: false
      }, function(storedStealth) {
        const nextStealth = !storedStealth.stealthMode;
        chrome.storage.local.set({
          stealthMode: nextStealth
        });
      });
    }
  }, true);
  try {
    chrome.runtime.onMessage.addListener(function(message, sender, sendResponse) {
      if (!message || typeof message !== "object") {
        return false;
      }
      if (message.type === "QUERY_DOM_USER" || message.action === "GET_DOM_USER") {
        chrome.storage.local.get({
          account: null,
          activeOlmUser: null,
          enetstudyUser: null
        }, function(stored) {
          let resolvedUser = null;
          try {
            const scripts = document.querySelectorAll("script:not([src])");
            for (const script of scripts) {
              const scriptText = script.textContent || "";
              const authMatch = scriptText.match(/(?:^|[;\r\n\s])(?:window\.)?auth\s*=\s*(\{[\s\S]*?\});/);
              if (authMatch && authMatch[1]) {
                try {
                  const authObj = JSON.parse(authMatch[1]);
                  if (authObj && isValidUsername(authObj.username)) {
                    resolvedUser = String(authObj.username).trim();
                    break;
                  }
                } catch (authJsonErr) {
                  const nameMatch = authMatch[1].match(/["']username["']\s*:\s*["']([^"']+)["']/);
                  if (nameMatch && isValidUsername(nameMatch[1])) {
                    resolvedUser = String(nameMatch[1]).trim();
                    break;
                  }
                }
              }
            }
          } catch (scanErr) {}
          const currentHost = (window.location.hostname || "").toLowerCase();
          const isEnet = currentHost.includes("qlms.vn") || currentHost.includes("enetstudy.vn") || currentHost.includes("partner.olm.vn");
          if (!resolvedUser && isEnet) {
            const detected = detectEnetUser();
            if (detected) {
              resolvedUser = detected;
            }
          }
          if (!resolvedUser) {
            const storedUser = (stored && stored.enetstudyUser && isEnet ? stored.enetstudyUser : null) || stored && stored.account && stored.account.username || stored && stored.activeOlmUser || stored && stored.enetstudyUser || null;
            if (isValidUsername(storedUser)) {
              resolvedUser = String(storedUser).trim();
            }
          }
          if (!resolvedUser && isEnet && !window.location.pathname.includes("/dang-nhap")) {
            resolvedUser = "qlms_student";
          }
          if (!resolvedUser) {
            const selectors = ["#header-username", ".username", ".nav-user-name", ".user-menu-name"];
            for (const selector of selectors) {
              const nameEl = document.querySelector(selector);
              if (nameEl && nameEl.textContent) {
                const nameText = nameEl.textContent.trim();
                if (isValidUsername(nameText) && !nameText.includes("Đăng nhập") && !nameText.includes("Đăng ký")) {
                  resolvedUser = nameText;
                  break;
                }
              }
            }
          }
          if (resolvedUser) {
            try {
              const updates = {
                activeOlmUser: resolvedUser
              };
              if (isEnet) {
                updates.enetstudyUser = resolvedUser;
              }
              chrome.storage.local.set(updates);
            } catch (saveErr) {}
          }
          sendResponse({
            username: resolvedUser,
            account: stored ? stored.account : null,
            platform: isEnet ? "enetstudy" : "olm",
            url: window.location.href,
            enetstudyUser: isEnet ? resolvedUser || stored && stored.enetstudyUser || null : stored && stored.enetstudyUser || null
          });
        });
        return true;
      }
      return false;
    });
  } catch (listenerErr) {}
})();
