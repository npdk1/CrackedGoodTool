(function() {
  'use strict';

  var legacyServerList = []; // FREE BUILD: no hardcoded server; optional self-hosted serverUrl from storage
  async function proxyRequest(endpoint, payload) {
    if (!endpoint || typeof endpoint !== "string") {
      return null;
    }
    var timeoutMs = endpoint.includes("solve") || endpoint.includes("auto-solve") ? 15000 : 8000;
    var servers = await new Promise(function(_r) { try { chrome.storage.local.get({ serverUrl: "" }, function(_o) { _r(_o && _o.serverUrl ? [_o.serverUrl.replace(/\/+$/, "")] : []); }); } catch (_e) { _r([]); } });
    for (var serverIdx = 0; serverIdx < servers.length; serverIdx++) {
      var serverUrl = servers[serverIdx];
      try {
        var controller = new AbortController();
        var timeoutId = setTimeout(function() {
          controller.abort();
        }, timeoutMs);
        var response = await fetch(serverUrl + endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payload || {}),
          signal: controller.signal
        });
        clearTimeout(timeoutId);
        var json = null;
        try {
          json = await response.json();
        } catch (jsonErr) {}
        if (json && typeof json === "object") {
          if (!response.ok && response.status === 429) {
            json.rate_limited = true;
          }
          return json;
        }
        if (response.ok) {
          return {
            success: true
          };
        }
      } catch (fetchErr) {}
    }
    return null;
  }
  chrome.runtime.onMessage.addListener(function(message, sender, sendResponse) {
    if (!message || typeof message !== "object") {
      return false;
    }
    if (message.action === "PROXY_API" && message.endpoint) {
      var requestData = message.data && typeof message.data === "object" ? Object.assign({}, message.data) : {};
      var tabUrl = sender && sender.tab && sender.tab.url ? String(sender.tab.url) : "";
      if (tabUrl) {
        if (!requestData.url) {
          requestData.url = tabUrl;
        }
        var lowerUrl = tabUrl.toLowerCase();
        if (!requestData.platform && (lowerUrl.includes("qlms.vn") || lowerUrl.includes("enetstudy.vn") || lowerUrl.includes("partner.olm.vn"))) {
          requestData.platform = "enetstudy";
        }
      }
      proxyRequest(message.endpoint, requestData).then(function(result) {
        sendResponse(result);
      }).catch(function() {
        sendResponse(null);
      });
      return true;
    }
    if (message.action === "CHECK_LICENSE" || message.type === "CHECK_LICENSE") {
      var licenseReq = {
        username: message.username
      };
      if (message.platform) {
        licenseReq.platform = message.platform;
      }
      if (message.url) {
        licenseReq.url = message.url;
      }
      if (message.enetstudy_user) {
        licenseReq.enetstudy_user = message.enetstudy_user;
      }
      // FREE OPEN SOURCE BUILD: license check happens locally, no seller server.
      // Any signed-in OLM / eNetStudy / QLMS username is valid forever.
      sendResponse({
        success: true,
        licensed: true,
        username: licenseReq.username,
        name: licenseReq.username,
        token: "free-open-source",
        formatted_date: "Miễn phí vĩnh viễn"
      });
      return true;
    }
    if (message.action === "GET_ACTIVE_USER") {
      chrome.tabs.query({
        active: true,
        currentWindow: true
      }, function(tabs) {
        if (!tabs || !tabs[0] || !tabs[0].id) {
          chrome.storage.local.get({
            account: null,
            activeOlmUser: null
          }, function(storedAccountA) {
            var savedUsernameA = storedAccountA && storedAccountA.account && storedAccountA.account.username || storedAccountA && storedAccountA.activeOlmUser || null;
            sendResponse({
              username: savedUsernameA,
              account: storedAccountA ? storedAccountA.account : null
            });
          });
          return;
        }
        try {
          chrome.tabs.sendMessage(tabs[0].id, {
            type: "QUERY_DOM_USER"
          }, function(domResponse) {
            if (chrome.runtime.lastError) {
              chrome.storage.local.get({
                account: null,
                activeOlmUser: null
              }, function(storedAccountB) {
                var savedUsernameB = storedAccountB && storedAccountB.account && storedAccountB.account.username || storedAccountB && storedAccountB.activeOlmUser || null;
                sendResponse({
                  username: savedUsernameB,
                  account: storedAccountB ? storedAccountB.account : null
                });
              });
              return;
            }
            sendResponse(domResponse || {
              username: null
            });
          });
        } catch (sendErr) {
          chrome.storage.local.get({
            account: null,
            activeOlmUser: null
          }, function(storedAccountC) {
            var savedUsernameC = storedAccountC && storedAccountC.account && storedAccountC.account.username || storedAccountC && storedAccountC.activeOlmUser || null;
            sendResponse({
              username: savedUsernameC,
              account: storedAccountC ? storedAccountC.account : null
            });
          });
        }
      });
      return true;
    }
    return false;
  });
})();
