// popup.js - GOGi bot V1 Popup Controller

document.addEventListener("DOMContentLoaded", () => {
  const SVG_SUN =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
  const SVG_MOON =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
  const SVG_EYE =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>';
  const SVG_EYE_OFF =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/></svg>';

  const apiKeyInput = document.getElementById("apiKey");
  const saveKeyBtn = document.getElementById("saveKeyBtn");
  const accuracyModeSelect = document.getElementById("accuracyMode");
  const toggleEspInput = document.getElementById("toggleEsp");
  const toggleHudModeInput = document.getElementById("toggleHudMode");
  const toggleStatusBannerInput = document.getElementById("toggleStatusBanner");
  const markerColorRow = document.getElementById("markerColorRow");
  const colorBtns = Array.from(document.querySelectorAll(".dot-color-btn"));
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const tabBtns = Array.from(document.querySelectorAll(".popup-tab-btn"));
  const tabPanelControl = document.getElementById("tabPanelControl");
  const tabPanelConfig = document.getElementById("tabPanelConfig");
  const visibilityBtns = Array.from(document.querySelectorAll(".btn-toggle-visibility"));
  const clearCacheBtn = document.getElementById("clearCacheBtn");
  const userEmailBadge = document.getElementById("userEmailBadge");
  const fullSolveBtn = document.getElementById("fullSolveBtn");
  const snipAreaBtn = document.getElementById("snipAreaBtn");
  const toggleHudBtn = document.getElementById("toggleHudBtn");
  const statusMsg = document.getElementById("statusMsg");

  let currentTheme = "dark";
  let currentMarkerColor = "default";

  function showStatus(text, isError = false) {
    statusMsg.textContent = text;
    statusMsg.className = "status-msg" + (isError ? " error" : "");
    setTimeout(() => {
      if (statusMsg.textContent === text) {
        statusMsg.textContent = "";
      }
    }, 3200);
  }

  function applyTheme(theme) {
    currentTheme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", currentTheme);
    if (themeToggleBtn) {
      themeToggleBtn.innerHTML = currentTheme === "light" ? SVG_MOON : SVG_SUN;
      themeToggleBtn.title =
        currentTheme === "light" ? "Chuyển sang giao diện Tối" : "Chuyển sang giao diện Sáng";
    }
  }

  function applyMarkerColorUi(color) {
    currentMarkerColor = ["default", "gray-white", "matte-black"].includes(color) ? color : "default";
    colorBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-color") === currentMarkerColor);
    });
  }

  function syncMarkerColorRowDimmed() {
    if (!markerColorRow || !toggleEspInput) return;
    markerColorRow.classList.toggle("dimmed", !toggleEspInput.checked);
  }

  function saveAndBroadcastUiSettings(partial, toastText) {
    chrome.storage.local.set(partial, () => {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs && tabs.length > 0 && tabs[0].id) {
          chrome.tabs.sendMessage(
            tabs[0].id,
            { action: "UI_SETTINGS_UPDATED", settings: partial },
            () => {
              void chrome.runtime.lastError;
            }
          );
        }
      });
      if (toastText) showStatus(toastText);
    });
  }

  // Khởi tạo giao diện Theme mặc định & nút con mắt mật khẩu
  applyTheme("dark");
  visibilityBtns.forEach((btn) => {
    const targetId = btn.getAttribute("data-target");
    const input = targetId ? document.getElementById(targetId) : null;
    btn.innerHTML = SVG_EYE;
    btn.addEventListener("click", () => {
      if (!input) return;
      const showPlain = input.type === "password";
      input.type = showPlain ? "text" : "password";
      btn.innerHTML = showPlain ? SVG_EYE_OFF : SVG_EYE;
    });
  });

  // Chuyển tab Ngăn 1 / Ngăn 2
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTab = btn.getAttribute("data-tab");
      tabBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });
      if (tabPanelControl && tabPanelConfig) {
        if (targetTab === "config") {
          tabPanelControl.hidden = true;
          tabPanelConfig.hidden = false;
        } else {
          tabPanelControl.hidden = false;
          tabPanelConfig.hidden = true;
        }
      }
    });
  });

  // Chuyển Theme Trắng / Đen
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      saveAndBroadcastUiSettings(
        { ui_theme: nextTheme },
        nextTheme === "light" ? "Đã chuyển giao diện Sáng!" : "Đã chuyển giao diện Tối!"
      );
    });
  }

  // 1. Hiển thị trạng thái gói: bản crack dùng free, không giới hạn
  userEmailBadge.style.color = "";
  userEmailBadge.textContent = "Free · không giới hạn";
  userEmailBadge.title = "Bản đã gỡ bỏ kiểm tra bản quyền — dùng trực tiếp Gemini API";

  // 2. Nạp cài đặt đã lưu
  chrome.storage.local.get(
    [
      "geminiApiKey",
      "accuracyMode",
      "enableEsp",
      "enableHud",
      "enableStatusBanner",
      "ui_theme",
      "marker_dot_color"
    ],
    (res) => {
      if (res.geminiApiKey) {
        apiKeyInput.value = res.geminiApiKey;
      }
      if (accuracyModeSelect) {
        const savedMode = res.accuracyMode;
        accuracyModeSelect.value = savedMode === "deep" || savedMode === "flash_thinking" ? "deep" : "fast";
      }
      if (toggleEspInput) {
        toggleEspInput.checked = res.enableEsp !== false;
      }
      if (toggleHudModeInput) {
        toggleHudModeInput.checked = res.enableHud !== false;
      }
      if (toggleStatusBannerInput) {
        toggleStatusBannerInput.checked = res.enableStatusBanner !== false;
      }
      applyTheme(res.ui_theme === "light" ? "light" : "dark");
      applyMarkerColorUi(res.marker_dot_color);
      syncMarkerColorRowDimmed();
    }
  );

  // 2B. Bật / tắt Đánh dấu đáp án, Khung HUD, Tín hiệu đang tra bài & Màu chấm
  if (toggleEspInput) {
    toggleEspInput.addEventListener("change", () => {
      const enabled = Boolean(toggleEspInput.checked);
      syncMarkerColorRowDimmed();
      saveAndBroadcastUiSettings(
        { enableEsp: enabled },
        enabled ? "Đã bật đánh dấu đáp án!" : "Đã tắt đánh dấu đáp án!"
      );
    });
  }

  colorBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const color = btn.getAttribute("data-color") || "default";
      const label = btn.getAttribute("title") || color;
      applyMarkerColorUi(color);
      saveAndBroadcastUiSettings(
        { marker_dot_color: currentMarkerColor },
        `Đã chọn màu chấm: ${label}`
      );
    });
  });

  if (toggleHudModeInput) {
    toggleHudModeInput.addEventListener("change", () => {
      const enabled = Boolean(toggleHudModeInput.checked);
      saveAndBroadcastUiSettings(
        { enableHud: enabled },
        enabled ? "Đã bật khung đáp án (HUD)!" : "Đã tắt khung đáp án (HUD)!"
      );
    });
  }

  if (toggleStatusBannerInput) {
    toggleStatusBannerInput.addEventListener("change", () => {
      const enabled = Boolean(toggleStatusBannerInput.checked);
      saveAndBroadcastUiSettings(
        { enableStatusBanner: enabled },
        enabled ? "Đã bật tín hiệu đang tra bài!" : "Đã tắt tín hiệu đang tra bài!"
      );
    });
  }

  // 3. Thay đổi chế độ xử lý
  if (accuracyModeSelect) {
    accuracyModeSelect.addEventListener("change", () => {
      const mode = accuracyModeSelect.value === "deep" ? "deep" : "fast";
      chrome.storage.local.set({ accuracyMode: mode }, () => {
        showStatus(
          mode === "deep"
            ? "Đã chọn chế độ: Chuyên sâu (Kỹ hơn)!"
            : "Đã chọn chế độ: Nhanh!"
        );
      });
    });
  }

  // 4. Lưu API Key
  saveKeyBtn.addEventListener("click", () => {
    const key = apiKeyInput.value.trim();
    if (!key) {
      showStatus("Vui lòng nhập API Key!", true);
      return;
    }
    chrome.storage.local.set({ geminiApiKey: key }, () => {
      if (chrome.storage.session) {
        chrome.storage.session.set({ geminiApiKey: key }).catch(() => {});
      }
      showStatus("Đã lưu API Key thành công!");
    });
  });

  // 6. Xóa bộ nhớ đệm đáp án cũ
  if (clearCacheBtn) {
    clearCacheBtn.addEventListener("click", () => {
      chrome.runtime.sendMessage({ action: "CLEAR_CACHE" }, (res) => {
        if (res && res.success) {
          showStatus(`Đã xóa sạch ${res.removedCount || 0} đáp án trong bộ nhớ đệm!`);
        } else {
          showStatus("Không thể xóa bộ nhớ đệm.", true);
        }
      });
    });
  }

  // 7. Nút Giải toàn bộ đề thi (Alt + S)
  fullSolveBtn.addEventListener("click", () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (!tabs || tabs.length === 0) return;
      chrome.tabs.sendMessage(tabs[0].id, { action: "TRIGGER_FULL_SOLVE_FROM_POPUP" }, () => {
        window.close();
      });
    });
  });

  // 8. Nút Khoanh vùng chụp 1 câu hỏi (Alt + C)
  if (snipAreaBtn) {
    snipAreaBtn.addEventListener("click", () => {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (!tabs || tabs.length === 0) return;
        chrome.tabs.sendMessage(tabs[0].id, { action: "TRIGGER_AREA_SNIP_FROM_POPUP" }, () => {
          window.close();
        });
      });
    });
  }

  // 9. Nút Bật/Tắt HUD đáp án (Alt + H)
  toggleHudBtn.addEventListener("click", () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (!tabs || tabs.length === 0) return;
      chrome.tabs.sendMessage(tabs[0].id, { action: "TOGGLE_HUD" }, () => {
        window.close();
      });
    });
  });
});
