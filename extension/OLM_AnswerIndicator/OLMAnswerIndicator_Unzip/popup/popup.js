document.addEventListener("DOMContentLoaded", async () => {
  const elDispUsername = document.getElementById("dispUsername");
  const elDispName = document.getElementById("dispName");
  const elDispStatus = document.getElementById("dispStatus");
  const elRowExpiry = document.getElementById("rowExpiry");
  const elDispExpiry = document.getElementById("dispExpiry");
  const elBtnRefresh = document.getElementById("btnRefresh");
  const elBtnRefreshText = document.getElementById("btnRefreshText");
  const elToggleEnabled = document.getElementById("toggleEnabled");
  const elTogglePulse = document.getElementById("togglePulse");
  const elToggleAntiTab = document.getElementById("toggleAntiTab");
  const elToggleAntiCopy = document.getElementById("toggleAntiCopy");
  const elSelectSize = document.getElementById("selectSize");
  const elSelectColor = document.getElementById("selectColor");

  function renderAccount(account) {
    if (account && account.username) {
      if (elDispUsername) {
        elDispUsername.textContent = account.username;
      }
      if (elDispName) {
        elDispName.textContent = account.name || account.username;
      }
      if (account.licensed) {
        if (elDispStatus) {
          elDispStatus.textContent = "✓ Miễn phí — Open Source";
          elDispStatus.className = "status-badge active";
        }
        if (account.expiry && elRowExpiry && elDispExpiry) {
          elRowExpiry.style.display = "flex";
          elDispExpiry.textContent = account.expiry;
        } else if (elRowExpiry) {
          elRowExpiry.style.display = "none";
        }
      } else {
        if (elDispStatus) {
          elDispStatus.textContent = "Chưa kích hoạt";
          elDispStatus.className = "status-badge inactive";
        }
        if (elRowExpiry) {
          elRowExpiry.style.display = "none";
        }
      }
    } else {
      if (elDispUsername) {
        elDispUsername.textContent = "Chờ mở OLM / QLMS";
      }
      if (elDispName) {
        elDispName.textContent = "—";
      }
      if (elDispStatus) {
        elDispStatus.textContent = "Chờ mở OLM / QLMS";
        elDispStatus.className = "status-badge inactive";
      }
      if (elRowExpiry) {
        elRowExpiry.style.display = "none";
      }
    }
  }
  const settings = await chrome.storage.local.get({
    enabled: true,
    dotColor: "#10b981",
    dotSize: "8px",
    showPulse: true,
    antiTab: true,
    antiCopy: true,
    account: null,
    activeOlmUser: null,
    serverUrl: ""
  });
  const _inpSrv = document.getElementById("inputServerUrl");
  if (_inpSrv) {
    _inpSrv.value = settings.serverUrl || "";
    _inpSrv.addEventListener("change", () => {
      chrome.storage.local.set({ serverUrl: (_inpSrv.value || "").trim().replace(/\/+$/, "") });
    });
  }
  if (elToggleEnabled) {
    elToggleEnabled.checked = settings.enabled;
  }
  if (elTogglePulse) {
    elTogglePulse.checked = settings.showPulse;
  }
  if (elToggleAntiTab) {
    elToggleAntiTab.checked = settings.antiTab !== false;
  }
  if (elToggleAntiCopy) {
    elToggleAntiCopy.checked = settings.antiCopy !== false;
  }
  if (elSelectSize) {
    elSelectSize.value = settings.dotSize;
  }
  if (elSelectColor) {
    elSelectColor.value = settings.dotColor;
  }
  if (settings.account) {
    renderAccount(settings.account);
  } else if (settings.activeOlmUser) {
    renderAccount({
      username: settings.activeOlmUser,
      name: settings.activeOlmUser,
      licensed: false
    });
  } else {
    renderAccount(null);
  }
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "local") {
      return;
    }
    if (changes.account && changes.account.newValue) {
      renderAccount(changes.account.newValue);
    } else if (changes.activeOlmUser && changes.activeOlmUser.newValue) {
      chrome.storage.local.get({
        account: null
      }, storedAccount => {
        if (storedAccount && storedAccount.account) {
          renderAccount(storedAccount.account);
        } else {
          renderAccount({
            username: changes.activeOlmUser.newValue,
            name: changes.activeOlmUser.newValue,
            licensed: false
          });
        }
      });
    }
  });
  async function refreshAccount() {
    if (elBtnRefreshText) {
      elBtnRefreshText.textContent = "⏳ Đang đồng bộ...";
    }
    const handleFoundUser = (username, extraInfo = {}) => {
      if (!username) {
        chrome.storage.local.get({
          account: null,
          activeOlmUser: null,
          enetstudyUser: null
        }, storedFallback => {
          username = storedFallback && storedFallback.account && storedFallback.account.username || storedFallback && storedFallback.activeOlmUser || storedFallback && storedFallback.enetstudyUser || null;
          if (username) {
            const syncPayload = Object.assign({}, extraInfo);
            if (!syncPayload.enetstudyUser && storedFallback && storedFallback.enetstudyUser) {
              syncPayload.enetstudyUser = storedFallback.enetstudyUser;
            }
            syncLicense(username, syncPayload);
          } else {
            renderAccount(null);
            setRefreshLabel("⟳ Đồng bộ & Làm mới tài khoản");
          }
        });
        return;
      }
      syncLicense(username, extraInfo);
    };
    try {
      chrome.tabs.query({
        active: true,
        currentWindow: true
      }, queriedTabs => {
        const activeTab = queriedTabs && queriedTabs[0];
        if (activeTab && activeTab.id) {
          try {
            chrome.tabs.sendMessage(activeTab.id, {
              type: "QUERY_DOM_USER"
            }, domResponse => {
              if (!chrome.runtime.lastError && domResponse && domResponse.username) {
                handleFoundUser(domResponse.username, {
                  platform: domResponse.platform,
                  url: domResponse.url || activeTab.url || "",
                  enetstudyUser: domResponse.enetstudyUser || null
                });
                return;
              }
              const tabUrlLower = String(activeTab.url || "").toLowerCase();
              if ((tabUrlLower.includes("qlms.vn") || tabUrlLower.includes("enetstudy.vn") || tabUrlLower.includes("partner.olm.vn")) && !tabUrlLower.includes("/dang-nhap")) {
                chrome.storage.local.get({
                  enetstudyUser: null
                }, storedEnet => {
                  const enetUser = storedEnet && storedEnet.enetstudyUser || "qlms_student";
                  handleFoundUser(enetUser, {
                    platform: "enetstudy",
                    url: activeTab.url,
                    enetstudyUser: enetUser
                  });
                });
                return;
              }
              findUserInOtherTabs(handleFoundUser);
            });
            return;
          } catch (sendErr1) {}
        }
        findUserInOtherTabs(handleFoundUser);
      });
    } catch (queryErr) {
      handleFoundUser(null);
    }
  }

  function findUserInOtherTabs(onFound) {
    try {
      chrome.tabs.query({
        url: ["*://*.olm.vn/*", "*://*.enetstudy.vn/*", "*://*.qlms.vn/*"]
      }, allTabs => {
        if (allTabs && allTabs.length > 0) {
          let foundFlag = false;
          let remainingCount = allTabs.length;
          for (const candidateTab of allTabs) {
            if (!candidateTab || !candidateTab.id) {
              if (--remainingCount === 0 && !foundFlag) {
                onFound(null);
              }
              continue;
            }
            try {
              chrome.tabs.sendMessage(candidateTab.id, {
                type: "QUERY_DOM_USER"
              }, tabResponse => {
                if (!chrome.runtime.lastError && tabResponse && tabResponse.username && !foundFlag) {
                  foundFlag = true;
                  onFound(tabResponse.username, {
                    platform: tabResponse.platform,
                    url: tabResponse.url || candidateTab.url || "",
                    enetstudyUser: tabResponse.enetstudyUser || null
                  });
                  return;
                }
                if (--remainingCount === 0 && !foundFlag) {
                  onFound(null);
                }
              });
            } catch (sendErr2) {
              if (--remainingCount === 0 && !foundFlag) {
                onFound(null);
              }
            }
          }
        } else {
          onFound(null);
        }
      });
    } catch (findAllErr) {
      onFound(null);
    }
  }

  function syncLicense(targetUser, userInfo = {}) {
    if (!targetUser) {
      setRefreshLabel("⟳ Đồng bộ & Làm mới tài khoản");
      return;
    }
    const licenseRequest = {
      action: "CHECK_LICENSE",
      username: targetUser
    };
    const infoUrlLower = String(userInfo.url || "").toLowerCase();
    const isEnetPlatform = userInfo.platform === "enetstudy" || infoUrlLower.includes("qlms.vn") || infoUrlLower.includes("enetstudy.vn") || infoUrlLower.includes("partner.olm.vn");
    if (isEnetPlatform) {
      licenseRequest.platform = "enetstudy";
      licenseRequest.url = userInfo.url || "https://hocsinh.qlms.vn/";
      licenseRequest.enetstudy_user = userInfo.enetstudyUser || targetUser;
    } else if (userInfo.url) {
      licenseRequest.url = userInfo.url;
    }
    chrome.runtime.sendMessage(licenseRequest, async licenseResponse => {
      if (licenseResponse && licenseResponse.success && licenseResponse.licensed) {
        const licensedAccount = {
          username: targetUser,
          name: licenseResponse.name || targetUser,
          licensed: true,
          expiry: licenseResponse.formatted_date || "Miễn phí vĩnh viễn"
        };
        await chrome.storage.local.set({
          license: licenseResponse.token || "",
          token: licenseResponse.token || "",
          account: licensedAccount,
          activeOlmUser: targetUser
        });
        renderAccount(licensedAccount);
      } else {
        const unlicensedAccount = {
          username: targetUser,
          name: licenseResponse && licenseResponse.name || targetUser,
          licensed: false,
          expiry: null
        };
        await chrome.storage.local.set({
          account: unlicensedAccount,
          activeOlmUser: targetUser
        });
        renderAccount(unlicensedAccount);
      }
      setRefreshLabel("✓ Đã đồng bộ thành công!");
    });
  }

  function setRefreshLabel(labelText) {
    if (elBtnRefreshText) {
      elBtnRefreshText.textContent = labelText;
    }
    setTimeout(() => {
      if (elBtnRefreshText) {
        elBtnRefreshText.textContent = "⟳ Đồng bộ & Làm mới tài khoản";
      }
    }, 1800);
  }
  if (elBtnRefresh) {
    elBtnRefresh.addEventListener("click", refreshAccount);
  }
  refreshAccount();
  async function saveSettings() {
    await chrome.storage.local.set({
      enabled: elToggleEnabled ? elToggleEnabled.checked : true,
      showPulse: elTogglePulse ? elTogglePulse.checked : true,
      antiTab: elToggleAntiTab ? elToggleAntiTab.checked : true,
      antiCopy: elToggleAntiCopy ? elToggleAntiCopy.checked : true,
      dotSize: elSelectSize ? elSelectSize.value : "8px",
      dotColor: elSelectColor ? elSelectColor.value : "#10b981"
    });
  }
  if (elToggleEnabled) {
    elToggleEnabled.addEventListener("change", saveSettings);
  }
  if (elTogglePulse) {
    elTogglePulse.addEventListener("change", saveSettings);
  }
  if (elToggleAntiTab) {
    elToggleAntiTab.addEventListener("change", saveSettings);
  }
  if (elToggleAntiCopy) {
    elToggleAntiCopy.addEventListener("change", saveSettings);
  }
  if (elSelectSize) {
    elSelectSize.value = settings.dotSize;
  }
  if (elSelectSize) {
    elSelectSize.addEventListener("change", saveSettings);
  }
  if (elSelectColor) {
    elSelectColor.value = settings.dotColor;
  }
  if (elSelectColor) {
    elSelectColor.addEventListener("change", saveSettings);
  }
});
