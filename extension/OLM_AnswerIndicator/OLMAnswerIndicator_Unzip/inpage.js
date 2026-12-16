(function() {
  'use strict';

  if (window.__OLM_INDICATOR_INITIALIZED__) {
    return;
  }
  try {
    const currentHost = (window.location.hostname || "").toLowerCase();
    const currentPath = (window.location.pathname || "").toLowerCase();
    if (/^(cdn\d*|rs|static|upload|media|img)\./.test(currentHost) || currentPath.includes("/docviewer/")) {
      return;
    }
    if (window !== window.top && !currentHost.includes("partner.olm.vn") && !currentHost.includes("enetstudy.vn") && !currentHost.includes("qlms.vn")) {
      return;
    }
  } catch (locationErr) {}
  window.__OLM_INDICATOR_INITIALIZED__ = true;
  const stealthFlags = {
    antiTab: true,
    antiCopy: true
  };
  (function installStealthShield() {
    try {
      const hiddenDescriptor = Object.getOwnPropertyDescriptor(Document.prototype, "hidden") || Object.getOwnPropertyDescriptor(document, "hidden");
      const visibilityDescriptor = Object.getOwnPropertyDescriptor(Document.prototype, "visibilityState") || Object.getOwnPropertyDescriptor(document, "visibilityState");
      const origHasFocus = typeof document.hasFocus === "function" ? document.hasFocus.bind(document) : () => true;
      const fullscreenDescriptor = Object.getOwnPropertyDescriptor(Document.prototype, "fullscreenElement") || Object.getOwnPropertyDescriptor(document, "fullscreenElement");
      try {
        Object.defineProperty(document, "hidden", {
          get: () => stealthFlags.antiTab ? false : hiddenDescriptor && hiddenDescriptor.get ? hiddenDescriptor.get.call(document) : false,
          configurable: true
        });
        Object.defineProperty(document, "visibilityState", {
          get: () => stealthFlags.antiTab ? "visible" : visibilityDescriptor && visibilityDescriptor.get ? visibilityDescriptor.get.call(document) : "visible",
          configurable: true
        });
        Object.defineProperty(document, "webkitVisibilityState", {
          get: () => stealthFlags.antiTab ? "visible" : visibilityDescriptor && visibilityDescriptor.get ? visibilityDescriptor.get.call(document) : "visible",
          configurable: true
        });
        Object.defineProperty(document, "webkitHidden", {
          get: () => stealthFlags.antiTab ? false : hiddenDescriptor && hiddenDescriptor.get ? hiddenDescriptor.get.call(document) : false,
          configurable: true
        });
      } catch (defineVisibilityErr) {}
      try {
        document.hasFocus = () => stealthFlags.antiTab ? true : origHasFocus();
      } catch (overrideHasFocusErr) {}
      try {
        const fullscreenElementGetter = () => stealthFlags.antiTab ? document.documentElement || document.body : fullscreenDescriptor && fullscreenDescriptor.get ? fullscreenDescriptor.get.call(document) : null;
        Object.defineProperty(document, "fullscreenElement", {
          get: fullscreenElementGetter,
          configurable: true
        });
        Object.defineProperty(document, "webkitFullscreenElement", {
          get: fullscreenElementGetter,
          configurable: true
        });
        Object.defineProperty(document, "mozFullScreenElement", {
          get: fullscreenElementGetter,
          configurable: true
        });
        Object.defineProperty(document, "msFullscreenElement", {
          get: fullscreenElementGetter,
          configurable: true
        });
      } catch (defineFullscreenErr) {}
      const tabHideEvents = new Set(["visibilitychange", "webkitvisibilitychange", "mozvisibilitychange", "msvisibilitychange", "blur", "focusout", "pause", "pagehide", "freeze", "fullscreenchange", "webkitfullscreenchange", "mozfullscreenchange", "msfullscreenchange", "fullscreenerror", "webkitfullscreenerror"]);
      const copyEvents = new Set(["copy", "cut", "paste", "contextmenu", "selectstart", "beforecopy", "beforecut", "beforepaste"]);
      const origDocAddEventListener = document.addEventListener;
      document.addEventListener = function(evtType, listener, listenerOpts) {
        const lowerType = typeof evtType === "string" ? evtType.toLowerCase() : "";
        if (tabHideEvents.has(lowerType)) {
          if (typeof listener !== "function") {
            return;
          }
          return origDocAddEventListener.call(this, evtType, function(...tabArgs) {
            if (stealthFlags.antiTab) {
              return;
            }
            return listener.apply(this, tabArgs);
          }, listenerOpts);
        }
        if (copyEvents.has(lowerType)) {
          if (typeof listener !== "function") {
            return;
          }
          return origDocAddEventListener.call(this, evtType, function(...copyArgs) {
            if (stealthFlags.antiCopy) {
              return;
            }
            return listener.apply(this, copyArgs);
          }, listenerOpts);
        }
        return origDocAddEventListener.call(this, evtType, listener, listenerOpts);
      };
      const origWinAddEventListener = window.addEventListener;
      window.addEventListener = function(winEvtType, winListener, winListenerOpts) {
        const winLowerType = typeof winEvtType === "string" ? winEvtType.toLowerCase() : "";
        if (tabHideEvents.has(winLowerType)) {
          if (typeof winListener !== "function") {
            return;
          }
          return origWinAddEventListener.call(this, winEvtType, function(...tabWinArgs) {
            if (stealthFlags.antiTab) {
              return;
            }
            return winListener.apply(this, tabWinArgs);
          }, winListenerOpts);
        }
        if (copyEvents.has(winLowerType)) {
          if (typeof winListener !== "function") {
            return;
          }
          return origWinAddEventListener.call(this, winEvtType, function(...copyWinArgs) {
            if (stealthFlags.antiCopy) {
              return;
            }
            return winListener.apply(this, copyWinArgs);
          }, winListenerOpts);
        }
        return origWinAddEventListener.call(this, winEvtType, winListener, winListenerOpts);
      };
      ["copy", "selectstart", "contextmenu", "beforecopy"].forEach(evtName => {
        origWinAddEventListener.call(window, evtName, function(evt) {
          if (!stealthFlags.antiCopy) {
            return;
          }
          if (typeof evt.stopImmediatePropagation === "function") {
            evt.stopImmediatePropagation();
          }
        }, true);
      });
      origWinAddEventListener.call(window, "keydown", function(keyEvt) {
        if (!stealthFlags.antiCopy) {
          return;
        }
        const keyName = (keyEvt.key || "").toLowerCase();
        const keyCode = keyEvt.code || "";
        const isCtrlOrMeta = keyEvt.ctrlKey || keyEvt.metaKey;
        if (keyEvt.altKey || keyName === "f9" || keyCode === "F9" || keyName === "escape" || keyCode === "Escape") {
          return;
        }
        if (isCtrlOrMeta && keyEvt.shiftKey && (keyName === "x" || keyName === "h" || keyName === "q" || keyName === "s")) {
          return;
        }
        const isBlockedCopyShortcut = isCtrlOrMeta && !keyEvt.shiftKey && (keyName === "c" || keyName === "x" || keyName === "v" || keyName === "a" || keyName === "s" || keyName === "p" || keyName === "u");
        const isDevtoolsShortcut = keyName === "f12" || keyCode === "F12" || isCtrlOrMeta && keyEvt.shiftKey && (keyName === "i" || keyName === "j" || keyName === "c");
        const isPrintScreen = keyName === "printscreen" || keyCode === "PrintScreen";
        if (isBlockedCopyShortcut || isDevtoolsShortcut || isPrintScreen) {
          if (typeof keyEvt.stopImmediatePropagation === "function") {
            keyEvt.stopImmediatePropagation();
          }
        }
      }, true);
      const guardHandlerProps = (targetObj, propNames, flagKey) => {
        propNames.forEach(propName => {
          try {
            let storedHandler = null;
            Object.defineProperty(targetObj, propName, {
              configurable: true,
              enumerable: true,
              get: () => stealthFlags[flagKey] ? null : storedHandler,
              set: newHandler => {
                storedHandler = newHandler;
              }
            });
          } catch (definePropErr) {}
        });
      };
      guardHandlerProps(window, ["onblur", "onpagehide"], "antiTab");
      guardHandlerProps(document, ["onvisibilitychange", "onfullscreenchange", "onwebkitfullscreenchange", "onmozfullscreenchange", "onmsfullscreenchange"], "antiTab");
      guardHandlerProps(document, ["oncopy", "oncut", "onpaste", "oncontextmenu", "onselectstart"], "antiCopy");
      const origDispatchEvent = document.dispatchEvent;
      document.dispatchEvent = function(dispatchEvt) {
        if (stealthFlags.antiTab && dispatchEvt && dispatchEvt.type === "forceFinishExam") {
          console.log("[OLM Stealth Shield] 🛡️ Đã chặn forceFinishExam thu bài gian lận!");
          return false;
        }
        return origDispatchEvent.call(this, dispatchEvt);
      };
      const isBlockedCheatLog = logPayload => {
        if (!logPayload || typeof logPayload !== "object") {
          return false;
        }
        const logKind = String(logPayload.log || logPayload.cheat_type || logPayload.violation || "").toLowerCase().trim();
        if (!logKind) {
          return false;
        }
        if (stealthFlags.antiTab && (logKind === "tab" || logKind === "fullscreen" || logKind === "blur" || logKind === "leave" || logKind === "out_tab" || logKind === "switch_tab")) {
          return true;
        }
        if (stealthFlags.antiCopy && (logKind === "copy" || logKind === "paste" || logKind === "cut" || logKind === "contextmenu" || logKind === "devtools" || logKind === "select")) {
          return true;
        }
        return false;
      };

      function normalizeExamSmartRecordData(examPayload) {
        try {
          if (!examPayload || typeof examPayload !== "object" || !examPayload.record || typeof examPayload.record !== "object") {
            return;
          }
          const examRecord = examPayload.record;
          let logEntries = null;
          if (typeof examRecord.data_log === "string" && examRecord.data_log.trim()) {
            try {
              logEntries = JSON.parse(examRecord.data_log);
            } catch (parseLogErr) {
              logEntries = null;
            }
          } else if (Array.isArray(examRecord.data_log)) {
            logEntries = examRecord.data_log;
          }
          if (!Array.isArray(logEntries) || logEntries.length === 0) {
            return;
          }
          const scoreByScript = {};
          let totalScore = 0;
          if (Array.isArray(examPayload.list_quiz)) {
            for (const quizItem of examPayload.list_quiz) {
              if (quizItem && quizItem.id_script != null) {
                const itemScore = quizItem.score ? parseFloat(quizItem.score) : 1;
                scoreByScript[quizItem.id_script] = itemScore;
                totalScore += itemScore;
              }
            }
          }
          totalScore = Math.round(totalScore * 100) / 100 || 10;
          if (!Array.isArray(examRecord.quiz_list) || examRecord.quiz_list.length === 0) {
            examRecord.quiz_list = logEntries.map(logEntry => Number(logEntry.idq || logEntry.id_quiz || logEntry.id_question || logEntry.id)).filter(quizId => !isNaN(quizId) && quizId > 0);
          }
          if (!examRecord.score_list || Object.keys(examRecord.score_list).length === 0) {
            examRecord.score_list = scoreByScript;
          }
          if (!examRecord.max_score || Number(examRecord.max_score) <= 0) {
            examRecord.max_score = totalScore;
          }
          if (!examRecord.type_exam || Number(examRecord.type_exam) === 14 || Number(examRecord.type_exam) === 13) {
            examRecord.type_exam = 1;
          }
          if (!examRecord.times && examRecord.time_spent) {
            examRecord.times = Number(examRecord.time_spent);
          }
          if (Number(examRecord.missed) > 0 && !examRecord.wrong && Number(examRecord.correct || 0) + Number(examRecord.missed || 0) === logEntries.length) {
            examRecord.wrong = logEntries.length - Number(examRecord.correct || 0);
            examRecord.missed = 0;
          }
          const answerLetters = ["A", "B", "C", "D", "E", "F", "G", "H"];
          for (const questionEntry of logEntries) {
            if (!questionEntry || typeof questionEntry !== "object") {
              continue;
            }
            const questionId = Number(questionEntry.idq || questionEntry.id_quiz || questionEntry.id_question || questionEntry.id);
            if (!questionEntry.idq && questionId) {
              questionEntry.idq = questionId;
            }
            if (!questionEntry.score) {
              questionEntry.score = scoreByScript[questionId] || 1;
            }
            if (!questionEntry.params && questionEntry.q_params) {
              try {
                const parsedQParams = JSON.parse(questionEntry.q_params);
                questionEntry.params = Array.isArray(parsedQParams) && parsedQParams.length > 0 ? parsedQParams[0] : "{}";
              } catch (parseQParamsErr) {
                questionEntry.params = "{}";
              }
            }
            const questionType = Array.isArray(questionEntry.type) && questionEntry.type.length > 0 ? Number(questionEntry.type[0]) : 1;
            if (!questionEntry.answer && questionEntry.a_params) {
              try {
                const parsedAParams = JSON.parse(questionEntry.a_params);
                let rawAnswerParam = Array.isArray(parsedAParams) && parsedAParams.length > 0 ? parsedAParams[0] : "[]";
                if (questionType === 1) {
                  const parsedAnswer = typeof rawAnswerParam === "string" ? JSON.parse(rawAnswerParam) : rawAnswerParam;
                  if (Array.isArray(parsedAnswer)) {
                    questionEntry.answer = JSON.stringify(parsedAnswer.map(answerItem => String(answerItem)));
                    if (!Array.isArray(questionEntry.label) || questionEntry.label.length === 0) {
                      questionEntry.label = parsedAnswer.map(answerIdx => answerLetters[Number(answerIdx)] || "A");
                    }
                  } else {
                    questionEntry.answer = rawAnswerParam;
                  }
                } else {
                  questionEntry.answer = typeof rawAnswerParam === "string" ? rawAnswerParam : JSON.stringify(rawAnswerParam);
                }
              } catch (parseAnswerErr) {
                questionEntry.answer = "[]";
              }
            } else if (questionType === 1 && typeof questionEntry.answer === "string") {
              try {
                const parsedExistingAnswer = JSON.parse(questionEntry.answer);
                if (Array.isArray(parsedExistingAnswer) && parsedExistingAnswer.some(answerValue => typeof answerValue === "number")) {
                  questionEntry.answer = JSON.stringify(parsedExistingAnswer.map(answerEntry => String(answerEntry)));
                }
              } catch (existingAnswerErr) {}
            }
            if (!Array.isArray(questionEntry.result)) {
              questionEntry.result = Array.isArray(questionEntry.resultMix) && questionEntry.resultMix.length > 0 ? questionEntry.resultMix : [questionEntry.result != null ? Number(questionEntry.result) : questionEntry.chk === 1 ? 1 : 0];
            }
            if (!Array.isArray(questionEntry.label)) {
              questionEntry.label = [];
            }
            if (!Array.isArray(questionEntry.correct_skill)) {
              questionEntry.correct_skill = [];
            }
            if (!Array.isArray(questionEntry.wrong_skill)) {
              questionEntry.wrong_skill = [];
            }
            if (!Array.isArray(questionEntry.mresult)) {
              questionEntry.mresult = [];
            }
            if (!questionEntry.json_answer) {
              questionEntry.json_answer = "[]";
            }
          }
          examRecord.data_log = JSON.stringify(logEntries);
        } catch (normalizeErr) {
          console.warn("[OLM Stealth Shield] normalizeExamSmartRecordData error:", normalizeErr);
        }
      }
      let cateUiValue = window.CATE_UI;

      function hookCateUi(cateUi) {
        if (!cateUi || cateUi._stealthHooked) {
          return;
        }
        try {
          const origSaveResult = cateUi.saveResult;
          if (typeof origSaveResult === "function") {
            cateUi.saveResult = function(resultLog, ...saveResultArgs) {
              if (isBlockedCheatLog(resultLog)) {
                return;
              }
              return origSaveResult.call(this, resultLog, ...saveResultArgs);
            };
          }
          const origGetLocalRecord = cateUi.getLocalRecord;
          if (typeof origGetLocalRecord === "function") {
            cateUi.getLocalRecord = function(recordKey, ...getRecordArgs) {
              const localRecord = origGetLocalRecord.call(this, recordKey, ...getRecordArgs);
              if (recordKey === "data" && localRecord && typeof localRecord === "object") {
                const dataExamRecord = window.data_exam && window.data_exam.record ? window.data_exam.record : null;
                const isExamDone = Boolean(window.EXAM_UI && typeof window.EXAM_UI.getData === "function" && window.EXAM_UI.getData("done_exam") || dataExamRecord && (Number(dataExamRecord.ended) === 1 || dataExamRecord.data_log));
                const isEmptyScore = Number(localRecord.correct || 0) === 0 && Number(localRecord.wrong || 0) === 0 && Number(localRecord.tn_score || 0) === 0 && (!localRecord.quiz_list || !localRecord.quiz_list.length || Number(localRecord.ended || 0) === 0);
                if (isExamDone && (isEmptyScore || Number(localRecord.ended || 0) === 0)) {
                  try {
                    if (typeof cateUi.delLocalRecord === "function") {
                      cateUi.delLocalRecord("data");
                    }
                  } catch (deleteRecordErr) {}
                  return null;
                }
              }
              return localRecord;
            };
          }
          cateUi._stealthHooked = true;
        } catch (hookCateUiErr) {}
      }
      if (window.CATE_UI) {
        hookCateUi(window.CATE_UI);
      } else {
        Object.defineProperty(window, "CATE_UI", {
          configurable: true,
          enumerable: true,
          get: () => cateUiValue,
          set: newCateUi => {
            cateUiValue = newCateUi;
            hookCateUi(newCateUi);
          }
        });
      }
      let examSmartValue = window.EXAM_SMART;

      function hookExamSmart(examSmart) {
        if (!examSmart || examSmart._stealthHooked) {
          return;
        }
        try {
          const origExamInit = examSmart.init;
          if (typeof origExamInit === "function") {
            examSmart.init = function(examInitData, ...examInitArgs) {
              normalizeExamSmartRecordData(examInitData);
              try {
                if (examInitData && examInitData.record && (Number(examInitData.record.ended) === 1 || examInitData.record.data_log)) {
                  if (window.CATE_UI && typeof window.CATE_UI.getLocalRecord === "function") {
                    const cateLocalRecord = window.CATE_UI.getLocalRecord("data");
                    if (cateLocalRecord && (Number(cateLocalRecord.ended || 0) === 0 || Number(cateLocalRecord.correct || 0) === 0 && Number(cateLocalRecord.tn_score || 0) === 0)) {
                      if (typeof window.CATE_UI.delLocalRecord === "function") {
                        window.CATE_UI.delLocalRecord("data");
                      }
                    }
                  }
                }
              } catch (cleanupRecordErr) {}
              return origExamInit.call(this, examInitData, ...examInitArgs);
            };
          }
          examSmart._stealthHooked = true;
        } catch (hookExamSmartErr) {}
      }
      if (window.EXAM_SMART) {
        hookExamSmart(window.EXAM_SMART);
      } else {
        Object.defineProperty(window, "EXAM_SMART", {
          configurable: true,
          enumerable: true,
          get: () => examSmartValue,
          set: newExamSmart => {
            examSmartValue = newExamSmart;
            hookExamSmart(newExamSmart);
          }
        });
      }
      const cleanupPracticeStorage = practiceData => {
        try {
          if (!practiceData || !practiceData.record) {
            return;
          }
          const isPracticeDone = Number(practiceData.record.ended) === 1 || Number(practiceData.record.date_end) > 0 || practiceData.record.data_log && Number(practiceData.record.correct) > 0;
          if (!isPracticeDone) {
            return;
          }
          const categoryId = String(practiceData.id_category || practiceData.id_cate || practiceData.record.id_category || practiceData.record.id_cate || "").trim();
          if (!categoryId) {
            return;
          }
          const staleKeys = [];
          for (let i = 0; i < localStorage.length; i++) {
            const storageKey = localStorage.key(i);
            if (!storageKey) {
              continue;
            }
            if ((storageKey.startsWith("data:") || storageKey.startsWith("choose_log:") || storageKey.startsWith("data_question_node:") || storageKey.startsWith("practice_wrong_redo_count_map:")) && storageKey.includes(categoryId)) {
              if (storageKey.startsWith("data:")) {
                try {
                  const storedRecord = JSON.parse(localStorage.getItem(storageKey) || "{}");
                  const liveCorrect = Number(practiceData.record.correct || 0);
                  const storedCorrect = Number(storedRecord.correct || 0);
                  if (Number(storedRecord.ended || 0) === 0 || liveCorrect > 0 && storedCorrect < liveCorrect) {
                    staleKeys.push(storageKey);
                  }
                } catch (parseStoredErr) {
                  staleKeys.push(storageKey);
                }
              } else {
                staleKeys.push(storageKey);
              }
            }
          }
          staleKeys.forEach(staleKey => {
            try {
              localStorage.removeItem(staleKey);
            } catch (removeKeyErr) {}
          });
        } catch (cleanupPracticeErr) {}
      };
      let practiceDataValue = window.data_practice;
      if (practiceDataValue) {
        cleanupPracticeStorage(practiceDataValue);
      } else {
        try {
          Object.defineProperty(window, "data_practice", {
            configurable: true,
            enumerable: true,
            get: () => practiceDataValue,
            set: newPracticeData => {
              practiceDataValue = newPracticeData;
              cleanupPracticeStorage(newPracticeData);
            }
          });
        } catch (definePracticeErr) {}
      }
      let baseUtilsValue = window.baseCategoryUtils;

      function hookBaseCategoryUtils(baseUtils) {
        if (!baseUtils || baseUtils._stealthHooked) {
          return;
        }
        try {
          const origBaseSaveResult = baseUtils.saveResult;
          if (typeof origBaseSaveResult === "function") {
            baseUtils.saveResult = function(baseResultLog, ...baseSaveArgs) {
              if (isBlockedCheatLog(baseResultLog)) {
                console.log("[OLM Stealth Shield] 🛡️ Đã chặn baseCategoryUtils.saveResult log:", baseResultLog.log);
                return Promise.resolve({
                  success: true,
                  blocked_by_shield: true
                });
              }
              return origBaseSaveResult.call(this, baseResultLog, ...baseSaveArgs);
            };
          }
          const origBaseGetLocalRecord = baseUtils.getLocalRecord;
          if (typeof origBaseGetLocalRecord === "function") {
            baseUtils.getLocalRecord = function(baseRecordKey, ...baseGetRecordArgs) {
              const baseLocalRecord = origBaseGetLocalRecord.call(this, baseRecordKey, ...baseGetRecordArgs);
              if (baseRecordKey === "data" && baseLocalRecord && typeof baseLocalRecord === "object") {
                const activeDataStore = window.data_practice || window.data_cate || window.data_exam;
                const activeRecord = activeDataStore && activeDataStore.record ? activeDataStore.record : null;
                const isActiveDone = Boolean(activeRecord && (Number(activeRecord.ended) === 1 || Number(activeRecord.date_end) > 0 || activeRecord.data_log && Number(activeRecord.correct) > 0));
                const activeCorrect = activeRecord ? Number(activeRecord.correct || 0) : 0;
                const baseCorrect = Number(baseLocalRecord.correct || 0);
                if (isActiveDone && (Number(baseLocalRecord.ended || 0) === 0 || activeCorrect > 0 && baseCorrect < activeCorrect)) {
                  try {
                    if (typeof baseUtils.delLocalRecord === "function") {
                      baseUtils.delLocalRecord("data");
                      baseUtils.delLocalRecord("choose_log");
                      baseUtils.delLocalRecord("data_question_node");
                      baseUtils.delLocalRecord("practice_wrong_redo_count_map");
                    }
                  } catch (deleteBaseRecordErr) {}
                  return null;
                }
              }
              return baseLocalRecord;
            };
          }
          baseUtils._stealthHooked = true;
        } catch (hookBaseUtilsErr) {}
      }
      if (window.baseCategoryUtils) {
        hookBaseCategoryUtils(window.baseCategoryUtils);
      } else {
        try {
          Object.defineProperty(window, "baseCategoryUtils", {
            configurable: true,
            enumerable: true,
            get: () => baseUtilsValue,
            set: newBaseUtils => {
              baseUtilsValue = newBaseUtils;
              hookBaseCategoryUtils(newBaseUtils);
            }
          });
        } catch (defineBaseUtilsErr) {}
      }
      console.log("%c[OLM Stealth Shield]%c 🛡️ Kích hoạt thành công: Anti-Tab, Anti-Fullscreen, Anti-Copy, Mở khóa Chuột phải & Phím tắt!", "color:#10b981;font-weight:bold;", "color:#3b82f6;");
    } catch (stealthInitErr) {
      console.warn("[OLM Stealth Shield] Init error:", stealthInitErr);
    }
  })();
  console.log("%c[OLM Indicator]%c Client khởi chạy — Đang kết nối máy chủ...", "color:#10b981;font-weight:bold;", "color:#64748b;");
  const defaultServerUrl = ""; // FREE BUILD: no hardcoded seller server
  let serverUrl = defaultServerUrl;
  let extConfig = {
    enabled: true,
    dotColor: "#10b981",
    dotSize: "8px",
    showPulse: true,
    stealthMode: false,
    hidePill: false,
    antiTab: true,
    antiCopy: true,
    serverUrl: defaultServerUrl
  };
  let licenseState = {
    username: null,
    name: null,
    licensed: true,
    token: "free-open-source",
    message: "Miễn phí — bản mã nguồn mở (vĩnh viễn)",
    checked: true
  };
  const validAnswerSet = new Set();
  const answerMap = new Map();
  const answersList = [];
  const sortQuestions = [];
  const matchingQuestions = [];
  window.addEventListener("message", function(msgEvt) {
    if (msgEvt.source !== window || !msgEvt.data) {
      return;
    }
    if (msgEvt.data.type === "OLM_CONFIG_UPDATE" && msgEvt.data.config) {
      const prevEnetstudyUser = extConfig.enetstudyUser;
      Object.assign(extConfig, msgEvt.data.config);
      if (typeof extConfig.antiTab === "boolean") {
        stealthFlags.antiTab = extConfig.antiTab;
      }
      if (typeof extConfig.antiCopy === "boolean") {
        stealthFlags.antiCopy = extConfig.antiCopy;
      }
      if (extConfig.serverUrl) {
        serverUrl = extConfig.serverUrl;
      }
      updateIndicatorStyles();
      applyAntiCopyFix();
      updateStealthPill();
      syncOverlayVisibility();
      if (extConfig.enetstudyUser && extConfig.enetstudyUser !== prevEnetstudyUser) {
        checkLicense(true);
      }
    }
  });
  window.postMessage({
    type: "OLM_GET_CONFIG_REQUEST"
  }, "*");

  function normalizeAnswerText(rawText) {
    if (!rawText) {
      return "";
    }
    return rawText.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&[a-z]+;/g, " ").replace(/\s+/g, " ").trim().toLowerCase();
  }

  function isValidUsername(candidateName) {
    if (!candidateName || typeof candidateName !== "string") {
      return false;
    }
    const trimmedName = candidateName.trim();
    if (!trimmedName || trimmedName.length < 2 || trimmedName.length > 80) {
      return false;
    }
    if (/\s/.test(trimmedName)) {
      return false;
    }
    const lowerName = trimmedName.toLowerCase();
    if (lowerName === "null" || lowerName === "undefined" || lowerName === "guest" || lowerName === "khách") {
      return false;
    }
    return true;
  }

  function findAuthScriptUsername() {
    try {
      const inlineScripts = document.querySelectorAll("script:not([src])");
      for (const scriptEl of inlineScripts) {
        const scriptText = scriptEl.textContent || "";
        const authMatch = scriptText.match(/(?:^|[;\r\n\s])(?:window\.)?auth\s*=\s*(\{[\s\S]*?\});/);
        if (authMatch && authMatch[1]) {
          try {
            const parsedAuth = JSON.parse(authMatch[1]);
            if (parsedAuth && isValidUsername(parsedAuth.username)) {
              return String(parsedAuth.username).trim();
            }
          } catch (parseErr) {
            const fallbackMatch = authMatch[1].match(/["']username["']\s*:\s*["']([^"']+)["']/);
            if (fallbackMatch && isValidUsername(fallbackMatch[1])) {
              return String(fallbackMatch[1]).trim();
            }
          }
        }
      }
    } catch (scanErr) {}
    return null;
  }

  function detectLoggedInUser() {
    let resolvedName = null;
    if (window.auth && isValidUsername(window.auth.username)) {
      resolvedName = String(window.auth.username).trim();
    } else if (window.user && isValidUsername(window.user.username)) {
      resolvedName = String(window.user.username).trim();
    }
    if (!resolvedName) {
      resolvedName = findAuthScriptUsername();
    }
    if (!resolvedName) {
      const metaEl = document.querySelector("meta[name=\"user-name\"], meta[name=\"username\"], meta[name=\"user\"]");
      if (metaEl && isValidUsername(metaEl.content)) {
        resolvedName = metaEl.content.trim();
      }
    }
    if (!resolvedName) {
      const dataUserEl = document.querySelector("[data-username]");
      if (dataUserEl) {
        const attrUsername = dataUserEl.getAttribute("data-username");
        if (isValidUsername(attrUsername)) {
          resolvedName = attrUsername.trim();
        }
      }
    }
    if (!resolvedName) {
      try {
        for (const storageKey2 of ["user", "auth", "user_info", "userData", "userInfo", "olm_user"]) {
          const storedRaw = localStorage.getItem(storageKey2) || sessionStorage.getItem(storageKey2);
          if (storedRaw) {
            try {
              const storedUser = JSON.parse(storedRaw);
              if (storedUser && (storedUser.username || storedUser.user_name || storedUser.user)) {
                const storedName = String(storedUser.username || storedUser.user_name || storedUser.user).trim();
                if (isValidUsername(storedName)) {
                  resolvedName = storedName;
                  break;
                }
              }
            } catch (storageParseErr) {}
          }
        }
      } catch (storageErr) {}
    }
    if (!resolvedName && document.readyState === "complete") {
      try {
        const nameSelectors = ["#header-username", ".username", ".nav-user-name", ".user-menu-name"];
        for (const nameSelector of nameSelectors) {
          const nameEl = document.querySelector(nameSelector);
          if (nameEl && nameEl.textContent) {
            const domName = nameEl.textContent.trim();
            if (isValidUsername(domName) && !domName.includes("Đăng nhập") && !domName.includes("Đăng ký")) {
              resolvedName = domName;
              break;
            }
          }
        }
      } catch (domScanErr) {}
    }
    if (!resolvedName) {
      try {
        const cookieMatch = document.cookie.match(/(?:^|;\s*)(?:username|user_name|olm_user)=([^;]+)/);
        if (cookieMatch && cookieMatch[1]) {
          const cookieName = decodeURIComponent(cookieMatch[1]).trim();
          if (isValidUsername(cookieName)) {
            resolvedName = cookieName;
          }
        }
      } catch (cookieErr) {}
    }
    if (!resolvedName) {
      if (isPartnerHost()) {
        if (extConfig.enetstudyUser && isValidUsername(extConfig.enetstudyUser)) {
          resolvedName = String(extConfig.enetstudyUser).trim();
        }
        if (!resolvedName) {
          resolvedName = findStoredUsername();
        }
        if (!resolvedName) {
          try {
            const urlParams = new URLSearchParams(window.location.search);
            const queryUser = urlParams.get("user") || urlParams.get("username") || urlParams.get("student_id");
            if (isValidUsername(queryUser)) {
              resolvedName = String(queryUser).trim();
            }
          } catch (urlParamErr) {}
        }
        if (!resolvedName && ((window.location.hostname || "").toLowerCase().includes("partner.olm.vn") || hasQlmsSession())) {
          resolvedName = "qlms_student";
        }
      } else if (extConfig.enetstudyUser && isValidUsername(extConfig.enetstudyUser)) {}
    }
    if (resolvedName) {
      notifyUserDetected(resolvedName);
      return resolvedName;
    }
    return null;
  }

  function isQlmsHost() {
    const hostName = (window.location.hostname || "").toLowerCase();
    return hostName.includes("qlms.vn") || hostName.includes("enetstudy.vn");
  }

  function isPartnerHost() {
    const currHost = (window.location.hostname || "").toLowerCase();
    return currHost.includes("partner.olm.vn") || currHost.includes("qlms.vn") || currHost.includes("enetstudy.vn");
  }

  function decodeJwtPayload(tokenText) {
    try {
      if (!tokenText || typeof tokenText !== "string") {
        return null;
      }
      const tokenParts = tokenText.split(".");
      if (tokenParts.length < 2) {
        return null;
      }
      const base64Segment = tokenParts[1].replace(/-/g, "+").replace(/_/g, "/");
      const paddedSegment = base64Segment + "=".repeat((4 - base64Segment.length % 4) % 4);
      const decodedBinary = atob(paddedSegment);
      const byteArray = Uint8Array.from(decodedBinary, ch => ch.charCodeAt(0));
      const decodedJson = new TextDecoder("utf-8").decode(byteArray);
      return JSON.parse(decodedJson);
    } catch (decodeErr) {
      return null;
    }
  }

  function readCookie(cookieKey) {
    try {
      const cookiePairMatch = document.cookie.match(new RegExp("(?:^|;\\s*)" + cookieKey + "=([^;]+)"));
      if (cookiePairMatch && cookiePairMatch[1]) {
        return decodeURIComponent(cookiePairMatch[1]);
      } else {
        return null;
      }
    } catch (cookieReadErr) {
      return null;
    }
  }

  function extractUsername(userPayload) {
    if (!userPayload || typeof userPayload !== "object") {
      return null;
    }
    const userDataObj = userPayload.data && typeof userPayload.data === "object" ? userPayload.data : userPayload.user && typeof userPayload.user === "object" ? userPayload.user : userPayload;
    const idFields = [userDataObj.numberIdentityCards, userDataObj.studentCode, userDataObj.userName, userDataObj.username, userDataObj.phone, userDataObj.user_name, userDataObj.AccountId, userDataObj.accountId, userDataObj.id];
    for (const fieldValue of idFields) {
      if (fieldValue !== null && fieldValue !== undefined) {
        const fieldText = String(fieldValue).trim();
        if (isValidUsername(fieldText)) {
          return fieldText;
        }
      }
    }
    return null;
  }

  function findStoredUsername() {
    try {
      const sessionKeys = ["userInfo", "user-info", "studentInfo", "student_info", "user", "auth_user", "profile", "userData", "qiLmsWebToken"];
      for (const sessionKey of sessionKeys) {
        const sessionRaw = localStorage.getItem(sessionKey) || sessionStorage.getItem(sessionKey);
        if (!sessionRaw) {
          continue;
        }
        if (sessionKey === "qiLmsWebToken" || sessionRaw.split(".").length === 3) {
          const jwtPayload = decodeJwtPayload(sessionRaw.replace(/^"|"$/g, ""));
          const jwtUsername = extractUsername(jwtPayload);
          if (jwtUsername) {
            return jwtUsername;
          }
        }
        try {
          const parsedUsername = extractUsername(JSON.parse(sessionRaw));
          if (parsedUsername) {
            return parsedUsername;
          }
        } catch (jsonParseErr) {}
      }
      const userInfoCookie = readCookie("userInfo");
      if (userInfoCookie) {
        try {
          const cookieUsername = extractUsername(JSON.parse(userInfoCookie));
          if (cookieUsername) {
            return cookieUsername;
          }
        } catch (cookieParseErr) {}
      }
      const tokenCookie = readCookie("qiLmsWebToken");
      if (tokenCookie) {
        const tokenPayload = decodeJwtPayload(tokenCookie);
        if (tokenPayload) {
          const tokenUsername = extractUsername(tokenPayload);
          if (tokenUsername) {
            return tokenUsername;
          }
          const claimId = tokenPayload["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"] || tokenPayload.sub || "";
          if (isValidUsername(String(claimId))) {
            return String(claimId).trim();
          }
        }
      }
    } catch (storageLookupErr) {}
    return null;
  }

  function hasQlmsSession() {
    try {
      if (readCookie("qiLmsWebToken") || readCookie("qitncknsui") || readCookie("userInfo")) {
        return true;
      }
      if (localStorage.getItem("qiLmsWebToken") || localStorage.getItem("userInfo") || localStorage.getItem("user-info")) {
        return true;
      }
      const pathName = (window.location.pathname || "").toLowerCase();
      return !pathName.includes("/dang-nhap") && !pathName.includes("/login");
    } catch (sessionCheckErr) {
      return false;
    }
  }

  function notifyUserDetected(detectedUser) {
    if (!detectedUser) {
      return;
    }
    try {
      window.postMessage({
        type: "OLM_USER_DETECTED",
        username: detectedUser
      }, "*");
    } catch (postErr) {}
  }
  let requestSeq = 0;
  const pendingRequests = new Map();
  window.addEventListener("message", function(msgEvt2) {
    if (!msgEvt2 || !msgEvt2.data || typeof msgEvt2.data !== "object") {
      return;
    }
    const msgData = msgEvt2.data;
    if (msgData.type === "OLM_BRIDGE_RES" && msgData.reqId) {
      const pendingResolve = pendingRequests.get(msgData.reqId);
      if (pendingResolve) {
        pendingRequests.delete(msgData.reqId);
        pendingResolve(msgData.data, msgData.error);
      }
    }
  });

  function bridgeRequest(apiEndpoint, reqPayload, timeoutMs = 15000) {
    return new Promise((resolveCb, rejectCb) => {
      const reqId = "olm_bridge_" + Date.now() + "_" + ++requestSeq;
      let isSettled = false;
      const timeoutId = setTimeout(() => {
        if (pendingRequests.has(reqId)) {
          pendingRequests.delete(reqId);
          if (window.location.protocol !== "https:" || !serverUrl.startsWith("http://")) {
            directServerFetch(apiEndpoint, reqPayload, 5000).then(directResult => {
              if (!isSettled) {
                isSettled = true;
                resolveCb(directResult);
              }
            }).catch(directErr => {
              if (!isSettled) {
                isSettled = true;
                rejectCb(directErr);
              }
            });
          } else if (!isSettled) {
            isSettled = true;
            rejectCb(new Error("Extension Bridge timeout!"));
          }
        }
      }, timeoutMs);
      pendingRequests.set(reqId, (bridgeRes, bridgeErrMsg) => {
        clearTimeout(timeoutId);
        if (isSettled) {
          return;
        }
        isSettled = true;
        if (bridgeErrMsg) {
          rejectCb(new Error(bridgeErrMsg));
        } else if (bridgeRes && typeof bridgeRes === "object") {
          if (bridgeRes.success === false && bridgeRes.message) {
            rejectCb(new Error(bridgeRes.message));
          } else {
            resolveCb(bridgeRes);
          }
        } else if (window.location.protocol !== "https:" || !serverUrl.startsWith("http://")) {
          directServerFetch(apiEndpoint, reqPayload, 5000).then(resolveCb).catch(fallbackErr => rejectCb(new Error(bridgeErrMsg || (fallbackErr ? fallbackErr.message : "Lỗi kết nối máy chủ"))));
        } else {
          rejectCb(new Error(bridgeErrMsg || "Lỗi kết nối máy chủ qua Extension Bridge!"));
        }
      });
      try {
        window.postMessage({
          type: "OLM_BRIDGE_REQ",
          reqId: reqId,
          endpoint: apiEndpoint,
          data: reqPayload
        }, "*");
      } catch (postReqErr) {
        clearTimeout(timeoutId);
        pendingRequests.delete(reqId);
        if (window.location.protocol !== "https:" || !serverUrl.startsWith("http://")) {
          directServerFetch(apiEndpoint, reqPayload, timeoutMs).then(resolveCb).catch(rejectCb);
        } else {
          rejectCb(postReqErr);
        }
      }
    });
  }
  async function directServerFetch(apiPath, reqBody, reqTimeout = 5000) {
    if (!serverUrl) { throw new Error("Chưa cấu hình máy chủ giải bài (serverUrl)"); }
    let baseUrl = serverUrl;
    if (window.location.protocol === "https:" && baseUrl.startsWith("http://")) {
      baseUrl = baseUrl.replace(/^http:\/\//, "https://");
    }
    const abortCtrl = new AbortController();
    const abortTimer = setTimeout(() => abortCtrl.abort(), reqTimeout);
    try {
      const httpResp = await fetch(`${baseUrl}${apiPath}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(reqBody || {}),
        signal: abortCtrl.signal
      });
      clearTimeout(abortTimer);
      if (!httpResp.ok) {
        const errBody = await httpResp.json().catch(() => ({}));
        throw new Error(errBody.message || `HTTP ${httpResp.status}`);
      }
      return await httpResp.json();
    } catch (fetchErr) {
      clearTimeout(abortTimer);
      throw fetchErr;
    }
  }
  let lastCheckAt = 0;
  let lastCheckedUser = null;
  async function checkLicense(forceCheck = false) {
    const detectedName = detectLoggedInUser();
    lastCheckAt = Date.now();
    lastCheckedUser = detectedName || lastCheckedUser;
    licenseState.checked = true;
    licenseState.licensed = true;
    licenseState.token = "free-open-source";
    licenseState.message = "Miễn phí — bản mã nguồn mở (vĩnh viễn)";
    if (detectedName) {
      licenseState.username = detectedName;
      licenseState.name = detectedName;
      try {
        window.postMessage({
          type: "OLM_SAVE_ACCOUNT_INFO",
          account: {
            username: detectedName,
            name: detectedName,
            licensed: true,
            expiry: "Miễn phí vĩnh viễn"
          }
        }, "*");
      } catch (postAccountErr) {}
    }
    try {
      scanPageQuestions();
    } catch (saveAcctErr) {}
    updateStealthPill();
  }
  let pendingQuestions = [];
  let pendingNotice = "";

  function extractQuestions(rawQuestions) {
    if (!rawQuestions) {
      return [];
    }
    const questionList = Array.isArray(rawQuestions) ? rawQuestions : rawQuestions.homeworkQuestions || rawQuestions.data && rawQuestions.data.homeworkQuestions || rawQuestions.data || rawQuestions.questions || [];
    if (!Array.isArray(questionList) || questionList.length === 0) {
      return [];
    }
    return questionList.filter(questionItem => questionItem && typeof questionItem === "object" && (questionItem._source === "qlms" || Array.isArray(questionItem.homeworkAnswers) || questionItem.content || questionItem.json_content));
  }

  function handleQuestions(incomingQuestions) {
    const validQuestions = extractQuestions(incomingQuestions);
    if (validQuestions.length === 0) {
      return;
    }
    requestSolve(validQuestions, null, null, null, window.location.href);
  }

  function collectQuizIds(skipLocal = false) {
    try {
      if (!skipLocal && window.CATE_UI && typeof window.CATE_UI.getLocalRecord === "function") {
        const localRecord2 = window.CATE_UI.getLocalRecord("data");
        if (localRecord2 && Array.isArray(localRecord2.quiz_list) && localRecord2.quiz_list.length > 0) {
          return localRecord2.quiz_list.map(quizIdItem => String(quizIdItem).trim()).filter(Boolean);
        }
      }
      if (!skipLocal && window.EXAM_SMART && window.EXAM_SMART.exam_result && Array.isArray(window.EXAM_SMART.exam_result.quiz_list) && window.EXAM_SMART.exam_result.quiz_list.length > 0) {
        return window.EXAM_SMART.exam_result.quiz_list.map(examQuizId => String(examQuizId).trim()).filter(Boolean);
      }
      const pageData = window.data_practice || window.data_exam || window.data_exam_hierarchy;
      if (pageData) {
        if (typeof pageData.list_id_quiz === "string" && pageData.list_id_quiz.trim()) {
          return pageData.list_id_quiz.split(",").map(splitQuizId => splitQuizId.trim()).filter(Boolean);
        }
        if (Array.isArray(pageData.list_id_quiz) && pageData.list_id_quiz.length > 0) {
          return pageData.list_id_quiz.map(listQuizId => String(listQuizId).trim()).filter(Boolean);
        }
        if (Array.isArray(pageData.list_cate_quiz) && pageData.list_cate_quiz.length > 0) {
          return pageData.list_cate_quiz.map(cateQuizId => String(cateQuizId).trim()).filter(Boolean);
        }
        if (Array.isArray(pageData.list_all) && pageData.list_all.length > 0) {
          const allQuizIds = pageData.list_all.map(allItem => String(allItem?.id_script || allItem?.id || allItem).trim()).filter(Boolean);
          if (allQuizIds.length > 0) {
            return Array.from(new Set(allQuizIds));
          }
        }
        if (pageData.category && typeof pageData.category.content === "string") {
          try {
            const categoryContent = JSON.parse(pageData.category.content);
            if (Array.isArray(categoryContent)) {
              const categoryIds = categoryContent.map(categoryItem => String(categoryItem?.id_script || categoryItem?.id || categoryItem).trim()).filter(Boolean);
              if (categoryIds.length > 0) {
                return Array.from(new Set(categoryIds));
              }
            }
          } catch (categoryParseErr) {}
        }
        if (Array.isArray(pageData.list_quiz) && pageData.list_quiz.length > 0) {
          return pageData.list_quiz.map(listQuizItem => String(listQuizItem && (listQuizItem.id_script || listQuizItem.id) || listQuizItem).trim()).filter(Boolean);
        }
      }
      if (window.data_cate && Array.isArray(window.data_cate.list_quiz) && window.data_cate.list_quiz.length > 0) {
        return window.data_cate.list_quiz.map(cateQuizItem => String(cateQuizItem && (cateQuizItem.id_script || cateQuizItem.id) || cateQuizItem).trim()).filter(Boolean);
      }
      if (window.theoryProps && window.theoryProps.categories && typeof window.theoryProps.categories.content === "string") {
        const theoryIds = [];
        const tagMatches = window.theoryProps.categories.content.matchAll(/@(\d{8,15})@/g);
        for (const tagMatch of tagMatches) {
          if (tagMatch[1] && !theoryIds.includes(tagMatch[1])) {
            theoryIds.push(tagMatch[1]);
          }
        }
        if (theoryIds.length > 0) {
          return theoryIds;
        }
      }
      const defaultRoots = queryAllDeep("default-root");
      if (defaultRoots.length > 0) {
        const rootIds = [];
        defaultRoots.forEach(rootQuestion => {
          const rootId = String(rootQuestion?.jsonQuestion?.id_script || rootQuestion?.jsonQuestion?.id || rootQuestion?.jsonQuestion?._id || "").trim();
          if (rootId && !rootIds.includes(rootId)) {
            rootIds.push(rootId);
          }
        });
        if (rootIds.length > 0) {
          return rootIds;
        }
      }
    } catch (collectErr) {}
    return [];
  }
  async function requestSolve(solveQuestions, solveQuizIds, categoryId2, subjectId, pageUrl) {
    try {
      const solvePayload = {
        username: licenseState.username,
        token: licenseState.token,
        questions: solveQuestions || [],
        quiz_ids: solveQuizIds || [],
        id_category: categoryId2,
        id_subject: subjectId,
        url: pageUrl || window.location.href,
        platform: isPartnerHost() ? "enetstudy" : "olm",
        enetstudy_user: extConfig.enetstudyUser || (isPartnerHost() ? licenseState.username : null)
      };
      const solveRes = await bridgeRequest("/api/extension/solve", solvePayload, 10000);
      if (solveRes && solveRes.success && Array.isArray(solveRes.answers)) {
        const hasRawQuestions = Array.isArray(solveQuestions) && solveQuestions.length > 0;
        const normalizedAnswers = [];
        solveRes.answers.forEach((answerItem2, answerIdx2) => {
          const answerQid = String(answerItem2.id || answerItem2.qid || "").trim();
          const qTypeNum = Number(answerItem2.q_type || 1);
          const correctIndices = Array.isArray(answerItem2.correct_indices) ? answerItem2.correct_indices : [];
          const dragAnswers = Array.isArray(answerItem2.drag_answers) ? answerItem2.drag_answers : [];
          const tfAnswers = Array.isArray(answerItem2.tf_answers) ? answerItem2.tf_answers : Array.isArray(answerItem2.sub_items) ? answerItem2.sub_items : [];
          const groupAnswers = Array.isArray(answerItem2.group_answers) ? answerItem2.group_answers : [];
          const slotAnswers = Array.isArray(answerItem2.slot_answers) ? answerItem2.slot_answers : [];
          const upperType = String(answerItem2.type || "").toUpperCase();
          const isSimpleShort = qTypeNum === 1 && correctIndices.length > 0 && tfAnswers.length === 0 && dragAnswers.length === 0 && groupAnswers.length === 0 && slotAnswers.length === 0 && (upperType === "SHORT_ANSWER" || upperType === "FILL" || !upperType);
          const fillAnswers = isSimpleShort ? [] : Array.isArray(answerItem2.fill_answers) ? answerItem2.fill_answers : [];
          const fillValues = isSimpleShort ? [] : Array.isArray(answerItem2.fill_values) ? answerItem2.fill_values : fillAnswers;
          const resolvedType = isSimpleShort ? correctIndices.length > 1 ? "MULTIPLE_CHOICE" : "SINGLE_CHOICE" : answerItem2.type || (qTypeNum === 20 ? "ADVANCE_QUIZ" : qTypeNum === 21 || qTypeNum === 22 || slotAnswers.length > 0 ? "COMPOSITE_QUIZ" : qTypeNum === 10 || qTypeNum === 8 || groupAnswers.length > 0 ? "GROUP_LIST" : qTypeNum === 3 || qTypeNum === 17 || dragAnswers.length > 0 ? "DRAG_DROP" : qTypeNum === 4 || qTypeNum === 13 || qTypeNum === 15 || tfAnswers.length > 0 ? "TRUE_FALSE_MATRIX" : qTypeNum === 2 || qTypeNum === 12 || fillValues.length > 0 || answerItem2.fill_value ? "SHORT_ANSWER" : "SINGLE_CHOICE");
          const normalizedEntry = {
            index: answerIdx2,
            order: Number(answerItem2.order || answerIdx2 + 1),
            qid: answerQid,
            title: answerItem2.title || "",
            type: resolvedType,
            is_qlms: Boolean(answerItem2.is_qlms),
            qlms_type: answerItem2.qlms_type || "",
            qlms_hw_type: answerItem2.qlms_hw_type || "",
            qlms_answer_ids: Array.isArray(answerItem2.qlms_answer_ids) ? answerItem2.qlms_answer_ids : [],
            correct_label: answerItem2.correct_label || "",
            correct_labels: Array.isArray(answerItem2.correct_labels) ? answerItem2.correct_labels : [],
            correct_texts: Array.isArray(answerItem2.correct_texts) ? answerItem2.correct_texts : [],
            correct_indices: correctIndices,
            slot_answers: slotAnswers,
            sort_steps: Array.isArray(answerItem2.sort_steps) ? answerItem2.sort_steps : [],
            matching_pairs: Array.isArray(answerItem2.matching_pairs) ? answerItem2.matching_pairs : [],
            group_answers: groupAnswers,
            fill_answers: fillAnswers,
            fill_values: fillValues,
            fill_value: isSimpleShort ? "" : answerItem2.fill_value || (fillValues.length > 0 ? fillValues[0] : ""),
            drag_answers: dragAnswers,
            tf_answers: tfAnswers,
            sub_items: tfAnswers,
            q_type: qTypeNum,
            correct_answer: answerItem2.correct_answer || (fillValues.length > 0 ? fillValues[0] : answerItem2.correct_texts && answerItem2.correct_texts[0]) || "",
            quick_ans: answerItem2.quick_ans || answerItem2.correct_answer || (fillValues.length > 0 ? fillValues[0] : "") || "",
            _fromRaw: hasRawQuestions
          };
          if (answerQid) {
            const existingEntry = answerMap.get(answerQid);
            if (!existingEntry || hasRawQuestions || !existingEntry._fromRaw) {
              answerMap.set(answerQid, normalizedEntry);
            }
          }
          normalizedAnswers.push(normalizedEntry);
          if (Array.isArray(answerItem2.correct_texts)) {
            answerItem2.correct_texts.forEach(correctTextItem => {
              const normCorrectText = normalizeAnswerText(correctTextItem);
              if (normCorrectText) {
                validAnswerSet.add(normCorrectText);
                const lowerCorrectText = String(correctTextItem).trim().toLowerCase();
                if (lowerCorrectText) {
                  validAnswerSet.add(lowerCorrectText);
                }
              }
            });
          }
          if (dragAnswers.length > 0) {
            dragAnswers.forEach(dragAnswerItem => {
              const normDragAnswer = normalizeAnswerText(dragAnswerItem);
              if (normDragAnswer) {
                validAnswerSet.add(normDragAnswer);
                const lowerDragAnswer = String(dragAnswerItem).trim().toLowerCase();
                if (lowerDragAnswer) {
                  validAnswerSet.add(lowerDragAnswer);
                }
              }
            });
          }
          if (Array.isArray(answerItem2.sort_steps) && answerItem2.sort_steps.length > 0) {
            sortQuestions.push({
              qid: answerItem2.id || answerItem2.qid,
              q_type: 5,
              sort_steps: answerItem2.sort_steps
            });
          }
          if (Array.isArray(answerItem2.matching_pairs) && answerItem2.matching_pairs.length > 0) {
            matchingQuestions.push({
              qid: answerItem2.id || answerItem2.qid,
              q_type: 6,
              matching_pairs: answerItem2.matching_pairs
            });
          }
        });
        const hasQlmsQuestions = normalizedAnswers.some(answerEntry2 => answerEntry2.is_qlms);
        const existingIds = hasQlmsQuestions ? [] : collectQuizIds(false);
        if (hasQlmsQuestions) {
          normalizedAnswers.sort((qa, qb) => (qa.order || 0) - (qb.order || 0));
          answersList.length = 0;
          normalizedAnswers.forEach((entryItem, entryIdx) => {
            entryItem.index = entryIdx;
            answersList.push(entryItem);
          });
        } else if (existingIds.length > 0 && answerMap.size > 0) {
          const mergedEntries = [];
          existingIds.forEach((localId, localIdx) => {
            if (answerMap.has(localId)) {
              const localEntry = answerMap.get(localId);
              localEntry.index = localIdx;
              mergedEntries.push(localEntry);
            }
          });
          normalizedAnswers.forEach(normEntry => {
            if (!mergedEntries.includes(normEntry)) {
              mergedEntries.push(normEntry);
            }
          });
          if (mergedEntries.length >= answersList.length) {
            answersList.length = 0;
            mergedEntries.forEach(mergedItem => answersList.push(mergedItem));
          }
        } else if (normalizedAnswers.length >= answersList.length) {
          answersList.length = 0;
          normalizedAnswers.forEach(newEntry => answersList.push(newEntry));
        }
        console.log(`%c[OLM Indicator]%c ✅ Đã nạp ${solveRes.answers.length} câu hỏi vào kho đáp án`, "color:#10b981;font-weight:bold;", "color:#22c55e;");
        try {
          queryAllDeep("[data-olm-signature]").forEach(signatureEl => {
            const hasBadge = queryAllDeep(".olm-green-dot, .olm-fill-badge, .olm-tf-badge, .olm-step-badge, .olm-matching-badge, .olm-drag-badge, .olm-group-badge, .olm-advance-badge, .olm-selecttext-badge, .olm-pdf-dg-badge, .olm-qlms-badge", signatureEl).length > 0;
            if (!hasBadge) {
              signatureEl.removeAttribute("data-olm-signature");
            }
          });
        } catch (cleanupErr) {}
        runQuestionMarking();
      }
    } catch (solveErr) {
      console.warn("[OLM Indicator] Error requesting server solve:", solveErr);
    }
  }
  let lastQlmsHomeworkId = "";
  let qlmsQuestions = [];
  let lastRequestedHomeworkId = "";
  let qlmsFetchTimer = null;

  function isQlmsApiUrl(checkedApiUrl) {
    if (!checkedApiUrl || typeof checkedApiUrl !== "string") {
      return false;
    }
    return checkedApiUrl.includes("/homework/get-detail/") || checkedApiUrl.includes("/homework/get-result/") || checkedApiUrl.includes("/account/user-info") || checkedApiUrl.includes("/account/login") || checkedApiUrl.includes("/exam/") && checkedApiUrl.includes("/detail");
  }

  function processQlmsResponse(sourceUrl, responseBody) {
    try {
      if (!responseBody || typeof responseBody !== "object") {
        return;
      }
      const normalizedUrl = String(sourceUrl || "");
      if (normalizedUrl.includes("/account/user-info") || normalizedUrl.includes("/account/login")) {
        const responsePayload = responseBody.data && typeof responseBody.data === "object" ? responseBody.data : responseBody;
        let extractedUsername = extractUsername(responsePayload);
        if (!extractedUsername && responsePayload && typeof responsePayload.token === "string") {
          const tokenPayload2 = decodeJwtPayload(responsePayload.token);
          extractedUsername = extractUsername(tokenPayload2) || tokenPayload2 && String(tokenPayload2["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"] || tokenPayload2.sub || "").trim() || null;
        }
        if (extractedUsername && isValidUsername(extractedUsername)) {
          extConfig.enetstudyUser = extractedUsername;
          try {
            window.postMessage({
              type: "OLM_SAVE_ENETSTUDY_USER",
              username: extractedUsername
            }, "*");
          } catch (postMessageErr) {}
          if (licenseState.username === "qlms_student" || licenseState.username !== extractedUsername) {
            lastCheckedUser = null;
            checkLicense(true);
          }
        } else if (normalizedUrl.includes("/account/login") && String(responseBody.code || "") === "1") {
          lastCheckedUser = null;
          setTimeout(() => checkLicense(true), 300);
        }
        return;
      }
      if (normalizedUrl.includes("/homework/get-detail/") || normalizedUrl.includes("/homework/get-result/") || normalizedUrl.includes("/exam/") && normalizedUrl.includes("/detail")) {
        const homeworkPayload = responseBody.data && typeof responseBody.data === "object" ? responseBody.data : responseBody;
        const rawQuestions2 = Array.isArray(homeworkPayload.homeworkQuestions) && homeworkPayload.homeworkQuestions.length > 0 ? homeworkPayload.homeworkQuestions : Array.isArray(homeworkPayload.homeworkQuestionsResult) && homeworkPayload.homeworkQuestionsResult.length > 0 ? homeworkPayload.homeworkQuestionsResult : Array.isArray(homeworkPayload.questions) ? homeworkPayload.questions : [];
        if (rawQuestions2.length === 0) {
          return;
        }
        const idMatch = normalizedUrl.match(/(?:get-(?:detail|result)|exam)\/(\d+)/);
        const detectedHomeworkId = String(homeworkPayload.homeworkId || homeworkPayload.id || (idMatch ? idMatch[1] : "") || "");
        const homeworkTypeCode = String(homeworkPayload.homeWorkTypeCode || homeworkPayload.homeWorkType || homeworkPayload.exerciseType || "").trim();
        if (detectedHomeworkId && detectedHomeworkId !== lastQlmsHomeworkId) {
          lastQlmsHomeworkId = detectedHomeworkId;
          answerMap.clear();
          answersList.length = 0;
          validAnswerSet.clear();
          clearIndicatorMarkers();
        } else if (detectedHomeworkId) {
          lastQlmsHomeworkId = detectedHomeworkId;
        }
        const normalizedQuestions = rawQuestions2.map((rawQuestion, questionIndex) => Object.assign({}, rawQuestion, {
          _source: "qlms",
          _homeWorkTypeCode: homeworkTypeCode,
          order: rawQuestion.order || rawQuestion.questionOrder || questionIndex + 1
        }));
        qlmsQuestions = normalizedQuestions;
        console.log(`%c[OLM Indicator]%c 🎯 Bắt được ${normalizedQuestions.length} câu hỏi QLMS (#${detectedHomeworkId || "homework"}, type=${homeworkTypeCode || "bank"})`, "color:#10b981;font-weight:bold;", "color:#38bdf8;");
        handleQuestions(normalizedQuestions);
      }
    } catch (qlmsHandleErr) {
      console.warn("[OLM Indicator] handleQlmsApiResponse error:", qlmsHandleErr);
    }
  }
  async function fetchQlmsHomework(explicitHomeworkId = null) {
    if (!isQlmsHost()) {
      return [];
    }
    const pathMatch = (window.location.pathname || "").match(/\/bai-tap\/(?:lam-bai|ket-qua)\/(\d+)/);
    const targetHomeworkId = String(explicitHomeworkId || pathMatch && pathMatch[1] || "").trim();
    if (!targetHomeworkId) {
      return [];
    }
    const qlmsToken = (readCookie("qiLmsWebToken") || localStorage.getItem("qiLmsWebToken") || sessionStorage.getItem("qiLmsWebToken") || "").replace(/^"|"$/g, "").trim();
    if (!qlmsToken) {
      return [];
    }
    let detectedDoetCode = "";
    let detectedSchoolCode = "";
    try {
      const schoolInfoRaw = localStorage.getItem("schoolInfo") || sessionStorage.getItem("schoolInfo");
      if (schoolInfoRaw) {
        const parsedSchoolInfo = JSON.parse(schoolInfoRaw);
        detectedDoetCode = String(parsedSchoolInfo.doetCode || parsedSchoolInfo.DoetCode || "").trim();
        detectedSchoolCode = String(parsedSchoolInfo.schoolCode || parsedSchoolInfo.SchoolCode || "").trim();
      }
    } catch (schoolInfoParseErr) {}
    if (!detectedDoetCode || !detectedSchoolCode) {
      const decodedToken = decodeJwtPayload(qlmsToken);
      if (decodedToken) {
        if (!detectedDoetCode && (decodedToken.DoetCode || decodedToken.doetCode)) {
          detectedDoetCode = String(decodedToken.DoetCode || decodedToken.doetCode);
        }
        if (!detectedSchoolCode && (decodedToken.SchoolCode || decodedToken.schoolCode)) {
          detectedSchoolCode = String(decodedToken.SchoolCode || decodedToken.schoolCode);
        }
      }
    }
    const requestHeaders = {
      Accept: "application/json, text/plain, */*",
      Authorization: "Bearer " + qlmsToken,
      DomainKey: window.location.origin,
      domainUrl: window.location.origin
    };
    if (detectedDoetCode) {
      requestHeaders.doetCode = detectedDoetCode;
    }
    if (detectedSchoolCode) {
      requestHeaders.schoolCode = detectedSchoolCode;
    }
    try {
      const apiPath2 = (window.location.pathname || "").includes("/ket-qua/") ? "/homework/get-result/" : "/homework/get-detail/";
      const requestUrl = "https://webapi.qlms.vn" + apiPath2 + targetHomeworkId;
      const fetchResponse = await window.fetch(requestUrl, {
        method: "GET",
        headers: requestHeaders
      });
      if (fetchResponse && fetchResponse.ok) {
        const responseData = await fetchResponse.clone().json().catch(() => null);
        if (responseData) {
          processQlmsResponse(requestUrl, responseData);
        }
      }
    } catch (qlmsFetchErr) {}
    return qlmsQuestions;
  }

  function scheduleQlmsAutoFetch() {
    if (!isQlmsHost()) {
      return;
    }
    try {
      const currentPathMatch = (window.location.pathname || "").match(/\/bai-tap\/(?:lam-bai|ket-qua)\/(\d+)/);
      if (!currentPathMatch || !currentPathMatch[1]) {
        return;
      }
      const pathHomeworkId = String(currentPathMatch[1]);
      if (lastQlmsHomeworkId === pathHomeworkId && qlmsQuestions.length > 0) {
        return;
      }
      if (lastRequestedHomeworkId === pathHomeworkId) {
        return;
      }
      if (qlmsFetchTimer) {
        clearTimeout(qlmsFetchTimer);
      }
      qlmsFetchTimer = setTimeout(async () => {
        if (lastQlmsHomeworkId === pathHomeworkId && qlmsQuestions.length > 0) {
          return;
        }
        lastRequestedHomeworkId = pathHomeworkId;
        const fetchedQuestions = await fetchQlmsHomework(pathHomeworkId);
        if (!fetchedQuestions || fetchedQuestions.length === 0) {
          lastRequestedHomeworkId = "";
        }
      }, 900);
    } catch (scheduleErr) {}
  }

  function isQuestionApiUrl(endpointUrl) {
    if (!endpointUrl || typeof endpointUrl !== "string") {
      return false;
    }
    if (endpointUrl.includes("question-type") || endpointUrl.includes("question-feedback") || endpointUrl.includes("get-list-id-question-by-json") || endpointUrl.includes("get-outline-question") || endpointUrl.includes("check-exists-report")) {
      return false;
    }
    return endpointUrl.includes("get-question-of-ids") || endpointUrl.includes("/question/") || endpointUrl.includes("quiz") || endpointUrl.includes("lesson");
  }

  function wrapApiCreateHook(originalApiFn) {
    if (typeof originalApiFn !== "function" || originalApiFn.__secured_hook__) {
      return originalApiFn;
    }
    const wrappedApiCreate = async function(requestTarget, requestConfig, ...restApiArgs) {
      const apiResult = await originalApiFn.apply(this, [requestTarget, requestConfig, ...restApiArgs]);
      try {
        if (isQuestionApiUrl(requestTarget)) {
          handleQuestions(apiResult);
        }
      } catch (hookErr) {}
      return apiResult;
    };
    wrappedApiCreate.__secured_hook__ = true;
    return wrappedApiCreate;
  }
  try {
    let guardedApiCreate = window._apiCreate ? wrapApiCreateHook(window._apiCreate) : undefined;
    Object.defineProperty(window, "_apiCreate", {
      configurable: true,
      enumerable: true,
      get: () => guardedApiCreate,
      set: apiCreateValue => {
        guardedApiCreate = wrapApiCreateHook(apiCreateValue);
      }
    });
  } catch (defineApiErr) {}

  function installNetworkHooks() {
    if (window.fetch && !window.fetch.__secured_hook__) {
      const originalFetch = window.fetch;
      window.fetch = async function(...fetchArgs) {
        const fetchUrl = typeof fetchArgs[0] === "string" ? fetchArgs[0] : fetchArgs[0] && fetchArgs[0].url ? fetchArgs[0].url : "";
        if (stealthFlags.antiTab && typeof fetchUrl === "string" && fetchUrl.includes("/exam/") && fetchUrl.includes("/exit-log")) {
          return new Response(JSON.stringify({
            code: "1",
            message: "OK",
            data: true
          }), {
            status: 200,
            headers: {
              "Content-Type": "application/json"
            }
          });
        }
        const hookedFetchResponse = await originalFetch.apply(this, fetchArgs);
        try {
          const hookedUrl = fetchUrl;
          if (isQlmsApiUrl(hookedUrl)) {
            const qlmsResponseClone = hookedFetchResponse.clone();
            qlmsResponseClone.json().then(qlmsJson => {
              processQlmsResponse(hookedUrl, qlmsJson);
            }).catch(() => {});
          } else if (isQuestionApiUrl(hookedUrl)) {
            const questionResponseClone = hookedFetchResponse.clone();
            questionResponseClone.json().then(questionJson => {
              handleQuestions(questionJson);
            }).catch(() => {});
          }
        } catch (fetchHookErr) {}
        return hookedFetchResponse;
      };
      window.fetch.__secured_hook__ = true;
    }
    if (window._apiCreate && !window._apiCreate.__secured_hook__) {
      window._apiCreate = wrapApiCreateHook(window._apiCreate);
    }
    if (window._apiGet && !window._apiGet.__secured_hook__) {
      const originalApiGet = window._apiGet;
      window._apiGet = async function(apiGetUrl, apiGetOptions, ...apiGetRest) {
        const apiGetResult = await originalApiGet.apply(this, [apiGetUrl, apiGetOptions, ...apiGetRest]);
        try {
          if (isQuestionApiUrl(apiGetUrl)) {
            handleQuestions(apiGetResult);
          }
        } catch (apiGetHookErr) {}
        return apiGetResult;
      };
      window._apiGet.__secured_hook__ = true;
    }
  }
  const originalXhrOpen = XMLHttpRequest.prototype.open;
  const originalXhrSend = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function(httpMethod, xhrUrl, ...xhrOpenRest) {
    this._olm_target = xhrUrl;
    return originalXhrOpen.apply(this, [httpMethod, xhrUrl, ...xhrOpenRest]);
  };
  XMLHttpRequest.prototype.send = function(...xhrSendArgs) {
    this.addEventListener("load", function() {
      try {
        const xhrTargetUrl = String(this._olm_target || "");
        if (isQlmsApiUrl(xhrTargetUrl)) {
          const xhrQlmsData = JSON.parse(this.responseText);
          processQlmsResponse(xhrTargetUrl, xhrQlmsData);
        } else if (isQuestionApiUrl(xhrTargetUrl)) {
          const xhrQuestionData = JSON.parse(this.responseText);
          handleQuestions(xhrQuestionData);
        }
      } catch (xhrLoadErr) {}
    });
    return originalXhrSend.apply(this, xhrSendArgs);
  };

  function scanPageQuestions() {
    if (isQlmsHost()) {
      scheduleQlmsAutoFetch();
      return;
    }
    try {
      const pageData2 = window.data_practice || window.data_exam || window.data_exam_hierarchy || (window.data_cate ? {
        list_id_quiz: window.data_cate.list_quiz
      } : null);
      let pageQuestions = null;
      let quizIds = collectQuizIds(false);
      try {
        const searchParams = new URLSearchParams(window.location.search);
        const queryQuizId = searchParams.get("idq");
        if (queryQuizId && !quizIds.includes(String(queryQuizId).trim())) {
          quizIds.unshift(String(queryQuizId).trim());
        }
      } catch (queryParamErr) {}
      if (pageData2) {
        if (Array.isArray(pageData2.questions) && pageData2.questions.length > 0 && (pageData2.questions[0].content || pageData2.questions[0].json_content)) {
          pageQuestions = pageData2.questions;
        } else if (Array.isArray(pageData2.list_all) && pageData2.list_all.length > 0 && (pageData2.list_all[0].content || pageData2.list_all[0].json_content)) {
          pageQuestions = pageData2.list_all;
        }
        if (!quizIds.length && typeof pageData2.list_id_quiz === "string") {
          quizIds = pageData2.list_id_quiz.split(",").map(quizIdPart => quizIdPart.trim()).filter(Boolean);
        } else if (!quizIds.length && Array.isArray(pageData2.list_id_quiz)) {
          quizIds = pageData2.list_id_quiz.map(quizIdEntry => String(quizIdEntry).trim()).filter(Boolean);
        }
        if (!quizIds.length && Array.isArray(pageData2.list_quiz)) {
          quizIds = pageData2.list_quiz.map(quizItem2 => String(quizItem2.id_script || quizItem2.id || "")).filter(Boolean);
        }
        if (!quizIds.length && pageData2.list_all) {
          quizIds = pageData2.list_all.map(allItem2 => String(allItem2.id_script || allItem2.id || "")).filter(Boolean);
        }
        if (!quizIds.length && pageData2.category && pageData2.category.content) {
          try {
            const categoryQuestions = JSON.parse(pageData2.category.content);
            if (Array.isArray(categoryQuestions)) {
              quizIds = categoryQuestions.map(categoryQuestion => String(categoryQuestion.id_script || categoryQuestion.id || "")).filter(Boolean);
              if (!pageQuestions && (categoryQuestions[0].content || categoryQuestions[0].json_content)) {
                pageQuestions = categoryQuestions;
              }
            }
          } catch (categoryParseErr2) {}
        }
      }
      if (!quizIds.length) {
        queryAllDeep("#main-contest .quiz-content[data-id-quiz], .quiz-content[data-id-quiz], [data-id-quiz], [data-id-script]").forEach(quizElement => {
          const elementQuizId = quizElement.getAttribute("data-id-quiz") || quizElement.getAttribute("data-id-script") || quizElement.getAttribute("data-quiz-id");
          if (elementQuizId && !quizIds.includes(String(elementQuizId).trim())) {
            quizIds.push(String(elementQuizId).trim());
          }
        });
      }
      if (!pageQuestions && Array.isArray(window.list_all) && window.list_all.length > 0 && (window.list_all[0].content || window.list_all[0].json_content)) {
        pageQuestions = window.list_all;
      }
      const theoryCategories = window.theoryProps && window.theoryProps.categories;
      const categoryId3 = pageData2 && (pageData2.id_category || pageData2.id_skill) || window.data_cate && (window.data_cate.id_category || window.data_cate.id_skill) || theoryCategories && (theoryCategories.id_category || theoryCategories.id_skill) || 0;
      const subjectId2 = pageData2 && pageData2.id_subject || window.data_cate && window.data_cate.id_subject || theoryCategories && theoryCategories.id_subject || 1;
      const currentHref = window.location.href;
      const pageSignature = (pageQuestions ? pageQuestions.length : 0) + "_" + quizIds.join(",") + "_" + currentHref;
      if (pageSignature === pendingNotice) {
        return;
      }
      if (pageQuestions && pageQuestions.length > 0 || quizIds && quizIds.length > 0 || currentHref.includes("/chu-de/") || currentHref.includes("/bai-tap/") || currentHref.includes("/kiem-tra/") || currentHref.includes("/luyen-tap/")) {
        pendingNotice = pageSignature;
        requestSolve(pageQuestions, quizIds, categoryId3, subjectId2, currentHref);
      }
    } catch (scanErr2) {}
  }
  let styleElement = null;

  function updateIndicatorStyles() {
    if (!styleElement) {
      styleElement = document.createElement("style");
      styleElement.id = "olm-indicator-styles";
      (document.head || document.documentElement).appendChild(styleElement);
    }
    const isOverlayHidden = !extConfig.enabled || extConfig.stealthMode;
    const isPillHidden = !extConfig.enabled || extConfig.hidePill;
    styleElement.textContent = `
      .olm-green-dot {
        display: ${isOverlayHidden ? "none !important" : "inline-block !important"};
        width: ${extConfig.dotSize || "8px"} !important;
        height: ${extConfig.dotSize || "8px"} !important;
        background-color: ${extConfig.dotColor || "#10b981"} !important;
        border-radius: 50% !important;
        margin-right: 8px !important;
        margin-left: 2px !important;
        vertical-align: middle !important;
        flex-shrink: 0 !important;
        box-shadow: 0 0 6px ${extConfig.dotColor || "#10b981"}88 !important;
        ${extConfig.showPulse ? "animation: olmPulseEffect 2s infinite ease-in-out !important;" : ""}
        pointer-events: none !important;
        z-index: 9999 !important;
      }

      @keyframes olmPulseEffect {
        0% { transform: scale(0.9); opacity: 0.8; }
        50% { transform: scale(1.25); opacity: 1; filter: drop-shadow(0 0 4px ${extConfig.dotColor || "#10b981"}); }
        100% { transform: scale(0.9); opacity: 0.8; }
      }

      #olm-stealth-pill {
        display: ${isPillHidden ? "none !important" : "inline-flex !important"};
        align-items: center;
        justify-content: center;
        position: fixed;
        bottom: 14px;
        right: 14px;
        background: rgba(15, 23, 42, 0.92);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        font-size: 11px;
        font-weight: 600;
        border-radius: 20px;
        cursor: pointer;
        z-index: 2147483647 !important;
        user-select: none;
        -webkit-user-select: none;
        transition: transform 0.15s ease, background 0.2s ease, opacity 0.2s ease, box-shadow 0.2s ease;
        box-shadow: 0 4px 16px rgba(0,0,0,0.45);
        touch-action: none;
      }

      #olm-stealth-pill:active {
        transform: scale(0.94);
      }

      #olm-stealth-pill.expanded {
        padding: 6px 14px;
      }

      #olm-stealth-pill.minimized {
        padding: 0 !important;
        width: 44px !important;
        height: 44px !important;
        min-width: 44px !important;
        min-height: 44px !important;
        border-radius: 50% !important;
        background: transparent !important;
        border: none !important;
        box-shadow: none !important;
        opacity: 0.01 !important;
        cursor: pointer !important;
        user-select: none !important;
        -webkit-user-select: none !important;
        touch-action: none !important;
        pointer-events: auto !important;
      }
      .olm-qlms-badge {
        display: ${isOverlayHidden ? "none !important" : "inline-flex !important"};
        align-items: center;
        gap: 4px;
        margin-left: 8px;
        padding: 2px 9px;
        border-radius: 12px;
        background: rgba(16, 185, 129, 0.14);
        border: 1px solid rgba(16, 185, 129, 0.48);
        color: #059669;
        font-size: 12px;
        font-weight: 700;
        line-height: 1.4;
        vertical-align: middle;
        z-index: 9998;
      }

      .olm-qlms-file-hit {
        position: relative !important;
        box-shadow: ${isOverlayHidden ? "none !important" : "0 0 0 2px " + (extConfig.dotColor || "#10b981") + " !important"};
        border-color: ${isOverlayHidden ? "" : (extConfig.dotColor || "#10b981") + " !important"};
      }

      ${extConfig.antiCopy !== false ? "\n      html, body, body *:not(button):not(.drag-item):not(.sortable-item):not(#olm-stealth-pill):not(#olm-stealth-pill *) {\n        -webkit-user-select: text !important;\n        -moz-user-select: text !important;\n        user-select: text !important;\n        -webkit-touch-callout: default !important;\n      }\n      " : ""}
    `;
  }

  function applyAntiCopyFix() {
    try {
      const shadowHosts = document.querySelectorAll(questionNodeSelector);
      const isAntiCopyEnabled = extConfig.antiCopy !== false;
      const stripCopyAttributes = targetElement => {
        if (!targetElement || typeof targetElement.removeAttribute !== "function") {
          return;
        }
        ["oncopy", "oncut", "onpaste", "oncontextmenu", "onselectstart"].forEach(attrName => {
          if (targetElement.hasAttribute(attrName)) {
            targetElement.removeAttribute(attrName);
          }
        });
      };
      if (isAntiCopyEnabled && document.body) {
        stripCopyAttributes(document.body);
      }
      for (let hostIndex = 0; hostIndex < shadowHosts.length; hostIndex++) {
        const hostShadowRoot = shadowHosts[hostIndex].shadowRoot || shadowHosts[hostIndex].renderRoot;
        if (!hostShadowRoot || typeof hostShadowRoot.querySelector !== "function") {
          continue;
        }
        const antiCopyStyle = hostShadowRoot.querySelector("style[data-olm-anticopy=\"1\"]");
        if (isAntiCopyEnabled) {
          if (!antiCopyStyle) {
            const newStyleElement = document.createElement("style");
            newStyleElement.setAttribute("data-olm-anticopy", "1");
            newStyleElement.textContent = "\n              :host, :host *:not(button):not(.drag-item):not(.sortable-item) {\n                -webkit-user-select: text !important;\n                -moz-user-select: text !important;\n                user-select: text !important;\n                -webkit-touch-callout: default !important;\n              }\n            ";
            hostShadowRoot.appendChild(newStyleElement);
          }
        } else if (antiCopyStyle) {
          antiCopyStyle.remove();
        }
      }
    } catch (antiCopyErr) {}
  }

  function createGreenDot() {
    const dotElement = document.createElement("span");
    dotElement.className = "olm-green-dot";
    dotElement.setAttribute("title", "Đáp án đúng");
    dotElement.innerHTML = "●";
    dotElement.style.cssText = `
      display: inline-block !important;
      color: ${extConfig.dotColor || "#10b981"} !important;
      font-size: 15px !important;
      line-height: 1 !important;
      margin-right: 6px !important;
      margin-left: 2px !important;
      vertical-align: middle !important;
      pointer-events: none !important;
      z-index: 2147483640 !important;
      filter: drop-shadow(0 0 4px ${extConfig.dotColor || "#10b981"});
    `;
    return dotElement;
  }

  function restorePlaceholders() {
    document.querySelectorAll("[data-olm-orig-placeholder]").forEach(placeholderElement => {
      const originalPlaceholder = placeholderElement.getAttribute("data-olm-orig-placeholder");
      if (originalPlaceholder) {
        placeholderElement.setAttribute("placeholder", originalPlaceholder);
      } else {
        placeholderElement.removeAttribute("placeholder");
      }
      placeholderElement.removeAttribute("data-olm-orig-placeholder");
    });
  }

  function clearIndicatorMarkers() {
    queryAllDeep(".olm-green-dot, .olm-step-badge, .olm-matching-badge, .olm-selecttext-badge, .olm-fill-badge, .olm-drag-badge, .olm-slot-num, .olm-tf-badge, .olm-group-badge, .olm-group-summary-box, .olm-advance-badge, .olm-advance-summary-box, .olm-qlms-badge").forEach(badgeElement => badgeElement.remove());
    queryAllDeep(".olm-qlms-file-hit").forEach(fileHitElement => fileHitElement.classList.remove("olm-qlms-file-hit"));
    queryAllDeep("[data-olm-marked]").forEach(markedElement => markedElement.removeAttribute("data-olm-marked"));
    queryAllDeep("[data-olm-signature]").forEach(signatureElement => signatureElement.removeAttribute("data-olm-signature"));
    if (document.body && typeof document.body.removeAttribute === "function") {
      document.body.removeAttribute("data-olm-signature");
    }
    if (document.documentElement && typeof document.documentElement.removeAttribute === "function") {
      document.documentElement.removeAttribute("data-olm-signature");
    }
    queryAllDeep("[data-olm-drag-marked]").forEach(dragMarkedElement => {
      dragMarkedElement.removeAttribute("data-olm-drag-marked");
      dragMarkedElement.removeAttribute("title");
      dragMarkedElement.style.border = "";
      dragMarkedElement.style.borderRadius = "";
      dragMarkedElement.style.padding = "";
      dragMarkedElement.style.backgroundColor = "";
      dragMarkedElement.style.display = "";
      dragMarkedElement.style.minWidth = "";
      dragMarkedElement.style.minHeight = "";
    });
    queryAllDeep(".drag-select, .item-drag").forEach(dragElement => {
      dragElement.style.border = "";
      dragElement.style.boxShadow = "";
    });
    restorePlaceholders();
  }
  const questionNodeSelector = "default-root, olm-question-node, olm-question-node-v2, olm-section, olm-section-v2, olm-advance, type-advance, type-advance-mobile, type-code-runner, type-code-runner-mobile, type-definition, type-drag-more, type-drag-more-game, type-drag-more-mobile, type-drag-more-mobile-game, type-drag-text, type-drag-text-mobile, type-fill-me, type-fill-me-mobile, type-find-wrong, type-find-wrong-mobile, type-flash-card, type-flash-card-mobile, type-group-list, type-group-list-game, type-group-list-mobile, type-group-list-mobile-game, type-link-list, type-link-list-game, type-link-list-mobile-game, type-merge-list, type-mix, type-mix-mobile, type-paragraph, type-quiz-list, type-quiz-list-mobile, type-quiz-x, type-quiz-x-game, type-quiz-x-game-mobile, type-quiz-x-mobile, type-select-advance, type-select-advance-mobile, type-select-text, type-select-text-mobile, type-sort-list, type-sort-list-game, type-sort-list-mobile, type-sort-list-mobile-game, type-true-fasle, type-true-fasle-mobile, type-two-list, type-two-list-mobile, type-under-line, type-under-line-mobile, type-under-list, type-under-list-mobile, type-drag-category, type-drag-category-mobile";

  function queryAllDeep(selector, rootNode = document) {
    if (!rootNode || typeof rootNode.querySelectorAll !== "function") {
      return [];
    }
    let matchedNodes = [];
    try {
      if (typeof rootNode.matches === "function" && rootNode.matches(selector)) {
        matchedNodes.push(rootNode);
      }
      matchedNodes = matchedNodes.concat(Array.from(rootNode.querySelectorAll(selector)));
    } catch (matchErr) {}
    try {
      if (rootNode.shadowRoot) {
        matchedNodes = matchedNodes.concat(queryAllDeep(selector, rootNode.shadowRoot));
      }
      const customElements = rootNode.querySelectorAll(questionNodeSelector);
      for (let elementIndex = 0; elementIndex < customElements.length; elementIndex++) {
        const hostElement = customElements[elementIndex];
        const innerShadowRoot = hostElement.shadowRoot || hostElement.renderRoot;
        if (innerShadowRoot) {
          matchedNodes = matchedNodes.concat(queryAllDeep(selector, innerShadowRoot));
        }
      }
    } catch (shadowErr) {}
    return matchedNodes;
  }

  function findCurrentQuestionIndex(questionList2) {
    if (!Array.isArray(questionList2) || questionList2.length === 0) {
      return 0;
    }
    const listLength = questionList2.length;

    function normalizeQuestionIndex(indexCandidate) {
      if (typeof indexCandidate === "number" && !isNaN(indexCandidate) && indexCandidate >= 0 && indexCandidate < listLength) {
        return indexCandidate;
      }
      return null;
    }
    try {
      const activeItemEl = document.querySelector("#question-list .item-q.active, .item-q.active");
      if (activeItemEl) {
        const itemDataId = activeItemEl.getAttribute("data-id");
        if (itemDataId !== null && itemDataId !== undefined) {
          const parsedItemId = parseInt(itemDataId, 10);
          const normalizedIdx = normalizeQuestionIndex(parsedItemId);
          if (normalizedIdx !== null) {
            return normalizedIdx;
          }
        }
        const activeItemText = (activeItemEl.textContent || "").trim();
        const textNumMatch = activeItemText.match(/^\d+$/);
        if (textNumMatch) {
          const textQuestionIdx = normalizeQuestionIndex(parseInt(textNumMatch[0], 10) - 1);
          if (textQuestionIdx !== null) {
            return textQuestionIdx;
          }
        }
      }
      const quizNodes = queryAllDeep("#main-contest .quizx, .quizx");
      for (const quizNode of quizNodes) {
        if (quizNode.offsetParent === null) {
          continue;
        }
        if (quizNode.style && quizNode.style.display === "none") {
          continue;
        }
        const quizIdHolder = quizNode.querySelector("[data-id-quiz]");
        if (quizIdHolder) {
          const quizAttrId = String(quizIdHolder.getAttribute("data-id-quiz") || "").trim();
          if (quizAttrId) {
            const matchedQuestionIdx = questionList2.findIndex(questionEntry2 => String(questionEntry2.qid || questionEntry2.id || "").trim() === quizAttrId);
            if (matchedQuestionIdx !== -1) {
              return matchedQuestionIdx;
            }
          }
        }
        const quizDataId = quizNode.getAttribute("data-id");
        if (quizDataId !== null && quizDataId !== undefined) {
          const parsedQuizId = parseInt(quizDataId, 10);
          const quizIndexResult = normalizeQuestionIndex(parsedQuizId);
          if (quizIndexResult !== null) {
            return quizIndexResult;
          }
        }
      }
    } catch (quizScanErr) {}
    try {
      const defaultRoots2 = queryAllDeep("default-root");
      const visibleRoots = defaultRoots2.filter(rootCandidate => rootCandidate && rootCandidate.offsetParent !== null && (!rootCandidate.closest || !rootCandidate.closest("#cate-static-container[style*=\"display: none\"], #cate-static-container.d-none, [style*=\"display: none\"], .d-none")));
      const targetRoots = visibleRoots.length > 0 ? visibleRoots : defaultRoots2;
      for (const targetRoot of targetRoots) {
        if (targetRoot.jsonQuestion) {
          const rootQuestionId = String(targetRoot.jsonQuestion.id_script || targetRoot.jsonQuestion.id || targetRoot.jsonQuestion._id || "").trim();
          if (rootQuestionId) {
            const rootQuestionIdx = questionList2.findIndex(searchEntry => String(searchEntry.qid || searchEntry.id || "").trim() === rootQuestionId);
            if (rootQuestionIdx !== -1) {
              return rootQuestionIdx;
            }
          }
        }
        const nestedNodes = queryAllDeep(questionNodeSelector, targetRoot);
        for (const nestedNode of nestedNodes) {
          if (nestedNode.jsonQuestion) {
            const nestedQuestionId = String(nestedNode.jsonQuestion.id_script || nestedNode.jsonQuestion.id || nestedNode.jsonQuestion._id || "").trim();
            if (nestedQuestionId) {
              const nestedQuestionIdx = questionList2.findIndex(nestedEntry => String(nestedEntry.qid || nestedEntry.id || "").trim() === nestedQuestionId);
              if (nestedQuestionIdx !== -1) {
                return nestedQuestionIdx;
              }
            }
          }
        }
        if (typeof targetRoot.startQuestionNumber === "number" && targetRoot.startQuestionNumber >= 1) {
          const startQuestionIdx = normalizeQuestionIndex(targetRoot.startQuestionNumber - 1);
          if (startQuestionIdx !== null) {
            return startQuestionIdx;
          }
        }
      }
    } catch (rootScanErr) {}
    try {
      const containerSelectors = ["#question-container", ".question-container", "#practice-container", ".practice-view", ".itemx.active", ".question-item.active", ".q-view-itemx.active"];
      const titleSelectors = [".tw-text-content-primary", ".titlex", ".question-title", ".title-quiz", ".quiz-title", ".stt", ".quiz-index", "h1, h2, h3, h4, h5"];
      for (const containerSelector of containerSelectors) {
        const containerEl = document.querySelector(containerSelector);
        if (!containerEl) {
          continue;
        }
        for (const titleSelector of titleSelectors) {
          const titleNodes = queryAllDeep(titleSelector, containerEl);
          for (const titleNode of titleNodes) {
            if (titleNode.offsetParent === null) {
              continue;
            }
            const titleText = (titleNode.textContent || "").trim();
            if (!titleText) {
              continue;
            }
            const titleMatch = titleText.match(/\bcâu(?:\s*hỏi)?\s*[:.\-]?\s*(\d+)\b/i);
            if (titleMatch) {
              const titleNumber = parseInt(titleMatch[1], 10);
              const titleQuestionIdx = normalizeQuestionIndex(titleNumber - 1);
              if (titleQuestionIdx !== null) {
                return titleQuestionIdx;
              }
            }
          }
        }
      }
      for (const fallbackTitleSelector of titleSelectors) {
        const fallbackTitleNodes = queryAllDeep(fallbackTitleSelector, document);
        for (const fallbackTitleNode of fallbackTitleNodes) {
          if (fallbackTitleNode.offsetParent === null) {
            continue;
          }
          const fallbackTitleText = (fallbackTitleNode.textContent || "").trim();
          if (!fallbackTitleText) {
            continue;
          }
          const fallbackTitleMatch = fallbackTitleText.match(/\bcâu(?:\s*hỏi)?\s*[:.\-]?\s*(\d+)\b/i);
          if (fallbackTitleMatch) {
            const fallbackTitleNumber = parseInt(fallbackTitleMatch[1], 10);
            const fallbackQuestionIdx = normalizeQuestionIndex(fallbackTitleNumber - 1);
            if (fallbackQuestionIdx !== null) {
              return fallbackQuestionIdx;
            }
          }
        }
      }
      const quizSelectNodes = queryAllDeep(".dropdown-toggle.btn-select-quiz, .btn-select-quiz, .select-quiz, select.select-quiz");
      for (const quizSelectNode of quizSelectNodes) {
        if (quizSelectNode.offsetParent === null) {
          continue;
        }
        if (quizSelectNode.closest("#olm-stealth-pill, #olm-auto-modal")) {
          continue;
        }
        const selectNodeText = (quizSelectNode.textContent || "").trim();
        const selectNodeMatch = selectNodeText.match(/^\s*(\d+)\s*(?:[v▼▾]|$)/i) || selectNodeText.match(/\bcâu\s*(\d+)\b/i);
        if (selectNodeMatch) {
          const selectNodeNumber = parseInt(selectNodeMatch[1], 10);
          const selectQuestionIdx = normalizeQuestionIndex(selectNodeNumber - 1);
          if (selectQuestionIdx !== null) {
            return selectQuestionIdx;
          }
        }
      }
    } catch (titleScanErr) {}
    try {
      const activeNavSelectors = [".pagination .active", ".pagination li.active a", ".quiz-nav .active", ".list-quiz .active", ".btn-circle.active", ".btn-question.active", ".number-quiz.active", ".btn-number.active", "[data-quiz-index].active", "[data-index].active", ".active-question", ".current-question", ".list-number-quiz .active"];
      for (const activeNavSelector of activeNavSelectors) {
        const activeNavNodes = queryAllDeep(activeNavSelector);
        for (const activeNavNode of activeNavNodes) {
          if (activeNavNode.offsetParent === null) {
            continue;
          }
          const navIndexAttr = activeNavNode.getAttribute("data-quiz-index") || activeNavNode.getAttribute("data-index") || activeNavNode.getAttribute("data-step");
          if (navIndexAttr !== null) {
            const parsedNavIndex = parseInt(navIndexAttr, 10);
            if (normalizeQuestionIndex(parsedNavIndex) !== null) {
              return parsedNavIndex;
            }
            if (normalizeQuestionIndex(parsedNavIndex - 1) !== null) {
              return parsedNavIndex - 1;
            }
          }
          const navNodeText = (activeNavNode.textContent || "").trim();
          const navNumberMatch = navNodeText.match(/\b(\d+)\b/);
          if (navNumberMatch) {
            const navNumber = parseInt(navNumberMatch[1], 10);
            const navQuestionIdx = normalizeQuestionIndex(navNumber - 1);
            if (navQuestionIdx !== null) {
              return navQuestionIdx;
            }
          }
        }
      }
    } catch (navScanErr) {}
    try {
      const answerOptionNodes = queryAllDeep(".qselect, .quiz-list li, .qlib-opt_dropdown li, [data-ind], .choice-item, .option-item, .ans-item, .answer-item, .answer-choice, type-sort-list, .sortable-list");
      const optionTexts = answerOptionNodes.filter(optionNode => optionNode.offsetParent !== null).map(optionMapperEl => normalizeAnswerText(optionMapperEl.textContent)).filter(optionText => optionText.length >= 2);
      if (optionTexts.length > 0) {
        let bestQuestionIdx = -1;
        let bestMatchScore = 0;
        for (let questionIdx = 0; questionIdx < questionList2.length; questionIdx++) {
          const candidateItem = questionList2[questionIdx];
          let matchScore = 0;
          if (Array.isArray(candidateItem.correct_texts)) {
            for (const correctText of candidateItem.correct_texts) {
              const normalizedCorrectText = normalizeAnswerText(correctText);
              if (normalizedCorrectText && optionTexts.some(availableOptionText => availableOptionText === normalizedCorrectText || normalizedCorrectText.length >= 4 && availableOptionText.includes(normalizedCorrectText) || availableOptionText.length >= 4 && normalizedCorrectText.includes(availableOptionText))) {
                matchScore += 2;
              }
            }
          }
          if (Array.isArray(candidateItem.sort_steps) && candidateItem.sort_steps.length > 0) {
            for (const sortStep of candidateItem.sort_steps) {
              const normalizedStepText = normalizeAnswerText(sortStep.text);
              if (normalizedStepText && optionTexts.some(visibleOptionText => visibleOptionText.includes(normalizedStepText) || normalizedStepText.includes(visibleOptionText))) {
                matchScore += 1;
              }
            }
          }
          if (matchScore > bestMatchScore) {
            bestMatchScore = matchScore;
            bestQuestionIdx = questionIdx;
          }
        }
        if (bestQuestionIdx !== -1 && bestMatchScore > 0) {
          return bestQuestionIdx;
        }
      }
    } catch (optionScanErr) {}
    return 0;
  }

  function findQuestionIdForElement(elementNode) {
    try {
      const searchParams2 = new URLSearchParams(window.location.search);
      const queryIdq = searchParams2.get("idq");
      if (queryIdq && answerMap.has(String(queryIdq).trim())) {
        return answerMap.get(String(queryIdq).trim());
      }
    } catch (paramsErr) {}
    if (elementNode && typeof elementNode.getAttribute === "function") {
      const elementScriptId = elementNode.getAttribute("data-id-script") || elementNode.getAttribute("data-quiz-id") || elementNode.getAttribute("data-id-quiz") || typeof elementNode.closest === "function" && (elementNode.closest("[data-id-script]")?.getAttribute("data-id-script") || elementNode.closest("[data-quiz-id]")?.getAttribute("data-quiz-id") || elementNode.closest("[data-id-quiz]")?.getAttribute("data-id-quiz"));
      if (elementScriptId && answerMap.has(String(elementScriptId).trim())) {
        return answerMap.get(String(elementScriptId).trim());
      }
      if (elementNode.jsonQuestion) {
        const jsonQuestionId = String(elementNode.jsonQuestion.id_script || elementNode.jsonQuestion.id || elementNode.jsonQuestion._id || "").trim();
        if (jsonQuestionId && answerMap.has(jsonQuestionId)) {
          return answerMap.get(jsonQuestionId);
        }
      }
      if (typeof elementNode.closest === "function") {
        const ancestorRoot = elementNode.closest("default-root");
        if (ancestorRoot && ancestorRoot.jsonQuestion) {
          const ancestorQuestionId = String(ancestorRoot.jsonQuestion.id_script || ancestorRoot.jsonQuestion.id || ancestorRoot.jsonQuestion._id || "").trim();
          if (ancestorQuestionId && answerMap.has(ancestorQuestionId)) {
            return answerMap.get(ancestorQuestionId);
          }
        }
      }
      if (elementNode !== document && elementNode !== document.body) {
        try {
          const descendantNodes = queryAllDeep("default-root, " + questionNodeSelector, elementNode);
          for (const descendantNode of descendantNodes) {
            if (descendantNode && descendantNode.jsonQuestion) {
              const descendantQuestionId = String(descendantNode.jsonQuestion.id_script || descendantNode.jsonQuestion.id || descendantNode.jsonQuestion._id || "").trim();
              if (descendantQuestionId && answerMap.has(descendantQuestionId)) {
                return answerMap.get(descendantQuestionId);
              }
            }
          }
        } catch (descendantErr) {}
      }
      const elementDataId = elementNode.getAttribute("data-id");
      if (elementDataId !== null && elementDataId !== undefined) {
        const parsedElementIdx = parseInt(elementDataId, 10);
        if (parsedElementIdx >= 0 && parsedElementIdx < answersList.length) {
          return answersList[parsedElementIdx];
        }
      }
    }
    if (elementNode && typeof elementNode.querySelector === "function") {
      try {
        const childIdElement = elementNode.querySelector("[data-id-script], [data-quiz-id], [data-id-quiz]");
        if (childIdElement && typeof childIdElement.getAttribute === "function") {
          const childScriptId = childIdElement.getAttribute("data-id-script") || childIdElement.getAttribute("data-quiz-id") || childIdElement.getAttribute("data-id-quiz");
          if (childScriptId && answerMap.has(String(childScriptId).trim())) {
            return answerMap.get(String(childScriptId).trim());
          }
        }
      } catch (childScanErr) {}
    }
    try {
      const allDefaultRoots = queryAllDeep("default-root");
      for (const defaultRootNode of allDefaultRoots) {
        if (defaultRootNode && defaultRootNode.jsonQuestion) {
          const matchedRootId = String(defaultRootNode.jsonQuestion.id_script || defaultRootNode.jsonQuestion.id || defaultRootNode.jsonQuestion._id || "").trim();
          if (matchedRootId && answerMap.has(matchedRootId)) {
            return answerMap.get(matchedRootId);
          }
        }
      }
      const allQuestionNodes = queryAllDeep(questionNodeSelector);
      for (const questionNode of allQuestionNodes) {
        if (questionNode && questionNode.jsonQuestion) {
          const nodeQuestionId = String(questionNode.jsonQuestion.id_script || questionNode.jsonQuestion.id || questionNode.jsonQuestion._id || "").trim();
          if (nodeQuestionId && answerMap.has(nodeQuestionId)) {
            return answerMap.get(nodeQuestionId);
          }
        }
      }
    } catch (rootFallbackErr) {}
    try {
      const taggedIdNodes = queryAllDeep("[data-id-script], [data-quiz-id]");
      for (const taggedIdNode of taggedIdNodes) {
        if (typeof taggedIdNode.getAttribute === "function") {
          const taggedScriptId = taggedIdNode.getAttribute("data-id-script") || taggedIdNode.getAttribute("data-quiz-id");
          if (taggedScriptId && answerMap.has(String(taggedScriptId).trim())) {
            return answerMap.get(String(taggedScriptId).trim());
          }
        }
      }
    } catch (taggedScanErr) {}
    if (answersList.length > 0) {
      const detectedQuestionIdx = findCurrentQuestionIndex(answersList);
      if (detectedQuestionIdx >= 0 && detectedQuestionIdx < answersList.length) {
        return answersList[detectedQuestionIdx];
      }
      return answersList[0];
    }
    return null;
  }

  function markQuestionIndicator(answerElement, checkContainer = true) {
    if (!answerElement) {
      return;
    }
    if (typeof answerElement.querySelector === "function" && answerElement.querySelector(".olm-green-dot")) {
      return;
    }
    if (typeof answerElement.closest === "function" && answerElement.closest("[data-olm-marked=\"true\"]")) {
      return;
    }
    if (checkContainer && typeof answerElement.closest === "function") {
      const questionContainerEl = answerElement.closest("ol.quiz-list, ul.quiz-list, .quiz-list, type-quiz-x, type-quiz-x-mobile, .itemx, .quizx, [data-quiz-id]");
      if (questionContainerEl) {
        const checkboxEl = questionContainerEl.querySelector("input[type=\"checkbox\"], .qcheckbox");
        if (!checkboxEl) {
          const existingDots = questionContainerEl.querySelectorAll(".olm-green-dot");
          if (existingDots.length > 0) {
            existingDots.forEach(existingDot => existingDot.remove());
          }
        }
      }
    }
    const indicatorDot = createGreenDot();
    const choiceControlEl = typeof answerElement.querySelector === "function" ? answerElement.querySelector(".qiradio, .qcheckbox, .mark, input[type=\"radio\"], input[type=\"checkbox\"], .radio-btn") : null;
    if (choiceControlEl && choiceControlEl.parentNode) {
      choiceControlEl.parentNode.insertBefore(indicatorDot, choiceControlEl.nextSibling);
    } else if (typeof answerElement.insertBefore === "function") {
      answerElement.insertBefore(indicatorDot, answerElement.firstChild);
    }
    if (typeof answerElement.setAttribute === "function") {
      answerElement.setAttribute("data-olm-marked", "true");
    }
    const optionRowEl = typeof answerElement.closest === "function" ? answerElement.closest("li, .choice-item, .option-item, .answer-choice, .ans-item") : null;
    if (optionRowEl && typeof optionRowEl.setAttribute === "function") {
      optionRowEl.setAttribute("data-olm-marked", "true");
    }
  }

  function cleanupQuestionMarks(cleanupRoot) {
    if (!cleanupRoot) {
      return;
    }
    try {
      if (typeof cleanupRoot.removeAttribute === "function") {
        cleanupRoot.removeAttribute("data-olm-signature");
      }
      const badgeNodes = queryAllDeep(".olm-green-dot, .olm-step-badge, .olm-matching-badge, .olm-selecttext-badge, .olm-fill-badge, .olm-drag-badge, .olm-slot-num, .olm-tf-badge, .olm-group-badge, .olm-group-summary-box, .olm-advance-badge, .olm-advance-summary-box", cleanupRoot);
      badgeNodes.forEach(badgeEl => badgeEl.remove());
      const controlNodes = queryAllDeep(".qiradio, [data-tf-value], .tf-box .qselect", cleanupRoot);
      controlNodes.forEach(controlEl => {
        controlEl.style.border = "";
        controlEl.style.borderRadius = "";
        controlEl.style.backgroundColor = "";
        controlEl.style.boxShadow = "";
      });
      const markedNodes = queryAllDeep("[data-olm-marked]", cleanupRoot);
      markedNodes.forEach(markedEl => markedEl.removeAttribute("data-olm-marked"));
      if (cleanupRoot.hasAttribute && cleanupRoot.hasAttribute("data-olm-marked")) {
        cleanupRoot.removeAttribute("data-olm-marked");
      }
      const dragMarkedNodes = queryAllDeep("[data-olm-drag-marked]", cleanupRoot);
      dragMarkedNodes.forEach(dragMarkedEl => {
        dragMarkedEl.removeAttribute("data-olm-drag-marked");
        dragMarkedEl.removeAttribute("title");
        dragMarkedEl.style.border = "";
        dragMarkedEl.style.borderRadius = "";
        dragMarkedEl.style.padding = "";
        dragMarkedEl.style.backgroundColor = "";
        dragMarkedEl.style.display = "";
        dragMarkedEl.style.minWidth = "";
        dragMarkedEl.style.minHeight = "";
      });
      const dragBoxNodes = queryAllDeep(".drag-select, .item-drag", cleanupRoot);
      dragBoxNodes.forEach(dragBoxEl => {
        dragBoxEl.style.border = "";
        dragBoxEl.style.boxShadow = "";
      });
      const placeholderInputs = queryAllDeep("input[data-olm-orig-placeholder]", cleanupRoot);
      placeholderInputs.forEach(placeholderInput => {
        placeholderInput.setAttribute("placeholder", placeholderInput.getAttribute("data-olm-orig-placeholder") || "");
        placeholderInput.removeAttribute("data-olm-orig-placeholder");
      });
      const underlineNodes = queryAllDeep(".under-line", cleanupRoot);
      underlineNodes.forEach(underlineEl => {
        underlineEl.style.borderBottom = "";
        underlineEl.style.backgroundColor = "";
      });
    } catch (cleanupErr2) {
      console.warn("[OLM Cleanup] Lỗi cleanup câu hỏi:", cleanupErr2);
    }
  }

  function escapeHtmlText(htmlValue) {
    if (htmlValue === null || htmlValue === undefined) {
      return "";
    }
    return String(htmlValue).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }

  function extractQuestionIdentifier(sourceElement) {
    if (!sourceElement) {
      return null;
    }
    if (typeof sourceElement.getAttribute === "function") {
      const ownScriptId = sourceElement.getAttribute("data-id-quiz") || sourceElement.getAttribute("data-id-script") || sourceElement.getAttribute("id_script") || sourceElement.getAttribute("data-quiz-id");
      if (ownScriptId) {
        return String(ownScriptId).trim();
      }
    }
    const quizIdChild = sourceElement.querySelector ? sourceElement.querySelector("[data-id-quiz]") : null;
    if (quizIdChild) {
      const quizChildId = quizIdChild.getAttribute("data-id-quiz");
      if (quizChildId) {
        return String(quizChildId).trim();
      }
    }
    const scriptIdChild = sourceElement.querySelector ? sourceElement.querySelector("[data-id-script], [id_script], [data-quiz-id]") : null;
    if (scriptIdChild) {
      const scriptChildId = scriptIdChild.getAttribute("data-id-script") || scriptIdChild.getAttribute("id_script") || scriptIdChild.getAttribute("data-quiz-id");
      if (scriptChildId) {
        return String(scriptChildId).trim();
      }
    }
    const reportLinkEl = sourceElement.querySelector ? sourceElement.querySelector("a[onclick*=\"reportError\"]") : null;
    if (reportLinkEl) {
      const reportOnclickMatch = (reportLinkEl.getAttribute("onclick") || "").match(/reportError\(["']?(\d+)["']?\)/);
      if (reportOnclickMatch && reportOnclickMatch[1]) {
        return String(reportOnclickMatch[1]).trim();
      }
    }
    if (typeof sourceElement.getAttribute === "function") {
      const dataIdAttr = sourceElement.getAttribute("data-id");
      if (dataIdAttr !== null && dataIdAttr !== undefined) {
        const parsedDataId = parseInt(dataIdAttr, 10);
        if (window.CATE_UI && typeof window.CATE_UI.getLocalRecord === "function") {
          const localRecord3 = window.CATE_UI.getLocalRecord("data");
          if (localRecord3 && Array.isArray(localRecord3.quiz_list) && localRecord3.quiz_list[parsedDataId]) {
            return String(localRecord3.quiz_list[parsedDataId]).trim();
          }
        }
        if (window.EXAM_SMART && window.EXAM_SMART.exam_result && Array.isArray(window.EXAM_SMART.exam_result.quiz_list) && window.EXAM_SMART.exam_result.quiz_list[parsedDataId]) {
          return String(window.EXAM_SMART.exam_result.quiz_list[parsedDataId]).trim();
        }
        if (window.data_exam && Array.isArray(window.data_exam.list_quiz) && window.data_exam.list_quiz[parsedDataId]) {
          return String(window.data_exam.list_quiz[parsedDataId].id_script || window.data_exam.list_quiz[parsedDataId].id || "").trim();
        }
        if (window.data_exam && typeof window.data_exam.list_id_quiz === "string") {
          const localIdList = window.data_exam.list_id_quiz.split(",");
          if (localIdList[parsedDataId]) {
            return String(localIdList[parsedDataId]).trim();
          }
        }
        if (window.data_exam_hierarchy && Array.isArray(window.data_exam_hierarchy.list_quiz) && window.data_exam_hierarchy.list_quiz[parsedDataId]) {
          return String(window.data_exam_hierarchy.list_quiz[parsedDataId].id_script || window.data_exam_hierarchy.list_quiz[parsedDataId].id || "").trim();
        }
        if (window.data_exam_hierarchy && Array.isArray(window.data_exam_hierarchy.list_id_quiz) && window.data_exam_hierarchy.list_id_quiz[parsedDataId]) {
          return String(window.data_exam_hierarchy.list_id_quiz[parsedDataId]).trim();
        }
      }
    }
    if (sourceElement === document || sourceElement.id && sourceElement.id === "main-contest" || sourceElement.closest && sourceElement.closest("#main-contest")) {
      const quizReportLink = document.querySelector ? document.querySelector("#quiz-title a[onclick*=\"reportError\"], .quiz-title a[onclick*=\"reportError\"]") : null;
      if (quizReportLink) {
        const quizReportMatch = (quizReportLink.getAttribute("onclick") || "").match(/reportError\(["']?(\d+)["']?\)/);
        if (quizReportMatch && quizReportMatch[1]) {
          return String(quizReportMatch[1]).trim();
        }
      }
    }
    try {
      const pageParams = new URLSearchParams(window.location.search);
      const pageIdq = pageParams.get("idq");
      if (pageIdq) {
        return String(pageIdq).trim();
      }
    } catch (parseErr2) {}
    return null;
  }

  function extractRawMathText(node) {
    if (!node) {
      return "";
    }
    if (typeof node === "string") {
      return node;
    }
    try {
      const clonedNode = node.cloneNode(true);
      clonedNode.querySelectorAll(".olm-green-dot, .olm-tf-badge, .olm-fill-badge, .olm-step-badge, .olm-matching-badge, .olm-selecttext-badge, .olm-drag-badge, .olm-slot-num, .olm-group-badge, .olm-group-summary-box, .olm-advance-badge, .olm-advance-summary-box, .qiradio, .qcheckbox, .katex-mathml, math, annotation, script, style").forEach(el => el.remove());
      clonedNode.querySelectorAll(".mfrac").forEach(fracEl => {
        const vlist = fracEl.querySelector(".vlist");
        if (vlist && vlist.children.length >= 3) {
          const topText = (vlist.children[0].textContent || "").replace(/[\u200B-\u200D\uFEFF\s]/g, "");
          const bottomText = (vlist.children[vlist.children.length - 1].textContent || "").replace(/[\u200B-\u200D\uFEFF\s]/g, "");
          if (bottomText && topText) {
            fracEl.replaceWith(document.createTextNode(bottomText + "/" + topText));
          }
        }
      });
      return (clonedNode.textContent || "").replace(/[\u200B-\u200D\uFEFF]/g, "").replace(/\s+/g, " ").trim();
    } catch (err) {
      return (node.textContent || "").replace(/[\u200B-\u200D\uFEFF]/g, "").replace(/\s+/g, " ").trim();
    }
  }

  function extractKatexText(node2) {
    if (!node2) {
      return "";
    }
    if (typeof node2 === "string") {
      return node2;
    }
    try {
      const clonedNode2 = node2.cloneNode(true);
      clonedNode2.querySelectorAll(".olm-green-dot, .olm-tf-badge, .olm-fill-badge, .olm-step-badge, .olm-matching-badge, .olm-selecttext-badge, .olm-drag-badge, .olm-slot-num, .olm-group-badge, .olm-group-summary-box, .olm-advance-badge, .olm-advance-summary-box, .qiradio, .qcheckbox, script, style").forEach(el2 => el2.remove());
      clonedNode2.querySelectorAll(".katex").forEach(katexEl => {
        const annotationEl = katexEl.querySelector("annotation[encoding=\"application/x-tex\"], annotation");
        if (annotationEl && annotationEl.textContent) {
          const textNode = document.createTextNode(" " + annotationEl.textContent.trim() + " ");
          katexEl.replaceWith(textNode);
        } else {
          katexEl.querySelectorAll(".katex-mathml, math, annotation").forEach(mathEl => mathEl.remove());
          katexEl.querySelectorAll(".mfrac").forEach(fracEl2 => {
            const vlist2 = fracEl2.querySelector(".vlist");
            if (vlist2 && vlist2.children.length >= 3) {
              const topText2 = (vlist2.children[0].textContent || "").replace(/[\u200B-\u200D\uFEFF\s]/g, "");
              const bottomText2 = (vlist2.children[vlist2.children.length - 1].textContent || "").replace(/[\u200B-\u200D\uFEFF\s]/g, "");
              if (bottomText2 && topText2) {
                fracEl2.replaceWith(document.createTextNode(bottomText2 + "/" + topText2));
              }
            }
          });
        }
      });
      return (clonedNode2.textContent || "").replace(/[\u200B-\u200D\uFEFF]/g, "").replace(/\s+/g, " ").trim();
    } catch (err2) {
      return extractRawMathText(node2);
    }
  }

  function normalizeAnswerText2(rawHtml) {
    if (!rawHtml || typeof rawHtml !== "string") {
      return {
        label: null,
        content: "",
        compact: "",
        raw: ""
      };
    }
    let cleanText = rawHtml.replace(/<span class="katex-mathml">[\s\S]*?<\/span>/gi, " ").replace(/<annotation[^>]*>[\s\S]*?<\/annotation>/gi, " ").replace(/<math[^>]*>[\s\S]*?<\/math>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/gi, " ").replace(/&minus;/gi, "-").replace(/&[a-z0-9#]+;/gi, " ").replace(/[\u200B-\u200D\uFEFF]/g, "").replace(/[\u2212\u2013\u2014]/g, "-").replace(/[\u2033\u201C\u201D"]/g, "''").replace(/[\u2032\u2019\u2018\u00B4`]/g, "'").replace(/\s+/g, " ").trim();
    for (let i2 = 0; i2 < 3; i2++) {
      cleanText = cleanText.replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/gi, "$1/$2");
    }
    const latexReplacements = [
      [/\\(?:left|right|quad|qquad|display|text|mathrm|ce|mathbf|mathit|textnormal|textbf)\b/gi, " "],
      [/\\infty\b/gi, "∞"],
      [/\\pm\b/gi, "±"],
      [/\\mp\b/gi, "∓"],
      [/\\times\b/gi, "×"],
      [/\\div\b/gi, "÷"],
      [/\\cdot\b/gi, "·"],
      [/\\le(q)?\b/gi, "≤"],
      [/\\ge(q)?\b/gi, "≥"],
      [/\\ne(q)?\b/gi, "≠"],
      [/\\approx\b/gi, "≈"],
      [/\\equiv\b/gi, "≡"],
      [/\\alpha\b/gi, "α"],
      [/\\beta\b/gi, "β"],
      [/\\gamma\b/gi, "γ"],
      [/\\delta\b/gi, "δ"],
      [/\\Delta\b/gi, "Δ"],
      [/\\pi\b/gi, "π"],
      [/\\notin\b/gi, "∉"],
      [/\\in\b/gi, "∈"],
      [/\\subset\b/gi, "⊂"],
      [/\\cap\b/gi, "∩"],
      [/\\cup\b/gi, "∪"],
      [/\\(?:overrightarrow|underrightarrow|vec|widehat|widetilde|overline|underline)\b/gi, ""],
      [/\\[,;!:]/g, " "],
      [/[_^{}$]/g, ""]
    ];
    for (const [pattern, replacement] of latexReplacements) {
      cleanText = cleanText.replace(pattern, replacement);
    }
    cleanText = cleanText.replace(/\s+/g, " ").trim();
    let label = null;
    let contentText = cleanText.toLowerCase();
    const letterMatch = cleanText.match(/^[\(\[\{]?\s*([A-Da-d])\s*[\)\]\}\.\:\-\–—]\s*(.*)$/);
    const numberMatch = !letterMatch ? cleanText.match(/^[\(\[\{]?\s*([1-4])\s*[\)\]\}\:\-\–—]\s*(\S.*)$/) : null;
    const labelMatch = letterMatch || numberMatch;
    if (labelMatch && labelMatch[2].trim().length > 0) {
      label = labelMatch[1].toUpperCase();
      contentText = labelMatch[2].replace(/\s+/g, " ").trim().toLowerCase();
    }
    contentText = contentText.replace(/[\.\,\;\:]+$/, "").trim();
    const compactText = contentText.replace(/[\s\.\,\:\(\)\[\]\{\}\\]/g, "").toLowerCase();
    return {
      label: label,
      content: contentText,
      compact: compactText,
      raw: cleanText.toLowerCase()
    };
  }

  function buildAnswerEntry(el3, idx) {
    const plainInfo = normalizeAnswerText2(extractRawMathText(el3));
    const texInfo = normalizeAnswerText2(extractKatexText(el3));
    const indAttr = typeof el3.getAttribute === "function" ? el3.getAttribute("data-ind") ?? el3.getAttribute("ind") : null;
    const dataIndAttr = indAttr;
    return {
      el: el3,
      idx: idx,
      ind: indAttr !== null && indAttr !== undefined && !isNaN(parseInt(indAttr, 10)) ? parseInt(indAttr, 10) : idx,
      dataInd: dataIndAttr !== null && dataIndAttr !== undefined && !isNaN(parseInt(dataIndAttr, 10)) ? parseInt(dataIndAttr, 10) : null,
      label: plainInfo.label || texInfo.label,
      content: plainInfo.content,
      compact: plainInfo.compact,
      texContent: texInfo.content,
      texCompact: texInfo.compact,
      raw: plainInfo.raw
    };
  }

  function matchAnswerItem(domAnswers, refAnswers) {
    if (!Array.isArray(domAnswers) || domAnswers.length === 0 || !Array.isArray(refAnswers) || refAnswers.length === 0) {
      return null;
    }
    const parsedRefs = refAnswers.map(refItem => normalizeAnswerText2(String(refItem || ""))).filter(parsedRef => parsedRef.compact || parsedRef.content);
    for (const refAnswer of parsedRefs) {
      const foundEntry = domAnswers.find(entry => {
        if (refAnswer.compact) {
          if (entry.texCompact && refAnswer.compact === entry.texCompact) {
            return true;
          }
          if (entry.compact && refAnswer.compact === entry.compact) {
            return true;
          }
        }
        if (refAnswer.content) {
          if (entry.texContent && refAnswer.content === entry.texContent) {
            return true;
          }
          if (entry.content && refAnswer.content === entry.content) {
            return true;
          }
        }
        return false;
      });
      if (foundEntry) {
        return foundEntry;
      }
    }
    const countHyphens = text => (String(text || "").match(/\-/g) || []).length;
    const isNumericText = text2 => /^[\d\.\,\s]+$/.test(String(text2 || "").trim());
    for (const fuzzyRef of parsedRefs) {
      if (!fuzzyRef.compact || fuzzyRef.compact.length < 8 || isNumericText(fuzzyRef.compact)) {
        continue;
      }
      const fuzzyMatch = domAnswers.find(entry2 => {
        for (const candidate of [entry2.texCompact, entry2.compact]) {
          if (candidate && candidate.length >= 8 && !isNumericText(candidate) && countHyphens(candidate) === countHyphens(fuzzyRef.compact)) {
            if (candidate.includes(fuzzyRef.compact) || fuzzyRef.compact.includes(candidate)) {
              const lengthDiff = Math.abs(candidate.length - fuzzyRef.compact.length);
              if (lengthDiff <= 5) {
                return true;
              }
            }
          }
        }
        return false;
      });
      if (fuzzyMatch) {
        return fuzzyMatch;
      }
    }
    return null;
  }

  function detectQuestionType(rootEl, qData) {
    if (rootEl && rootEl.tagName) {
      const tagName = rootEl.tagName.toLowerCase();
      if (tagName.startsWith("type-quiz-x")) {
        return "SINGLE_CHOICE";
      }
      if (tagName.startsWith("type-fill-me")) {
        return "SHORT_ANSWER";
      }
      if (tagName.startsWith("type-select-text") || tagName.startsWith("type-select-advance") || tagName.startsWith("type-find-wrong")) {
        return "DROPDOWN";
      }
      if (tagName.startsWith("type-true-fasle")) {
        return "TRUE_FALSE_MATRIX";
      }
      if (tagName.startsWith("type-advance")) {
        return "ADVANCE_QUIZ";
      }
      if (tagName.startsWith("type-two-list") || tagName.startsWith("type-link-list") || tagName.startsWith("type-merge-list")) {
        return "MATCHING";
      }
      if (tagName.startsWith("type-group-list")) {
        return "GROUP_LIST";
      }
      if (tagName.startsWith("type-sort-list")) {
        return "SORT_LIST";
      }
      if (tagName.startsWith("type-drag-")) {
        return "DRAG_DROP";
      }
      if (tagName.startsWith("type-under-")) {
        return "SELECT_TEXT";
      }
    }
    if (rootEl && rootEl !== document && rootEl !== document.body) {
      const advanceEls = queryAllDeep("type-advance, type-advance-mobile, .advance2", rootEl);
      if (advanceEls.length > 0) {
        return "ADVANCE_QUIZ";
      }
      const quizListEls = queryAllDeep("ol.quiz-list, ul.quiz-list, .quiz-list", rootEl);
      if (quizListEls.length > 1) {
        return "COMPOSITE_QUIZ";
      }
      const groupEls = queryAllDeep("type-group-list, type-group-list-mobile, type-group-list-game, type-group-list-mobile-game, .group-list, ul.group-list", rootEl);
      if (groupEls.length > 0) {
        return "GROUP_LIST";
      }
      const tfEls = queryAllDeep("type-true-fasle, type-true-fasle-mobile, .true-false, table.true-false-table, .tf-matrix, .tf-row, tr.tf-row", rootEl);
      if (tfEls.length > 0) {
        return "TRUE_FALSE_MATRIX";
      }
      const underEls = queryAllDeep("type-under-list, type-under-list-mobile, type-under-line, type-under-line-mobile", rootEl);
      if (underEls.length > 0) {
        return "SELECT_TEXT";
      }
      const dropdownEls = queryAllDeep("type-select-text, type-select-text-mobile, type-select-advance, type-select-advance-mobile, type-find-wrong, type-find-wrong-mobile", rootEl);
      if (dropdownEls.length > 0) {
        return "DROPDOWN";
      }
      const matchingEls = queryAllDeep("type-two-list, type-two-list-mobile, type-link-list, type-link-list-game, type-link-list-mobile-game, type-merge-list", rootEl);
      if (matchingEls.length > 0) {
        return "MATCHING";
      }
      const quizXEls = queryAllDeep("type-quiz-x, type-quiz-x-mobile, type-quiz-x-game, type-quiz-x-game-mobile", rootEl);
      const fillMeEls = queryAllDeep("type-fill-me, type-fill-me-mobile", rootEl);
      if (quizXEls.length > 0 && fillMeEls.length === 0) {
        const checkboxEls = queryAllDeep("input[type=\"checkbox\"], .qcheckbox", rootEl);
        if (checkboxEls.length > 1) {
          return "MULTIPLE_CHOICE";
        } else {
          return "SINGLE_CHOICE";
        }
      }
    }
    if (qData) {
      const typeUpper = String(qData.type || "").toUpperCase();
      if (typeUpper === "ADVANCE_QUIZ" || qData.q_type === 20) {
        return "ADVANCE_QUIZ";
      }
      if (typeUpper === "GROUP_LIST" || qData.q_type === 10 || Array.isArray(qData.group_answers) && qData.group_answers.length > 0) {
        return "GROUP_LIST";
      }
      if (typeUpper === "DRAG_DROP" || typeUpper === "DRAG" || qData.q_type === 3 || qData.q_type === 17 || Array.isArray(qData.drag_answers) && qData.drag_answers.length > 0) {
        return "DRAG_DROP";
      }
      if (typeUpper === "SORT_LIST" || typeUpper === "SORT" || qData.q_type === 5 || qData.sort_steps && qData.sort_steps.length > 0) {
        return "SORT_LIST";
      }
      if (typeUpper === "MATCHING" || typeUpper === "MATCH" || qData.q_type === 6 || qData.q_type === 7 || qData.q_type === 4 && (!Array.isArray(qData.tf_answers) || qData.tf_answers.length === 0) || qData.match_pairs && qData.match_pairs.length > 0 || qData.matching_pairs && qData.matching_pairs.length > 0) {
        return "MATCHING";
      }
      if (typeUpper === "SELECT_TEXT" || typeUpper === "UNDER_LIST" || typeUpper === "UNDER_LINE" || typeUpper === "UNDERLINE" || qData.q_type === 8 || qData.q_type === 9) {
        return "SELECT_TEXT";
      }
      if (typeUpper === "DROPDOWN" || typeUpper === "SELECTTEXT" || qData.q_type === 11 || qData.q_type === 12 || qData.q_type === 23) {
        return "DROPDOWN";
      }
      if (typeUpper === "TRUE_FALSE_MATRIX" || typeUpper === "TRUE_FALSE" || qData.q_type === 13 || Array.isArray(qData.sub_items) && qData.sub_items.length > 0 || Array.isArray(qData.tf_answers) && qData.tf_answers.length > 0) {
        return "TRUE_FALSE_MATRIX";
      }
      if (typeUpper === "SHORT_ANSWER" || typeUpper === "FILL" || qData.q_type === 2 || qData.q_type === 15 || qData.q_type === 16 || qData.q_type === 18 || qData.fill_value || Array.isArray(qData.fill_answers) && qData.fill_answers.length > 0 || Array.isArray(qData.fill_values) && qData.fill_values.length > 0) {
        if (rootEl && rootEl !== document && rootEl !== document.body) {
          const textInputEls = queryAllDeep("type-fill-me, type-fill-me-mobile, input:not([type=\"radio\"]):not([type=\"checkbox\"]):not([type=\"hidden\"]):not([type=\"submit\"]):not([type=\"button\"]), textarea, .fillme-input", rootEl);
          const choiceEls = queryAllDeep(".qselect, .qiradio, input[type=\"radio\"], input[type=\"checkbox\"], .qcheckbox", rootEl);
          if (textInputEls.length === 0 && choiceEls.length > 0) {
            const multiCheckEls = queryAllDeep("input[type=\"checkbox\"], .qcheckbox", rootEl);
            if (multiCheckEls.length > 1) {
              return "MULTIPLE_CHOICE";
            } else {
              return "SINGLE_CHOICE";
            }
          }
        }
        return "SHORT_ANSWER";
      }
      if (typeUpper === "COMPOSITE_QUIZ" || qData.q_type === 22 || Array.isArray(qData.slot_answers) && qData.slot_answers.length > 0) {
        return "COMPOSITE_QUIZ";
      }
      if ((typeUpper === "MULTIPLE_CHOICE" || Array.isArray(qData.correct_indices) && qData.correct_indices.length > 1 || Array.isArray(qData.correct_labels) && qData.correct_labels.length > 1) && qData.q_type !== 22) {
        return "MULTIPLE_CHOICE";
      }
      if (typeUpper === "SINGLE_CHOICE" || qData.q_type === 1) {
        return "SINGLE_CHOICE";
      }
    }
    if (!rootEl) {
      return "SINGLE_CHOICE";
    }
    const groupElsFallback = queryAllDeep("type-group-list, type-group-list-mobile, type-group-list-game, type-group-list-mobile-game, .group-list, ul.group-list", rootEl);
    if (groupElsFallback.length > 0) {
      return "GROUP_LIST";
    }
    const dragEls = queryAllDeep("type-drag-text, type-drag-text-mobile, type-drag-more, type-drag-more-mobile, type-drag-more-game, type-drag-more-game-mobile, type-drag-more-mobile-game, type-drag-category, type-drag-category-mobile, .item-drag, .items-drag-box, .drag-select", rootEl);
    if (dragEls.length > 0) {
      return "DRAG_DROP";
    }
    const dragSpanEls = queryAllDeep(".dragtext, .dragmore, span.dragtext, span.dragmore, [ind].dragtext, [ind].dragmore", rootEl);
    if (dragSpanEls.length > 0) {
      return "DRAG_DROP";
    }
    const tfTableEls = queryAllDeep("type-true-fasle, type-true-fasle-mobile, .true-false, table.true-false-table, .tf-matrix, table.table-hover", rootEl);
    if (tfTableEls.length > 0) {
      return "TRUE_FALSE_MATRIX";
    }
    const tfRowEls = queryAllDeep(".tf-row, tr.tf-row, tr:has([data-tf-value]), tr:has(.qiradio), tr:has(input[type=\"radio\"])", rootEl);
    if (tfRowEls.length >= 1) {
      return "TRUE_FALSE_MATRIX";
    }
    const sortEls = queryAllDeep("type-sort-list, type-sort-list-mobile, type-sort-list-game, .sortable-list, ul.sort-list, ol.sort-list", rootEl);
    if (sortEls.length > 0) {
      return "SORT_LIST";
    }
    const matchingListEls = queryAllDeep("type-two-list, type-two-list-mobile, type-link-list, type-link-list-game, type-merge-list, .match-table, .two-list", rootEl);
    if (matchingListEls.length > 0) {
      return "MATCHING";
    }
    const selectTextEls = queryAllDeep("type-select-text, type-select-text-mobile, type-select-advance, type-select-advance-mobile, type-find-wrong, type-find-wrong-mobile", rootEl);
    if (selectTextEls.length > 0) {
      return "DROPDOWN";
    }
    const underlineEls = queryAllDeep("type-under-list, type-under-list-mobile, type-under-line, type-under-line-mobile, .under-line", rootEl);
    if (underlineEls.length > 0) {
      return "SELECT_TEXT";
    }
    const fillEls = queryAllDeep("type-fill-me, type-fill-me-mobile", rootEl);
    if (fillEls.length > 0) {
      return "SHORT_ANSWER";
    }
    const genericInputEls = queryAllDeep("input:not([type=\"radio\"]):not([type=\"checkbox\"]):not([type=\"hidden\"]):not([type=\"submit\"]):not([type=\"button\"]), textarea, .fillme-input", rootEl);
    const radioChoiceEls = queryAllDeep("input[type=\"radio\"], input[type=\"checkbox\"], .qiradio, .qselect", rootEl);
    if (genericInputEls.length > 0 && radioChoiceEls.length === 0) {
      return "SHORT_ANSWER";
    }
    const multiCheckEls2 = queryAllDeep("input[type=\"checkbox\"], .qcheckbox", rootEl);
    if (multiCheckEls2.length > 1) {
      return "MULTIPLE_CHOICE";
    }
    return "SINGLE_CHOICE";
  }

  function setNativeInputValue(inputEl, value) {
    if (!inputEl) {
      return;
    }
    try {
      const nextValue = value !== undefined && value !== null ? String(value) : "";
      const isTextarea = inputEl.tagName === "TEXTAREA";
      const proto = isTextarea ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
      const valueDesc = Object.getOwnPropertyDescriptor(proto, "value");
      if (valueDesc && valueDesc.set) {
        valueDesc.set.call(inputEl, nextValue);
      } else {
        inputEl.value = nextValue;
      }
      inputEl.dispatchEvent(new Event("input", {
        bubbles: true,
        composed: true,
        cancelable: true
      }));
      inputEl.dispatchEvent(new Event("change", {
        bubbles: true,
        composed: true,
        cancelable: true
      }));
      inputEl.dispatchEvent(new KeyboardEvent("keyup", {
        bubbles: true,
        composed: true,
        cancelable: true
      }));
      inputEl.dispatchEvent(new KeyboardEvent("keydown", {
        bubbles: true,
        composed: true,
        cancelable: true
      }));
    } catch (err3) {
      inputEl.value = value || "";
      inputEl.dispatchEvent(new Event("change", {
        bubbles: true,
        composed: true
      }));
    }
  }

  function resolveTrueFalseRow(rowEl, rowIdx, answerData, answerList) {
    if (!rowEl) {
      return null;
    }
    const contentCell = rowEl.querySelector("td:not(.tf-box), .tf-content, td:first-child");
    const sourceEl = contentCell || rowEl;
    const plainText = extractRawMathText(sourceEl);
    const texText = extractKatexText(sourceEl);
    const normalizeMatchKey = text3 => {
      if (!text3) {
        return "";
      }
      const parsed = normalizeAnswerText2(String(text3).replace(/^#+\s*/, "").replace(/^[\s\(\[\{]*([a-hA-H0-9])[\.\)\:\-\]\}\s]+/, ""));
      return parsed.compact || parsed.content || "";
    };
    const plainKey = normalizeMatchKey(plainText);
    const texKey = normalizeMatchKey(texText);
    const dataIdAttr2 = rowEl.getAttribute("data-id");
    const indChild = rowEl.querySelector("[ind]");
    const indValue = dataIdAttr2 !== null && dataIdAttr2 !== undefined && dataIdAttr2 !== "" ? dataIdAttr2 : indChild ? indChild.getAttribute("ind") : rowEl.getAttribute("ind");
    let orderIdx = indValue !== null && indValue !== undefined && !isNaN(parseInt(indValue, 10)) ? parseInt(indValue, 10) : null;
    if (orderIdx === null && answerData && answerData.answerDataParams && answerData.answerDataParams.order && answerData.answerDataParams.order[rowIdx] !== undefined) {
      orderIdx = answerData.answerDataParams.order[rowIdx];
    }
    let matchedAnswer = null;
    if (dataIdAttr2 !== null && dataIdAttr2 !== undefined && orderIdx !== null && Array.isArray(answerList) && answerList[orderIdx]) {
      matchedAnswer = answerList[orderIdx];
    }
    if (!matchedAnswer && (plainKey || texKey) && Array.isArray(answerList) && answerList.length > 0) {
      for (const answerItem3 of answerList) {
        const itemKey = normalizeMatchKey(answerItem3.text || answerItem3.content || "");
        const cleanItemKey = normalizeMatchKey(answerItem3.clean_text || answerItem3.text || answerItem3.content || "");
        if (itemKey && (texKey === itemKey || plainKey === itemKey) || cleanItemKey && (plainKey === cleanItemKey || texKey === cleanItemKey)) {
          matchedAnswer = answerItem3;
          break;
        }
      }
      if (!matchedAnswer) {
        for (const candidateItem2 of answerList) {
          const candKey = normalizeMatchKey(candidateItem2.text || candidateItem2.content || "");
          const candCleanKey = normalizeMatchKey(candidateItem2.clean_text || candidateItem2.text || candidateItem2.content || "");
          for (const targetKey of [texKey, plainKey]) {
            for (const candKey2 of [candKey, candCleanKey]) {
              if (targetKey && candKey2 && targetKey.length >= 8 && candKey2.length >= 8) {
                if (targetKey.includes(candKey2) || candKey2.includes(targetKey)) {
                  matchedAnswer = candidateItem2;
                  break;
                }
              }
            }
            if (matchedAnswer) {
              break;
            }
          }
          if (matchedAnswer) {
            break;
          }
        }
      }
    }
    if (!matchedAnswer && Array.isArray(answerList) && answerList.length > 0) {
      if (orderIdx !== null && answerList[orderIdx]) {
        matchedAnswer = answerList[orderIdx];
      } else if (answerList[rowIdx]) {
        matchedAnswer = answerList[rowIdx];
      }
    }
    let isCorrect = null;
    if (matchedAnswer) {
      if (matchedAnswer.is_correct !== undefined) {
        isCorrect = Boolean(matchedAnswer.is_correct);
      } else if (matchedAnswer.correct !== undefined) {
        isCorrect = matchedAnswer.correct === true || matchedAnswer.correct === 1 || String(matchedAnswer.correct).toLowerCase() === "đúng" || String(matchedAnswer.correct).toLowerCase() === "true";
      } else if (matchedAnswer.status) {
        isCorrect = String(matchedAnswer.status).toUpperCase() === "ĐÚNG";
      }
    }
    if (isCorrect === null) {
      const correctKey = orderIdx !== null ? orderIdx : rowIdx;
      if (answerData && answerData.mapCorrectAnswer && answerData.mapCorrectAnswer[correctKey] !== undefined) {
        isCorrect = Boolean(answerData.mapCorrectAnswer[correctKey]);
      } else if (answerData && answerData.mapCorrectAnswer && answerData.mapCorrectAnswer[rowIdx] !== undefined) {
        isCorrect = Boolean(answerData.mapCorrectAnswer[rowIdx]);
      } else {
        try {
          const rawJson = answerData.jsonQuestion_json || answerData.jsonQuestion && (answerData.jsonQuestion.json_content || answerData.jsonQuestion.json);
          const jsonData = typeof rawJson === "string" ? JSON.parse(rawJson) : rawJson;
          const jsonRoot = jsonData && (jsonData.root || jsonData);
          const tfList = (jsonRoot && jsonRoot.children || []).find(childNode => childNode.name === "true-false" || childNode.type === "olm-list");
          const tfItems = tfList && tfList.children || [];
          const tfItem = tfItems[correctKey] || tfItems[rowIdx];
          if (tfItem && (tfItem.correct !== undefined || tfItem.isCorrect !== undefined || tfItem.result !== undefined)) {
            isCorrect = Boolean(tfItem.correct || tfItem.isCorrect || tfItem.result === 1);
          }
        } catch (err4) {}
      }
    }
    if (isCorrect === null) {
      isCorrect = true;
    }
    const trueRadio = rowEl.querySelector("[data-tf-value=\"1\"], input[type=\"radio\"][value=\"1\"]");
    const falseRadio = rowEl.querySelector("[data-tf-value=\"0\"], input[type=\"radio\"][value=\"0\"]");
    const qselectEl = rowEl.querySelector("td.tf-box .qselect, .tf-box .qselect");
    const radioEls = Array.from(rowEl.querySelectorAll(".qiradio, input[type=\"radio\"], label"));
    const isSingleToggleBox = Boolean(qselectEl && !trueRadio && !falseRadio && radioEls.length <= 1);
    const trueTarget = trueRadio || (isSingleToggleBox ? qselectEl : radioEls[0] || qselectEl);
    const falseTarget = falseRadio || (isSingleToggleBox ? qselectEl : radioEls[1] || null);
    const chosenTarget = isSingleToggleBox ? qselectEl : isCorrect ? trueTarget : falseTarget;
    return {
      isTrue: isCorrect,
      isSingleToggleBox: isSingleToggleBox,
      qselectEl: qselectEl,
      targetBtn: chosenTarget,
      btnTrue: trueTarget,
      btnFalse: falseTarget,
      orderIdx: orderIdx !== null ? orderIdx : rowIdx,
      rIdx: rowIdx
    };
  }

  function highlightAnswerIndicators(rootEl2, answerData2) {
    if (!rootEl2) {
      return;
    }
    const scriptId = String(answerData2?.id || answerData2?.qid || answerData2?.id_script || (typeof rootEl2.getAttribute === "function" ? rootEl2.getAttribute("data-id-script") || rootEl2.getAttribute("data-quiz-id") : "") || "").trim();
    const tfAnswerSignature = Array.isArray(answerData2?.tf_answers) ? answerData2.tf_answers.map(tfAnswerItem => `${tfAnswerItem.index}:${tfAnswerItem.is_correct ? 1 : 0}`).join(",") : "";
    const correctLabelText = String(answerData2?.correct_label || answerData2?.correct_answer || tfAnswerSignature || (answerData2?.correct_texts || []).join("|") || (answerData2?.correct_indices || []).join(",") || (answerData2?.fill_answers || []).join("|") || (answerData2?.fill_values || []).join("|") || "").trim();
    const answerSignature = scriptId || correctLabelText ? `${scriptId}:${correctLabelText}` : "";
    if (answerSignature && typeof rootEl2.getAttribute === "function" && rootEl2.getAttribute("data-olm-signature") === answerSignature) {
      const existingBadgeSelector = ".olm-green-dot, .olm-fill-badge, .olm-step-badge, .olm-matching-badge, .olm-selecttext-badge, .olm-tf-badge, .olm-group-badge, .olm-group-summary-box, .olm-advance-badge, .olm-advance-summary-box";
      const hasExistingBadge = typeof rootEl2.querySelector === "function" && rootEl2.querySelector(existingBadgeSelector) || queryAllDeep(existingBadgeSelector, rootEl2).length > 0;
      if (hasExistingBadge) {
        return;
      }
    }
    cleanupQuestionMarks(rootEl2);
    if (answerSignature && typeof rootEl2.setAttribute === "function") {
      rootEl2.setAttribute("data-olm-signature", answerSignature);
    }
    const questionTypeSelector = "type-quiz-x, type-quiz-x-mobile, type-quiz-x-game, type-quiz-x-game-mobile, type-fill-me, type-fill-me-mobile, type-select-text, type-select-text-mobile, type-select-advance, type-select-advance-mobile, type-find-wrong, type-find-wrong-mobile, type-true-fasle, type-true-fasle-mobile, type-advance, type-advance-mobile, type-drag-text, type-drag-text-mobile, type-drag-more, type-drag-more-mobile, type-drag-more-game, type-drag-more-game-mobile, type-drag-more-mobile-game, type-drag-category, type-drag-category-mobile, type-sort-list, type-sort-list-mobile, type-sort-list-game, type-two-list, type-two-list-mobile, type-link-list, type-link-list-game, type-link-list-mobile-game, type-merge-list, type-under-list, type-under-list-mobile, type-under-line, type-under-line-mobile, type-group-list, type-group-list-mobile, type-group-list-game, type-group-list-mobile-game";
    const matchedQuestionEls = queryAllDeep(questionTypeSelector, rootEl2);
    const isSingleQuestionMatch = matchedQuestionEls.length === 1 && (matchedQuestionEls[0] === rootEl2 || matchedQuestionEls[0].contains(rootEl2));
    if (matchedQuestionEls.length > 1 && !isSingleQuestionMatch) {
      matchedQuestionEls.forEach((childQuestionEl, childIndex) => {
        const childScriptId2 = String(childQuestionEl.jsonQuestion?.id_script || childQuestionEl.jsonQuestion?.id || childQuestionEl.idQuestion || "").trim();
        let childAnswerData = childScriptId2 && answerMap.has(childScriptId2) ? answerMap.get(childScriptId2) : null;
        if (!childAnswerData && answerData2) {
          const mixContainerEl = childQuestionEl.closest && childQuestionEl.closest("type-mix, type-mix-mobile, type-quiz-list, type-quiz-list-mobile");
          const questionOrderIndex = mixContainerEl && Array.isArray(mixContainerEl.orderQuestion) && mixContainerEl.orderQuestion[childIndex] !== undefined ? mixContainerEl.orderQuestion[childIndex] : childIndex;
          const slotAnswer = Array.isArray(answerData2.slot_answers) && (answerData2.slot_answers[questionOrderIndex] || answerData2.slot_answers[childIndex]) || null;
          const subItemData = Array.isArray(answerData2.sub_items) && (answerData2.sub_items[questionOrderIndex] || answerData2.sub_items[childIndex]) || null;
          const baseChildAnswer = Object.assign({}, answerData2, {
            type: undefined,
            q_type: childQuestionEl.jsonQuestion && childQuestionEl.jsonQuestion.q_type || 1,
            slot_answers: []
          });
          if (slotAnswer) {
            const slotAnswerText = slotAnswer.text || slotAnswer.raw_text || "";
            const slotChoiceIndex = slotAnswer.choice_index !== undefined ? slotAnswer.choice_index : Array.isArray(answerData2.correct_indices) ? answerData2.correct_indices[questionOrderIndex] : undefined;
            childAnswerData = Object.assign({}, baseChildAnswer, slotAnswer, {
              type: slotAnswer.type || undefined,
              correct_texts: slotAnswerText ? [slotAnswerText] : answerData2.correct_texts && answerData2.correct_texts[questionOrderIndex] ? [answerData2.correct_texts[questionOrderIndex]] : [],
              correct_indices: slotChoiceIndex !== undefined && slotChoiceIndex >= 0 ? [slotChoiceIndex] : [],
              fill_values: Array.isArray(slotAnswer.fill_answers) ? slotAnswer.fill_answers : slotAnswerText ? [slotAnswerText] : [],
              fill_answers: Array.isArray(slotAnswer.fill_answers) ? slotAnswer.fill_answers : slotAnswerText ? [slotAnswerText] : []
            });
          } else if (subItemData) {
            childAnswerData = Object.assign({}, baseChildAnswer, subItemData);
          } else {
            childAnswerData = baseChildAnswer;
          }
        }
        highlightAnswerIndicators(childQuestionEl, childAnswerData || answerData2);
      });
      return;
    }
    const questionCategory = detectQuestionType(rootEl2, answerData2);
    if (questionCategory === "SINGLE_CHOICE") {
      let hasMarkedAnswer = false;
      const singleChoiceEls = queryAllDeep("type-quiz-x, type-quiz-x-mobile, type-quiz-x-game, type-quiz-x-game-mobile", rootEl2);
      for (const quizChoiceEl of singleChoiceEls) {
        const choiceRenderRoot = quizChoiceEl.renderRoot || quizChoiceEl.shadowRoot || quizChoiceEl;
        const choiceRowEls = Array.from(choiceRenderRoot.querySelectorAll(".qselect, [ind]"));
        if (choiceRowEls.length === 0) {
          continue;
        }
        let rowMatched = false;
        const quizScriptId = String(quizChoiceEl.jsonQuestion?.id_script || quizChoiceEl.jsonQuestion?.id || quizChoiceEl.idQuestion || "").trim();
        const rowAnswerData = quizScriptId && answerMap.has(quizScriptId) ? answerMap.get(quizScriptId) : answerData2;
        let correctListIndex = -1;
        try {
          const quizJsonRaw = quizChoiceEl.jsonQuestion_json || quizChoiceEl.jsonQuestion && (quizChoiceEl.jsonQuestion.json_content || quizChoiceEl.jsonQuestion.json);
          const quizJsonObj = typeof quizJsonRaw === "string" ? JSON.parse(quizJsonRaw) : quizJsonRaw;
          const quizJsonRoot = quizJsonObj?.root || quizJsonObj;
          const olmListBlock = (quizJsonRoot?.children || []).find(jsonListItem => jsonListItem.type === "olm-list");
          const listChildItems = olmListBlock?.children || [];
          const answerOrderMap = quizChoiceEl.answerDataParams && quizChoiceEl.answerDataParams.order || null;
          for (let listItemIdx = 0; listItemIdx < listChildItems.length; listItemIdx++) {
            const listChildItem = listChildItems[listItemIdx];
            if (listChildItem && (listChildItem.correct === true || listChildItem.isCorrect === true || listChildItem.result === 1)) {
              correctListIndex = answerOrderMap && answerOrderMap[listItemIdx] !== undefined ? answerOrderMap[listItemIdx] : listItemIdx;
              break;
            }
          }
        } catch (parseErr3) {}
        if (correctListIndex !== -1) {
          const targetChoiceEl = choiceRowEls.find(choiceCandidateEl => {
            const indAttrValue = choiceCandidateEl.getAttribute("ind");
            return indAttrValue !== null && parseInt(indAttrValue, 10) === correctListIndex;
          }) || choiceRowEls[correctListIndex];
          if (targetChoiceEl) {
            markQuestionIndicator(targetChoiceEl);
            hasMarkedAnswer = true;
            rowMatched = true;
            break;
          }
        }
        const correctLabel = rowAnswerData?.correct_label || null;
        const correctTextList = rowAnswerData?.correct_texts || (rowAnswerData?.correct_answer ? [rowAnswerData.correct_answer] : Array.from(validAnswerSet));
        const choiceMetaList = choiceRowEls.map((choiceElItem, choiceIdx) => buildAnswerEntry(choiceElItem, choiceIdx));
        if (!rowMatched && correctTextList.length > 0) {
          const textMatchedChoice = matchAnswerItem(choiceMetaList, correctTextList);
          if (textMatchedChoice) {
            markQuestionIndicator(textMatchedChoice.el);
            hasMarkedAnswer = true;
            rowMatched = true;
            break;
          }
        }
        if (!rowMatched && Array.isArray(rowAnswerData?.correct_indices) && rowAnswerData.correct_indices.length > 0) {
          const correctChoiceIndex = rowAnswerData.correct_indices[0];
          const indexMatchedChoice = choiceRowEls.find(choiceRowEl => {
            const indAttrText = choiceRowEl.getAttribute("data-ind") || choiceRowEl.getAttribute("ind");
            return indAttrText !== null && parseInt(indAttrText, 10) === correctChoiceIndex;
          });
          if (indexMatchedChoice) {
            markQuestionIndicator(indexMatchedChoice);
            hasMarkedAnswer = true;
            rowMatched = true;
            break;
          }
        }
        if (!rowMatched && correctLabel) {
          const labelMatchedChoice = choiceMetaList.find(choiceMeta => choiceMeta.label && choiceMeta.label === correctLabel.toUpperCase());
          if (labelMatchedChoice) {
            markQuestionIndicator(labelMatchedChoice.el);
            hasMarkedAnswer = true;
            rowMatched = true;
            break;
          }
        }
        if (!rowMatched && Array.isArray(rowAnswerData?.correct_indices) && rowAnswerData.correct_indices.length > 0) {
          const firstCorrectIndex = rowAnswerData.correct_indices[0];
          const positionalChoiceEl = choiceRowEls[firstCorrectIndex];
          if (positionalChoiceEl) {
            markQuestionIndicator(positionalChoiceEl);
            hasMarkedAnswer = true;
            rowMatched = true;
            break;
          }
        }
        if (hasMarkedAnswer) {
          break;
        }
      }
      if (!hasMarkedAnswer) {
        const fallbackChoiceSelector = [".qselect", "[ind].qselect", "div[ind]", ".quiz-list .qselect", ".select-option-item", ".drag-select", ".quiz-list li", ".qlib-opt_dropdown li", ".item-opt", ".list-opt li", ".choice-item", ".option-item", ".ans-item", ".answer-item", ".qlib-opt", ".ans-opt", "label.custom-control-label", "label.btn-opt", ".custom-radio", ".answer-choice", ".item-choice", ".btn-option", ".option-box", "[role=\"radio\"]"].join(", ");
        const fallbackChoiceEls = queryAllDeep(fallbackChoiceSelector, rootEl2);
        const topFallbackEls = fallbackChoiceEls.filter(fallbackCandidate => {
          if (fallbackCandidate.closest(".sortable-list, .sort-list, type-sort-list, type-two-list, type-true-fasle, type-true-fasle-mobile, .true-false, .box-select-option")) {
            return false;
          }
          return !fallbackChoiceEls.some(otherCandidate => otherCandidate !== fallbackCandidate && otherCandidate.contains(fallbackCandidate));
        });
        const fallbackMetaList = topFallbackEls.map((fallbackElItem, fallbackIdx) => buildAnswerEntry(fallbackElItem, fallbackIdx));
        const fallbackLabel = answerData2?.correct_label || null;
        const fallbackTexts = answerData2?.correct_texts || (answerData2?.correct_answer ? [answerData2.correct_answer] : Array.from(validAnswerSet));
        if (!hasMarkedAnswer && Array.isArray(answerData2?.correct_indices) && answerData2.correct_indices.length > 0) {
          const fallbackCorrectIndex = answerData2.correct_indices[0];
          const dataIndChoice = fallbackMetaList.find(fallbackMeta => fallbackMeta.dataInd !== null && fallbackMeta.dataInd === fallbackCorrectIndex);
          if (dataIndChoice) {
            markQuestionIndicator(dataIndChoice.el);
            hasMarkedAnswer = true;
            return;
          }
        }
        if (!hasMarkedAnswer && fallbackTexts.length > 0) {
          const fallbackTextMatch = matchAnswerItem(fallbackMetaList, fallbackTexts);
          if (fallbackTextMatch) {
            markQuestionIndicator(fallbackTextMatch.el);
            hasMarkedAnswer = true;
            return;
          }
        }
        if (!hasMarkedAnswer && Array.isArray(answerData2?.correct_indices) && answerData2.correct_indices.length > 0) {
          const attrTargetIndex = answerData2.correct_indices[0];
          const attrMatchedEl = topFallbackEls.find(attrCandidateEl => {
            const attrIndText = attrCandidateEl.getAttribute("data-ind") || attrCandidateEl.getAttribute("ind");
            return attrIndText !== null && parseInt(attrIndText, 10) === attrTargetIndex;
          });
          if (attrMatchedEl) {
            markQuestionIndicator(attrMatchedEl);
            hasMarkedAnswer = true;
            return;
          }
        }
        if (!hasMarkedAnswer && fallbackLabel) {
          const fallbackLabelMatch = fallbackMetaList.find(labelMeta => labelMeta.label && labelMeta.label === fallbackLabel.toUpperCase());
          if (fallbackLabelMatch) {
            markQuestionIndicator(fallbackLabelMatch.el);
            hasMarkedAnswer = true;
            return;
          }
        }
        if (!hasMarkedAnswer && Array.isArray(answerData2?.correct_indices) && answerData2.correct_indices.length > 0) {
          const fallbackPositionIdx = answerData2.correct_indices[0];
          if (fallbackPositionIdx >= 0 && fallbackPositionIdx < topFallbackEls.length) {
            markQuestionIndicator(topFallbackEls[fallbackPositionIdx]);
            hasMarkedAnswer = true;
            return;
          }
        }
      }
      const greenDotEls = Array.from(rootEl2.querySelectorAll(".olm-green-dot"));
      while (greenDotEls.length > 1) {
        greenDotEls.pop().remove();
      }
      return;
    }
    if (questionCategory === "COMPOSITE_QUIZ") {
      const compositeQuizLists = queryAllDeep("ol.quiz-list, ul.quiz-list, .quiz-list", rootEl2);
      const slotAnswers2 = answerData2?.slot_answers || [];
      const correctTextsArr = answerData2?.correct_texts || [];
      const correctIndicesArr = answerData2?.correct_indices || [];
      compositeQuizLists.forEach((quizListEl, quizListIdx) => {
        quizListEl.querySelectorAll(".olm-green-dot").forEach(oldDotEl => oldDotEl.remove());
        const compositeOptionEls = queryAllDeep("li, .qselect, .choice-item", quizListEl);
        const compositeOptionMeta = compositeOptionEls.map((optionElItem, optionItemIdx) => buildAnswerEntry(optionElItem, optionItemIdx));
        let currentSlotText = slotAnswers2[quizListIdx]?.text || slotAnswers2[quizListIdx]?.raw_text || correctTextsArr[quizListIdx] || null;
        let slotMatched = false;
        if (currentSlotText) {
          const slotTextMatch = matchAnswerItem(compositeOptionMeta, [currentSlotText]);
          if (slotTextMatch && slotTextMatch.el) {
            markQuestionIndicator(slotTextMatch.el);
            slotMatched = true;
          }
        }
        if (!slotMatched) {
          const slotChoiceIdx = slotAnswers2[quizListIdx] && slotAnswers2[quizListIdx].choice_index !== undefined ? slotAnswers2[quizListIdx].choice_index : correctIndicesArr[quizListIdx] !== undefined ? correctIndicesArr[quizListIdx] : -1;
          if (slotChoiceIdx !== -1) {
            const slotChoiceEl = compositeOptionMeta.find(slotChoiceMeta => slotChoiceMeta.dataInd === slotChoiceIdx || slotChoiceMeta.ind === slotChoiceIdx) || compositeOptionEls[slotChoiceIdx];
            if (slotChoiceEl) {
              markQuestionIndicator(slotChoiceEl.el || slotChoiceEl);
              slotMatched = true;
            }
          }
        }
        const remainingGreenDots = Array.from(quizListEl.querySelectorAll(".olm-green-dot"));
        while (remainingGreenDots.length > 1) {
          remainingGreenDots.pop().remove();
        }
      });
      return;
    }
    if (questionCategory === "TRUE_FALSE_MATRIX") {
      let tfMatrixEls = rootEl2 && (rootEl2.tagName || "").toLowerCase().startsWith("type-true-fasle") ? [rootEl2] : queryAllDeep("type-true-fasle, type-true-fasle-mobile, .true-false, table.true-false-table, .tf-matrix, table.table-hover, table, div.box-list-answer", rootEl2);
      if (tfMatrixEls.length === 0) {
        tfMatrixEls = [rootEl2];
      }
      const tfAnswerItems = answerData2?.sub_items || answerData2?.tf_answers || [];
      tfMatrixEls.forEach(tfMatrixEl => {
        const tfRenderRoot = tfMatrixEl.renderRoot || tfMatrixEl.shadowRoot || tfMatrixEl;
        const tfRowEls2 = Array.from(tfRenderRoot.querySelectorAll(".tf-row, tr.tf-row, tr, table tr, ol.true-false > li, ul.true-false > li")).filter(tfRowCandidate => tfRowCandidate.querySelector && tfRowCandidate.querySelector(".qiradio, [data-tf-value], input[type=\"radio\"], .qselect"));
        tfRowEls2.forEach((tfRowEl, tfRowIdx) => {
          const tfRowInfo = resolveTrueFalseRow(tfRowEl, tfRowIdx, tfMatrixEl, tfAnswerItems);
          if (!tfRowInfo) {
            return;
          }
          const {
            isTrue: isTrueAnswer,
            isSingleToggleBox: isSingleBoxToggle,
            targetBtn: targetButtonEl
          } = tfRowInfo;
          if (targetButtonEl && !tfRowEl.querySelector(".olm-green-dot")) {
            if (isSingleBoxToggle) {
              if (isTrueAnswer) {
                const greenDotEl = createGreenDot();
                targetButtonEl.insertBefore(greenDotEl, targetButtonEl.firstChild);
              }
              targetButtonEl.style.border = isTrueAnswer ? "2px solid #10b981" : "2px solid #ef4444";
              targetButtonEl.style.borderRadius = "6px";
              targetButtonEl.style.backgroundColor = isTrueAnswer ? "rgba(16, 185, 129, 0.15)" : "rgba(239, 68, 68, 0.15)";
              targetButtonEl.style.boxShadow = isTrueAnswer ? "0 0 8px rgba(16, 185, 129, 0.35)" : "0 0 8px rgba(239, 68, 68, 0.35)";
            } else {
              const greenDotNode = createGreenDot();
              targetButtonEl.insertBefore(greenDotNode, targetButtonEl.firstChild);
              targetButtonEl.style.border = "2px solid #10b981";
              targetButtonEl.style.borderRadius = "6px";
              targetButtonEl.style.backgroundColor = "rgba(16, 185, 129, 0.15)";
              targetButtonEl.style.boxShadow = "0 0 8px rgba(16, 185, 129, 0.35)";
            }
            tfRowEl.setAttribute("data-olm-marked", "true");
          }
          if (!tfRowEl.querySelector(".olm-tf-badge")) {
            const tfBadgeEl = document.createElement("span");
            tfBadgeEl.className = "olm-tf-badge";
            tfBadgeEl.style.cssText = "\n              display: inline-flex !important;\n              align-items: center !important;\n              justify-content: center !important;\n              font-size: 11px !important;\n              font-weight: 800 !important;\n              padding: 3px 8px !important;\n              border-radius: 6px !important;\n              margin-left: 8px !important;\n              vertical-align: middle !important;\n              pointer-events: none !important;\n              box-shadow: 0 1px 4px rgba(0,0,0,0.2) !important;\n              color: #ffffff !important;\n            ";
            if (isTrueAnswer) {
              tfBadgeEl.style.background = "#10b981 !important";
              tfBadgeEl.style.border = "1px solid #059669 !important";
              tfBadgeEl.textContent = "✓ ĐÚNG";
            } else {
              tfBadgeEl.style.background = "#ef4444 !important";
              tfBadgeEl.style.border = "1px solid #dc2626 !important";
              tfBadgeEl.textContent = "✗ SAI";
            }
            const badgeHostCell = tfRowEl.cells && tfRowEl.cells.length > 0 ? tfRowEl.cells[tfRowEl.cells.length - 1] : tfRowEl;
            badgeHostCell.appendChild(tfBadgeEl);
          }
        });
      });
      return;
    }
    if (questionCategory === "MULTIPLE_CHOICE") {
      const multiQuizLists = queryAllDeep("ol.quiz-list, ul.quiz-list, .quiz-list", rootEl2);
      if (multiQuizLists.length > 1) {
        highlightAnswerIndicators(rootEl2, Object.assign({}, answerData2, {
          type: "COMPOSITE_QUIZ"
        }));
        return;
      }
      const checkboxEls2 = queryAllDeep("input[type=\"checkbox\"], .qcheckbox", rootEl2);
      const isMultiCheckbox = checkboxEls2.length > 1;
      let anyMultiMarked = false;
      const multiQuizEls = queryAllDeep("type-quiz-x, type-quiz-x-mobile, type-quiz-list", rootEl2);
      multiQuizEls.forEach(multiQuizEl => {
        const multiRenderRoot = multiQuizEl.renderRoot || multiQuizEl.shadowRoot || multiQuizEl;
        const multiOptionEls = Array.from(multiRenderRoot.querySelectorAll(".qselect, [ind]"));
        const multiCorrectIndices = answerData2?.correct_indices || [];
        const multiCorrectTexts = answerData2?.correct_texts || [];
        multiOptionEls.forEach((multiOptionEl, multiOptionIdx) => {
          const multiOptionMeta = buildAnswerEntry(multiOptionEl, multiOptionIdx);
          let optionIsCorrect = false;
          if (multiCorrectTexts.length > 0) {
            optionIsCorrect = Boolean(matchAnswerItem([multiOptionMeta], multiCorrectTexts));
          }
          if (!optionIsCorrect && multiCorrectIndices.length > 0) {
            optionIsCorrect = multiCorrectIndices.includes(multiOptionMeta.ind);
          }
          if (optionIsCorrect) {
            markQuestionIndicator(multiOptionEl, !isMultiCheckbox);
            anyMultiMarked = true;
          }
        });
      });
      if (!anyMultiMarked) {
        const multiFallbackEls = queryAllDeep(".qselect, .quiz-list li, .choice-item, .option-item, .ans-item, .answer-choice, label.btn-opt, label.custom-control-label", rootEl2);
        const topMultiEls = multiFallbackEls.filter(multiCandidateEl => {
          if (multiCandidateEl.closest(".sortable-list, .sort-list, type-sort-list, type-true-fasle, type-true-fasle-mobile, .true-false")) {
            return false;
          }
          return !multiFallbackEls.some(nestedCandidateEl => nestedCandidateEl !== multiCandidateEl && nestedCandidateEl.contains(multiCandidateEl));
        });
        const fallbackCorrectIndices = answerData2?.correct_indices || [];
        const fallbackCorrectTexts = answerData2?.correct_texts || [];
        if (!isMultiCheckbox && topMultiEls.length > 0) {
          const multiFallbackMeta = topMultiEls.map((multiFallbackEl, multiFallbackIdx) => buildAnswerEntry(multiFallbackEl, multiFallbackIdx));
          let matchedMultiChoice = null;
          if (fallbackCorrectTexts.length > 0) {
            matchedMultiChoice = matchAnswerItem(multiFallbackMeta, fallbackCorrectTexts);
          }
          if (!matchedMultiChoice && fallbackCorrectIndices.length > 0) {
            const firstFallbackIndex = fallbackCorrectIndices[0];
            matchedMultiChoice = multiFallbackMeta.find(indexMetaCandidate => indexMetaCandidate.dataInd !== null && indexMetaCandidate.dataInd === firstFallbackIndex || indexMetaCandidate.ind === firstFallbackIndex) || topMultiEls[firstFallbackIndex];
          }
          if (matchedMultiChoice) {
            markQuestionIndicator(matchedMultiChoice.el || matchedMultiChoice, true);
            const extraGreenDots = Array.from(rootEl2.querySelectorAll(".olm-green-dot"));
            while (extraGreenDots.length > 1) {
              extraGreenDots.pop().remove();
            }
            return;
          }
        }
        topMultiEls.forEach((candidateMultiEl, candidateMultiIdx) => {
          const candidateMultiMeta = buildAnswerEntry(candidateMultiEl, candidateMultiIdx);
          let candidateIsCorrect = false;
          if (fallbackCorrectTexts.length > 0) {
            candidateIsCorrect = Boolean(matchAnswerItem([candidateMultiMeta], fallbackCorrectTexts));
          }
          if (!candidateIsCorrect && fallbackCorrectIndices.length > 0) {
            candidateIsCorrect = candidateMultiMeta.dataInd !== null && fallbackCorrectIndices.includes(candidateMultiMeta.dataInd) || fallbackCorrectIndices.includes(candidateMultiMeta.ind);
          }
          if (candidateIsCorrect) {
            markQuestionIndicator(candidateMultiEl, !isMultiCheckbox);
          }
        });
      }
      if (!isMultiCheckbox) {
        const leftoverGreenDots = Array.from(rootEl2.querySelectorAll(".olm-green-dot"));
        while (leftoverGreenDots.length > 1) {
          leftoverGreenDots.pop().remove();
        }
      }
      return;
    }
    if (questionCategory === "SHORT_ANSWER") {
      const fillInputEls = queryAllDeep("input:not([type=\"radio\"]):not([type=\"checkbox\"]):not([type=\"hidden\"]):not([type=\"submit\"]):not([type=\"button\"]), textarea, .fillme-input", rootEl2);
      let parsedCorrectAnswers = [];
      try {
        const fillMeComponent = rootEl2 && (rootEl2.tagName || "").toLowerCase().startsWith("type-fill-me") ? rootEl2 : queryAllDeep("type-fill-me, type-fill-me-mobile", rootEl2)[0];
        if (fillMeComponent) {
          if (Array.isArray(fillMeComponent.correctAnswer) && fillMeComponent.correctAnswer.length > 0) {
            parsedCorrectAnswers = fillMeComponent.correctAnswer.map(answerEntry3 => Array.isArray(answerEntry3) ? answerEntry3[0] : String(answerEntry3).split("||")[0]);
          } else {
            const fillJsonRaw = fillMeComponent.jsonQuestion_json || fillMeComponent.jsonQuestion && (fillMeComponent.jsonQuestion.json_content || fillMeComponent.jsonQuestion.json);
            const fillJsonObj = typeof fillJsonRaw === "string" ? JSON.parse(fillJsonRaw) : fillJsonRaw;
            const collectFillAnswers = jsonNode => {
              if (!jsonNode || typeof jsonNode !== "object") {
                return;
              }
              if (jsonNode.type === "fillme-input" && jsonNode.content) {
                const inputAnswerText = String(jsonNode.content).split("||")[0].trim();
                if (inputAnswerText) {
                  parsedCorrectAnswers.push(inputAnswerText);
                }
              }
              if (Array.isArray(jsonNode.children)) {
                jsonNode.children.forEach(collectFillAnswers);
              }
            };
            collectFillAnswers(fillJsonObj?.root || fillJsonObj);
          }
        }
      } catch (jsonParseErr2) {}
      fillInputEls.forEach((fillInputEl, fillInputIdx) => {
        let answerValue2 = null;
        if (parsedCorrectAnswers[fillInputIdx]) {
          answerValue2 = parsedCorrectAnswers[fillInputIdx];
        } else if (answerData2 && answerData2.fill_values && answerData2.fill_values[fillInputIdx]) {
          answerValue2 = answerData2.fill_values[fillInputIdx];
        } else if (answerData2 && answerData2.fill_answers && answerData2.fill_answers[fillInputIdx]) {
          answerValue2 = answerData2.fill_answers[fillInputIdx];
        } else if (answerData2 && answerData2.fill_value && fillInputIdx === 0) {
          answerValue2 = answerData2.fill_value;
        } else if (answerData2 && answerData2.correct_texts && answerData2.correct_texts[fillInputIdx]) {
          answerValue2 = answerData2.correct_texts[fillInputIdx];
        }
        if (answerValue2) {
          try {
            if (fillInputEl.offsetWidth && fillInputEl.offsetWidth < 60) {
              fillInputEl.style.minWidth = "65px";
            }
          } catch (styleErr) {}
          if (fillInputEl.hasAttribute("data-olm-orig-placeholder")) {
            fillInputEl.setAttribute("placeholder", fillInputEl.getAttribute("data-olm-orig-placeholder") || "");
            fillInputEl.removeAttribute("data-olm-orig-placeholder");
          } else if (fillInputEl.getAttribute("placeholder") && fillInputEl.getAttribute("placeholder").includes("✅")) {
            fillInputEl.removeAttribute("placeholder");
          }
          const badgeParentNode = fillInputEl.parentNode || fillInputEl;
          let fillBadgeEl = badgeParentNode.querySelector ? badgeParentNode.querySelector(".olm-fill-badge[data-idx=\"" + fillInputIdx + "\"]") : null;
          if (!fillBadgeEl && rootEl2.querySelector) {
            fillBadgeEl = rootEl2.querySelector(".olm-fill-badge[data-idx=\"" + fillInputIdx + "\"]");
          }
          if (!fillBadgeEl) {
            fillBadgeEl = document.createElement("span");
            fillBadgeEl.className = "olm-fill-badge";
            fillBadgeEl.setAttribute("data-idx", String(fillInputIdx));
            fillBadgeEl.setAttribute("title", "Chạm để tự động điền đáp án này");
            fillBadgeEl.innerHTML = `<span style="font-size:13px;margin-right:4px;">💡</span><span style="font-size:12px;opacity:0.9;margin-right:4px;">Đáp án:</span><span class="olm-badge-txt" style="font-size:14px;font-weight:800;letter-spacing:0.5px;">${escapeHtmlText(answerValue2)}</span>`;
            fillBadgeEl.style.cssText = "\n              display: inline-flex !important;\n              align-items: center !important;\n              vertical-align: middle !important;\n              margin: 0 6px !important;\n              padding: 4px 10px !important;\n              background: #ecfdf5 !important;\n              border: 1.5px solid #10b981 !important;\n              color: #047857 !important;\n              border-radius: 8px !important;\n              font-size: 13px !important;\n              font-weight: 700 !important;\n              font-family: system-ui, -apple-system, sans-serif !important;\n              line-height: 1.3 !important;\n              cursor: pointer !important;\n              user-select: none !important;\n              box-shadow: 0 2px 6px rgba(16, 185, 129, 0.25) !important;\n              z-index: 9999 !important;\n              transition: transform 0.15s ease, background 0.15s ease !important;\n            ";
            fillBadgeEl.onmouseenter = () => {
              fillBadgeEl.style.transform = "scale(1.05)";
              fillBadgeEl.style.background = "#d1fae5";
            };
            fillBadgeEl.onmouseleave = () => {
              fillBadgeEl.style.transform = "scale(1)";
              fillBadgeEl.style.background = "#ecfdf5";
            };
            fillBadgeEl.onclick = clickEvt => {
              clickEvt.preventDefault();
              clickEvt.stopPropagation();
              setNativeInputValue(fillInputEl, answerValue2);
              if (window.jQuery) {
                try {
                  window.jQuery(fillInputEl).val(answerValue2).trigger("input").trigger("change").trigger("blur");
                } catch (jqErr) {}
              }
              fillInputEl.dispatchEvent(new Event("blur", {
                bubbles: true
              }));
              const fillMeHost = fillInputEl.closest("type-fill-me, type-fill-me-mobile");
              if (fillMeHost) {
                fillMeHost.userAnswer = fillMeHost.userAnswer || {};
                const inputIndAttr = fillInputEl.getAttribute("ind");
                if (inputIndAttr !== null && inputIndAttr !== undefined) {
                  fillMeHost.userAnswer[inputIndAttr] = answerValue2;
                }
                fillMeHost.userAnswer[fillInputIdx] = answerValue2;
                fillMeHost.userAnswer[String(fillInputIdx)] = answerValue2;
                if (typeof fillMeHost.onChange === "function") {
                  fillMeHost.onChange({
                    currentTarget: fillInputEl,
                    target: fillInputEl
                  });
                }
                if (typeof fillMeHost.requestUpdate === "function") {
                  fillMeHost.requestUpdate();
                }
              }
              showStealthToast(`✨ Đã điền đáp án: ${answerValue2}`, true);
            };
            if (fillInputEl.nextSibling) {
              badgeParentNode.insertBefore(fillBadgeEl, fillInputEl.nextSibling);
            } else {
              badgeParentNode.appendChild(fillBadgeEl);
            }
          } else {
            const badgeTextEl = fillBadgeEl.querySelector(".olm-badge-txt");
            if (badgeTextEl && badgeTextEl.textContent !== String(answerValue2)) {
              badgeTextEl.textContent = String(answerValue2);
            }
          }
        }
      });
      return;
    }
    if (questionCategory === "SORT_LIST") {
      const sortListEls = queryAllDeep("type-sort-list, type-sort-list-mobile, type-sort-list-game, .sortable-list, ul.sort-list, ol.sort-list", rootEl2);
      sortListEls.forEach(sortListEl => {
        const sortRenderRoot = sortListEl.renderRoot || sortListEl.shadowRoot || sortListEl;
        const sortItemEls = Array.from(sortRenderRoot.querySelectorAll(".sortable-item, li.sortable, .sort-list li, ol.sort-list li, ul.sort-list li, .order-list li"));
        const sortStepsData = answerData2 && answerData2.sort_steps && answerData2.sort_steps.length > 0 ? answerData2.sort_steps : null;
        sortItemEls.forEach(sortItemEl => {
          if (sortItemEl.querySelector(".olm-step-badge")) {
            return;
          }
          let stepNumber = null;
          const nameAttr = sortItemEl.getAttribute("name");
          if (nameAttr !== null && !isNaN(parseInt(nameAttr))) {
            stepNumber = parseInt(nameAttr) + 1;
          } else if (sortStepsData) {
            const normalizedItemText = normalizeAnswerText(sortItemEl.textContent);
            const matchedSortStep = sortStepsData.find(sortStepItem => normalizedItemText.includes(normalizeAnswerText(sortStepItem.text)) || normalizeAnswerText(sortStepItem.text).includes(normalizedItemText));
            if (matchedSortStep) {
              stepNumber = matchedSortStep.step;
            }
          }
          if (stepNumber !== null) {
            const stepBadgeEl = document.createElement("span");
            stepBadgeEl.className = "olm-green-dot olm-step-badge";
            stepBadgeEl.style.cssText = "\n              display: inline-flex !important;\n              align-items: center !important;\n              justify-content: center !important;\n              background: rgba(16, 185, 129, 0.22) !important;\n              border: 1px solid #10b981 !important;\n              color: #34d399 !important;\n              font-weight: 800 !important;\n              font-size: 11px !important;\n              line-height: 1 !important;\n              padding: 3px 8px !important;\n              border-radius: 6px !important;\n              margin-right: 8px !important;\n              margin-left: 2px !important;\n              vertical-align: middle !important;\n            ";
            stepBadgeEl.textContent = `Bước ${stepNumber}`;
            sortItemEl.insertBefore(stepBadgeEl, sortItemEl.firstChild);
            sortItemEl.setAttribute("data-olm-marked", "true");
          }
        });
      });
      return;
    }
    if (questionCategory === "MATCHING") {
      const describeNodeContent = (contentNode, fallbackText = "") => {
        if (!contentNode) {
          return fallbackText;
        }
        const extractedText = extractRawMathText(contentNode);
        if (extractedText) {
          return extractedText;
        }
        try {
          const contentImgEl = contentNode.querySelector && contentNode.querySelector("img[src]");
          if (contentImgEl) {
            const imgAltText = (contentImgEl.getAttribute("alt") || contentImgEl.getAttribute("title") || "").trim();
            if (imgAltText && imgAltText !== "image") {
              return `🖼️ ${imgAltText}`;
            }
            const imgSrcUrl = contentImgEl.getAttribute("src") || "";
            const imgFileName = imgSrcUrl.split("/").pop().split("?")[0];
            if (imgFileName) {
              return `🖼️ Hình (${imgFileName.slice(-14)})`;
            } else {
              return "🖼️ Hình ảnh";
            }
          }
          const audioEl = contentNode.querySelector && contentNode.querySelector("audio[src], audio source[src], .OnAudio[data-url], [data-audio]");
          if (audioEl) {
            return "🔊 Âm thanh";
          }
        } catch (contentInspectErr) {}
        return fallbackText;
      };
      const matchingWidgetEls = queryAllDeep("type-two-list, type-two-list-mobile, type-link-list, type-link-list-game, type-link-list-mobile-game, type-merge-list, .link-list, .two-list", rootEl2);
      matchingWidgetEls.forEach(matchingWidgetEl => {
        const matchingRenderRoot = matchingWidgetEl.renderRoot || matchingWidgetEl.shadowRoot || matchingWidgetEl;
        const leftBoxEls = Array.from(matchingRenderRoot.querySelectorAll(".boxlink.left[id]"));
        const rightBoxEls = Array.from(matchingRenderRoot.querySelectorAll(".boxlink.right[id]"));
        if (leftBoxEls.length > 0 && rightBoxEls.length > 0) {
          leftBoxEls.forEach((leftBoxEl, leftBoxIdx) => {
            if (leftBoxEl.querySelector(".olm-matching-badge")) {
              return;
            }
            const leftBoxId = leftBoxEl.getAttribute("id");
            const matchedRightIdx = rightBoxEls.findIndex(rightBoxCandidate => rightBoxCandidate.getAttribute("id") === leftBoxId);
            const pairedRightEl = matchedRightIdx !== -1 ? rightBoxEls[matchedRightIdx] : null;
            const fallbackPairText = (matchedRightIdx !== -1 ? `Ô phải #${matchedRightIdx + 1}` : "") || (answerData2 && answerData2.matching_pairs && answerData2.matching_pairs[leftBoxIdx] ? answerData2.matching_pairs[leftBoxIdx].right : "");
            const pairDisplayText = pairedRightEl ? describeNodeContent(pairedRightEl, `Ô phải #${matchedRightIdx + 1}`) : fallbackPairText;
            if (pairDisplayText) {
              const leftMatchBadge = document.createElement("span");
              leftMatchBadge.className = "olm-green-dot olm-matching-badge";
              leftMatchBadge.style.cssText = "\n                display: inline-flex !important;\n                align-items: center !important;\n                justify-content: center !important;\n                background: rgba(16, 185, 129, 0.2) !important;\n                border: 1px solid #10b981 !important;\n                color: #10b981 !important;\n                font-weight: 700 !important;\n                font-size: 11px !important;\n                line-height: 1.2 !important;\n                padding: 2px 6px !important;\n                border-radius: 4px !important;\n                margin: 2px 4px !important;\n                pointer-events: none !important;\n                z-index: 9999 !important;\n              ";
              leftMatchBadge.textContent = `[${leftBoxIdx + 1}] ➔ ${pairDisplayText}`;
              leftBoxEl.appendChild(leftMatchBadge);
            }
            if (pairedRightEl && !pairedRightEl.querySelector(".olm-matching-badge")) {
              const rightMatchBadge = document.createElement("span");
              rightMatchBadge.className = "olm-green-dot olm-matching-badge";
              rightMatchBadge.style.cssText = "\n                display: inline-flex !important;\n                align-items: center !important;\n                justify-content: center !important;\n                background: #10b981 !important;\n                color: #ffffff !important;\n                font-weight: 800 !important;\n                font-size: 11px !important;\n                line-height: 1 !important;\n                padding: 2px 5px !important;\n                border-radius: 4px !important;\n                margin-right: 5px !important;\n                pointer-events: none !important;\n                z-index: 9999 !important;\n              ";
              rightMatchBadge.textContent = `[${leftBoxIdx + 1}]`;
              pairedRightEl.insertBefore(rightMatchBadge, pairedRightEl.firstChild);
            }
          });
          return;
        }
        const twoListNodeEls = Array.from(matchingRenderRoot.querySelectorAll(".two-list[ind], .select-option[ind], .select-option"));
        const dragSelectEls = Array.from(matchingRenderRoot.querySelectorAll(".drag-select[data-id], .item-select[data-id]"));
        let matchingPairsData = answerData2 && answerData2.matching_pairs && answerData2.matching_pairs.length > 0 ? answerData2.matching_pairs : null;
        if (!matchingPairsData || matchingPairsData.length === 0) {
          try {
            let listInitNode = matchingWidgetEl.json_question_init && matchingWidgetEl.json_question_init[0] || null;
            if (!listInitNode) {
              const matchingJsonRaw = matchingWidgetEl.jsonQuestion_json || matchingWidgetEl.jsonQuestion && (matchingWidgetEl.jsonQuestion.json_content || matchingWidgetEl.jsonQuestion.json);
              const matchingJsonObj = typeof matchingJsonRaw === "string" ? JSON.parse(matchingJsonRaw) : matchingJsonRaw;
              const matchingJsonRoot = matchingJsonObj?.root || matchingJsonObj;
              listInitNode = (matchingJsonRoot?.children || []).find(jsonChildNode => jsonChildNode && jsonChildNode.type === "olm-list");
            }
            if (listInitNode && Array.isArray(listInitNode.children)) {
              const extractNodeText = nodeData => {
                if (!nodeData) {
                  return "";
                }
                if (typeof nodeData === "string") {
                  return nodeData;
                }
                if (nodeData.type === "image" && nodeData.src) {
                  const imageName = String(nodeData.src).split("/").pop().split("?")[0];
                  if (imageName) {
                    return `🖼️ Hình (${imageName.slice(-14)})`;
                  } else {
                    return "🖼️ Hình ảnh";
                  }
                }
                if (nodeData.type === "audio" || nodeData.srcAudio || nodeData.audio) {
                  return "🔊 Âm thanh";
                }
                let combinedText = nodeData.text || nodeData.equation || nodeData.value || "";
                if (Array.isArray(nodeData.children)) {
                  nodeData.children.forEach(childNodeData => {
                    combinedText += extractNodeText(childNodeData);
                  });
                }
                return combinedText;
              };
              matchingPairsData = [];
              listInitNode.children.forEach((pairNodeItem, pairNodeIdx) => {
                const pairChildren = Array.isArray(pairNodeItem?.children) ? pairNodeItem.children : [];
                const leftChildNode = pairChildren.find(leftChildCandidate => leftChildCandidate.position === "left") || pairChildren[0];
                const rightChildNode = pairChildren.find(rightChildCandidate => rightChildCandidate.position === "right") || pairChildren[1];
                const pairIdValue = leftChildNode?.pairID ?? pairChildren[0]?.pairID ?? pairNodeItem?.pairID ?? String(pairNodeIdx);
                matchingPairsData.push({
                  left: extractNodeText(leftChildNode).trim() || `Mục ${pairNodeIdx + 1}`,
                  right: extractNodeText(rightChildNode).trim(),
                  pair_id: String(pairIdValue)
                });
              });
            }
          } catch (pairParseErr) {}
        }
        if (matchingPairsData && matchingPairsData.length > 0) {
          twoListNodeEls.forEach((twoListOptionEl, twoListOptionIdx) => {
            if (twoListOptionEl.querySelector(".olm-matching-badge")) {
              return;
            }
            const indAttrStr = twoListOptionEl.getAttribute("ind");
            const pairIndex = indAttrStr !== null && !isNaN(parseInt(indAttrStr, 10)) ? parseInt(indAttrStr, 10) : twoListOptionIdx;
            const currentPairData = matchingPairsData[pairIndex] || matchingPairsData[twoListOptionIdx];
            if (!currentPairData) {
              return;
            }
            const pairDragEl = dragSelectEls.find(dragElCandidate => String(dragElCandidate.getAttribute("data-id")) === String(currentPairData.pair_id));
            const pairRightText = currentPairData.right || describeNodeContent(pairDragEl, `Thẻ [${pairIndex + 1}]`);
            if (pairRightText) {
              const optionMatchBadge = document.createElement("span");
              optionMatchBadge.className = "olm-green-dot olm-matching-badge";
              optionMatchBadge.style.cssText = "\n                display: inline-flex !important;\n                align-items: center !important;\n                justify-content: center !important;\n                background: rgba(16, 185, 129, 0.2) !important;\n                border: 1px solid #10b981 !important;\n                color: #10b981 !important;\n                font-weight: 700 !important;\n                font-size: 11px !important;\n                line-height: 1.2 !important;\n                padding: 2px 6px !important;\n                border-radius: 4px !important;\n                margin: 2px !important;\n                pointer-events: none !important;\n                z-index: 9999 !important;\n              ";
              optionMatchBadge.textContent = `[${pairIndex + 1}] ➔ ${pairRightText}`;
              twoListOptionEl.appendChild(optionMatchBadge);
            }
            if (pairDragEl && !pairDragEl.querySelector(".olm-matching-badge")) {
              const dragMatchBadge = document.createElement("span");
              dragMatchBadge.className = "olm-green-dot olm-matching-badge";
              dragMatchBadge.style.cssText = "\n                display: inline-flex !important;\n                align-items: center !important;\n                justify-content: center !important;\n                background: #10b981 !important;\n                color: #ffffff !important;\n                font-weight: 800 !important;\n                font-size: 11px !important;\n                line-height: 1 !important;\n                padding: 2px 5px !important;\n                border-radius: 4px !important;\n                margin-right: 5px !important;\n                pointer-events: none !important;\n                z-index: 9999 !important;\n              ";
              dragMatchBadge.textContent = `[${pairIndex + 1}]`;
              pairDragEl.insertBefore(dragMatchBadge, pairDragEl.firstChild);
            }
          });
        }
      });
      return;
    }
    if (questionCategory === "ADVANCE_QUIZ") {
      const advanceQuizEls = rootEl2 && (rootEl2.tagName || "").toLowerCase().startsWith("type-advance") ? [rootEl2] : queryAllDeep("type-advance, type-advance-mobile", rootEl2);
      advanceQuizEls.forEach(advanceEl => {
        try {
          const advanceRenderRoot = advanceEl.renderRoot || advanceEl.shadowRoot || advanceEl;
          const advanceType = advanceEl.typeAdvance || "virtual";
          if (advanceType === "virtual" || advanceRenderRoot.querySelector(".advance2, .select5")) {
            let virtualCorrectIds = [];
            if (typeof advanceEl.getVirtualCorrectIds === "function") {
              try {
                virtualCorrectIds = advanceEl.getVirtualCorrectIds() || [];
              } catch (virtualIdsErr) {}
            }
            if (!virtualCorrectIds.length && Array.isArray(advanceEl.json_question_init)) {
              const initQuestionNode = advanceEl.json_question_init[0];
              if (initQuestionNode && Array.isArray(initQuestionNode.children)) {
                virtualCorrectIds = initQuestionNode.children.map((initChildNode, initChildIdx) => initChildIdx);
              }
            }
            const selectBtnEls = Array.from(advanceRenderRoot.querySelectorAll(".select5 .btn5[data-id], .btn5[data-id]"));
            const matchedPrompts = [];
            virtualCorrectIds.forEach((correctIdItem, correctIdIdx) => {
              const matchedBtnEl = selectBtnEls.find(btnCandidate => String(btnCandidate.getAttribute("data-id")) === String(correctIdItem));
              if (matchedBtnEl) {
                const promptText = extractRawMathText(matchedBtnEl);
                if (promptText) {
                  matchedPrompts.push(promptText);
                }
                if (!matchedBtnEl.querySelector(".olm-advance-badge")) {
                  const advanceNumBadge = document.createElement("span");
                  advanceNumBadge.className = "olm-green-dot olm-advance-badge";
                  advanceNumBadge.style.cssText = "\n                    display: inline-flex !important;\n                    align-items: center !important;\n                    justify-content: center !important;\n                    background: #10b981 !important;\n                    color: #ffffff !important;\n                    font-weight: 800 !important;\n                    font-size: 10px !important;\n                    line-height: 1 !important;\n                    padding: 2px 5px !important;\n                    border-radius: 4px !important;\n                    margin-right: 4px !important;\n                    pointer-events: none !important;\n                  ";
                  advanceNumBadge.textContent = `${correctIdIdx + 1}`;
                  matchedBtnEl.insertBefore(advanceNumBadge, matchedBtnEl.firstChild);
                }
              }
            });
            const advanceSummaryText = matchedPrompts.join(" ").replace(/\s+([.,!?;:])/g, "$1").trim() || answerData2 && answerData2.fill_answers && answerData2.fill_answers[0] || answerData2 && answerData2.correct_texts && answerData2.correct_texts.join(" ") || "";
            if (advanceSummaryText && !advanceRenderRoot.querySelector(".olm-advance-summary-box")) {
              const advanceSummaryBox = document.createElement("div");
              advanceSummaryBox.className = "olm-advance-summary-box";
              advanceSummaryBox.style.cssText = "\n                margin: 8px 0 12px 0 !important;\n                padding: 10px 14px !important;\n                background: #ecfdf5 !important;\n                border: 1.5px solid #10b981 !important;\n                border-radius: 10px !important;\n                color: #065f46 !important;\n                font-size: 13px !important;\n                line-height: 1.45 !important;\n                font-family: system-ui, -apple-system, sans-serif !important;\n                box-shadow: 0 2px 8px rgba(16, 185, 129, 0.18) !important;\n                display: flex !important;\n                align-items: center !important;\n                justify-content: space-between !important;\n                gap: 10px !important;\n                flex-wrap: wrap !important;\n              ";
              advanceSummaryBox.innerHTML = `
                <div><b style="color:#047857;">💡 Câu đúng:</b> <span style="font-weight:700;color:#064e3b;">${escapeHtmlText(advanceSummaryText)}</span></div>
                <button type="button" class="olm-btn-quick-advance" style="background:#10b981;color:#fff;border:none;border-radius:6px;padding:4px 10px;font-size:11px;font-weight:800;cursor:pointer;">⚡ Tự ghép câu</button>
              `;
              const quickAdvanceBtn = advanceSummaryBox.querySelector(".olm-btn-quick-advance");
              if (quickAdvanceBtn) {
                quickAdvanceBtn.onclick = quickBtnEvt => {
                  quickBtnEvt.preventDefault();
                  quickBtnEvt.stopPropagation();
                  solveQuestionElement(advanceEl, answerData2 || {}, {
                    autoClick: true
                  });
                };
              }
              const advanceAnchorEl = advanceRenderRoot.querySelector(".advance2") || advanceRenderRoot.firstChild;
              if (advanceAnchorEl && advanceAnchorEl.parentNode) {
                advanceAnchorEl.parentNode.insertBefore(advanceSummaryBox, advanceAnchorEl);
              } else {
                advanceRenderRoot.appendChild(advanceSummaryBox);
              }
            }
          } else if (advanceType === "choose") {
            advanceRenderRoot.querySelectorAll(".btn-select[data-Result=\"1\"]").forEach(chosenBtnEl => markQuestionIndicator(chosenBtnEl));
          } else if (advanceType === "flipCouple" || advanceType === "chooseCouple") {
            const pairBtnEls = Array.from(advanceRenderRoot.querySelectorAll(".btn-select[data-pair]"));
            const pairNumberMap = {};
            let nextPairNum = 1;
            pairBtnEls.forEach(pairBtnEl => {
              const pairKey = pairBtnEl.getAttribute("data-pair");
              if (!pairKey) {
                return;
              }
              if (!pairNumberMap[pairKey]) {
                pairNumberMap[pairKey] = nextPairNum++;
              }
              if (!pairBtnEl.querySelector(".olm-advance-badge")) {
                const pairNumBadge = document.createElement("span");
                pairNumBadge.className = "olm-green-dot olm-advance-badge";
                pairNumBadge.style.cssText = "background:#10b981;color:#fff;font-weight:800;font-size:10px;padding:2px 5px;border-radius:4px;margin-right:4px;";
                pairNumBadge.textContent = `Cặp #${pairNumberMap[pairKey]}`;
                pairBtnEl.insertBefore(pairNumBadge, pairBtnEl.firstChild);
              }
            });
          } else if (advanceType === "circle") {
            const circleAnswerId = typeof advanceEl.getCircleCorrectAnswerId === "function" ? advanceEl.getCircleCorrectAnswerId() : null;
            if (circleAnswerId !== null && circleAnswerId !== undefined) {
              const circleOptionEl = advanceRenderRoot.querySelector(`.circle-select-bar .select-item[data-id="${circleAnswerId}"]`);
              if (circleOptionEl) {
                markQuestionIndicator(circleOptionEl);
              }
            }
          }
        } catch (advanceErr) {}
      });
      return;
    }
    if (questionCategory === "GROUP_LIST") {
      const groupListEls = rootEl2 && (rootEl2.tagName || "").toLowerCase().startsWith("type-group-list") ? [rootEl2] : queryAllDeep("type-group-list, type-group-list-mobile, type-group-list-game, type-group-list-mobile-game", rootEl2);
      let hasGroupSummary = false;
      const extractGroupText = groupNode => {
        if (!groupNode) {
          return "";
        }
        if (typeof groupNode === "string") {
          return groupNode;
        }
        let textAccumulator = "";
        if (typeof groupNode.text === "string") {
          textAccumulator += groupNode.text;
        } else if (typeof groupNode.equation === "string") {
          textAccumulator += groupNode.equation;
        } else if (typeof groupNode.value === "string") {
          textAccumulator += groupNode.value;
        }
        if (Array.isArray(groupNode.children)) {
          groupNode.children.forEach(groupChildNode => {
            textAccumulator += extractGroupText(groupChildNode);
          });
        }
        return textAccumulator;
      };
      groupListEls.forEach(groupListEl => {
        try {
          const groupRenderRoot = groupListEl.renderRoot || groupListEl.shadowRoot || groupListEl;
          const groupSummaries = [];
          const itemGroupMap = {};
          let groupInitNode = groupListEl.json_question_init && groupListEl.json_question_init[0] || null;
          if (!groupInitNode) {
            try {
              const groupJsonRaw = groupListEl.jsonQuestion_json || groupListEl.jsonQuestion && (groupListEl.jsonQuestion.json_content || groupListEl.jsonQuestion.json);
              const groupJsonObj = typeof groupJsonRaw === "string" ? JSON.parse(groupJsonRaw) : groupJsonRaw;
              const groupJsonRoot = groupJsonObj?.root || groupJsonObj;
              groupInitNode = (groupJsonRoot?.children || []).find(groupJsonChild => groupJsonChild && groupJsonChild.type === "olm-list");
            } catch (groupJsonErr) {}
          }
          if (groupInitNode && Array.isArray(groupInitNode.children)) {
            let itemCounter = 0;
            groupInitNode.children.forEach((groupChild, groupIdx) => {
              const groupChildEls = Array.isArray(groupChild?.children) ? groupChild.children : [];
              let groupLabelText = "";
              const groupItemTexts = [];
              groupChildEls.forEach((groupItemNode, groupItemIdx) => {
                const itemLabelText = extractGroupText(groupItemNode).replace(/\s+/g, " ").trim();
                const isPositionColumn = groupItemNode?.type === "position-column" || groupItemIdx > 0;
                if (!isPositionColumn && !groupLabelText) {
                  groupLabelText = itemLabelText || `Nhóm ${groupIdx + 1}`;
                } else {
                  if (!groupLabelText) {
                    groupLabelText = `Nhóm ${groupIdx + 1}`;
                  }
                  itemGroupMap[String(itemCounter)] = {
                    groupIndex: groupIdx,
                    groupTitle: groupLabelText,
                    itemText: itemLabelText
                  };
                  if (itemLabelText) {
                    groupItemTexts.push(itemLabelText);
                  }
                  itemCounter++;
                }
              });
              if (groupLabelText && groupItemTexts.length > 0) {
                groupSummaries.push({
                  group: groupLabelText,
                  items: groupItemTexts,
                  groupIndex: groupIdx
                });
              }
            });
          }
          if (groupSummaries.length === 0 && answerData2 && Array.isArray(answerData2.group_answers) && answerData2.group_answers.length > 0) {
            answerData2.group_answers.forEach((groupAnswerEntry, groupAnswerIdx) => {
              const groupAnswerTitle = groupAnswerEntry && (groupAnswerEntry.group_title || groupAnswerEntry.group || groupAnswerEntry.clean_group_title || groupAnswerEntry.name) || "";
              const groupAnswerItems = groupAnswerEntry && Array.isArray(groupAnswerEntry.items) ? groupAnswerEntry.items : [];
              const groupItemStrings = groupAnswerItems.map(rawGroupItem => typeof rawGroupItem === "string" ? rawGroupItem : rawGroupItem && (rawGroupItem.text || rawGroupItem.clean_text) || "").filter(Boolean);
              if (groupAnswerTitle && groupItemStrings.length > 0) {
                groupSummaries.push({
                  group: groupAnswerTitle,
                  items: groupItemStrings,
                  groupIndex: groupAnswerIdx
                });
              }
              groupAnswerItems.forEach(groupItemObj => {
                if (groupItemObj && typeof groupItemObj === "object" && groupItemObj.index !== undefined && groupAnswerTitle) {
                  itemGroupMap[String(groupItemObj.index)] = {
                    groupIndex: groupAnswerIdx,
                    groupTitle: groupAnswerTitle,
                    itemText: groupItemObj.text || groupItemObj.clean_text || ""
                  };
                }
              });
            });
          }
          const dragItemEls = Array.from(groupRenderRoot.querySelectorAll(".drag-item[data-id], .drag-item"));
          dragItemEls.forEach(dragItemEl => {
            if (dragItemEl.querySelector(".olm-group-badge")) {
              return;
            }
            const dragItemId = dragItemEl.getAttribute("data-id");
            let assignedGroupTitle = "";
            if (dragItemId !== null && itemGroupMap[String(dragItemId)]) {
              assignedGroupTitle = itemGroupMap[String(dragItemId)].groupTitle;
            } else {
              const normalizedDragText = normalizeAnswerText(extractRawMathText(dragItemEl));
              for (const groupSummary of groupSummaries) {
                if (groupSummary.items.some(summaryItemText => {
                    const normalizedSummaryText = normalizeAnswerText(summaryItemText);
                    return normalizedSummaryText && normalizedDragText && (normalizedSummaryText === normalizedDragText || normalizedSummaryText.includes(normalizedDragText) || normalizedDragText.includes(normalizedSummaryText));
                  })) {
                  assignedGroupTitle = groupSummary.group;
                  break;
                }
              }
            }
            if (assignedGroupTitle) {
              const groupBadgeEl = document.createElement("span");
              groupBadgeEl.className = "olm-green-dot olm-group-badge";
              groupBadgeEl.style.cssText = "\n                display: inline-flex !important;\n                align-items: center !important;\n                background: #10b981 !important;\n                color: #ffffff !important;\n                font-weight: 800 !important;\n                font-size: 11px !important;\n                line-height: 1.2 !important;\n                padding: 2px 7px !important;\n                border-radius: 4px !important;\n                margin-left: 6px !important;\n                pointer-events: none !important;\n                box-shadow: 0 1px 4px rgba(16, 185, 129, 0.4) !important;\n                z-index: 9999 !important;\n              ";
              groupBadgeEl.textContent = `➔ ${assignedGroupTitle}`;
              dragItemEl.appendChild(groupBadgeEl);
              dragItemEl.style.border = "2px solid #10b981";
            }
          });
          if (groupSummaries.length > 0 && !groupRenderRoot.querySelector(".olm-group-summary-box")) {
            const groupSummaryBox = document.createElement("div");
            groupSummaryBox.className = "olm-green-dot olm-group-summary-box";
            groupSummaryBox.style.cssText = "\n              background: rgba(16, 185, 129, 0.1) !important;\n              border: 1.5px solid #10b981 !important;\n              border-radius: 8px !important;\n              padding: 10px 14px !important;\n              margin: 8px 0 12px 0 !important;\n              color: #065f46 !important;\n              font-size: 13px !important;\n              line-height: 1.5 !important;\n              box-shadow: 0 2px 8px rgba(16, 185, 129, 0.15) !important;\n            ";
            const summaryHeaderEl = document.createElement("div");
            summaryHeaderEl.style.cssText = "display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;gap:8px;flex-wrap:wrap;";
            const summaryTitleEl = document.createElement("strong");
            summaryTitleEl.style.cssText = "color:#047857;font-size:13px;font-weight:800;";
            summaryTitleEl.textContent = "🟢 ĐÁP ÁN PHÂN LOẠI NHÓM ĐẦY ĐỦ:";
            summaryHeaderEl.appendChild(summaryTitleEl);
            const autoGroupBtn = document.createElement("button");
            autoGroupBtn.type = "button";
            autoGroupBtn.textContent = "⚡ Tự ghép nhóm";
            autoGroupBtn.style.cssText = "\n              background: #10b981 !important;\n              color: #ffffff !important;\n              border: none !important;\n              border-radius: 5px !important;\n              padding: 3px 10px !important;\n              font-size: 12px !important;\n              font-weight: 700 !important;\n              cursor: pointer !important;\n              box-shadow: 0 1px 4px rgba(0,0,0,0.15) !important;\n            ";
            autoGroupBtn.addEventListener("click", groupBtnEvt => {
              groupBtnEvt.preventDefault();
              groupBtnEvt.stopPropagation();
              solveQuestionElement(rootEl2, answerData2 || {
                type: "GROUP_LIST",
                q_type: 10,
                group_answers: groupSummaries
              });
            });
            summaryHeaderEl.appendChild(autoGroupBtn);
            groupSummaryBox.appendChild(summaryHeaderEl);
            groupSummaries.forEach(groupSummaryItem => {
              const groupRowEl = document.createElement("div");
              groupRowEl.style.cssText = "margin-top:4px;padding:4px 8px;background:rgba(255,255,255,0.85);border-radius:5px;border-left:3px solid #10b981;";
              const groupNameEl = document.createElement("strong");
              groupNameEl.style.cssText = "color:#059669;margin-right:6px;";
              groupNameEl.textContent = `• ${groupSummaryItem.group}:`;
              const groupItemsEl = document.createElement("span");
              groupItemsEl.style.cssText = "color:#1e293b;font-weight:600;";
              groupItemsEl.textContent = groupSummaryItem.items.join("  |  ");
              groupRowEl.appendChild(groupNameEl);
              groupRowEl.appendChild(groupItemsEl);
              groupSummaryBox.appendChild(groupRowEl);
            });
            const summaryAnchorEl = groupRenderRoot.querySelector(".group-list-container, .question-content") || groupRenderRoot.firstElementChild || groupRenderRoot;
            if (summaryAnchorEl && summaryAnchorEl.parentNode) {
              summaryAnchorEl.parentNode.insertBefore(groupSummaryBox, summaryAnchorEl);
            } else {
              groupRenderRoot.insertBefore(groupSummaryBox, groupRenderRoot.firstChild);
            }
            hasGroupSummary = true;
          }
        } catch (groupListErr) {
          console.warn("[OLM Highlight] GROUP_LIST error:", groupListErr);
        }
      });
      if (!hasGroupSummary && answerData2 && Array.isArray(answerData2.group_answers) && answerData2.group_answers.length > 0 && !rootEl2.querySelector(".olm-group-summary-box")) {
        const fallbackSummaryBox = document.createElement("div");
        fallbackSummaryBox.className = "olm-green-dot olm-group-summary-box";
        fallbackSummaryBox.style.cssText = "background:rgba(16,185,129,0.1);border:1.5px solid #10b981;border-radius:8px;padding:10px 14px;margin:8px 0;color:#065f46;font-size:13px;";
        answerData2.group_answers.forEach(fallbackGroupEntry => {
          const fallbackGroupTitle = fallbackGroupEntry && (fallbackGroupEntry.group_title || fallbackGroupEntry.group || fallbackGroupEntry.clean_group_title || fallbackGroupEntry.name) || "";
          const fallbackGroupItems = (fallbackGroupEntry && Array.isArray(fallbackGroupEntry.items) ? fallbackGroupEntry.items : []).map(fallbackItemEntry => typeof fallbackItemEntry === "string" ? fallbackItemEntry : fallbackItemEntry && (fallbackItemEntry.text || fallbackItemEntry.clean_text) || "").filter(Boolean);
          if (!fallbackGroupTitle && fallbackGroupItems.length === 0) {
            return;
          }
          const fallbackGroupRow = document.createElement("div");
          fallbackGroupRow.style.cssText = "margin-top:4px;";
          fallbackGroupRow.innerHTML = `<strong style="color:#059669;">• ${fallbackGroupTitle}:</strong> <span style="color:#1e293b;font-weight:600;">${fallbackGroupItems.join(" | ")}</span>`;
          fallbackSummaryBox.appendChild(fallbackGroupRow);
        });
        rootEl2.insertBefore(fallbackSummaryBox, rootEl2.firstChild);
      }
      return;
    }
    if (questionCategory === "DROPDOWN") {
      const dropdownWidgetEls = queryAllDeep("type-select-text, type-select-text-mobile, type-select-advance, type-select-advance-mobile, type-find-wrong, type-find-wrong-mobile", rootEl2);
      dropdownWidgetEls.forEach(dropdownWidgetEl => {
        const dropdownRenderRoot = dropdownWidgetEl.renderRoot || dropdownWidgetEl.shadowRoot || dropdownWidgetEl;
        const parsedDropdownAnswers = [];
        try {
          const dropdownJsonRaw = dropdownWidgetEl.jsonQuestion_json || dropdownWidgetEl.jsonQuestion && (dropdownWidgetEl.jsonQuestion.json_content || dropdownWidgetEl.jsonQuestion.json);
          const dropdownJsonObj = typeof dropdownJsonRaw === "string" ? JSON.parse(dropdownJsonRaw) : dropdownJsonRaw;
          const collectDropdownAnswers = dropdownJsonNode => {
            if (!dropdownJsonNode || typeof dropdownJsonNode !== "object") {
              return;
            }
            if (dropdownJsonNode.type === "olm-input-text" && typeof dropdownJsonNode.value === "string") {
              const answerSlashParts = dropdownJsonNode.value.split("/").map(answerPart => answerPart.trim());
              parsedDropdownAnswers.push(answerSlashParts[0] ? answerSlashParts[0].replace(/^#+/, "").trim() : "");
            }
            if (Array.isArray(dropdownJsonNode.children)) {
              dropdownJsonNode.children.forEach(collectDropdownAnswers);
            }
          };
          collectDropdownAnswers(dropdownJsonObj?.root || dropdownJsonObj);
        } catch (dropdownParseErr) {}
        const selectOptionBtns = Array.from(dropdownRenderRoot.querySelectorAll("button.select-option"));
        selectOptionBtns.forEach((selectOptionBtn, selectOptionIdx) => {
          if (selectOptionBtn.querySelector(".olm-selecttext-badge") || selectOptionBtn.previousSibling && selectOptionBtn.previousSibling.classList && selectOptionBtn.previousSibling.classList.contains("olm-selecttext-badge")) {
            return;
          }
          const optionAnswerText = answerData2 && answerData2.fill_answers && answerData2.fill_answers[selectOptionIdx] || answerData2 && answerData2.correct_texts && answerData2.correct_texts[selectOptionIdx] || parsedDropdownAnswers[selectOptionIdx] || null;
          if (optionAnswerText) {
            const optionAnswerBadge = document.createElement("span");
            optionAnswerBadge.className = "olm-green-dot olm-selecttext-badge";
            optionAnswerBadge.style.cssText = "\n              display: inline-flex !important;\n              align-items: center !important;\n              background: rgba(16, 185, 129, 0.22) !important;\n              border: 1px solid #10b981 !important;\n              color: #10b981 !important;\n              font-size: 11px !important;\n              font-weight: 800 !important;\n              padding: 2px 7px !important;\n              border-radius: 5px !important;\n              margin-right: 4px !important;\n              margin-left: 2px !important;\n              vertical-align: middle !important;\n              pointer-events: none !important;\n              box-shadow: 0 0 6px rgba(16, 185, 129, 0.35) !important;\n              z-index: 9999 !important;\n            ";
            optionAnswerBadge.textContent = `🟢 ${optionAnswerText}`;
            selectOptionBtn.parentNode.insertBefore(optionAnswerBadge, selectOptionBtn);
          }
          const optionNameAttr = selectOptionBtn.getAttribute("name") || `select_${selectOptionIdx}`;
          const boxSelectOptionEl = dropdownRenderRoot.querySelector(`.box-select-option[name="${optionNameAttr}"]`);
          if (boxSelectOptionEl) {
            const selectOptionItems = boxSelectOptionEl.querySelectorAll(".select-option-item");
            selectOptionItems.forEach(selectOptionItem => {
              if (selectOptionItem.querySelector(".olm-green-dot")) {
                return;
              }
              const itemDataValue = selectOptionItem.getAttribute("data-value");
              const normalizedItemLabel = normalizeAnswerText(selectOptionItem.textContent);
              const normalizedAnswerLabel = optionAnswerText ? normalizeAnswerText(optionAnswerText) : "";
              if (itemDataValue === "0" || normalizedAnswerLabel && normalizedItemLabel === normalizedAnswerLabel) {
                selectOptionItem.insertBefore(createGreenDot(), selectOptionItem.firstChild);
                selectOptionItem.setAttribute("data-olm-marked", "true");
              }
            });
          }
        });
        const selectDropdownEls = Array.from(dropdownRenderRoot.querySelectorAll("select.select-option, select[data-id]"));
        selectDropdownEls.forEach((selectDropdownEl, selectDropdownIdx) => {
          if (selectDropdownEl.previousSibling && selectDropdownEl.previousSibling.classList && selectDropdownEl.previousSibling.classList.contains("olm-selecttext-badge")) {
            return;
          }
          const zeroValueOption = selectDropdownEl.querySelector("option[value=\"0\"]");
          const dropdownAnswerText = zeroValueOption && zeroValueOption.textContent.trim() || answerData2 && answerData2.fill_answers && answerData2.fill_answers[selectDropdownIdx] || answerData2 && answerData2.correct_texts && answerData2.correct_texts[selectDropdownIdx] || parsedDropdownAnswers[selectDropdownIdx] || null;
          if (dropdownAnswerText) {
            const dropdownAnswerBadge = document.createElement("span");
            dropdownAnswerBadge.className = "olm-green-dot olm-selecttext-badge";
            dropdownAnswerBadge.style.cssText = "\n              display: inline-flex !important;\n              align-items: center !important;\n              background: rgba(16, 185, 129, 0.22) !important;\n              border: 1px solid #10b981 !important;\n              color: #10b981 !important;\n              font-size: 11px !important;\n              font-weight: 800 !important;\n              padding: 2px 7px !important;\n              border-radius: 5px !important;\n              margin-right: 4px !important;\n              margin-left: 2px !important;\n              vertical-align: middle !important;\n              pointer-events: none !important;\n              z-index: 9999 !important;\n            ";
            dropdownAnswerBadge.textContent = `🟢 ${dropdownAnswerText}`;
            selectDropdownEl.parentNode.insertBefore(dropdownAnswerBadge, selectDropdownEl);
          }
        });
      });
      return;
    }
    if (questionCategory === "SELECT_TEXT") {
      const underLineWidgetEls = queryAllDeep("type-under-list, type-under-list-mobile, type-under-line, type-under-line-mobile", rootEl2);
      const selectCorrectTexts = answerData2 && Array.isArray(answerData2.correct_texts) ? answerData2.correct_texts : [];
      const selectCorrectIndices = answerData2 && Array.isArray(answerData2.correct_indices) ? answerData2.correct_indices : [];
      underLineWidgetEls.forEach(underLineWidgetEl => {
        const underLineRenderRoot = underLineWidgetEl.renderRoot || underLineWidgetEl.shadowRoot || underLineWidgetEl;
        const correctIndexSet = new Set(selectCorrectIndices.map(Number));
        try {
          const underLineJsonRaw = underLineWidgetEl.jsonQuestion_json || underLineWidgetEl.jsonQuestion && (underLineWidgetEl.jsonQuestion.json_content || underLineWidgetEl.jsonQuestion.json);
          const underLineJsonObj = typeof underLineJsonRaw === "string" ? JSON.parse(underLineJsonRaw) : underLineJsonRaw;
          const underLineJsonRoot = underLineJsonObj?.root || underLineJsonObj;
          const underLineListBlock = (underLineJsonRoot?.children || []).find(underLineJsonChild => underLineJsonChild && underLineJsonChild.type === "olm-list");
          if (underLineListBlock && Array.isArray(underLineListBlock.children)) {
            underLineListBlock.children.forEach((underLineItemNode, underLineItemIdx) => {
              if (underLineItemNode && (underLineItemNode.correct === 1 || underLineItemNode.correct === true || underLineItemNode.isCorrect === true)) {
                correctIndexSet.add(underLineItemIdx);
              }
            });
          } else {
            let underLineCounter = 0;
            const scanUnderLineNode = underLineNode => {
              if (!underLineNode || typeof underLineNode !== "object") {
                return;
              }
              if (underLineNode.type === "under-line") {
                if (underLineNode.correct === 1 || underLineNode.correct === true || underLineNode.isCorrect === true) {
                  correctIndexSet.add(underLineCounter);
                }
                underLineCounter++;
                return;
              }
              if (Array.isArray(underLineNode.children)) {
                underLineNode.children.forEach(scanUnderLineNode);
              }
            };
            scanUnderLineNode(underLineJsonRoot);
          }
        } catch (underLineParseErr) {}
        const underLineTargetEls = Array.from(underLineRenderRoot.querySelectorAll(".select-text[ind], .under-line, [ind-ans]"));
        underLineTargetEls.forEach((underLineTargetEl, underLineTargetIdx) => {
          const underLineIndAttr = underLineTargetEl.getAttribute("ind") ?? underLineTargetEl.getAttribute("ind-ans");
          const underLineIndex = underLineIndAttr !== null ? parseInt(underLineIndAttr, 10) : underLineTargetIdx;
          const underLineText = normalizeAnswerText(underLineTargetEl.textContent);
          const isCorrectUnderLine = correctIndexSet.has(underLineIndex) || underLineText && selectCorrectTexts.some(correctTextCandidate => normalizeAnswerText(correctTextCandidate) === underLineText);
          if (isCorrectUnderLine) {
            underLineTargetEl.style.borderBottom = "3px solid #10b981";
            underLineTargetEl.style.backgroundColor = "rgba(16, 185, 129, 0.18)";
            underLineTargetEl.style.borderRadius = "4px";
            if (!underLineTargetEl.querySelector(".olm-green-dot")) {
              underLineTargetEl.insertBefore(createGreenDot(), underLineTargetEl.firstChild);
            }
          }
        });
      });
      return;
    }
    if (questionCategory === "DRAG_DROP") {
      let dragAnswerList = answerData2 && Array.isArray(answerData2.drag_answers) && answerData2.drag_answers.length > 0 ? answerData2.drag_answers.slice() : answerData2 && Array.isArray(answerData2.correct_texts) ? answerData2.correct_texts.slice() : [];
      if (dragAnswerList.length === 0) {
        const dragWidgetEls = queryAllDeep("type-drag-text, type-drag-text-mobile, type-drag-more, type-drag-more-mobile, type-drag-more-game, type-drag-more-game-mobile, type-drag-more-mobile-game", rootEl2);
        dragWidgetEls.forEach(dragWidgetEl => {
          try {
            const dragJsonRaw = dragWidgetEl.jsonQuestion_json || dragWidgetEl.jsonQuestion && (dragWidgetEl.jsonQuestion.json_content || dragWidgetEl.jsonQuestion.json);
            const dragJsonObj = typeof dragJsonRaw === "string" ? JSON.parse(dragJsonRaw) : dragJsonRaw;
            const collectDragAnswers = dragJsonNode => {
              if (!dragJsonNode || typeof dragJsonNode !== "object") {
                return;
              }
              if ((dragJsonNode.type === "drag-text" || dragJsonNode.type === "drag-more-item" || dragJsonNode.type === "olm-input-text") && typeof dragJsonNode.value === "string") {
                const dragAnswerValue = dragJsonNode.value.split("/")[0].replace(/^#+/, "").trim();
                if (dragAnswerValue) {
                  dragAnswerList.push(dragAnswerValue);
                }
              }
              if (Array.isArray(dragJsonNode.children)) {
                dragJsonNode.children.forEach(collectDragAnswers);
              }
            };
            collectDragAnswers(dragJsonObj?.root || dragJsonObj);
          } catch (dragParseErr) {}
        });
      }
      const dragSlotEls = queryAllDeep(".dragtext, .dragmore, span.dragtext, span.dragmore, [ind].dragtext, [ind].dragmore, .dropzone", rootEl2);
      dragSlotEls.sort((dragSlotA, dragSlotB) => {
        const indAValue = parseInt(dragSlotA.getAttribute("ind"));
        const indBValue = parseInt(dragSlotB.getAttribute("ind"));
        if (!isNaN(indAValue) && !isNaN(indBValue)) {
          return indAValue - indBValue;
        }
        return 0;
      });
      dragSlotEls.forEach((dragSlotEl, dragSlotIdx) => {
        if (!dragSlotEl.getAttribute("data-olm-drag-marked")) {
          dragSlotEl.setAttribute("data-olm-drag-marked", "true");
          dragSlotEl.style.border = "2px dashed #10b981";
          dragSlotEl.style.borderRadius = "4px";
          dragSlotEl.style.padding = "2px 6px";
          dragSlotEl.style.backgroundColor = "rgba(16, 185, 129, 0.08)";
          dragSlotEl.style.display = "inline-block";
          dragSlotEl.style.minWidth = "40px";
          dragSlotEl.style.minHeight = "24px";
          dragSlotEl.style.verticalAlign = "middle";
        }
        const slotAnswerValue = dragAnswerList[dragSlotIdx] || "";
        if (slotAnswerValue) {
          dragSlotEl.setAttribute("title", `Đáp án ô [${dragSlotIdx + 1}]: ${slotAnswerValue}`);
          if (!dragSlotEl.querySelector(".olm-slot-num") && !dragSlotEl.textContent.trim()) {
            const slotNumEl = document.createElement("span");
            slotNumEl.className = "olm-slot-num";
            slotNumEl.style.cssText = "color:#10b981;font-size:11px;font-weight:700;opacity:0.75;pointer-events:none;";
            slotNumEl.textContent = `[${dragSlotIdx + 1}]: ${slotAnswerValue}`;
            dragSlotEl.appendChild(slotNumEl);
          }
        }
      });
      const dragSourceEls = queryAllDeep(".drag-select, .item-drag, .items-drag-box [ind], .list-drag-box [ind], .drag-box [ind]", rootEl2);
      const topDragSourceEls = dragSourceEls.filter(dragSourceEl => !dragSourceEls.some(otherDragSource => otherDragSource !== dragSourceEl && otherDragSource.contains(dragSourceEl)));
      topDragSourceEls.forEach(topDragSource => {
        if (topDragSource.querySelector(".olm-drag-badge")) {
          return;
        }
        const dragSourceText = normalizeAnswerText(topDragSource.textContent);
        if (!dragSourceText) {
          return;
        }
        const matchedAnswerNums = [];
        dragAnswerList.forEach((dragAnswerItem2, dragAnswerIdx) => {
          const normalizedDragAnswer = normalizeAnswerText(dragAnswerItem2);
          if (normalizedDragAnswer && (normalizedDragAnswer === dragSourceText || normalizedDragAnswer.includes(dragSourceText) || dragSourceText.includes(normalizedDragAnswer))) {
            matchedAnswerNums.push(dragAnswerIdx + 1);
          }
        });
        if (matchedAnswerNums.length > 0) {
          const dragBadgeEl = document.createElement("span");
          dragBadgeEl.className = "olm-green-dot olm-drag-badge";
          dragBadgeEl.style.cssText = "\n            display: inline-flex !important;\n            align-items: center !important;\n            justify-content: center !important;\n            background: #10b981 !important;\n            color: #ffffff !important;\n            font-weight: 800 !important;\n            font-size: 11px !important;\n            line-height: 1 !important;\n            padding: 2px 5px !important;\n            border-radius: 4px !important;\n            margin-right: 4px !important;\n            vertical-align: middle !important;\n            pointer-events: none !important;\n            box-shadow: 0 1px 3px rgba(0,0,0,0.2) !important;\n          ";
          dragBadgeEl.textContent = matchedAnswerNums.map(answerNum => `[${answerNum}]`).join(" ");
          topDragSource.insertBefore(dragBadgeEl, topDragSource.firstChild);
          topDragSource.style.border = "2px solid #10b981";
          topDragSource.style.boxShadow = "0 0 8px rgba(16, 185, 129, 0.35)";
        }
      });
      return;
    }
  }
  async function solveQuestionElement(questionRoot, answerPayload, solveOptions = {}) {
    if (!questionRoot || !answerPayload) {
      return false;
    }
    const typeSelectors = "type-quiz-x, type-quiz-x-mobile, type-quiz-x-game, type-quiz-x-game-mobile, type-fill-me, type-fill-me-mobile, type-select-text, type-select-text-mobile, type-select-advance, type-select-advance-mobile, type-find-wrong, type-find-wrong-mobile, type-true-fasle, type-true-fasle-mobile, type-advance, type-advance-mobile, type-drag-text, type-drag-text-mobile, type-drag-more, type-drag-more-mobile, type-drag-more-game, type-drag-more-game-mobile, type-drag-more-mobile-game, type-drag-category, type-drag-category-mobile, type-sort-list, type-sort-list-mobile, type-sort-list-game, type-two-list, type-two-list-mobile, type-link-list, type-link-list-game, type-link-list-mobile-game, type-merge-list, type-under-list, type-under-list-mobile, type-under-line, type-under-line-mobile, type-group-list, type-group-list-mobile, type-group-list-game, type-group-list-mobile-game";
    const matchedElements = queryAllDeep(typeSelectors, questionRoot);
    const isSingleMatch = matchedElements.length === 1 && (matchedElements[0] === questionRoot || matchedElements[0].contains(questionRoot));
    if (matchedElements.length > 1 && !isSingleMatch) {
      let anySolved = false;
      for (let matchIdx = 0; matchIdx < matchedElements.length; matchIdx++) {
        const matchEl = matchedElements[matchIdx];
        const questionId2 = String(matchEl.jsonQuestion?.id_script || matchEl.jsonQuestion?.id || matchEl.idQuestion || "").trim();
        let itemAnswer = questionId2 && answerMap.has(questionId2) ? answerMap.get(questionId2) : null;
        if (!itemAnswer && answerPayload) {
          const mixContainer = matchEl.closest && matchEl.closest("type-mix, type-mix-mobile, type-quiz-list, type-quiz-list-mobile");
          const orderIndex = mixContainer && Array.isArray(mixContainer.orderQuestion) && mixContainer.orderQuestion[matchIdx] !== undefined ? mixContainer.orderQuestion[matchIdx] : matchIdx;
          const slotAnswer2 = Array.isArray(answerPayload.slot_answers) && (answerPayload.slot_answers[orderIndex] || answerPayload.slot_answers[matchIdx]) || null;
          const subItem = Array.isArray(answerPayload.sub_items) && (answerPayload.sub_items[orderIndex] || answerPayload.sub_items[matchIdx]) || null;
          const baseAnswer = Object.assign({}, answerPayload, {
            type: undefined,
            q_type: matchEl.jsonQuestion && matchEl.jsonQuestion.q_type || 1,
            slot_answers: []
          });
          if (slotAnswer2) {
            const correctText2 = slotAnswer2.text || slotAnswer2.raw_text || "";
            const choiceIndex = slotAnswer2.choice_index !== undefined ? slotAnswer2.choice_index : Array.isArray(answerPayload.correct_indices) ? answerPayload.correct_indices[orderIndex] : undefined;
            itemAnswer = Object.assign({}, baseAnswer, slotAnswer2, {
              type: slotAnswer2.type || undefined,
              correct_texts: correctText2 ? [correctText2] : answerPayload.correct_texts && answerPayload.correct_texts[orderIndex] ? [answerPayload.correct_texts[orderIndex]] : [],
              correct_indices: choiceIndex !== undefined && choiceIndex >= 0 ? [choiceIndex] : [],
              fill_values: Array.isArray(slotAnswer2.fill_answers) ? slotAnswer2.fill_answers : correctText2 ? [correctText2] : [],
              fill_answers: Array.isArray(slotAnswer2.fill_answers) ? slotAnswer2.fill_answers : correctText2 ? [correctText2] : []
            });
          } else if (subItem) {
            itemAnswer = Object.assign({}, baseAnswer, subItem);
          } else {
            itemAnswer = baseAnswer;
          }
        }
        const didSolveItem = await solveQuestionElement(matchEl, itemAnswer || answerPayload, solveOptions);
        if (didSolveItem) {
          anySolved = true;
        }
      }
      const mixContainers = queryAllDeep("type-mix, type-mix-mobile, type-quiz-list, type-quiz-list-mobile", questionRoot);
      mixContainers.forEach(mixEl => {
        try {
          if (typeof mixEl.requestUpdate === "function") {
            mixEl.requestUpdate();
          }
          if (typeof mixEl.updateUserAnswer === "function") {
            mixEl.updateUserAnswer();
          }
        } catch (clickErr) {}
      });
      return anySolved;
    }
    const answerQid2 = String(answerPayload && answerPayload.qid || "");
    if (answerQid2.startsWith("pdf_fc_")) {
      const fcIdSuffix = answerQid2.replace("pdf_fc_", "");
      const fcAnswerIndex = Array.isArray(answerPayload.correct_indices) ? answerPayload.correct_indices[0] : 0;
      const fcHandles = queryAllDeep(".q-handle-fc");
      const fcContainer = fcHandles[parseInt(fcIdSuffix, 10) - 1] || document.querySelector(`[data-id="fc-${fcIdSuffix}"]`);
      if (fcContainer) {
        const fcOptionEl = fcContainer.querySelector(`[data-id="${fcAnswerIndex}"]`);
        if (fcOptionEl) {
          if (solveOptions.autoClick) {
            fcOptionEl.click();
            fcOptionEl.dispatchEvent(new MouseEvent("click", {
              bubbles: true,
              cancelable: true,
              view: window
            }));
          }
          return true;
        }
      }
    } else if (answerQid2.startsWith("pdf_tf_")) {
      const tfIdSuffix = answerQid2.replace("pdf_tf_", "");
      const tfLetters = ["A", "B", "C", "D"];
      const tfAnswerList = answerPayload.tf_answers || [];
      let didClickTf = false;
      tfLetters.forEach((tfLetter, tfIndex) => {
        const tfRowEl2 = document.getElementById(`tf-${tfIdSuffix}-${tfLetter}`) || document.querySelector(`[data-id="tf-${tfIdSuffix}-${tfLetter}"]`);
        if (tfRowEl2) {
          const isTfCorrect = tfAnswerList[tfIndex] ? tfAnswerList[tfIndex].is_correct : true;
          const tfValueStr = isTfCorrect ? "1" : "0";
          const tfTargetEl = tfRowEl2.querySelector(`[data-id="${tfValueStr}"]`);
          if (tfTargetEl && solveOptions.autoClick) {
            tfTargetEl.click();
            tfTargetEl.dispatchEvent(new MouseEvent("click", {
              bubbles: true,
              cancelable: true,
              view: window
            }));
            didClickTf = true;
          }
        }
      });
      if (didClickTf) {
        return true;
      }
    } else if (answerQid2.startsWith("pdf_dg_") || answerQid2.startsWith("pdf_nrq_")) {
      const isNrq = answerQid2.startsWith("pdf_nrq_");
      const textQuestionId = answerQid2.replace("pdf_dg_", "").replace("pdf_nrq_", "");
      const fillAnswerText = String(answerPayload.fill_value || answerPayload.fill_answers && answerPayload.fill_answers[0] || answerPayload.correct_answer || answerPayload.correct_texts && answerPayload.correct_texts[0] || "").trim();
      const fillContainerEl = document.getElementById(isNrq ? `nrq-${textQuestionId}` : `dg-${textQuestionId}`) || document.querySelector(`[data-id="${isNrq ? "nrq" : "dg"}-${textQuestionId}"]`) || document.querySelector(`.q-handle-${isNrq ? "nrq" : "dg"}[data-id="${isNrq ? "nrq" : "dg"}-${textQuestionId}"]`) || queryAllDeep(`.q-handle-${isNrq ? "nrq" : "dg"}`)[parseInt(textQuestionId, 10) - 1];
      const dgFillInputEl = document.getElementById(`textarea-dg-${textQuestionId}`) || document.querySelector(`[data-id="dg-${textQuestionId}"] textarea, [data-id="dg-${textQuestionId}"] input, #dg-${textQuestionId} textarea, #dg-${textQuestionId} input`) || fillContainerEl && fillContainerEl.querySelector("textarea, input");
      if (dgFillInputEl && fillAnswerText) {
        setNativeInputValue(dgFillInputEl, fillAnswerText);
        dgFillInputEl.value = fillAnswerText;
        dgFillInputEl.dispatchEvent(new Event("input", {
          bubbles: true,
          composed: true
        }));
        dgFillInputEl.dispatchEvent(new Event("change", {
          bubbles: true,
          composed: true
        }));
        dgFillInputEl.dispatchEvent(new Event("blur", {
          bubbles: true,
          composed: true
        }));
        return true;
      }
    }
    const questionKind = detectQuestionType(questionRoot, answerPayload);
    let didSolve = false;
    if (questionKind === "SINGLE_CHOICE") {
      const singleQuizEls = queryAllDeep("type-quiz-x, type-quiz-x-mobile, type-quiz-x-game, type-quiz-x-game-mobile", questionRoot);
      for (const singleQuizEl of singleQuizEls) {
        try {
          const singleRenderRoot = singleQuizEl.renderRoot || singleQuizEl.shadowRoot || singleQuizEl;
          const singleOptionEls = Array.from(singleRenderRoot.querySelectorAll(".qselect, [ind]"));
          if (singleOptionEls.length === 0) {
            continue;
          }
          let correctOrderIdx = -1;
          try {
            const quizJsonData = singleQuizEl.jsonQuestion_json || singleQuizEl.jsonQuestion && (singleQuizEl.jsonQuestion.json_content || singleQuizEl.jsonQuestion.json);
            const parsedQuizJson = typeof quizJsonData === "string" ? JSON.parse(quizJsonData) : quizJsonData;
            const parsedRoot = parsedQuizJson?.root || parsedQuizJson;
            const olmListNode = (parsedRoot?.children || []).find(jsonChild => jsonChild.type === "olm-list");
            const listChildren = olmListNode?.children || [];
            const answerOrder = singleQuizEl.answerDataParams && singleQuizEl.answerDataParams.order || null;
            for (let childLoopIdx = 0; childLoopIdx < listChildren.length; childLoopIdx++) {
              const listChildNode = listChildren[childLoopIdx];
              if (listChildNode && (listChildNode.correct === true || listChildNode.isCorrect === true || listChildNode.result === 1)) {
                correctOrderIdx = answerOrder && answerOrder[childLoopIdx] !== undefined ? answerOrder[childLoopIdx] : childLoopIdx;
                break;
              }
            }
          } catch (parseJsonErr) {}
          let chosenOptionEl = null;
          if (correctOrderIdx !== -1) {
            chosenOptionEl = singleOptionEls.find(optionCandidate => {
              const indAttr2 = optionCandidate.getAttribute("ind");
              return indAttr2 !== null && parseInt(indAttr2, 10) === correctOrderIdx;
            }) || singleOptionEls[correctOrderIdx];
          }
          if (!chosenOptionEl) {
            const correctLabel2 = answerPayload.correct_label || null;
            const singleCorrectTexts = answerPayload.correct_texts || (answerPayload.correct_answer ? [answerPayload.correct_answer] : []);
            const singleOptionInfos = singleOptionEls.map((optionElItem2, optionMapIdx) => buildAnswerEntry(optionElItem2, optionMapIdx));
            if (singleCorrectTexts.length > 0) {
              const textMatchedOption = matchAnswerItem(singleOptionInfos, singleCorrectTexts);
              if (textMatchedOption) {
                chosenOptionEl = textMatchedOption.el;
              }
            }
            if (!chosenOptionEl && Array.isArray(answerPayload.correct_indices) && answerPayload.correct_indices.length > 0) {
              const firstCorrectIndex2 = answerPayload.correct_indices[0];
              chosenOptionEl = singleOptionEls.find(indexOptionCandidate => {
                const optionIndAttr = indexOptionCandidate.getAttribute("ind") || indexOptionCandidate.getAttribute("data-ind");
                return optionIndAttr !== null && parseInt(optionIndAttr, 10) === firstCorrectIndex2;
              });
            }
            if (!chosenOptionEl && correctLabel2) {
              const labelMatchedOption = singleOptionInfos.find(labelOptionInfo => labelOptionInfo.label && labelOptionInfo.label === correctLabel2.toUpperCase());
              if (labelMatchedOption) {
                chosenOptionEl = labelMatchedOption.el;
              }
            }
            if (!chosenOptionEl && Array.isArray(answerPayload.correct_indices) && answerPayload.correct_indices.length > 0) {
              const fallbackCorrectIdx = answerPayload.correct_indices[0];
              if (fallbackCorrectIdx >= 0 && fallbackCorrectIdx < singleOptionEls.length) {
                chosenOptionEl = singleOptionEls[fallbackCorrectIdx];
              }
            }
          }
          if (chosenOptionEl) {
            chosenOptionEl.scrollIntoView({
              behavior: "smooth",
              block: "center"
            });
            const optionRadioEl = chosenOptionEl.querySelector(".qiradio, input[type=\"radio\"]");
            if (optionRadioEl) {
              optionRadioEl.click();
            } else {
              chosenOptionEl.click();
            }
            chosenOptionEl.style.boxShadow = "0 0 10px rgba(16,185,129,0.7)";
            setTimeout(() => {
              chosenOptionEl.style.boxShadow = "";
            }, 1000);
            if (typeof singleQuizEl.requestUpdate === "function") {
              singleQuizEl.requestUpdate();
            }
            if (typeof singleQuizEl.updateUserAnswer === "function") {
              singleQuizEl.updateUserAnswer();
            }
            didSolve = true;
          }
        } catch (singleChoiceErr) {
          console.warn("[OLM AutoSolve] Lỗi single choice Lit:", singleChoiceErr);
        }
      }
      queryAllDeep("type-quiz-list, type-quiz-list-mobile", questionRoot).forEach(quizListEl2 => {
        try {
          if (typeof quizListEl2.requestUpdate === "function") {
            quizListEl2.requestUpdate();
          }
          if (typeof quizListEl2.updateUserAnswer === "function") {
            quizListEl2.updateUserAnswer();
          }
        } catch (updateListErr) {}
      });
      if (!didSolve) {
        const candidateOptionEls = queryAllDeep(".qselect, .quiz-list li, .choice-item, .option-item, .ans-item, .answer-choice, label.btn-opt, label.custom-control-label, [role=\"radio\"]", questionRoot);
        const filteredOptionEls = candidateOptionEls.filter(filterOptionEl => {
          if (filterOptionEl.closest(".sortable-list, .sort-list, type-sort-list, type-true-fasle, type-true-fasle-mobile, .true-false")) {
            return false;
          }
          return !candidateOptionEls.some(otherOptionEl => otherOptionEl !== filterOptionEl && otherOptionEl.contains(filterOptionEl));
        });
        const fallbackOptionInfos = filteredOptionEls.map((fallbackOptionEl, fallbackOptionIdx) => buildAnswerEntry(fallbackOptionEl, fallbackOptionIdx));
        let fallbackChosenEl = null;
        const fallbackLabel2 = answerPayload.correct_label || null;
        const fallbackTexts2 = answerPayload.correct_texts || (answerPayload.correct_answer ? [answerPayload.correct_answer] : []);
        if (Array.isArray(answerPayload.correct_indices) && answerPayload.correct_indices.length > 0) {
          const fallbackFirstIdx = answerPayload.correct_indices[0];
          const dataIndMatchedInfo = fallbackOptionInfos.find(dataIndOptionInfo => dataIndOptionInfo.dataInd !== null && dataIndOptionInfo.dataInd === fallbackFirstIdx);
          if (dataIndMatchedInfo) {
            fallbackChosenEl = dataIndMatchedInfo.el;
          }
        }
        if (!fallbackChosenEl && fallbackTexts2.length > 0) {
          const textFallbackMatched = matchAnswerItem(fallbackOptionInfos, fallbackTexts2);
          if (textFallbackMatched) {
            fallbackChosenEl = textFallbackMatched.el;
          }
        }
        if (!fallbackChosenEl && Array.isArray(answerPayload.correct_indices) && answerPayload.correct_indices.length > 0) {
          const indexAttrValue = answerPayload.correct_indices[0];
          const attrMatchedEl2 = filteredOptionEls.find(attrOptionEl => {
            const optionAttrVal = attrOptionEl.getAttribute("data-ind") || attrOptionEl.getAttribute("ind");
            return optionAttrVal !== null && parseInt(optionAttrVal, 10) === indexAttrValue;
          });
          if (attrMatchedEl2) {
            fallbackChosenEl = attrMatchedEl2;
          }
        }
        if (!fallbackChosenEl && fallbackLabel2) {
          const labelMatchedInfo = fallbackOptionInfos.find(labelFilterInfo => labelFilterInfo.label && labelFilterInfo.label === fallbackLabel2.toUpperCase());
          if (labelMatchedInfo) {
            fallbackChosenEl = labelMatchedInfo.el;
          }
        }
        if (!fallbackChosenEl && Array.isArray(answerPayload.correct_indices) && answerPayload.correct_indices.length > 0) {
          const positionalCorrectIdx = answerPayload.correct_indices[0];
          if (positionalCorrectIdx >= 0 && positionalCorrectIdx < filteredOptionEls.length) {
            fallbackChosenEl = filteredOptionEls[positionalCorrectIdx];
          }
        }
        if (fallbackChosenEl) {
          fallbackChosenEl.scrollIntoView({
            behavior: "smooth",
            block: "center"
          });
          filteredOptionEls.forEach(checkedOptionEl => {
            if (checkedOptionEl !== fallbackChosenEl && checkedOptionEl.classList && checkedOptionEl.classList.contains("qchecked")) {
              checkedOptionEl.click();
            }
          });
          if (!fallbackChosenEl.classList || !fallbackChosenEl.classList.contains("qchecked")) {
            const fallbackRadioEl = fallbackChosenEl.querySelector("input[type=\"radio\"]");
            if (fallbackRadioEl) {
              fallbackRadioEl.click();
            } else {
              fallbackChosenEl.click();
            }
          }
          if (fallbackChosenEl.classList && fallbackChosenEl.classList.contains("qselect") && !fallbackChosenEl.classList.contains("qchecked")) {
            fallbackChosenEl.classList.add("qchecked");
          }
          didSolve = true;
        }
      }
      return didSolve;
    }
    if (questionKind === "COMPOSITE_QUIZ") {
      const compositeListEls = queryAllDeep("ol.quiz-list, ul.quiz-list, .quiz-list", questionRoot);
      const slotAnswerList = answerPayload.slot_answers || [];
      const compositeCorrectTexts = answerPayload.correct_texts || [];
      const compositeCorrectIndices = answerPayload.correct_indices || [];
      if (compositeListEls.length > 0) {
        let didSolveComposite = false;
        for (let compositeListIdx = 0; compositeListIdx < compositeListEls.length; compositeListIdx++) {
          const compositeListEl = compositeListEls[compositeListIdx];
          const compositeOptionEls2 = queryAllDeep("li, .qselect, .choice-item", compositeListEl);
          const compositeOptionInfos = compositeOptionEls2.map((compositeOptionEl, compositeOptionIdx) => buildAnswerEntry(compositeOptionEl, compositeOptionIdx));
          let slotTargetText = slotAnswerList[compositeListIdx]?.text || slotAnswerList[compositeListIdx]?.raw_text || compositeCorrectTexts[compositeListIdx] || null;
          let slotTargetIndex = slotAnswerList[compositeListIdx] && slotAnswerList[compositeListIdx].choice_index !== undefined ? slotAnswerList[compositeListIdx].choice_index : compositeCorrectIndices[compositeListIdx] !== undefined ? compositeCorrectIndices[compositeListIdx] : -1;
          let compositeChosenEl = null;
          if (slotTargetText) {
            const compositeTextMatch = matchAnswerItem(compositeOptionInfos, [slotTargetText]);
            if (compositeTextMatch && compositeTextMatch.el) {
              compositeChosenEl = compositeTextMatch.el;
            }
          }
          if (!compositeChosenEl && slotTargetIndex !== -1) {
            const compositeIndexMatch = compositeOptionInfos.find(compositeIndexInfo => compositeIndexInfo.dataInd === slotTargetIndex || compositeIndexInfo.ind === slotTargetIndex) || compositeOptionEls2[slotTargetIndex];
            if (compositeIndexMatch) {
              compositeChosenEl = compositeIndexMatch.el || compositeIndexMatch;
            }
          }
          if (compositeChosenEl) {
            if (solveOptions.autoClick) {
              const compositeClickEl = compositeChosenEl.querySelector("input[type=\"radio\"], input[type=\"checkbox\"], .qselect, .choice-label") || compositeChosenEl;
              compositeClickEl.click();
              compositeClickEl.dispatchEvent(new MouseEvent("click", {
                bubbles: true,
                cancelable: true,
                view: window
              }));
            }
            didSolveComposite = true;
          }
        }
        if (didSolveComposite) {
          didSolve = true;
        }
      }
      return didSolve;
    }
    if (questionKind === "TRUE_FALSE_MATRIX") {
      let tfContainers = questionRoot && (questionRoot.tagName || "").toLowerCase().startsWith("type-true-fasle") ? [questionRoot] : queryAllDeep("type-true-fasle, type-true-fasle-mobile, .true-false, table.true-false-table, .tf-matrix, table.table-hover, table, div.box-list-answer", questionRoot);
      if (tfContainers.length === 0) {
        tfContainers = [questionRoot];
      }
      const tfSubItems = answerPayload.sub_items || answerPayload.tf_answers || [];
      if (tfContainers.length > 0) {
        for (const tfComponentEl of tfContainers) {
          try {
            const tfRenderRoot2 = tfComponentEl.renderRoot || tfComponentEl.shadowRoot || tfComponentEl;
            const tfRowEls3 = Array.from(tfRenderRoot2.querySelectorAll(".tf-row, tr.tf-row, tr, table tr, ol.true-false > li, ul.true-false > li")).filter(tfRowCandidate2 => tfRowCandidate2.querySelector && tfRowCandidate2.querySelector(".qiradio, [data-tf-value], input[type=\"radio\"], .qselect"));
            tfComponentEl.userAnswer = tfComponentEl.userAnswer || {};
            for (let tfRowIdx2 = 0; tfRowIdx2 < tfRowEls3.length; tfRowIdx2++) {
              const tfRowElement = tfRowEls3[tfRowIdx2];
              const tfRowResult = resolveTrueFalseRow(tfRowElement, tfRowIdx2, tfComponentEl, tfSubItems);
              if (!tfRowResult) {
                continue;
              }
              const {
                isTrue: tfIsTrue,
                isSingleToggleBox: isSingleToggle,
                qselectEl: toggleBoxEl,
                targetBtn: targetButtonEl2,
                orderIdx: tfOrderIndex
              } = tfRowResult;
              if (isSingleToggle && toggleBoxEl) {
                try {
                  toggleBoxEl.scrollIntoView({
                    behavior: "smooth",
                    block: "nearest"
                  });
                } catch (scrollToggleErr) {}
                const desiredValue = tfIsTrue ? "1" : "0";
                const displayLabel = tfIsTrue ? "Đ" : "S";
                for (let toggleAttempt = 0; toggleAttempt < 3; toggleAttempt++) {
                  const currentBoxState = toggleBoxEl.getAttribute("data-state") ?? toggleBoxEl.getAttribute("data-value");
                  if (currentBoxState === desiredValue) {
                    break;
                  }
                  toggleBoxEl.click();
                }
                if ((toggleBoxEl.getAttribute("data-value") ?? toggleBoxEl.getAttribute("data-state")) !== desiredValue) {
                  toggleBoxEl.setAttribute("data-value", desiredValue);
                  toggleBoxEl.setAttribute("data-state", desiredValue);
                  toggleBoxEl.setAttribute("style", `--text: '${displayLabel}'; min-width: 50px`);
                  toggleBoxEl.innerHTML = `<span class="qiradio">${displayLabel}</span>`;
                }
                await new Promise(toggleWaitResolve => setTimeout(toggleWaitResolve, 90));
              } else if (targetButtonEl2) {
                try {
                  targetButtonEl2.scrollIntoView({
                    behavior: "smooth",
                    block: "nearest"
                  });
                } catch (scrollTargetErr) {}
                targetButtonEl2.click();
                const rowRadioInput = targetButtonEl2.querySelector("input[type=\"radio\"]");
                if (rowRadioInput && !rowRadioInput.checked) {
                  rowRadioInput.click();
                }
                await new Promise(radioWaitResolve => setTimeout(radioWaitResolve, 100));
              }
              tfComponentEl.userAnswer[tfOrderIndex] = tfIsTrue;
              tfComponentEl.userAnswer[String(tfOrderIndex)] = tfIsTrue;
              tfComponentEl.userAnswer[tfRowIdx2] = tfIsTrue;
              tfComponentEl.userAnswer[String(tfRowIdx2)] = tfIsTrue;
              if (typeof tfComponentEl.changeAnswer === "function") {
                try {
                  tfComponentEl.changeAnswer(tfRowIdx2, tfIsTrue);
                } catch (changeAnswerFirstErr) {}
                try {
                  tfComponentEl.changeAnswer(tfOrderIndex, tfIsTrue);
                } catch (changeAnswerOrderErr) {}
              }
            }
            if (typeof tfComponentEl.requestUpdate === "function") {
              try {
                tfComponentEl.requestUpdate();
              } catch (tfRequestUpdateErr) {}
            }
            if (typeof tfComponentEl.updateUserAnswer === "function") {
              try {
                tfComponentEl.updateUserAnswer();
              } catch (tfUpdateAnswerErr) {}
            }
            didSolve = true;
          } catch (tfComponentErr) {
            console.warn("[OLM AutoSolve] Lỗi true-false component:", tfComponentErr);
          }
        }
      }
      return didSolve;
    }
    if (questionKind === "MULTIPLE_CHOICE") {
      const multiQuizEls2 = queryAllDeep("type-quiz-x, type-quiz-x-mobile, type-quiz-list", questionRoot);
      const multiCorrectIndices2 = answerPayload.correct_indices || [];
      const multiCorrectTexts2 = answerPayload.correct_texts || [];
      for (const multiQuizEl2 of multiQuizEls2) {
        const multiRenderRoot2 = multiQuizEl2.renderRoot || multiQuizEl2.shadowRoot || multiQuizEl2;
        const multiOptionEls2 = Array.from(multiRenderRoot2.querySelectorAll(".qselect, [ind]"));
        for (let multiOptionIdx2 = 0; multiOptionIdx2 < multiOptionEls2.length; multiOptionIdx2++) {
          const multiOptionEl2 = multiOptionEls2[multiOptionIdx2];
          const multiOptionInfo = buildAnswerEntry(multiOptionEl2, multiOptionIdx2);
          let shouldCheckOption = false;
          if (multiCorrectTexts2.length > 0) {
            shouldCheckOption = Boolean(matchAnswerItem([multiOptionInfo], multiCorrectTexts2));
          }
          if (!shouldCheckOption && multiCorrectIndices2.length > 0) {
            shouldCheckOption = multiCorrectIndices2.includes(multiOptionInfo.ind);
          }
          if (shouldCheckOption) {
            const multiCheckEl = multiOptionEl2.querySelector(".qcheckbox, input[type=\"checkbox\"], input") || multiOptionEl2;
            multiCheckEl.click();
            didSolve = true;
            await new Promise(multiWaitResolve => setTimeout(multiWaitResolve, 120));
          }
        }
        if (typeof multiQuizEl2.requestUpdate === "function") {
          multiQuizEl2.requestUpdate();
        }
        if (typeof multiQuizEl2.updateUserAnswer === "function") {
          multiQuizEl2.updateUserAnswer();
        }
      }
      if (!didSolve) {
        const multiListEls = queryAllDeep("ol.quiz-list, ul.quiz-list, .quiz-list", questionRoot);
        if (multiListEls.length > 1) {
          for (let multiListIdx = 0; multiListIdx < multiListEls.length; multiListIdx++) {
            const multiListEl = multiListEls[multiListIdx];
            const listOptionEls = queryAllDeep("li, .qselect, .choice-item", multiListEl);
            const listOptionInfos = listOptionEls.map((listOptionEl, listOptionIdx) => buildAnswerEntry(listOptionEl, listOptionIdx));
            let listMatchedInfo = null;
            if (multiCorrectTexts2[multiListIdx]) {
              listMatchedInfo = matchAnswerItem(listOptionInfos, [multiCorrectTexts2[multiListIdx]]);
            }
            if (!listMatchedInfo && multiCorrectTexts2.length > 0) {
              listMatchedInfo = matchAnswerItem(listOptionInfos, multiCorrectTexts2);
            }
            if (!listMatchedInfo && Array.isArray(answerPayload.correct_indices) && answerPayload.correct_indices[multiListIdx] !== undefined) {
              const targetListIndex = answerPayload.correct_indices[multiListIdx];
              listMatchedInfo = listOptionInfos.find(listIndexInfo => listIndexInfo.dataInd === targetListIndex || listIndexInfo.ind === targetListIndex);
            }
            if (listMatchedInfo) {
              const listClickEl = listMatchedInfo.el.querySelector(".qselect, .qcheckbox, input") || listMatchedInfo.el;
              listClickEl.click();
              didSolve = true;
              await new Promise(listWaitResolve => setTimeout(listWaitResolve, 120));
            }
          }
          return didSolve;
        }
        const flatOptionEls = queryAllDeep(".qselect, .quiz-list li, .choice-item, .option-item, .ans-item, .answer-choice, label.btn-opt, label.custom-control-label", questionRoot);
        const flatFilteredEls = flatOptionEls.filter(flatFilterEl => {
          if (flatFilterEl.closest(".sortable-list, .sort-list, type-sort-list, type-true-fasle, type-true-fasle-mobile, .true-false")) {
            return false;
          }
          return !flatOptionEls.some(flatOtherEl => flatOtherEl !== flatFilterEl && flatOtherEl.contains(flatFilterEl));
        });
        for (let flatOptionIdx = 0; flatOptionIdx < flatFilteredEls.length; flatOptionIdx++) {
          const flatOptionEl = flatFilteredEls[flatOptionIdx];
          const flatOptionInfo = buildAnswerEntry(flatOptionEl, flatOptionIdx);
          let shouldCheckFlat = false;
          if (multiCorrectTexts2.length > 0) {
            shouldCheckFlat = Boolean(matchAnswerItem([flatOptionInfo], multiCorrectTexts2));
          }
          if (!shouldCheckFlat && multiCorrectIndices2.length > 0) {
            shouldCheckFlat = flatOptionInfo.dataInd !== null && multiCorrectIndices2.includes(flatOptionInfo.dataInd) || multiCorrectIndices2.includes(flatOptionInfo.ind);
          }
          if (shouldCheckFlat) {
            if (!flatOptionEl.classList || !flatOptionEl.classList.contains("qchecked")) {
              const flatCheckEl = flatOptionEl.querySelector(".qcheckbox, input[type=\"checkbox\"], input") || flatOptionEl;
              flatCheckEl.click();
            }
            didSolve = true;
            await new Promise(flatWaitResolve => setTimeout(flatWaitResolve, 100));
          }
        }
      }
      return didSolve;
    }
    if (questionKind === "SHORT_ANSWER") {
      const fillMeEls2 = queryAllDeep("type-fill-me, type-fill-me-mobile", questionRoot);
      if (fillMeEls2.length > 0) {
        for (const fillMeEl of fillMeEls2) {
          const fillRenderRoot = fillMeEl.renderRoot || fillMeEl.shadowRoot || fillMeEl;
          const fillInputEls2 = Array.from(fillRenderRoot.querySelectorAll("input, textarea"));
          fillMeEl.userAnswer = fillMeEl.userAnswer || {};
          let fillCorrectValues = [];
          try {
            if (Array.isArray(fillMeEl.correctAnswer) && fillMeEl.correctAnswer.length > 0) {
              fillCorrectValues = fillMeEl.correctAnswer.map(fillAnswerItem => Array.isArray(fillAnswerItem) ? fillAnswerItem[0] : String(fillAnswerItem).split("||")[0]);
            } else {
              const fillJsonRaw2 = fillMeEl.jsonQuestion_json || fillMeEl.jsonQuestion && (fillMeEl.jsonQuestion.json_content || fillMeEl.jsonQuestion.json);
              const fillParsedJson = typeof fillJsonRaw2 === "string" ? JSON.parse(fillJsonRaw2) : fillJsonRaw2;
              const collectFillMeNodes = jsonNode2 => {
                if (!jsonNode2 || typeof jsonNode2 !== "object") {
                  return;
                }
                if (jsonNode2.type === "fillme-input" && jsonNode2.content) {
                  const extractedFillText = String(jsonNode2.content).split("||")[0].trim();
                  if (extractedFillText) {
                    fillCorrectValues.push(extractedFillText);
                  }
                }
                if (Array.isArray(jsonNode2.children)) {
                  jsonNode2.children.forEach(collectFillMeNodes);
                }
              };
              collectFillMeNodes(fillParsedJson?.root || fillParsedJson);
            }
          } catch (extractFillErr) {}
          fillInputEls2.forEach((fillInputEl2, fillInputIdx2) => {
            const inputFillValue = fillCorrectValues[fillInputIdx2] || answerPayload.fill_values && answerPayload.fill_values[fillInputIdx2] || answerPayload.fill_answers && answerPayload.fill_answers[fillInputIdx2] || answerPayload.fill_value || answerPayload.correct_texts && answerPayload.correct_texts[fillInputIdx2] || "";
            if (inputFillValue) {
              setNativeInputValue(fillInputEl2, inputFillValue);
              fillInputEl2.value = inputFillValue;
              if (window.jQuery) {
                try {
                  window.jQuery(fillInputEl2).val(inputFillValue).trigger("input").trigger("change").trigger("blur");
                } catch (jqueryFillErr) {}
              }
              fillInputEl2.dispatchEvent(new Event("blur", {
                bubbles: true,
                composed: true
              }));
              const fillIndAttr = fillInputEl2.getAttribute("ind");
              if (fillIndAttr !== null && fillIndAttr !== undefined) {
                fillMeEl.userAnswer[fillIndAttr] = inputFillValue;
              }
              fillMeEl.userAnswer[fillInputIdx2] = inputFillValue;
              fillMeEl.userAnswer[String(fillInputIdx2)] = inputFillValue;
              if (typeof fillMeEl.onChange === "function") {
                try {
                  fillMeEl.onChange({
                    currentTarget: fillInputEl2,
                    target: fillInputEl2
                  });
                } catch (fillChangeErr) {}
              }
              if (typeof fillMeEl.changeAnswer === "function") {
                try {
                  fillMeEl.changeAnswer(fillInputIdx2, inputFillValue);
                } catch (fillComponentChangeErr) {}
              }
              try {
                const fillValueLength = inputFillValue.toString().length;
                fillInputEl2.style.width = Math.max(28, fillValueLength * 9 + 14) + "px";
              } catch (fillWidthErr) {}
              didSolve = true;
            }
          });
          if (typeof fillMeEl.requestUpdate === "function") {
            fillMeEl.requestUpdate();
          }
          if (typeof fillMeEl.updateUserAnswer === "function") {
            fillMeEl.updateUserAnswer();
          }
        }
      }
      if (!didSolve) {
        const fallbackInputEls = queryAllDeep("input:not([type=\"radio\"]):not([type=\"checkbox\"]):not([type=\"hidden\"]):not([type=\"submit\"]):not([type=\"button\"]), textarea, .fillme-input", questionRoot);
        fallbackInputEls.forEach((fallbackInputEl, fallbackInputIdx) => {
          const fallbackFillValue = answerPayload.fill_values && answerPayload.fill_values[fallbackInputIdx] || answerPayload.fill_answers && answerPayload.fill_answers[fallbackInputIdx] || answerPayload.fill_value || answerPayload.correct_texts && answerPayload.correct_texts[fallbackInputIdx] || "";
          if (fallbackFillValue) {
            fallbackInputEl.scrollIntoView({
              behavior: "smooth",
              block: "center"
            });
            fallbackInputEl.focus();
            setNativeInputValue(fallbackInputEl, fallbackFillValue);
            if (window.jQuery) {
              try {
                window.jQuery(fallbackInputEl).val(fallbackFillValue).trigger("input").trigger("change").trigger("blur");
              } catch (jqueryFallbackErr) {}
            }
            fallbackInputEl.dispatchEvent(new Event("blur", {
              bubbles: true
            }));
            try {
              const fallbackValueLength = fallbackFillValue.toString().length;
              fallbackInputEl.style.width = Math.max(28, fallbackValueLength * 9 + 14) + "px";
            } catch (fallbackWidthErr) {}
            didSolve = true;
          }
        });
      }
      return didSolve;
    }
    if (questionKind === "SORT_LIST") {
      const sortComponentEls = queryAllDeep("type-sort-list, type-sort-list-mobile, type-sort-list-game", questionRoot);
      for (const sortComponentEl of sortComponentEls) {
        try {
          const sortRenderRoot2 = sortComponentEl.renderRoot || sortComponentEl.shadowRoot || sortComponentEl;
          const sortableItems = Array.from(sortRenderRoot2.querySelectorAll(".sortable-item, li.sortable"));
          if (sortableItems.length > 0) {
            const sortOrderIndices = Array.from({
              length: sortableItems.length
            }, (orderMapItem, orderMapIdx) => orderMapIdx);
            if (typeof sortComponentEl.applySortOrderToDom === "function") {
              sortComponentEl.applySortOrderToDom(sortOrderIndices);
              if (typeof sortComponentEl.updateUserAnswer === "function") {
                sortComponentEl.updateUserAnswer();
              }
              didSolve = true;
            }
            const sortListContainer = sortRenderRoot2.querySelector(".sortable-list, ul.sort-list, ol.sort-list");
            if (sortListContainer) {
              const sortedSortItems = Array.from(sortListContainer.children).filter(sortChildEl => sortChildEl.classList.contains("sortable-item") || sortChildEl.tagName === "LI");
              sortedSortItems.sort((sortItemA, sortItemB) => {
                const sortOrderA = parseInt(sortItemA.getAttribute("name"));
                const sortOrderB = parseInt(sortItemB.getAttribute("name"));
                if (!isNaN(sortOrderA) && !isNaN(sortOrderB)) {
                  return sortOrderA - sortOrderB;
                }
                const sortTextA = normalizeAnswerText(sortItemA.textContent);
                const sortTextB = normalizeAnswerText(sortItemB.textContent);
                const stepIndexA = (answerPayload.sort_steps || []).findIndex(sortStepA => sortTextA.includes(normalizeAnswerText(sortStepA.text)) || normalizeAnswerText(sortStepA.text).includes(sortTextA));
                const stepIndexB = (answerPayload.sort_steps || []).findIndex(sortStepB => sortTextB.includes(normalizeAnswerText(sortStepB.text)) || normalizeAnswerText(sortStepB.text).includes(sortTextB));
                return (stepIndexA !== -1 ? stepIndexA : 0) - (stepIndexB !== -1 ? stepIndexB : 0);
              });
              sortedSortItems.forEach(sortItemEl2 => sortListContainer.appendChild(sortItemEl2));
              didSolve = true;
            }
          }
        } catch (sortComponentErr) {}
      }
      return didSolve;
    }
    if (questionKind === "MATCHING") {
      const matchComponentEls = queryAllDeep("type-two-list, type-two-list-mobile, type-link-list, type-link-list-game, type-link-list-mobile-game, type-merge-list", questionRoot);
      for (const matchComponentEl of matchComponentEls) {
        try {
          const matchRenderRoot = matchComponentEl.renderRoot || matchComponentEl.shadowRoot || matchComponentEl;
          const matchAnswerMap = {};
          const leftLinkEls = Array.from(matchRenderRoot.querySelectorAll(".boxlink.left[id]"));
          if (leftLinkEls.length > 0) {
            leftLinkEls.forEach((leftLinkEl, leftLinkIdx) => {
              const linkIndAttr = leftLinkEl.getAttribute("ind");
              const linkKey = linkIndAttr !== null ? linkIndAttr : leftLinkIdx;
              const linkIdAttr = leftLinkEl.getAttribute("id");
              if (linkIdAttr) {
                matchAnswerMap[linkKey] = linkIdAttr;
              }
            });
            try {
              const matchLinesEl = matchRenderRoot.querySelector(".lines");
              const matchLinesJq = window.jQuery && matchLinesEl ? window.jQuery(matchLinesEl) : null;
              if (matchLinesJq && typeof matchComponentEl.getCorrectPairAnswers === "function" && typeof matchComponentEl.restoreAnswerConnections === "function") {
                const correctPairAnswers = matchComponentEl.getCorrectPairAnswers(matchLinesJq);
                matchComponentEl.restoreAnswerConnections(correctPairAnswers, matchLinesJq);
              }
            } catch (restoreConnErr) {}
          } else {
            let pairAnswerList = [];
            try {
              let initQuestionData = matchComponentEl.json_question_init && matchComponentEl.json_question_init[0] || null;
              if (!initQuestionData) {
                const matchJsonRaw = matchComponentEl.jsonQuestion_json || matchComponentEl.jsonQuestion && (matchComponentEl.jsonQuestion.json_content || matchComponentEl.jsonQuestion.json);
                const matchParsedJson = typeof matchJsonRaw === "string" ? JSON.parse(matchJsonRaw) : matchJsonRaw;
                const matchParsedRoot = matchParsedJson?.root || matchParsedJson;
                initQuestionData = (matchParsedRoot?.children || []).find(matchChildNode => matchChildNode && matchChildNode.type === "olm-list");
              }
              if (initQuestionData && Array.isArray(initQuestionData.children)) {
                initQuestionData.children.forEach((pairNode, pairNodeIdx2) => {
                  const pairNodeChildren = Array.isArray(pairNode?.children) ? pairNode.children : [];
                  const leftPairNode = pairNodeChildren.find(pairSideNode => pairSideNode.position === "left") || pairNodeChildren[0];
                  const resolvedPairId = leftPairNode?.pairID ?? pairNodeChildren[0]?.pairID ?? pairNode?.pairID ?? String(pairNodeIdx2);
                  pairAnswerList.push({
                    pair_id: resolvedPairId
                  });
                });
              }
            } catch (parseMatchErr) {}
            if (pairAnswerList.length === 0 && Array.isArray(answerPayload.matching_pairs) && answerPayload.matching_pairs.length > 0) {
              pairAnswerList = answerPayload.matching_pairs;
            }
            pairAnswerList.forEach((matchingPairItem, matchingPairIdx) => {
              if (matchingPairItem.pair_id !== undefined && matchingPairItem.pair_id !== null) {
                matchAnswerMap[matchingPairIdx] = matchingPairItem.pair_id;
              }
            });
          }
          if (Object.keys(matchAnswerMap).length > 0) {
            matchComponentEl.userAnswer = Object.assign({}, matchComponentEl.userAnswer || {}, matchAnswerMap);
            if (typeof matchComponentEl.renderAnswer === "function") {
              try {
                matchComponentEl.renderAnswer();
              } catch (renderAnswerErr) {}
            }
            if (typeof matchComponentEl.renderUserAnswer === "function") {
              try {
                matchComponentEl.renderUserAnswer();
              } catch (renderUserAnswerErr) {}
            }
            if (typeof matchComponentEl.requestUpdate === "function") {
              matchComponentEl.requestUpdate();
            }
            if (typeof matchComponentEl.updateUserAnswer === "function") {
              matchComponentEl.updateUserAnswer();
            }
            didSolve = true;
          }
        } catch (matchComponentErr) {}
      }
      return didSolve;
    }
    if (questionKind === "ADVANCE_QUIZ") {
      const advanceEls2 = questionRoot && (questionRoot.tagName || "").toLowerCase().startsWith("type-advance") ? [questionRoot] : queryAllDeep("type-advance, type-advance-mobile", questionRoot);
      for (const advanceEl2 of advanceEls2) {
        try {
          const advanceRenderRoot2 = advanceEl2.renderRoot || advanceEl2.shadowRoot || advanceEl2;
          const advanceKind = advanceEl2.typeAdvance || "virtual";
          if (advanceKind === "virtual" || advanceRenderRoot2.querySelector(".advance2, .select5")) {
            const advanceAnswerBtns = Array.from(advanceRenderRoot2.querySelectorAll(".answer5 .btn5[data-id]"));
            for (const advanceAnswerBtn of advanceAnswerBtns) {
              advanceAnswerBtn.click();
              await new Promise(advanceWaitResolve => setTimeout(advanceWaitResolve, 40));
            }
            let virtualCorrectIds2 = [];
            if (typeof advanceEl2.getVirtualCorrectIds === "function") {
              try {
                virtualCorrectIds2 = advanceEl2.getVirtualCorrectIds() || [];
              } catch (virtualIdsErr2) {}
            }
            if (!virtualCorrectIds2.length && Array.isArray(advanceEl2.json_question_init)) {
              const initAdvanceNode = advanceEl2.json_question_init[0];
              if (initAdvanceNode && Array.isArray(initAdvanceNode.children)) {
                virtualCorrectIds2 = initAdvanceNode.children.map((advanceChildItem, advanceChildIdx) => advanceChildIdx);
              }
            }
            for (const correctIdItem2 of virtualCorrectIds2) {
              const correctIdBtn = advanceRenderRoot2.querySelector(`.select5 .btn5[data-id="${correctIdItem2}"]`) || advanceRenderRoot2.querySelector(`.btn5[data-id="${correctIdItem2}"]`);
              if (correctIdBtn) {
                correctIdBtn.click();
                didSolve = true;
                await new Promise(correctIdWaitResolve => setTimeout(correctIdWaitResolve, 65));
              }
            }
            if (typeof advanceEl2.updateUserAnswer === "function") {
              advanceEl2.updateUserAnswer();
            }
            if (typeof advanceEl2.requestUpdate === "function") {
              advanceEl2.requestUpdate();
            }
          } else if (advanceKind === "choose") {
            const chooseResultBtns = Array.from(advanceRenderRoot2.querySelectorAll(".btn-select[data-Result=\"1\"]"));
            for (const chooseResultBtn of chooseResultBtns) {
              if (!chooseResultBtn.classList.contains("active")) {
                chooseResultBtn.click();
              }
              didSolve = true;
              await new Promise(chooseWaitResolve => setTimeout(chooseWaitResolve, 60));
            }
          } else if (advanceKind === "flipCouple" || advanceKind === "chooseCouple") {
            const pairButtons = Array.from(advanceRenderRoot2.querySelectorAll(".btn-select[data-pair]"));
            const pairGroups = {};
            pairButtons.forEach(pairBtn => {
              const pairAttrKey = pairBtn.getAttribute("data-pair");
              if (!pairAttrKey) {
                return;
              }
              if (!pairGroups[pairAttrKey]) {
                pairGroups[pairAttrKey] = [];
              }
              pairGroups[pairAttrKey].push(pairBtn);
            });
            for (const groupPairKey of Object.keys(pairGroups)) {
              const groupPairBtns = pairGroups[groupPairKey];
              if (groupPairBtns.length >= 2) {
                groupPairBtns[0].click();
                await new Promise(pairFirstWaitResolve => setTimeout(pairFirstWaitResolve, 120));
                groupPairBtns[1].click();
                didSolve = true;
                await new Promise(pairSecondWaitResolve => setTimeout(pairSecondWaitResolve, 250));
              }
            }
          } else if (advanceKind === "circle") {
            const circleAnswerId2 = typeof advanceEl2.getCircleCorrectAnswerId === "function" ? advanceEl2.getCircleCorrectAnswerId() : null;
            if (circleAnswerId2 !== null && circleAnswerId2 !== undefined) {
              const circleSelectItem = advanceRenderRoot2.querySelector(`.circle-select-bar .select-item[data-id="${circleAnswerId2}"]`);
              if (circleSelectItem) {
                circleSelectItem.click();
                didSolve = true;
              }
            }
          }
        } catch (advanceComponentErr) {}
      }
      return didSolve;
    }
    if (questionKind === "GROUP_LIST") {
      const groupListEls2 = questionRoot && (questionRoot.tagName || "").toLowerCase().startsWith("type-group-list") ? [questionRoot] : queryAllDeep("type-group-list, type-group-list-mobile, type-group-list-game, type-group-list-mobile-game", questionRoot);
      for (const groupListEl2 of groupListEls2) {
        try {
          const groupRenderRoot2 = groupListEl2.renderRoot || groupListEl2.shadowRoot || groupListEl2;
          let groupInitNode2 = groupListEl2.json_question_init && groupListEl2.json_question_init[0] || null;
          if (!groupInitNode2) {
            try {
              const groupJsonRaw2 = groupListEl2.jsonQuestion_json || groupListEl2.jsonQuestion && (groupListEl2.jsonQuestion.json_content || groupListEl2.jsonQuestion.json);
              const groupParsedJson = typeof groupJsonRaw2 === "string" ? JSON.parse(groupJsonRaw2) : groupJsonRaw2;
              const groupParsedRoot = groupParsedJson?.root || groupParsedJson;
              groupInitNode2 = (groupParsedRoot?.children || []).find(groupChildNode2 => groupChildNode2 && groupChildNode2.type === "olm-list");
            } catch (parseGroupErr) {}
          }
          const groupItemEls = Array.from(groupRenderRoot2.querySelectorAll(".ui-droppable[data-group], .list-select-item[data-group], .group-item[data-group], .box-group[data-group], [data-group]"));
          const groupKeys = [];
          groupItemEls.forEach(groupItemEl => {
            const dataGroupVal = groupItemEl.getAttribute("data-group");
            if (dataGroupVal !== null && !groupKeys.includes(dataGroupVal)) {
              groupKeys.push(dataGroupVal);
            }
          });
          if (groupKeys.length === 0) {
            groupKeys.push("0", "1");
          }
          const groupAnswerMap = {};
          if (groupInitNode2 && Array.isArray(groupInitNode2.children)) {
            let dragItemCounter = 0;
            groupInitNode2.children.forEach((initGroupChild, initGroupIdx) => {
              const initGroupKey = groupKeys[initGroupIdx] !== undefined ? groupKeys[initGroupIdx] : String(initGroupIdx);
              if (!groupAnswerMap[initGroupKey]) {
                groupAnswerMap[initGroupKey] = [];
              }
              const childSubNodes = Array.isArray(initGroupChild?.children) ? initGroupChild.children : [];
              childSubNodes.forEach((subNodeItem, subNodeIdx) => {
                const isPositionCol = subNodeItem?.type === "position-column" || subNodeIdx > 0;
                if (isPositionCol) {
                  groupAnswerMap[initGroupKey].push(dragItemCounter);
                  dragItemCounter++;
                }
              });
            });
          } else if (Array.isArray(answerPayload.group_answers) && answerPayload.group_answers.length > 0) {
            const dragItemEls2 = Array.from(groupRenderRoot2.querySelectorAll(".drag-item[data-id], .drag-item"));
            answerPayload.group_answers.forEach((groupAnswerEntry2, groupAnswerIdx2) => {
              const resolvedGroupKey = groupKeys[groupAnswerIdx2] !== undefined ? groupKeys[groupAnswerIdx2] : String(groupAnswerIdx2);
              if (Array.isArray(groupAnswerEntry2.item_indices) && groupAnswerEntry2.item_indices.length > 0) {
                groupAnswerMap[resolvedGroupKey] = groupAnswerEntry2.item_indices.slice();
                return;
              }
              groupAnswerMap[resolvedGroupKey] = [];
              (groupAnswerEntry2.items || []).forEach(groupItemEntry => {
                if (groupItemEntry && typeof groupItemEntry === "object" && typeof groupItemEntry.index === "number") {
                  if (!groupAnswerMap[resolvedGroupKey].includes(groupItemEntry.index)) {
                    groupAnswerMap[resolvedGroupKey].push(groupItemEntry.index);
                  }
                  return;
                }
                const entryTextVal = typeof groupItemEntry === "string" ? groupItemEntry : groupItemEntry && (groupItemEntry.text || groupItemEntry.clean_text) || "";
                const normalizedEntryText = normalizeAnswerText(entryTextVal);
                const matchedDragEl = dragItemEls2.find(dragCandidateEl => {
                  const candidateNormText = normalizeAnswerText(extractRawMathText(dragCandidateEl));
                  return candidateNormText && normalizedEntryText && (candidateNormText === normalizedEntryText || candidateNormText.includes(normalizedEntryText) || normalizedEntryText.includes(candidateNormText));
                });
                if (matchedDragEl) {
                  const dragDataId = parseInt(matchedDragEl.getAttribute("data-id"), 10);
                  if (!isNaN(dragDataId) && !groupAnswerMap[resolvedGroupKey].includes(dragDataId)) {
                    groupAnswerMap[resolvedGroupKey].push(dragDataId);
                  }
                }
              });
            });
          }
          if (Object.keys(groupAnswerMap).length > 0) {
            groupListEl2.userAnswer = groupAnswerMap;
            if (typeof groupListEl2.renderAnswer === "function") {
              try {
                groupListEl2.renderAnswer();
              } catch (groupRenderErr) {}
            }
            Object.keys(groupAnswerMap).forEach(answerGroupKey => {
              const groupDropEl = groupRenderRoot2.querySelector(`.ui-droppable[data-group="${answerGroupKey}"]`) || groupRenderRoot2.querySelector(`[data-group="${answerGroupKey}"]`);
              if (groupDropEl && Array.isArray(groupAnswerMap[answerGroupKey])) {
                groupAnswerMap[answerGroupKey].forEach(itemDataId2 => {
                  const dragItemById = groupRenderRoot2.querySelector(`.drag-item[data-id="${itemDataId2}"]`) || groupRenderRoot2.querySelector(`[data-id="${itemDataId2}"]`);
                  if (dragItemById && dragItemById.parentElement !== groupDropEl) {
                    try {
                      groupDropEl.appendChild(dragItemById);
                    } catch (moveDragItemErr) {}
                  }
                });
              }
            });
            if (typeof groupListEl2.requestUpdate === "function") {
              groupListEl2.requestUpdate();
            }
            if (typeof groupListEl2.updateUserAnswer === "function") {
              groupListEl2.updateUserAnswer();
            }
            didSolve = true;
          }
        } catch (groupListErr2) {
          console.warn("[OLM AutoSolve] Lỗi GROUP_LIST:", groupListErr2);
        }
      }
      return didSolve;
    }
    if (questionKind === "DROPDOWN") {
      const dropdownEls2 = queryAllDeep("type-select-text, type-select-text-mobile, type-select-advance, type-select-advance-mobile, type-find-wrong, type-find-wrong-mobile", questionRoot);
      for (const dropdownEl of dropdownEls2) {
        try {
          const dropdownRenderRoot2 = dropdownEl.renderRoot || dropdownEl.shadowRoot || dropdownEl;
          dropdownEl.userAnswer = dropdownEl.userAnswer || {};
          const selectOptionBtns2 = Array.from(dropdownRenderRoot2.querySelectorAll("button.select-option"));
          for (let selectOptionIdx2 = 0; selectOptionIdx2 < selectOptionBtns2.length; selectOptionIdx2++) {
            dropdownEl.userAnswer[selectOptionIdx2] = "0";
            const selectOptionBtn2 = selectOptionBtns2[selectOptionIdx2];
            const optionNameAttr2 = selectOptionBtn2.getAttribute("name") || `select_${selectOptionIdx2}`;
            const optionBoxEl = dropdownRenderRoot2.querySelector(`.box-select-option[name="${optionNameAttr2}"]`);
            if (optionBoxEl) {
              const zeroOptionItemEl = optionBoxEl.querySelector(".select-option-item[data-value=\"0\"]") || optionBoxEl.querySelector(".select-option-item");
              if (zeroOptionItemEl) {
                zeroOptionItemEl.click();
              }
            }
          }
          const selectEls = Array.from(dropdownRenderRoot2.querySelectorAll("select.select-option, select[data-id]"));
          for (let selectElIdx = 0; selectElIdx < selectEls.length; selectElIdx++) {
            const selectEl = selectEls[selectElIdx];
            const selectDataId = selectEl.getAttribute("data-id") ?? String(selectElIdx);
            selectEl.value = "0";
            selectEl.dispatchEvent(new Event("change", {
              bubbles: true,
              composed: true
            }));
            dropdownEl.userAnswer[selectDataId] = "0";
            dropdownEl.userAnswer[selectElIdx] = "0";
          }
          if (typeof dropdownEl.renderAnswer === "function") {
            try {
              dropdownEl.renderAnswer();
            } catch (dropdownRenderErr) {}
          }
          if (typeof dropdownEl.requestUpdate === "function") {
            dropdownEl.requestUpdate();
          }
          if (typeof dropdownEl.updateUserAnswer === "function") {
            dropdownEl.updateUserAnswer();
          }
          didSolve = true;
        } catch (dropdownElErr) {}
      }
      return didSolve;
    }
    if (questionKind === "SELECT_TEXT") {
      const selectTextEls2 = queryAllDeep("type-under-list, type-under-list-mobile, type-under-line, type-under-line-mobile", questionRoot);
      for (const selectTextEl of selectTextEls2) {
        try {
          const selectTextRoot = selectTextEl.renderRoot || selectTextEl.shadowRoot || selectTextEl;
          const correctIndexSet2 = new Set(Array.isArray(answerPayload.correct_indices) ? answerPayload.correct_indices.map(Number) : []);
          try {
            const selectTextJsonRaw = selectTextEl.jsonQuestion_json || selectTextEl.jsonQuestion && (selectTextEl.jsonQuestion.json_content || selectTextEl.jsonQuestion.json);
            const selectTextParsed = typeof selectTextJsonRaw === "string" ? JSON.parse(selectTextJsonRaw) : selectTextJsonRaw;
            const selectTextRootNode = selectTextParsed?.root || selectTextParsed;
            const selectTextListNode = (selectTextRootNode?.children || []).find(selectTextChild => selectTextChild && selectTextChild.type === "olm-list");
            if (selectTextListNode && Array.isArray(selectTextListNode.children)) {
              selectTextListNode.children.forEach((underLineNode2, underLineIdx) => {
                if (underLineNode2 && (underLineNode2.correct === 1 || underLineNode2.correct === true || underLineNode2.isCorrect === true)) {
                  correctIndexSet2.add(underLineIdx);
                }
              });
            } else {
              let underLineCounter2 = 0;
              const visitUnderLineNode = walkNode => {
                if (!walkNode || typeof walkNode !== "object") {
                  return;
                }
                if (walkNode.type === "under-line") {
                  if (walkNode.correct === 1 || walkNode.correct === true || walkNode.isCorrect === true) {
                    correctIndexSet2.add(underLineCounter2);
                  }
                  underLineCounter2++;
                  return;
                }
                if (Array.isArray(walkNode.children)) {
                  walkNode.children.forEach(visitUnderLineNode);
                }
              };
              visitUnderLineNode(selectTextRootNode);
            }
          } catch (parseSelectTextErr) {}
          const selectTextItems = Array.from(selectTextRoot.querySelectorAll(".select-text[ind], .under-line, [ind-ans]"));
          const selectedTextIndices = [];
          selectTextItems.forEach((selectTextItem, selectTextIdx) => {
            const selectIndAttr = selectTextItem.getAttribute("ind") ?? selectTextItem.getAttribute("ind-ans");
            const parsedIndValue = selectIndAttr !== null ? parseInt(selectIndAttr, 10) : selectTextIdx;
            const selectTextNorm = normalizeAnswerText(selectTextItem.textContent);
            const isCorrectTextItem = correctIndexSet2.has(parsedIndValue) || selectTextNorm && answerPayload.correct_texts && answerPayload.correct_texts.some(correctTextCandidate2 => normalizeAnswerText(correctTextCandidate2) === selectTextNorm);
            if (isCorrectTextItem) {
              selectedTextIndices.push(parsedIndValue);
              if (!selectTextItem.classList.contains("active") && !selectTextItem.classList.contains("selected") && !selectTextItem.classList.contains("checked")) {
                selectTextItem.click();
              }
              didSolve = true;
            }
          });
          if (selectedTextIndices.length > 0) {
            selectTextEl.userAnswer = selectedTextIndices;
            if (typeof selectTextEl.requestUpdate === "function") {
              selectTextEl.requestUpdate();
            }
            if (typeof selectTextEl.updateUserAnswer === "function") {
              selectTextEl.updateUserAnswer();
            }
            didSolve = true;
          }
        } catch (selectTextErr) {}
      }
      return didSolve;
    }
    if (questionKind === "DRAG_DROP") {
      const dragEls2 = queryAllDeep("type-drag-text, type-drag-text-mobile, type-drag-more, type-drag-more-mobile, type-drag-more-game, type-drag-more-game-mobile, type-drag-more-mobile-game, type-drag-category, type-drag-category-mobile", questionRoot);
      for (const dragEl of dragEls2) {
        try {
          const prebuiltDragAnswer = dragEl.answerCorrect && typeof dragEl.answerCorrect === "object" && Object.keys(dragEl.answerCorrect).length > 0 ? dragEl.answerCorrect : dragEl.correctAnswer && typeof dragEl.correctAnswer === "object" && Object.keys(dragEl.correctAnswer).length > 0 ? dragEl.correctAnswer : null;
          if (prebuiltDragAnswer) {
            dragEl.userAnswer = Object.assign({}, prebuiltDragAnswer);
            if (typeof dragEl.renderAnswer === "function") {
              try {
                dragEl.renderAnswer();
              } catch (dragRenderAnswerErr) {}
            }
            if (typeof dragEl.requestUpdate === "function") {
              dragEl.requestUpdate();
            }
            if (typeof dragEl.updateUserAnswer === "function") {
              dragEl.updateUserAnswer();
            }
            didSolve = true;
          }
        } catch (dragComponentErr) {}
      }
      if (didSolve) {
        return true;
      }
      const dragAnswerList2 = answerPayload.drag_answers && answerPayload.drag_answers.length > 0 ? answerPayload.drag_answers : answerPayload.correct_texts || [];
      if (!dragAnswerList2 || dragAnswerList2.length === 0) {
        return false;
      }
      const dropTargetEls = queryAllDeep(".dragtext, .dragmore, span.dragtext, span.dragmore, [ind].dragtext, [ind].dragmore, .dropzone", questionRoot);
      dropTargetEls.sort((dropTargetA, dropTargetB) => {
        const dropIndA = parseInt(dropTargetA.getAttribute("ind"));
        const dropIndB = parseInt(dropTargetB.getAttribute("ind"));
        if (!isNaN(dropIndA) && !isNaN(dropIndB)) {
          return dropIndA - dropIndB;
        }
        return 0;
      });
      const dragSourceEls2 = queryAllDeep(".drag-select, .item-drag, .items-drag-box [ind], .list-drag-box [ind]", questionRoot);
      const filteredDragSources = dragSourceEls2.filter(dragSourceEl2 => !dragSourceEls2.some(otherDragSourceEl => otherDragSourceEl !== dragSourceEl2 && otherDragSourceEl.contains(dragSourceEl2)));
      for (let dragAnswerIdx2 = 0; dragAnswerIdx2 < dropTargetEls.length; dragAnswerIdx2++) {
        const dragAnswerText = dragAnswerList2[dragAnswerIdx2];
        if (!dragAnswerText) {
          continue;
        }
        const normDragAnswer2 = normalizeAnswerText(dragAnswerText);
        const dropTargetEl = dropTargetEls[dragAnswerIdx2];
        if (dropTargetEl) {
          try {
            dropTargetEl.scrollIntoView({
              behavior: "smooth",
              block: "center"
            });
            dropTargetEl.click();
            dropTargetEl.dispatchEvent(new MouseEvent("click", {
              bubbles: true,
              cancelable: true,
              composed: true
            }));
          } catch (dropTargetClickErr) {}
          await new Promise(dropWaitResolve => setTimeout(dropWaitResolve, 120));
        }
        const matchedDragSource = filteredDragSources.find(dragSourceCandidate => {
          const sourceNormText = normalizeAnswerText(dragSourceCandidate.textContent);
          return sourceNormText && (sourceNormText === normDragAnswer2 || sourceNormText.includes(normDragAnswer2) || normDragAnswer2.includes(sourceNormText));
        });
        if (matchedDragSource) {
          try {
            matchedDragSource.scrollIntoView({
              behavior: "smooth",
              block: "center"
            });
            matchedDragSource.click();
            matchedDragSource.dispatchEvent(new MouseEvent("click", {
              bubbles: true,
              cancelable: true,
              composed: true
            }));
          } catch (dragSourceClickErr) {}
          await new Promise(sourceWaitResolve => setTimeout(sourceWaitResolve, 150));
          didSolve = true;
        }
      }
      for (const dragUpdateEl of dragEls2) {
        try {
          if (typeof dragUpdateEl.updateUserAnswer === "function") {
            dragUpdateEl.updateUserAnswer();
          }
          if (typeof dragUpdateEl.requestUpdate === "function") {
            dragUpdateEl.requestUpdate();
          }
        } catch (dragUpdateErr) {}
      }
      return didSolve;
    }
    return didSolve;
  }

  function markQuestionElement(questionEl, questionData) {
    if (!questionEl) {
      return;
    }
    highlightAnswerIndicators(questionEl, questionData);
  }
  let isMarkingQuestions = false;
  let rescanTimerId = null;

  function scheduleMarkQuestions(delayMs = 150) {
    if (isMarkingQuestions) {
      return;
    }
    if (rescanTimerId) {
      clearTimeout(rescanTimerId);
    }
    rescanTimerId = setTimeout(() => {
      runQuestionMarking();
    }, delayMs);
  }

  function appendTipBadge(badgeTargetContainer, badgeTipText) {
    if (!badgeTargetContainer || !badgeTipText) {
      return;
    }
    if (badgeTargetContainer.querySelector(".olm-qlms-badge")) {
      return;
    }
    const tipBadgeEl = document.createElement("span");
    tipBadgeEl.className = "olm-qlms-badge";
    tipBadgeEl.textContent = "💡 " + badgeTipText;
    badgeTargetContainer.appendChild(tipBadgeEl);
  }

  function appendFillBadge(fillBadgeHostEl, answerInputEl, fillAnswerText2) {
    if (!fillBadgeHostEl || !fillAnswerText2) {
      return;
    }
    if (fillBadgeHostEl.querySelector(".olm-fill-badge, .olm-qlms-badge")) {
      return;
    }
    const fillBadgeEl2 = document.createElement("span");
    fillBadgeEl2.className = "olm-fill-badge olm-qlms-badge";
    fillBadgeEl2.style.cursor = "pointer";
    fillBadgeEl2.title = "Bấm để tự điền đáp án";
    fillBadgeEl2.textContent = "💡 " + fillAnswerText2;
    fillBadgeEl2.addEventListener("click", badgeClickEvt => {
      badgeClickEvt.preventDefault();
      badgeClickEvt.stopPropagation();
      if (answerInputEl) {
        try {
          setNativeInputValue(answerInputEl, fillAnswerText2);
        } catch (fillBadgeErr) {
          answerInputEl.value = fillAnswerText2;
          answerInputEl.dispatchEvent(new Event("input", {
            bubbles: true
          }));
          answerInputEl.dispatchEvent(new Event("change", {
            bubbles: true
          }));
        }
      }
    });
    fillBadgeHostEl.appendChild(fillBadgeEl2);
  }

  function findQuestionByNumber(questionNumber) {
    const directQuestionEl = document.getElementById("question-" + questionNumber);
    if (directQuestionEl) {
      return directQuestionEl;
    }
    const headingRegex = new RegExp("^\\s*Câu\\s*" + questionNumber + "(?:\\s*[:.\\-)]|\\s|$)", "i");
    const candidateNodes = document.querySelectorAll("div, section, article, li, tr");
    let bestQuestionEl = null;
    let shortestTextLen = Infinity;
    for (const candidateNode of candidateNodes) {
      if (candidateNode.closest("#olm-stealth-pill")) {
        continue;
      }
      const candidateText = (candidateNode.textContent || "").trim();
      if (!candidateText || candidateText.length > 4000) {
        continue;
      }
      if (!headingRegex.test(candidateText)) {
        continue;
      }
      const interactiveControlEl = candidateNode.querySelector("input, textarea, button, [role=\"radio\"], [role=\"checkbox\"], [title*=\"Đáp án\"]");
      if (interactiveControlEl && candidateText.length < shortestTextLen) {
        bestQuestionEl = candidateNode;
        shortestTextLen = candidateText.length;
      }
    }
    return bestQuestionEl;
  }

  function collectAnswerOptions(optionsQuestionRoot) {
    if (!optionsQuestionRoot) {
      return [];
    }
    let optionEls = Array.from(optionsQuestionRoot.querySelectorAll("button")).filter(optionCandidate2 => Boolean(optionCandidate2.querySelector("input[type=\"radio\"], input[type=\"checkbox\"], .MuiRadio-root, .MuiCheckbox-root")));
    if (optionEls.length === 0) {
      optionEls = Array.from(optionsQuestionRoot.querySelectorAll("label.MuiFormControlLabel-root, label, [role=\"radio\"], [role=\"checkbox\"]"));
    }
    if (optionEls.length === 0) {
      const choiceInputs = Array.from(optionsQuestionRoot.querySelectorAll("input[type=\"radio\"], input[type=\"checkbox\"]"));
      optionEls = choiceInputs.map(choiceInput => choiceInput.closest("button") || choiceInput.closest("label") || choiceInput.closest("[role=\"radio\"], [role=\"checkbox\"]") || choiceInput.parentElement).filter(Boolean);
    }
    optionEls = Array.from(new Set(optionEls)).filter(outerOption => !optionEls.some(innerOption => innerOption !== outerOption && outerOption.contains(innerOption)));
    return optionEls;
  }

  function extractOptionText(textSourceOptionEl) {
    if (!textSourceOptionEl) {
      return "";
    }
    let optionText2 = (textSourceOptionEl.textContent || "").trim();
    optionText2 = optionText2.replace(/^\s*[A-H](?:\s*[.):\-]\s*|\s+)/i, "");
    return normalizeAnswerText(optionText2);
  }

  function getOptionLetter(letterSourceOptionEl, optionIndex) {
    if (letterSourceOptionEl) {
      const optionSpans = Array.from(letterSourceOptionEl.querySelectorAll("span"));
      for (const optionSpanEl of optionSpans) {
        const spanLetter = (optionSpanEl.textContent || "").trim().toUpperCase();
        if (/^[A-H]$/.test(spanLetter)) {
          return spanLetter;
        }
      }
      const optionLabelText = (letterSourceOptionEl.textContent || "").trim();
      const labelPrefixMatch = optionLabelText.match(/^([A-H])(?:\s*[.):\-]|\s|$)/i);
      if (labelPrefixMatch) {
        return labelPrefixMatch[1].toUpperCase();
      }
    }
    return String.fromCharCode(65 + Number(optionIndex || 0));
  }

  function findCorrectOptions(optionElements, questionRecord) {
    const matchedOptions = [];
    if (!optionElements || optionElements.length === 0 || !questionRecord) {
      return matchedOptions;
    }
    const correctTexts = (Array.isArray(questionRecord.correct_texts) ? questionRecord.correct_texts : []).map(rawCorrectText => normalizeAnswerText(rawCorrectText)).filter(Boolean);
    const correctLabels = Array.isArray(questionRecord.correct_labels) && questionRecord.correct_labels.length > 0 ? questionRecord.correct_labels.map(rawLabel => String(rawLabel).trim().toUpperCase()) : questionRecord.correct_label ? [String(questionRecord.correct_label).trim().toUpperCase()] : [];
    const correctIndices2 = Array.isArray(questionRecord.correct_indices) ? questionRecord.correct_indices.map(Number) : [];
    if (correctTexts.length > 0) {
      optionElements.forEach(optionNode2 => {
        const cleanedOptionText = extractOptionText(optionNode2);
        if (!cleanedOptionText) {
          return;
        }
        const isTextMatch = correctTexts.some(targetText => targetText === cleanedOptionText || targetText.length >= 2 && (cleanedOptionText.includes(targetText) || targetText.includes(cleanedOptionText)));
        if (isTextMatch && !matchedOptions.includes(optionNode2)) {
          matchedOptions.push(optionNode2);
        }
      });
    }
    if (matchedOptions.length === 0) {
      optionElements.forEach((optionItem, optionPosition) => {
        const optionLetter = getOptionLetter(optionItem, optionPosition);
        if (correctIndices2.includes(optionPosition) || correctLabels.includes(optionLetter)) {
          if (!matchedOptions.includes(optionItem)) {
            matchedOptions.push(optionItem);
          }
        }
      });
    }
    return matchedOptions;
  }
  async function answerQuestion(qData2) {
    if (!qData2) {
      return false;
    }
    const questionOrderNum = Number(qData2.order || Number(qData2.index || 0) + 1);
    const questionType2 = String(qData2.type || "SINGLE_CHOICE").toUpperCase();
    const hasQuestionElements = Boolean(document.getElementById("question-1") || document.querySelector("[id^=\"question-\"]"));
    const answerBoxes = Array.from(document.querySelectorAll("[title*=\"Đáp án \"]")).filter(answerBox => !answerBox.classList.contains("olm-green-dot"));
    if (!hasQuestionElements && answerBoxes.length > 0 && (questionType2 === "SINGLE_CHOICE" || questionType2 === "MULTIPLE_CHOICE")) {
      const targetLabels = Array.isArray(qData2.correct_labels) && qData2.correct_labels.length > 0 ? qData2.correct_labels.map(labelVal => String(labelVal).trim().toUpperCase()) : qData2.correct_label ? [String(qData2.correct_label).trim().toUpperCase()] : [];
      let matchedBoxes = [];
      for (const answerBoxEl of answerBoxes) {
        let ancestorEl = answerBoxEl.parentElement;
        let ancestorDepth = 0;
        while (ancestorEl && ancestorDepth < 5) {
          const questionMatch = (ancestorEl.textContent || "").trim().match(/Câu\s*(\d+)/i);
          if (questionMatch && parseInt(questionMatch[1], 10) === questionOrderNum && (ancestorEl.textContent || "").length < 300) {
            matchedBoxes.push(answerBoxEl);
            break;
          }
          ancestorEl = ancestorEl.parentElement;
          ancestorDepth++;
        }
      }
      if (matchedBoxes.length === 0) {
        matchedBoxes = answerBoxes.slice((questionOrderNum - 1) * 4, questionOrderNum * 4);
      }
      let didClickAnswerBox = false;
      for (const answerBoxItem of matchedBoxes) {
        const answerBoxTitle = String(answerBoxItem.getAttribute("title") || "");
        const boxText = (answerBoxItem.textContent || "").trim().toUpperCase();
        if (targetLabels.some(expectedLabel => new RegExp("Đáp án\\s*" + expectedLabel + "(?:\\b|$)", "i").test(answerBoxTitle) || boxText === expectedLabel)) {
          try {
            answerBoxItem.scrollIntoView({
              behavior: "smooth",
              block: "center"
            });
          } catch (boxScrollErr) {}
          answerBoxItem.click();
          didClickAnswerBox = true;
          await new Promise(boxWaitResolve => setTimeout(boxWaitResolve, 120));
        }
      }
      return didClickAnswerBox;
    }
    const targetQuestionEl = findQuestionByNumber(questionOrderNum);
    if (!targetQuestionEl) {
      return false;
    }
    try {
      targetQuestionEl.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    } catch (targetScrollErr) {}
    if (questionType2 === "SINGLE_CHOICE" || questionType2 === "MULTIPLE_CHOICE") {
      const optionList = collectAnswerOptions(targetQuestionEl);
      let optionsToClick = findCorrectOptions(optionList, qData2);
      if (qData2.is_correct === false && optionList.length > 1) {
        const fallbackOption = optionList.find(candidateOption => !optionsToClick.includes(candidateOption));
        if (fallbackOption) {
          optionsToClick = [fallbackOption];
        }
      }
      let didClickOption = false;
      for (const clickOption of optionsToClick) {
        try {
          clickOption.click();
          didClickOption = true;
          await new Promise(optionClickTimerCb => setTimeout(optionClickTimerCb, 140));
        } catch (optionClickErr) {}
      }
      return didClickOption;
    }
    if (questionType2 === "TRUE_FALSE_MATRIX") {
      const tfAnswers2 = Array.isArray(qData2.tf_answers) ? qData2.tf_answers : [];
      const matrixRows = Array.from(targetQuestionEl.querySelectorAll("tr, li, div"));
      const tfRowEls4 = matrixRows.filter(rowCandidate => {
        const rowControls = Array.from(rowCandidate.querySelectorAll("button, label, [role=\"radio\"], [role=\"button\"]"));
        const hasTrueButton = rowControls.some(trueCtrlCandidate => /^\s*(đúng|đ)\s*$/i.test((trueCtrlCandidate.textContent || "").trim()));
        const hasFalseButton = rowControls.some(falseCtrlCandidate => /^\s*(sai|s)\s*$/i.test((falseCtrlCandidate.textContent || "").trim()));
        return hasTrueButton && hasFalseButton;
      }).filter((rowNode, rowIndex, rowList) => !rowList.some(otherRow => otherRow !== rowNode && rowNode.contains(otherRow)));
      let didClickRow = false;
      for (let matrixRowIdx = 0; matrixRowIdx < tfAnswers2.length; matrixRowIdx++) {
        const tfAnswer = tfAnswers2[matrixRowIdx];
        const answerRowText = normalizeAnswerText(tfAnswer.text || "");
        const matchedRow = tfRowEls4.find(rowSearchEl => answerRowText && normalizeAnswerText(rowSearchEl.textContent || "").includes(answerRowText)) || tfRowEls4[matrixRowIdx];
        if (!matchedRow) {
          continue;
        }
        const rowButtons = Array.from(matchedRow.querySelectorAll("button, label, [role=\"radio\"], [role=\"button\"]"));
        const answerRegex = tfAnswer.is_correct ? /^\s*(đúng|đ)\s*$/i : /^\s*(sai|s)\s*$/i;
        const targetTfButton = rowButtons.find(buttonCandidate => answerRegex.test((buttonCandidate.textContent || "").trim()));
        if (targetTfButton) {
          targetTfButton.click();
          didClickRow = true;
          await new Promise(rowClickTimerCb => setTimeout(rowClickTimerCb, 120));
        }
      }
      return didClickRow;
    }
    if (questionType2 === "SHORT_ANSWER") {
      const shortFillText = String(qData2.fill_value || qData2.fill_answers && qData2.fill_answers[0] || qData2.correct_answer || "").trim();
      const shortAnswerField = targetQuestionEl.querySelector("input:not([type=\"hidden\"]):not([type=\"radio\"]):not([type=\"checkbox\"]), textarea");
      if (shortAnswerField && shortFillText) {
        try {
          setNativeInputValue(shortAnswerField, shortFillText);
        } catch (shortFillErr) {
          shortAnswerField.value = shortFillText;
          shortAnswerField.dispatchEvent(new Event("input", {
            bubbles: true
          }));
          shortAnswerField.dispatchEvent(new Event("change", {
            bubbles: true
          }));
        }
        return true;
      }
    }
    return false;
  }

  function markQlmsQuestions() {
    if (!answersList || answersList.length === 0) {
      return false;
    }
    const qlmsQuestions2 = answersList.filter(qlmsQuestion => qlmsQuestion && qlmsQuestion.is_qlms);
    if (qlmsQuestions2.length === 0) {
      return false;
    }
    const hasQlmsQuestionEls = Boolean(document.getElementById("question-1") || document.querySelector("[id^=\"question-\"]"));
    const qlmsAnswerBoxes = Array.from(document.querySelectorAll("[title*=\"Đáp án \"]")).filter(qlmsBoxFilterEl => !qlmsBoxFilterEl.classList.contains("olm-green-dot"));
    if (!hasQlmsQuestionEls && qlmsAnswerBoxes.length > 0) {
      const orderBoxMap = new Map();
      const groupedBoxes = [];
      for (const qlmsAnswerBoxNode of qlmsAnswerBoxes) {
        let boxAncestor = qlmsAnswerBoxNode.parentElement;
        let climbDepth = 0;
        let foundOrder = null;
        while (boxAncestor && climbDepth < 5) {
          const ancestorText = (boxAncestor.textContent || "").trim();
          const orderMatch = ancestorText.match(/Câu\s*(\d+)/i);
          if (orderMatch && ancestorText.length < 300) {
            foundOrder = parseInt(orderMatch[1], 10);
            break;
          }
          boxAncestor = boxAncestor.parentElement;
          climbDepth++;
        }
        if (foundOrder !== null) {
          if (!orderBoxMap.has(foundOrder)) {
            orderBoxMap.set(foundOrder, []);
          }
          orderBoxMap.get(foundOrder).push(qlmsAnswerBoxNode);
        } else {
          const boxParentEl = qlmsAnswerBoxNode.parentElement;
          let parentGroup = groupedBoxes.find(groupItem => groupItem.parent === boxParentEl);
          if (!parentGroup) {
            parentGroup = {
              parent: boxParentEl,
              boxes: []
            };
            groupedBoxes.push(parentGroup);
          }
          parentGroup.boxes.push(qlmsAnswerBoxNode);
        }
      }
      qlmsQuestions2.forEach((qlmsItem, qlmsIndex) => {
        const qlmsOrder = Number(qlmsItem.order || qlmsIndex + 1);
        const qlmsType = String(qlmsItem.type || "SINGLE_CHOICE").toUpperCase();
        if (qlmsType === "SINGLE_CHOICE" || qlmsType === "MULTIPLE_CHOICE") {
          const targetBoxes = orderBoxMap.get(qlmsOrder) || (groupedBoxes[qlmsOrder - 1] ? groupedBoxes[qlmsOrder - 1].boxes : []);
          const qlmsLabels = Array.isArray(qlmsItem.correct_labels) && qlmsItem.correct_labels.length > 0 ? qlmsItem.correct_labels.map(correctLabelItem => String(correctLabelItem).trim().toUpperCase()) : Array.isArray(qlmsItem.correct_indices) ? qlmsItem.correct_indices.map(correctIdxItem => String.fromCharCode(65 + Number(correctIdxItem))) : [];
          let isHitFound = false;
          if (targetBoxes && targetBoxes.length > 0 && qlmsLabels.length > 0) {
            for (const targetBoxEl of targetBoxes) {
              const qlmsBoxTitle = String(targetBoxEl.getAttribute("title") || "");
              const boxLabelText = (targetBoxEl.textContent || "").trim().toUpperCase();
              const isBoxMatch = qlmsLabels.some(wantedLabel => {
                const labelRegex = new RegExp("Đáp án\\s*" + wantedLabel + "(?:\\b|$)", "i");
                return labelRegex.test(qlmsBoxTitle) || boxLabelText === wantedLabel;
              });
              if (isBoxMatch) {
                targetBoxEl.classList.add("olm-qlms-file-hit");
                if (!targetBoxEl.querySelector(".olm-green-dot")) {
                  markQuestionIndicator(targetBoxEl, false);
                }
                isHitFound = true;
              }
            }
          }
          if (!isHitFound && qlmsItem.correct_answer) {
            const tipQuestionEl = findQuestionByNumber(qlmsOrder);
            if (tipQuestionEl) {
              appendTipBadge(tipQuestionEl, qlmsItem.correct_answer);
            }
          }
          return;
        }
        const shortQuestionEl = findQuestionByNumber(qlmsOrder);
        if (!shortQuestionEl) {
          return;
        }
        if (qlmsType === "SHORT_ANSWER") {
          const fillInputEl3 = shortQuestionEl.querySelector("input:not([type=\"hidden\"]):not([type=\"radio\"]):not([type=\"checkbox\"]), textarea");
          const fillAnswerStr = String(qlmsItem.fill_value || qlmsItem.correct_answer || "").trim();
          if (fillAnswerStr) {
            appendFillBadge(shortQuestionEl, fillInputEl3, fillAnswerStr);
          }
        } else if (qlmsItem.correct_answer) {
          appendTipBadge(shortQuestionEl, qlmsItem.correct_answer);
        }
      });
      return true;
    }
    qlmsQuestions2.forEach((questionItem2, questionIdx2) => {
      const itemOrder = Number(questionItem2.order || questionIdx2 + 1);
      const itemQuestionEl = findQuestionByNumber(itemOrder);
      if (!itemQuestionEl) {
        return;
      }
      const itemType = String(questionItem2.type || "SINGLE_CHOICE").toUpperCase();
      const headingEl = itemQuestionEl.querySelector("h1, h2, h3, h4, h5, h6, .MuiTypography-subtitle1, .MuiTypography-body1, p, div") || itemQuestionEl;
      if (itemType === "SINGLE_CHOICE" || itemType === "MULTIPLE_CHOICE") {
        const itemOptions = collectAnswerOptions(itemQuestionEl);
        const itemLabels = Array.isArray(questionItem2.correct_labels) && questionItem2.correct_labels.length > 0 ? questionItem2.correct_labels.map(labelEntry => String(labelEntry).trim().toUpperCase()) : questionItem2.correct_label ? [String(questionItem2.correct_label).trim().toUpperCase()] : [];
        const itemMatches = findCorrectOptions(itemOptions, questionItem2);
        itemMatches.forEach(matchedOptionEl => {
          matchedOptionEl.classList.add("olm-qlms-file-hit");
          if (!matchedOptionEl.querySelector(".olm-green-dot")) {
            markQuestionIndicator(matchedOptionEl, false);
          }
        });
        if (itemMatches.length === 0 && (questionItem2.correct_answer || itemLabels.length > 0)) {
          appendTipBadge(headingEl, "Đáp án: " + (questionItem2.correct_answer || itemLabels.join(", ")));
        }
        return;
      }
      if (itemType === "TRUE_FALSE_MATRIX") {
        const tfItems2 = Array.isArray(questionItem2.tf_answers) ? questionItem2.tf_answers : [];
        let tfMatchCount = 0;
        if (tfItems2.length > 0) {
          const tfNodes = Array.from(itemQuestionEl.querySelectorAll("tr, li, div"));
          const tfRowNodes = tfNodes.filter(tfRowNode => {
            const tfControls = Array.from(tfRowNode.querySelectorAll("button, label, [role=\"radio\"], [role=\"button\"]"));
            const tfHasTrue = tfControls.some(trueCtrlCandidate2 => /^\s*(đúng|đ)\s*$/i.test((trueCtrlCandidate2.textContent || "").trim()));
            const tfHasFalse = tfControls.some(falseTestCtrl => /^\s*(sai|s)\s*$/i.test((falseTestCtrl.textContent || "").trim()));
            return tfHasTrue && tfHasFalse;
          }).filter((tfOuterRow, tfRowIndex, tfRowList) => !tfRowList.some(tfInnerRow => tfInnerRow !== tfOuterRow && tfOuterRow.contains(tfInnerRow)));
          if (tfRowNodes.length >= tfItems2.length) {
            tfItems2.forEach((tfEntry, tfIdx) => {
              const tfText = normalizeAnswerText(tfEntry.text || "");
              let tfMatchedRow = tfRowNodes.find(tfRowCandidate3 => tfText && normalizeAnswerText(tfRowCandidate3.textContent || "").includes(tfText)) || tfRowNodes[tfIdx];
              if (!tfMatchedRow) {
                return;
              }
              const entryControls = Array.from(tfMatchedRow.querySelectorAll("button, label, [role=\"radio\"], [role=\"button\"]"));
              const tfRegex = tfEntry.is_correct ? /^\s*(đúng|đ)\s*$/i : /^\s*(sai|s)\s*$/i;
              const tfTargetCtrl = entryControls.find(tfCtrlCandidate => tfRegex.test((tfCtrlCandidate.textContent || "").trim()));
              if (tfTargetCtrl) {
                if (!tfTargetCtrl.querySelector(".olm-green-dot")) {
                  markQuestionIndicator(tfTargetCtrl, false);
                }
                tfMatchCount++;
              }
            });
          }
        }
        if (tfMatchCount < tfItems2.length && questionItem2.correct_answer) {
          appendTipBadge(headingEl, questionItem2.correct_answer);
        }
        return;
      }
      if (itemType === "SHORT_ANSWER") {
        const shortAnswerText = String(questionItem2.fill_value || questionItem2.fill_answers && questionItem2.fill_answers[0] || questionItem2.correct_answer || "").trim();
        if (!shortAnswerText) {
          return;
        }
        const shortInputEl = itemQuestionEl.querySelector("input:not([type=\"hidden\"]):not([type=\"radio\"]):not([type=\"checkbox\"]), textarea");
        appendFillBadge(headingEl, shortInputEl, shortAnswerText);
        return;
      }
      if (questionItem2.correct_answer) {
        appendTipBadge(headingEl, questionItem2.correct_answer);
      }
    });
    return true;
  }

  function runQuestionMarking() {
    applyAntiCopyFix();
    if (!extConfig.enabled || extConfig.stealthMode) {
      clearIndicatorMarkers();
      return;
    }
    if (validAnswerSet.size === 0 && answerMap.size === 0 && answersList.length === 0) {
      return;
    }
    if (isMarkingQuestions) {
      return;
    }
    isMarkingQuestions = true;
    try {
      if (isQlmsHost() || answersList.some(qlmsCandidate => qlmsCandidate && qlmsCandidate.is_qlms)) {
        if (markQlmsQuestions()) {
          return;
        }
      }
      const pdfContainerEl = document.getElementById("view-categories-pdf-container") || document.querySelector(".q-handle-fc, .q-handle-tf, .q-handle-dg");
      if (pdfContainerEl) {
        answersList.forEach(questionEntry3 => {
          const questionQid = String(questionEntry3.qid || "");
          if (questionQid.startsWith("pdf_fc_")) {
            const fcIndexStr = questionQid.replace("pdf_fc_", "");
            const fcCorrectIdx = Array.isArray(questionEntry3.correct_indices) ? questionEntry3.correct_indices[0] : 0;
            const fcHandles2 = queryAllDeep(".q-handle-fc");
            const fcHandleEl = fcHandles2[parseInt(fcIndexStr, 10) - 1] || document.querySelector(`[data-id="fc-${fcIndexStr}"]`);
            if (fcHandleEl) {
              const fcChoiceEl = fcHandleEl.querySelector(`[data-id="${fcCorrectIdx}"]`);
              if (fcChoiceEl) {
                markQuestionIndicator(fcChoiceEl);
              }
            }
          } else if (questionQid.startsWith("pdf_tf_")) {
            const tfIndexStr = questionQid.replace("pdf_tf_", "");
            const tfLetters2 = ["A", "B", "C", "D"];
            const tfAnswerList2 = questionEntry3.tf_answers || [];
            tfLetters2.forEach((tfLetter2, tfLetterIdx) => {
              const tfCellEl = document.getElementById(`tf-${tfIndexStr}-${tfLetter2}`) || document.querySelector(`[data-id="tf-${tfIndexStr}-${tfLetter2}"]`);
              if (tfCellEl) {
                const isTfCorrect2 = tfAnswerList2[tfLetterIdx] ? tfAnswerList2[tfLetterIdx].is_correct : true;
                const tfValueStr2 = isTfCorrect2 ? "1" : "0";
                const tfChoiceEl = tfCellEl.querySelector(`[data-id="${tfValueStr2}"]`);
                if (tfChoiceEl) {
                  markQuestionIndicator(tfChoiceEl);
                }
              }
            });
          } else if (questionQid.startsWith("pdf_dg_") || questionQid.startsWith("pdf_nrq_")) {
            const isNrqType = questionQid.startsWith("pdf_nrq_");
            const dgIndexStr = questionQid.replace("pdf_dg_", "").replace("pdf_nrq_", "");
            const dgAnswerText = String(questionEntry3.correct_answer || questionEntry3.fill_value || questionEntry3.fill_answers && questionEntry3.fill_answers[0] || questionEntry3.correct_texts && questionEntry3.correct_texts[0] || "").trim();
            if (!dgAnswerText) {
              return;
            }
            const dgContainerEl = document.getElementById(isNrqType ? `nrq-${dgIndexStr}` : `dg-${dgIndexStr}`) || document.querySelector(`[data-id="${isNrqType ? "nrq" : "dg"}-${dgIndexStr}"]`) || document.querySelector(`.q-handle-${isNrqType ? "nrq" : "dg"}[data-id="${isNrqType ? "nrq" : "dg"}-${dgIndexStr}"]`) || queryAllDeep(`.q-handle-${isNrqType ? "nrq" : "dg"}`)[parseInt(dgIndexStr, 10) - 1];
            const dgInputEl = document.getElementById(`textarea-dg-${dgIndexStr}`) || document.querySelector(`[data-id="dg-${dgIndexStr}"] textarea, [data-id="dg-${dgIndexStr}"] input, #dg-${dgIndexStr} textarea, #dg-${dgIndexStr} input`) || dgContainerEl && dgContainerEl.querySelector("textarea, input");
            if (dgContainerEl && !dgContainerEl.querySelector(".olm-pdf-dg-badge")) {
              const badgeAnchorEl = dgContainerEl.querySelector(".handle-q-index") || dgContainerEl.querySelector(".tw-flex") || dgContainerEl;
              const dgBadgeEl = document.createElement("span");
              dgBadgeEl.className = "olm-pdf-dg-badge";
              dgBadgeEl.style.cssText = "display: inline-flex; align-items: center; gap: 4px; margin-left: 8px; padding: 2px 8px; background: #ecfdf5; border: 1px solid #10b981; border-radius: 6px; color: #047857; font-size: 13px; font-weight: 700; cursor: pointer; transition: all 0.2s; box-shadow: 0 1px 2px rgba(16,185,129,0.2);";
              dgBadgeEl.title = "Bấm vào để tự động điền đáp án này!";
              dgBadgeEl.innerHTML = `<span style="font-size:13px;">🎯</span> Đáp án: <span style="text-decoration: underline; font-weight:800;">${dgAnswerText}</span>`;
              dgBadgeEl.addEventListener("mouseenter", () => {
                dgBadgeEl.style.background = "#d1fae5";
                dgBadgeEl.style.transform = "scale(1.03)";
              });
              dgBadgeEl.addEventListener("mouseleave", () => {
                dgBadgeEl.style.background = "#ecfdf5";
                dgBadgeEl.style.transform = "scale(1)";
              });
              dgBadgeEl.addEventListener("click", dgBadgeClickEvt => {
                dgBadgeClickEvt.preventDefault();
                dgBadgeClickEvt.stopPropagation();
                const activeInputEl = dgInputEl || dgContainerEl.querySelector("textarea, input");
                if (activeInputEl) {
                  setNativeInputValue(activeInputEl, dgAnswerText);
                  activeInputEl.value = dgAnswerText;
                  activeInputEl.dispatchEvent(new Event("input", {
                    bubbles: true,
                    composed: true
                  }));
                  activeInputEl.dispatchEvent(new Event("change", {
                    bubbles: true,
                    composed: true
                  }));
                  activeInputEl.dispatchEvent(new Event("blur", {
                    bubbles: true,
                    composed: true
                  }));
                  showStealthToast(`✅ Đã tự động điền Câu ${dgIndexStr}: ${dgAnswerText}`, true);
                }
              });
              if (badgeAnchorEl && badgeAnchorEl.parentNode && badgeAnchorEl !== dgContainerEl) {
                badgeAnchorEl.parentNode.insertBefore(dgBadgeEl, badgeAnchorEl.nextSibling);
              } else if (dgInputEl && dgInputEl.parentNode) {
                dgInputEl.parentNode.insertBefore(dgBadgeEl, dgInputEl);
              } else {
                dgContainerEl.appendChild(dgBadgeEl);
              }
            }
          }
        });
      }
      const quizEls = Array.from(document.querySelectorAll("#main-contest .quizx"));
      if (quizEls.length > 0) {
        const orderLookup = collectQuizIds(false);
        quizEls.forEach(quizEl => {
          const dataIdAttr3 = quizEl.getAttribute("data-id");
          const quizQid = extractQuestionIdentifier(quizEl);
          let foundQuestion = null;
          if (quizQid && answerMap.has(quizQid)) {
            foundQuestion = answerMap.get(quizQid);
          } else if (dataIdAttr3 !== null && dataIdAttr3 !== undefined) {
            const dataIdNum = parseInt(dataIdAttr3, 10);
            if (orderLookup[dataIdNum] && answerMap.has(orderLookup[dataIdNum])) {
              foundQuestion = answerMap.get(orderLookup[dataIdNum]);
            } else if (dataIdNum >= 0 && dataIdNum < answersList.length) {
              foundQuestion = answersList[dataIdNum];
            }
          }
          if (!foundQuestion) {
            foundQuestion = findQuestionIdForElement(quizEl);
          }
          markQuestionElement(quizEl, foundQuestion);
        });
      }
      const isVisibleQuestionEl = candidateQuestionEl => {
        if (!candidateQuestionEl) {
          return false;
        }
        if (candidateQuestionEl.closest && candidateQuestionEl.closest("#main-contest")) {
          return false;
        }
        if (candidateQuestionEl.closest && candidateQuestionEl.closest("#cate-static-container[style*=\"display: none\"], #cate-static-container[style*=\"display:none\"], #cate-static-container.d-none, .box-list-static-question[style*=\"display: none\"], .box-list-static-question[style*=\"display:none\"], .box-list-static-question.d-none, [style*=\"display: none\"], [style*=\"display:none\"], .d-none, .tw-hidden")) {
          return false;
        }
        if (candidateQuestionEl.offsetParent === null && candidateQuestionEl.tagName !== "DEFAULT-ROOT") {
          return false;
        }
        return true;
      };
      const questionContainers = queryAllDeep(".itemx.q-view-itemx.question, .question-item, .card-question, .theory-quiz-block, div[data-quiz-id]").filter(isVisibleQuestionEl);
      const topQuestionEls = questionContainers.filter(outerQuestionEl => {
        return !questionContainers.some(innerQuestionEl => innerQuestionEl !== outerQuestionEl && innerQuestionEl.contains(outerQuestionEl));
      });
      const defaultRootEls = queryAllDeep("default-root").filter(rootCandidateEl => {
        if (!rootCandidateEl) {
          return false;
        }
        if (rootCandidateEl.closest && rootCandidateEl.closest("#cate-static-container[style*=\"display: none\"], #cate-static-container[style*=\"display:none\"], #cate-static-container.d-none, .box-list-static-question[style*=\"display: none\"], .box-list-static-question.d-none, [style*=\"display: none\"], [style*=\"display:none\"], .d-none, .tw-hidden")) {
          return false;
        }
        return true;
      });
      if (topQuestionEls.length > 1) {
        const rootOrderLookup = collectQuizIds(true);
        topQuestionEls.forEach((sectionQuestionEl, sectionIndex) => {
          let sectionQuestionData = null;
          let sectionQid = extractQuestionIdentifier(sectionQuestionEl);
          if (sectionQid && answerMap.has(String(sectionQid).trim())) {
            sectionQuestionData = answerMap.get(String(sectionQid).trim());
          } else if (rootOrderLookup[sectionIndex] && answerMap.has(rootOrderLookup[sectionIndex])) {
            sectionQuestionData = answerMap.get(rootOrderLookup[sectionIndex]);
          } else if (sectionIndex < answersList.length) {
            sectionQuestionData = answersList[sectionIndex];
          }
          if (!sectionQuestionData) {
            sectionQuestionData = findQuestionIdForElement(sectionQuestionEl);
          }
          markQuestionElement(sectionQuestionEl, sectionQuestionData);
        });
      } else if (defaultRootEls.length > 1) {
        defaultRootEls.forEach((rootEl3, rootIndex) => {
          const rootQuestionData = findQuestionIdForElement(rootEl3) || answersList[rootIndex] || null;
          markQuestionElement(rootEl3, rootQuestionData);
        });
      } else if (quizEls.length === 0) {
        const markRootEl = (defaultRootEls.length === 1 ? defaultRootEls[0] : null) || (topQuestionEls.length === 1 ? topQuestionEls[0] : null) || document.getElementById("exam-hierarchy-container") || document.querySelector(".main-contest-exam-hierarchy") || document.getElementById("main-contest-exam-hierarchy") || document.getElementById("exam-content-wrapper") || document.getElementById("exam-paper-container") || document.getElementById("question-container") || document.querySelector(".question-container") || document.querySelector(".question-ui") || document.querySelector("default-root") || document.body || document;
        const rootData = findQuestionIdForElement(markRootEl);
        markQuestionElement(markRootEl, rootData);
      }
    } catch (markErr) {
      console.warn("[OLM Indicator] Lỗi markQuestionsInDOM:", markErr);
    } finally {
      isMarkingQuestions = false;
    }
  }

  function syncOverlayVisibility() {
    clearIndicatorMarkers();
    if (!extConfig.stealthMode && extConfig.enabled) {
      runQuestionMarking();
    }
  }
  let toastTimerId = null;

  function showStealthToast(toastText, isSuccess) {
    let toastEl = document.getElementById("olm-stealth-hud-toast");
    if (toastEl) {
      toastEl.remove();
    }
    if (toastTimerId) {
      clearTimeout(toastTimerId);
    }
    toastEl = document.createElement("div");
    toastEl.id = "olm-stealth-hud-toast";
    toastEl.textContent = toastText;
    toastEl.style.cssText = `
      position: fixed !important;
      bottom: 20px !important;
      right: 20px !important;
      background: rgba(15, 23, 42, 0.94) !important;
      color: ${isSuccess ? "#10b981" : "#cbd5e1"} !important;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
      font-size: 12px !important;
      font-weight: 600 !important;
      padding: 7px 16px !important;
      border-radius: 20px !important;
      border: 1px solid ${isSuccess ? "rgba(16, 185, 129, 0.4)" : "rgba(148, 163, 184, 0.3)"} !important;
      box-shadow: 0 8px 24px rgba(0,0,0,0.45) !important;
      z-index: 2147483647 !important;
      pointer-events: none !important;
      transition: opacity 0.25s ease, transform 0.25s ease !important;
      opacity: 1 !important;
      transform: translateY(0) !important;
    `;
    (document.body || document.documentElement).appendChild(toastEl);
    toastTimerId = setTimeout(() => {
      toastEl.style.opacity = "0";
      toastEl.style.transform = "translateY(8px)";
      setTimeout(() => {
        if (toastEl && toastEl.parentNode) {
          toastEl.remove();
        }
      }, 300);
    }, 1200);
  }

  function toggleStealthMode() {
    extConfig.stealthMode = !extConfig.stealthMode;
    updateIndicatorStyles();
    if (extConfig.stealthMode) {
      clearIndicatorMarkers();
      updateStealthPill();
      const existingToast = document.getElementById("olm-stealth-hud-toast");
      if (existingToast) {
        existingToast.remove();
      }
    } else {
      updateStealthPill();
      runQuestionMarking();
      showStealthToast("⚡ Đã hiện chỉ điểm đáp án", true);
    }
    window.postMessage({
      type: "OLM_SAVE_CONFIG",
      config: {
        stealthMode: extConfig.stealthMode
      }
    }, "*");
  }
  let isAutoSolving = false;
  let autoSolveAbortCtrl = null;
  let submitCountdownTimer = null;

  function stopAutoSolve(switchToStealth = false) {
    if (!isAutoSolving && !submitCountdownTimer) {
      return false;
    }
    isAutoSolving = false;
    if (submitCountdownTimer) {
      clearInterval(submitCountdownTimer);
      submitCountdownTimer = null;
    }
    if (autoSolveAbortCtrl) {
      try {
        autoSolveAbortCtrl.abort();
      } catch (abortErr) {}
      autoSolveAbortCtrl = null;
    }
    const autoModal = document.getElementById("olm-auto-modal");
    if (autoModal) {
      autoModal.style.display = "none";
    }
    if (switchToStealth) {
      extConfig.stealthMode = true;
      updateIndicatorStyles();
      clearIndicatorMarkers();
      updateStealthPill();
      const stealthToast = document.getElementById("olm-stealth-hud-toast");
      if (stealthToast) {
        stealthToast.remove();
      }
      window.postMessage({
        type: "OLM_SAVE_CONFIG",
        config: {
          stealthMode: true
        }
      }, "*");
    } else {
      showStealthToast("🛑 Đã dừng tự động làm bài!", false);
    }
    return true;
  }

  function handleShortcutKey(keyEvt2) {
    const keyName2 = (keyEvt2.key || "").toLowerCase();
    const keyCodeName = keyEvt2.code || "";
    const isStopKey = keyName2 === "escape" || keyCodeName === "Escape";
    const isStopCombo = keyEvt2.altKey && (keyName2 === "q" || keyCodeName === "KeyQ") || keyEvt2.ctrlKey && keyEvt2.shiftKey && (keyName2 === "q" || keyCodeName === "KeyQ");
    if (isAutoSolving || submitCountdownTimer) {
      if (isStopKey || isStopCombo) {
        keyEvt2.preventDefault();
        keyEvt2.stopPropagation();
        stopAutoSolve(true);
        return;
      }
    }
    const isToggleCombo = keyEvt2.altKey && (keyName2 === "s" || keyCodeName === "KeyS") || keyEvt2.ctrlKey && keyEvt2.shiftKey && (keyName2 === "s" || keyCodeName === "KeyS");
    if (isToggleCombo) {
      keyEvt2.preventDefault();
      keyEvt2.stopPropagation();
      extConfig.enabled = !extConfig.enabled;
      updateIndicatorStyles();
      if (!extConfig.enabled) {
        clearIndicatorMarkers();
        showStealthToast("⏸️ Đã TẮT tiện ích OLM Helper (Bấm Alt+S để bật lại)", false);
      } else {
        runQuestionMarking();
        showStealthToast("▶️ Đã BẬT tiện ích OLM Helper", true);
      }
      updateStealthPill();
      window.postMessage({
        type: "OLM_SAVE_CONFIG",
        config: {
          enabled: extConfig.enabled
        }
      }, "*");
      return;
    }
    const isStealthCtrlCombo = keyEvt2.ctrlKey && keyEvt2.shiftKey && (keyName2 === "h" || keyName2 === "x" || keyCodeName === "KeyH" || keyCodeName === "KeyX");
    const isStealthAltCombo = keyEvt2.altKey && (keyName2 === "h" || keyName2 === "x" || keyCodeName === "KeyH" || keyCodeName === "KeyX");
    const isF9Key = keyCodeName === "F9" || keyName2 === "f9";
    if (isStealthCtrlCombo || isStealthAltCombo || isF9Key) {
      keyEvt2.preventDefault();
      keyEvt2.stopPropagation();
      if (isAutoSolving || submitCountdownTimer) {
        stopAutoSolve(true);
      } else {
        toggleStealthMode();
      }
    }
  }
  window.addEventListener("keydown", handleShortcutKey, true);
  document.addEventListener("keydown", handleShortcutKey, true);

  function createStealthPill() {
    if (document.getElementById("olm-stealth-pill")) {
      return;
    }
    const pillEl = document.createElement("div");
    pillEl.id = "olm-stealth-pill";
    pillEl.className = extConfig.stealthMode ? "minimized" : "expanded";
    let isDraggingTouch = false;
    let touchStartX = 0;
    let touchStartY = 0;
    let pillStartLeft = 0;
    let pillStartTop = 0;
    let didTouchMove = false;
    pillEl.addEventListener("pointerdown", pointerEvt => {
      if (pointerEvt.target && (pointerEvt.target.closest("#olm-btn-open-auto") || pointerEvt.target.id === "olm-btn-open-auto")) {
        return;
      }
      pointerEvt.stopPropagation();
    });
    pillEl.addEventListener("touchstart", touchStartEvt => {
      if (touchStartEvt.target && (touchStartEvt.target.closest("#olm-btn-open-auto") || touchStartEvt.target.id === "olm-btn-open-auto")) {
        isDraggingTouch = false;
        return;
      }
      touchStartEvt.stopPropagation();
      if (touchStartEvt.touches.length !== 1) {
        return;
      }
      const firstTouch = touchStartEvt.touches[0];
      touchStartX = firstTouch.clientX;
      touchStartY = firstTouch.clientY;
      const pillRect = pillEl.getBoundingClientRect();
      pillStartLeft = pillRect.left;
      pillStartTop = pillRect.top;
      didTouchMove = false;
      isDraggingTouch = true;
    }, {
      passive: false
    });
    window.addEventListener("touchmove", touchMoveEvt => {
      if (!isDraggingTouch || touchMoveEvt.touches.length !== 1) {
        return;
      }
      const activeTouch = touchMoveEvt.touches[0];
      const deltaX = activeTouch.clientX - touchStartX;
      const deltaY = activeTouch.clientY - touchStartY;
      if (Math.hypot(deltaX, deltaY) > 8) {
        didTouchMove = true;
        pillEl.style.bottom = "auto";
        pillEl.style.right = "auto";
        const nextLeft = Math.max(8, Math.min(window.innerWidth - pillEl.offsetWidth - 8, pillStartLeft + deltaX));
        const nextTop = Math.max(8, Math.min(window.innerHeight - pillEl.offsetHeight - 8, pillStartTop + deltaY));
        pillEl.style.left = `${nextLeft}px`;
        pillEl.style.top = `${nextTop}px`;
      }
    }, {
      passive: true
    });
    window.addEventListener("touchend", touchEndEvt => {
      if (!isDraggingTouch) {
        return;
      }
      isDraggingTouch = false;
      if (!didTouchMove) {
        if (touchEndEvt.target && (touchEndEvt.target.closest("#olm-btn-open-auto") || touchEndEvt.target.id === "olm-btn-open-auto")) {
          return;
        }
        touchEndEvt.preventDefault();
        touchEndEvt.stopPropagation();
        toggleStealthMode();
      }
    }, {
      passive: false
    });
    pillEl.addEventListener("click", pillClickEvt => {
      if (pillClickEvt.target && (pillClickEvt.target.closest("#olm-btn-open-auto") || pillClickEvt.target.id === "olm-btn-open-auto")) {
        return;
      }
      pillClickEvt.preventDefault();
      pillClickEvt.stopPropagation();
      if (didTouchMove) {
        didTouchMove = false;
        return;
      }
      toggleStealthMode();
    });
    const mountParent = document.body || document.documentElement;
    if (mountParent) {
      mountParent.appendChild(pillEl);
      updateStealthPill();
    }
  }

  function updateStealthPill() {
    const pillNode = document.getElementById("olm-stealth-pill");
    if (!pillNode) {
      return;
    }
    if (extConfig.hidePill || !extConfig.enabled) {
      pillNode.style.display = "none";
      pillNode.style.visibility = "hidden";
      pillNode.style.opacity = "0";
      pillNode.style.pointerEvents = "none";
      return;
    }
    pillNode.style.display = "inline-flex";
    pillNode.style.visibility = "visible";
    pillNode.style.pointerEvents = "auto";
    if (extConfig.stealthMode) {
      pillNode.className = "minimized";
      pillNode.style.opacity = "0.01";
      pillNode.style.background = "transparent";
      pillNode.style.border = "none";
      pillNode.style.boxShadow = "none";
      pillNode.innerHTML = "";
      pillNode.title = "Vùng chạm tàng hình: Nhấn để hiện lại tiện ích & đáp án";
      return;
    }
    pillNode.className = "expanded";
    pillNode.style.opacity = "1";
    pillNode.style.background = "rgba(15, 23, 42, 0.92)";
    pillNode.style.boxShadow = "0 4px 16px rgba(0,0,0,0.45)";
    pillNode.innerHTML = "● OLM Helper: SẴN SÀNG <button id=\"olm-btn-open-auto\" style=\"margin-left:8px;background:rgba(16,185,129,0.25);border:1px solid #10b981;color:#6ee7b7;border-radius:12px;padding:2px 8px;font-size:10px;font-weight:700;cursor:pointer;\">⚡ Tự làm</button> <span style=\"opacity:0.65;font-size:10px;margin-left:4px;\">[Chạm để ẩn]</span>";
    pillNode.style.color = extConfig.dotColor || "#10b981";
    pillNode.style.border = `1px solid ${extConfig.dotColor || "#10b981"}55`;
    pillNode.title = licenseState.message + " (Phím tắt: Alt+X hoặc F9 để ẩn/hiện tàng hình, Esc hoặc Alt+Q để dừng tự làm)";
    const autoSolveBtn = pillNode.querySelector("#olm-btn-open-auto");
    if (autoSolveBtn) {
      const handleAutoSolveClick = autoSolveClickEvt => {
        autoSolveClickEvt.preventDefault();
        autoSolveClickEvt.stopPropagation();
        if (typeof autoSolveClickEvt.stopImmediatePropagation === "function") {
          autoSolveClickEvt.stopImmediatePropagation();
        }
        openAutoSolveModal();
      };
      autoSolveBtn.onclick = handleAutoSolveClick;
      autoSolveBtn.ontouchend = handleAutoSolveClick;
    }
  }

  function openAutoSolveModal() {
    let modalEl = document.getElementById("olm-auto-modal");
    if (modalEl) {
      modalEl.style.display = "flex";
      return;
    }
    modalEl = document.createElement("div");
    modalEl.id = "olm-auto-modal";
    modalEl.style.cssText = "\n      position: fixed !important;\n      inset: 0 !important;\n      background: rgba(10, 15, 30, 0.75) !important;\n      backdrop-filter: blur(8px) !important;\n      -webkit-backdrop-filter: blur(8px) !important;\n      z-index: 2147483647 !important;\n      display: flex !important;\n      align-items: center !important;\n      justify-content: center !important;\n      padding: 16px !important;\n      font-family: system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif !important;\n    ";
    modalEl.innerHTML = "\n      <div style=\"background: #0f172a; border: 1px solid rgba(16, 185, 129, 0.4); border-radius: 20px; padding: 22px; max-width: 360px; width: 100%; color: #f8fafc; box-shadow: 0 20px 40px rgba(0,0,0,0.6); position: relative;\">\n        <div style=\"display:flex; align-items:center; gap:8px; margin-bottom:14px;\">\n          <span style=\"font-size:20px;\">⚡</span>\n          <div>\n            <div style=\"font-size:14px; font-weight:800; color:#34d399;\">TỰ ĐỘNG CHỌN ĐÁP ÁN</div>\n            <div style=\"font-size:10px; color:#94a3b8;\">Logic tính toán & giải mã 100% trên Server</div>\n          </div>\n        </div>\n\n        <div style=\"margin-bottom:12px;\">\n          <label style=\"display:flex; justify-content:space-between; font-size:11px; font-weight:700; color:#cbd5e1; margin-bottom:5px;\">\n            <span>Điểm số mục tiêu:</span>\n            <span id=\"olm-auto-score-val\" style=\"color:#f59e0b; font-family:monospace;\">10.0 / 10đ</span>\n          </label>\n          <div style=\"display:flex; gap:4px; margin-bottom:6px;\">\n            <button type=\"button\" class=\"olm-score-btn\" data-val=\"10.0\" style=\"flex:1; padding:5px 0; background:rgba(16,185,129,0.2); border:1px solid #10b981; color:#34d399; font-weight:800; font-size:11px; border-radius:8px; cursor:pointer;\">10đ</button>\n            <button type=\"button\" class=\"olm-score-btn\" data-val=\"9.0\" style=\"flex:1; padding:5px 0; background:#1e293b; border:1px solid rgba(255,255,255,0.1); color:#94a3b8; font-weight:600; font-size:11px; border-radius:8px; cursor:pointer;\">9đ</button>\n            <button type=\"button\" class=\"olm-score-btn\" data-val=\"8.0\" style=\"flex:1; padding:5px 0; background:#1e293b; border:1px solid rgba(255,255,255,0.1); color:#94a3b8; font-weight:600; font-size:11px; border-radius:8px; cursor:pointer;\">8đ</button>\n          </div>\n          <input type=\"number\" id=\"olm-auto-score-input\" min=\"1\" max=\"10\" step=\"0.1\" value=\"10.0\" style=\"width:100%; box-sizing:border-box; background:#090d16; border:1px solid #334155; border-radius:8px; padding:6px 10px; color:#f59e0b; font-weight:700; font-size:12px; outline:none;\">\n        </div>\n\n        <div style=\"margin-bottom:14px;\">\n          <label style=\"display:flex; justify-content:space-between; font-size:11px; font-weight:700; color:#cbd5e1; margin-bottom:5px;\">\n            <span>Thời gian làm bài:</span>\n            <span id=\"olm-auto-dur-val\" style=\"color:#38bdf8; font-family:monospace;\">650s (~11p)</span>\n          </label>\n          <div style=\"display:flex; gap:4px; margin-bottom:6px;\">\n            <button type=\"button\" class=\"olm-dur-btn\" data-val=\"5\" style=\"flex:1; padding:5px 0; background:#1e293b; border:1px solid rgba(255,255,255,0.1); color:#94a3b8; font-weight:700; font-size:10px; border-radius:8px; cursor:pointer;\">⚡ Nộp ngay</button>\n            <button type=\"button\" class=\"olm-dur-btn\" data-val=\"180\" style=\"flex:1; padding:5px 0; background:#1e293b; border:1px solid rgba(255,255,255,0.1); color:#94a3b8; font-weight:700; font-size:10px; border-radius:8px; cursor:pointer;\">3 phút</button>\n            <button type=\"button\" class=\"olm-dur-btn\" data-val=\"650\" style=\"flex:1; padding:5px 0; background:rgba(56,189,248,0.2); border:1px solid #38bdf8; color:#38bdf8; font-weight:800; font-size:10px; border-radius:8px; cursor:pointer;\">11 phút</button>\n            <button type=\"button\" class=\"olm-dur-btn\" data-val=\"900\" style=\"flex:1; padding:5px 0; background:#1e293b; border:1px solid rgba(255,255,255,0.1); color:#94a3b8; font-weight:700; font-size:10px; border-radius:8px; cursor:pointer;\">15 phút</button>\n          </div>\n          <input type=\"number\" id=\"olm-auto-dur-input\" min=\"0\" value=\"650\" style=\"width:100%; box-sizing:border-box; background:#090d16; border:1px solid #334155; border-radius:8px; padding:6px 10px; color:#38bdf8; font-weight:700; font-size:12px; outline:none;\">\n        </div>\n\n        <div style=\"display:flex; align-items:center; justify-content:space-between; margin-bottom:12px; background:#1e293b; padding:8px 12px; border-radius:10px;\">\n          <span style=\"font-size:11px; color:#cbd5e1; font-weight:600;\">Tự động bấm nộp bài:</span>\n          <input type=\"checkbox\" id=\"olm-auto-submit-cb\" checked style=\"accent-color:#10b981; width:16px; height:16px; cursor:pointer;\">\n        </div>\n\n        <div style=\"background:rgba(239,68,68,0.1); border:1px dashed rgba(239,68,68,0.35); border-radius:8px; padding:7px 10px; font-size:10px; color:#fca5a5; line-height:1.45; margin-bottom:14px;\">\n          ⌨️ <b>Phím tắt khẩn cấp:</b> Bấm <kbd style=\"background:#090d16;padding:1px 5px;border-radius:4px;border:1px solid #475569;color:#fff;font-weight:700;\">Esc</kbd> hoặc <kbd style=\"background:#090d16;padding:1px 5px;border-radius:4px;border:1px solid #475569;color:#fff;font-weight:700;\">Alt + Q</kbd> để dừng tự làm. Bấm <kbd style=\"background:#090d16;padding:1px 5px;border-radius:4px;border:1px solid #475569;color:#fff;font-weight:700;\">Alt + X</kbd> hoặc <kbd style=\"background:#090d16;padding:1px 5px;border-radius:4px;border:1px solid #475569;color:#fff;font-weight:700;\">F9</kbd> để ẩn tàng hình.\n        </div>\n\n        <div style=\"display:flex; gap:8px;\">\n          <button id=\"olm-btn-auto-cancel\" type=\"button\" style=\"flex:1; padding:8px; background:#334155; border:none; border-radius:10px; color:#cbd5e1; font-size:12px; font-weight:700; cursor:pointer;\">Hủy</button>\n          <button id=\"olm-btn-auto-start\" type=\"button\" style=\"flex:2; padding:8px; background:linear-gradient(to right, #059669, #0284c7); border:none; border-radius:10px; color:#ffffff; font-size:12px; font-weight:800; cursor:pointer; box-shadow:0 4px 12px rgba(5,150,105,0.4);\">BẮT ĐẦU CHỌN</button>\n        </div>\n      </div>\n    ";
    document.body.appendChild(modalEl);
    modalEl.querySelectorAll(".olm-score-btn").forEach(scoreBtn => {
      scoreBtn.onclick = () => {
        const scoreValue = scoreBtn.getAttribute("data-val");
        document.getElementById("olm-auto-score-input").value = scoreValue;
        document.getElementById("olm-auto-score-val").textContent = `${parseFloat(scoreValue).toFixed(1)} / 10đ`;
        modalEl.querySelectorAll(".olm-score-btn").forEach(siblingScoreBtn => {
          siblingScoreBtn.style.background = "#1e293b";
          siblingScoreBtn.style.borderColor = "rgba(255,255,255,0.1)";
          siblingScoreBtn.style.color = "#94a3b8";
        });
        scoreBtn.style.background = "rgba(16,185,129,0.2)";
        scoreBtn.style.borderColor = "#10b981";
        scoreBtn.style.color = "#34d399";
      };
    });
    document.getElementById("olm-auto-score-input").oninput = scoreInputEvt => {
      const scoreNum = parseFloat(scoreInputEvt.target.value) || 10;
      document.getElementById("olm-auto-score-val").textContent = `${scoreNum.toFixed(1)} / 10đ`;
    };
    modalEl.querySelectorAll(".olm-dur-btn").forEach(durBtn => {
      durBtn.onclick = () => {
        const durSeconds = parseInt(durBtn.getAttribute("data-val"), 10);
        document.getElementById("olm-auto-dur-input").value = durSeconds;
        document.getElementById("olm-auto-dur-val").textContent = durSeconds <= 10 ? "Nộp ngay (~5s)" : `${durSeconds}s (~${Math.round(durSeconds / 60)}p)`;
        modalEl.querySelectorAll(".olm-dur-btn").forEach(otherDurBtn => {
          otherDurBtn.style.background = "#1e293b";
          otherDurBtn.style.borderColor = "rgba(255,255,255,0.1)";
          otherDurBtn.style.color = "#94a3b8";
          otherDurBtn.style.fontWeight = "700";
        });
        durBtn.style.background = "rgba(56,189,248,0.2)";
        durBtn.style.borderColor = "#38bdf8";
        durBtn.style.color = "#38bdf8";
        durBtn.style.fontWeight = "800";
      };
    });
    document.getElementById("olm-auto-dur-input").oninput = durInputEvt => {
      const durInputSeconds = parseInt(durInputEvt.target.value, 10);
      document.getElementById("olm-auto-dur-val").textContent = isNaN(durInputSeconds) || durInputSeconds <= 10 ? "Nộp ngay (~5s)" : `${durInputSeconds}s (~${Math.round(durInputSeconds / 60)}p)`;
    };
    document.getElementById("olm-btn-auto-cancel").onclick = () => {
      modalEl.style.display = "none";
    };
    document.getElementById("olm-btn-auto-start").onclick = () => {
      const targetScore = parseFloat(document.getElementById("olm-auto-score-input").value) || 10;
      const targetDuration = parseInt(document.getElementById("olm-auto-dur-input").value, 10) || 650;
      const autoSubmitChecked = document.getElementById("olm-auto-submit-cb").checked;
      modalEl.style.display = "none";
      startAutoSolve(targetScore, targetDuration, autoSubmitChecked);
    };
  }

  function showAutoSolveBanner(questionCount) {
    removeAutoSolveBanner();
    const solveBannerEl = document.createElement("div");
    solveBannerEl.id = "olm-auto-solve-banner";
    solveBannerEl.style.cssText = "\n      position: fixed !important;\n      top: 14px !important;\n      left: 50% !important;\n      transform: translateX(-50%) !important;\n      z-index: 2147483647 !important;\n      background: rgba(15, 23, 42, 0.95) !important;\n      backdrop-filter: blur(12px) !important;\n      -webkit-backdrop-filter: blur(12px) !important;\n      border: 1px solid rgba(239, 68, 68, 0.5) !important;\n      border-radius: 9999px !important;\n      padding: 6px 14px 6px 16px !important;\n      display: flex !important;\n      align-items: center !important;\n      gap: 12px !important;\n      color: #ffffff !important;\n      font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif !important;\n      font-size: 13px !important;\n      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5), 0 0 16px rgba(239, 68, 68, 0.35) !important;\n      user-select: none !important;\n      animation: olmFadeDown 0.3s ease-out !important;\n    ";
    solveBannerEl.innerHTML = `
      <div style="display:flex; align-items:center; gap:8px;">
        <span style="display:inline-block; width:10px; height:10px; border-radius:50%; background:#ef4444; box-shadow:0 0 8px #ef4444; animation: olmPulseEffect 1.2s infinite ease-in-out;"></span>
        <span id="olm-auto-banner-status" style="font-weight:600; color:#f8fafc; font-size:12px; white-space:nowrap;">
          Đang chuẩn bị giải (${questionCount || 0} câu)...
        </span>
      </div>
      <button id="olm-btn-stop-autosolve" type="button" style="
        background: linear-gradient(135deg, #ef4444, #dc2626) !important;
        color: #ffffff !important;
        border: none !important;
        padding: 5px 14px !important;
        border-radius: 9999px !important;
        font-weight: 800 !important;
        font-size: 11px !important;
        cursor: pointer !important;
        display: inline-flex !important;
        align-items: center !important;
        gap: 5px !important;
        box-shadow: 0 2px 8px rgba(239, 68, 68, 0.4) !important;
        transition: transform 0.15s ease, background 0.15s ease !important;
        outline: none !important;
      ">
        🛑 DỪNG LẠI (STOP) [Esc]
      </button>
    `;
    document.body.appendChild(solveBannerEl);
    const stopBtn = document.getElementById("olm-btn-stop-autosolve");
    if (stopBtn) {
      stopBtn.onmouseenter = () => {
        stopBtn.style.transform = "scale(1.05)";
      };
      stopBtn.onmouseleave = () => {
        stopBtn.style.transform = "scale(1)";
      };
      stopBtn.onclick = stopClickEvt => {
        stopClickEvt.preventDefault();
        stopClickEvt.stopPropagation();
        haltAutoSolve();
      };
    }
  }

  function updateBannerStatus(bannerText) {
    const statusEl = document.getElementById("olm-auto-banner-status");
    if (statusEl && bannerText) {
      statusEl.textContent = bannerText;
    }
  }

  function removeAutoSolveBanner() {
    const existingBannerEl = document.getElementById("olm-auto-solve-banner");
    if (existingBannerEl) {
      existingBannerEl.remove();
    }
  }

  function haltAutoSolve() {
    isAutoSolving = false;
    if (submitCountdownTimer) {
      clearInterval(submitCountdownTimer);
      submitCountdownTimer = null;
    }
    if (autoSolveAbortCtrl) {
      try {
        autoSolveAbortCtrl.abort();
      } catch (abortHaltErr) {}
      autoSolveAbortCtrl = null;
    }
    removeAutoSolveBanner();
    showStealthToast("🛑 ĐÃ DỪNG TỰ ĐỘNG LÀM BÀI THÀNH CÔNG!", true);
  }

  function addSubmitNowButton(submitCallback) {
    const activeBannerEl = document.getElementById("olm-auto-solve-banner");
    if (!activeBannerEl || document.getElementById("olm-btn-submit-now")) {
      return;
    }
    const submitNowBtn = document.createElement("button");
    submitNowBtn.id = "olm-btn-submit-now";
    submitNowBtn.type = "button";
    submitNowBtn.style.cssText = "\n      background: linear-gradient(135deg, #059669, #10b981) !important;\n      color: #ffffff !important;\n      border: none !important;\n      padding: 5px 13px !important;\n      border-radius: 9999px !important;\n      font-weight: 800 !important;\n      font-size: 11px !important;\n      cursor: pointer !important;\n      display: inline-flex !important;\n      align-items: center !important;\n      gap: 4px !important;\n      box-shadow: 0 2px 8px rgba(16, 185, 129, 0.4) !important;\n      transition: transform 0.15s ease, background 0.15s ease !important;\n      outline: none !important;\n    ";
    submitNowBtn.innerHTML = "⚡ NỘP NGAY";
    submitNowBtn.onmouseenter = () => {
      submitNowBtn.style.transform = "scale(1.05)";
    };
    submitNowBtn.onmouseleave = () => {
      submitNowBtn.style.transform = "scale(1)";
    };
    submitNowBtn.onclick = submitClickEvt => {
      submitClickEvt.preventDefault();
      submitClickEvt.stopPropagation();
      if (typeof submitCallback === "function") {
        submitCallback();
      }
    };
    const stopAutoBtn = document.getElementById("olm-btn-stop-autosolve");
    if (stopAutoBtn && stopAutoBtn.parentNode) {
      stopAutoBtn.parentNode.insertBefore(submitNowBtn, stopAutoBtn);
    } else {
      activeBannerEl.appendChild(submitNowBtn);
    }
  }
  async function submitExamWithConfirm() {
    showStealthToast("📤 Đang tiến hành nộp bài lên hệ thống OLM...", true);
    updateBannerStatus("📤 Đang bấm nộp bài và xác nhận kết quả...");
    const originalConfirm = window.confirm;
    try {
      window.confirm = () => true;
    } catch (overrideErr) {}
    let didClickSubmit = false;
    const submitSelectors = ["#btn-done", "button#btn-done", "button.btn-done-submit-exam", ".btn-done-submit-exam", "#btn-view-result", "button#btn-view-result", ".btn-submit-cate", "button.btn-submit-cate", "#btn_submit", "button.btn-submit", "button.btn-nop-bai", "#submit_exam", "#btn-submit-exam", "button.btn-submit-exam", "button.btn-finish", "button[aria-label*=\"Nộp\"]", "button[title*=\"Nộp\"]", "button[aria-label*=\"Xem kết quả\"]", ".tw-olm-btn-primary-40", ".tw-olm-btn-primary-48", "button.btn-primary", "button.btn-danger", "button.btn-success", "[data-action=\"submit\"]", "button, a.btn, div[role=\"button\"]"];
    const submitButtons = queryAllDeep(submitSelectors.join(", "), document);
    for (const submitBtnEl of submitButtons) {
      if (!submitBtnEl || submitBtnEl.offsetParent === null) {
        continue;
      }
      if (submitBtnEl.closest && submitBtnEl.closest("#olm-stealth-pill, #olm-auto-modal, #olm-auto-solve-banner")) {
        continue;
      }
      const btnLabelText = ((submitBtnEl.textContent || "") + " " + (submitBtnEl.getAttribute("aria-label") || "") + " " + (submitBtnEl.getAttribute("title") || "")).trim().toLowerCase();
      const isSubmitButton = submitBtnEl.id === "btn-done" || submitBtnEl.classList.contains("btn-done-submit-exam") || submitBtnEl.id === "btn-view-result" || submitBtnEl.classList.contains("btn-submit-cate") || submitBtnEl.id === "btn_submit" || submitBtnEl.id === "submit_exam" || submitBtnEl.id === "btn-submit-exam" || submitBtnEl.classList.contains("btn-submit") || submitBtnEl.classList.contains("btn-nop-bai") || btnLabelText.includes("nộp bài") || btnLabelText.includes("xác nhận nộp") || btnLabelText.includes("xem kết quả") || btnLabelText.includes("hoàn thành bài") || btnLabelText.includes("hoàn thành") || btnLabelText.includes("nộp") && !btnLabelText.includes("nộp lại");
      if (isSubmitButton) {
        console.log("[OLM AutoSolve] Click nút nộp bài:", submitBtnEl, btnLabelText);
        try {
          if (typeof submitBtnEl.click === "function") {
            submitBtnEl.click();
          }
          submitBtnEl.dispatchEvent(new MouseEvent("click", {
            bubbles: true,
            cancelable: true,
            view: window
          }));
          didClickSubmit = true;
          break;
        } catch (clickErr2) {
          console.warn("[OLM AutoSolve] Lỗi click nút nộp:", clickErr2);
        }
      }
    }
    let didConfirmSubmit = false;
    for (let attemptIdx = 0; attemptIdx < 8; attemptIdx++) {
      await new Promise(resolveDelay => setTimeout(resolveDelay, 350));
      const confirmSelectors = [".main-modal-v2-btn-submit", ".swal2-confirm", "button.swal2-confirm", ".swal2-actions button:not(.swal2-cancel)", ".modal.show button.btn-primary", ".modal-footer button.btn-primary", ".bootbox-accept", "button.confirm", "button.btn-confirm", "button, a.btn"];
      const confirmButtons = queryAllDeep(confirmSelectors.join(", "), document);
      for (const confirmBtnEl of confirmButtons) {
        if (!confirmBtnEl || confirmBtnEl.offsetParent === null) {
          continue;
        }
        if (confirmBtnEl.closest && confirmBtnEl.closest("#olm-stealth-pill, #olm-auto-modal, #olm-auto-solve-banner")) {
          continue;
        }
        const confirmLabelText = (confirmBtnEl.textContent || "").trim().toLowerCase();
        const isConfirmButton = confirmBtnEl.classList.contains("main-modal-v2-btn-submit") || confirmBtnEl.classList.contains("swal2-confirm") || confirmBtnEl.classList.contains("bootbox-accept") || confirmBtnEl.classList.contains("confirm") || confirmLabelText === "xác nhận nộp" || confirmLabelText === "xác nhận" || confirmLabelText === "đồng ý" || confirmLabelText === "nộp bài" || confirmLabelText === "ok" || confirmLabelText === "có" || confirmLabelText === "hoàn thành";
        if (isConfirmButton) {
          console.log("[OLM AutoSolve] Click xác nhận trong popup confirm:", confirmBtnEl, confirmLabelText);
          try {
            if (typeof confirmBtnEl.click === "function") {
              confirmBtnEl.click();
            }
            confirmBtnEl.dispatchEvent(new MouseEvent("click", {
              bubbles: true,
              cancelable: true,
              view: window
            }));
            didConfirmSubmit = true;
            break;
          } catch (confirmClickErr) {}
        }
      }
      if (didConfirmSubmit) {
        break;
      }
    }
    try {
      document.dispatchEvent(new CustomEvent("finishExam", {
        bubbles: true
      }));
    } catch (dispatchErr) {}
    try {
      window.confirm = originalConfirm;
    } catch (restoreConfirmErr) {}
    showStealthToast("🎉 Đã nộp bài và xác nhận kết quả thành công!", true);
    return didClickSubmit || didConfirmSubmit;
  }
  async function startAutoSolve(goalScore, durationSeconds, shouldAutoSubmit) {
    if (isAutoSolving) {
      alert("Đang trong quá trình tự động làm bài!");
      return;
    }
    isAutoSolving = true;
    autoSolveAbortCtrl = new AbortController();
    const startTimeMs = Date.now();
    showStealthToast("⚡ Đang kết nối server tính toán lời giải... (Bấm Esc hoặc nút Dừng để huỷ)", true);
    try {
      const examData = window.data_practice || window.data_exam || window.data_exam_hierarchy || (window.data_cate ? {
        list_id_quiz: window.data_cate.list_quiz
      } : null);
      let quizIds2 = collectQuizIds(false);
      let questionsList = null;
      try {
        const urlParams2 = new URLSearchParams(window.location.search);
        const urlQuizId = urlParams2.get("idq");
        if (urlQuizId && !quizIds2.includes(String(urlQuizId).trim())) {
          quizIds2.unshift(String(urlQuizId).trim());
        }
      } catch (urlParseErr) {}
      if (examData) {
        if (Array.isArray(examData.questions) && examData.questions.length > 0 && (examData.questions[0].content || examData.questions[0].json_content)) {
          questionsList = examData.questions;
        } else if (Array.isArray(examData.list_all) && examData.list_all.length > 0 && (examData.list_all[0].content || examData.list_all[0].json_content)) {
          questionsList = examData.list_all;
        }
        if (!quizIds2.length && typeof examData.list_id_quiz === "string") {
          quizIds2 = examData.list_id_quiz.split(",").map(idToken => idToken.trim()).filter(Boolean);
        } else if (!quizIds2.length && Array.isArray(examData.list_id_quiz)) {
          quizIds2 = examData.list_id_quiz.map(idValue => String(idValue).trim()).filter(Boolean);
        }
        if (!quizIds2.length && Array.isArray(examData.list_quiz)) {
          quizIds2 = examData.list_quiz.map(quizItem3 => String(quizItem3.id_script || quizItem3.id || "")).filter(Boolean);
        }
        if (!quizIds2.length && examData.list_all) {
          quizIds2 = examData.list_all.map(allItem3 => String(allItem3.id_script || allItem3.id || "")).filter(Boolean);
        }
        if (!quizIds2.length && examData.category && examData.category.content) {
          try {
            const categoryData = JSON.parse(examData.category.content);
            if (Array.isArray(categoryData)) {
              quizIds2 = categoryData.map(catItem => String(catItem.id_script || catItem.id || "")).filter(Boolean);
              if (!questionsList) {
                questionsList = categoryData;
              }
            }
          } catch (jsonParseErr3) {}
        }
      }
      if (!questionsList && isQlmsHost()) {
        if (qlmsQuestions.length === 0) {
          await fetchQlmsHomework();
        }
        if (qlmsQuestions.length > 0) {
          questionsList = qlmsQuestions;
        }
      }
      if (!questionsList && Array.isArray(window.list_all) && window.list_all.length > 0) {
        questionsList = window.list_all;
      }
      if (!questionsList && pendingQuestions.length > 0) {
        questionsList = pendingQuestions;
      }
      if (!quizIds2.length) {
        queryAllDeep("#main-contest .quiz-content[data-id-quiz], .quiz-content[data-id-quiz], [data-id-quiz], [data-id-script]").forEach(quizContentEl => {
          const quizDataId2 = quizContentEl.getAttribute("data-id-quiz") || quizContentEl.getAttribute("data-id-script") || quizContentEl.getAttribute("data-quiz-id");
          if (quizDataId2 && !quizIds2.includes(String(quizDataId2).trim())) {
            quizIds2.push(String(quizDataId2).trim());
          }
        });
      }
      const categoryId4 = examData && (examData.id_category || examData.id_skill) || window.data_cate && (window.data_cate.id_category || window.data_cate.id_skill) || 0;
      const subjectId3 = examData && examData.id_subject || window.data_cate && window.data_cate.id_subject || 1;
      let planResponse = null;
      try {
        const planPayload = {
          username: licenseState.username,
          token: licenseState.token,
          url: window.location.href,
          questions: questionsList || [],
          quiz_ids: quizIds2,
          id_category: categoryId4,
          id_subject: subjectId3,
          target_score: goalScore,
          duration: durationSeconds
        };
        if (isPartnerHost()) {
          planPayload.platform = "enetstudy";
          planPayload.enetstudy_user = extConfig.enetstudyUser || licenseState.username;
        }
        planResponse = await bridgeRequest("/api/extension/auto-solve-plan", planPayload, 15000);
      } catch (planErr) {
        showStealthToast(`❌ ${planErr.message || "Lỗi kết nối server giải bài!"}`, false);
        isAutoSolving = false;
        removeAutoSolveBanner();
        return;
      }
      if (!planResponse || !planResponse.success || !Array.isArray(planResponse.steps) || planResponse.steps.length === 0) {
        showStealthToast(`❌ ${planResponse && planResponse.message || "Không tìm thấy câu hỏi nào để tự động làm!"}`, false);
        isAutoSolving = false;
        removeAutoSolveBanner();
        return;
      }
      const solveSteps = planResponse.steps;
      showAutoSolveBanner(solveSteps.length);
      const isVisibleQuestionEl2 = candidateEl => {
        if (!candidateEl) {
          return false;
        }
        if (candidateEl.closest && candidateEl.closest("#main-contest")) {
          return false;
        }
        if (candidateEl.closest && candidateEl.closest("#cate-static-container[style*=\"display: none\"], #cate-static-container[style*=\"display:none\"], #cate-static-container.d-none, .box-list-static-question[style*=\"display: none\"], .box-list-static-question[style*=\"display:none\"], .box-list-static-question.d-none, [style*=\"display: none\"], [style*=\"display:none\"], .d-none, .tw-hidden")) {
          return false;
        }
        return candidateEl.offsetParent !== null;
      };
      const isQuizListLayout = !!document.querySelector("#main-contest .quizx") || !!document.querySelector("#question-list .item-q");
      const questionElements = queryAllDeep(".itemx.q-view-itemx.question, .question-item, .card-question, .theory-quiz-block, div[data-quiz-id]").filter(isVisibleQuestionEl2);
      let initialStepIdx = 0;
      if (isQuizListLayout) {
        const activeQuestionItem = document.querySelector("#question-list .item-q.active, .item-q.active");
        if (activeQuestionItem && activeQuestionItem.getAttribute("data-id") !== null) {
          initialStepIdx = parseInt(activeQuestionItem.getAttribute("data-id"), 10) || 0;
        }
      } else if (questionElements.length <= 1) {
        initialStepIdx = findCurrentQuestionIndex(solveSteps) || 0;
      }
      const startStepIdx = initialStepIdx >= 0 && initialStepIdx < solveSteps.length ? initialStepIdx : 0;
      if (startStepIdx > 0) {
        showStealthToast(`🚀 Phát hiện đang ở Câu ${startStepIdx + 1}! Tự động làm từ Câu ${startStepIdx + 1} đến Câu ${solveSteps.length} (Mục tiêu: ${goalScore}đ)...`, true);
      } else {
        showStealthToast(`🚀 Bắt đầu tự động làm ${solveSteps.length} câu (Mục tiêu: ${goalScore}đ)...`, true);
      }
      for (let stepIdx = startStepIdx; stepIdx < solveSteps.length; stepIdx++) {
        if (!isAutoSolving) {
          break;
        }
        const isQuestionListLayout = !!document.querySelector("#main-contest .quizx") || !!document.querySelector("#question-list .item-q");
        const visibleQuestionEls = queryAllDeep(".itemx.q-view-itemx.question, .question-item, .card-question, .theory-quiz-block, div[data-quiz-id]").filter(isVisibleQuestionEl2);
        const topQuestionEls2 = visibleQuestionEls.filter(outerQuestionEl2 => {
          return !visibleQuestionEls.some(innerQuestionEl2 => innerQuestionEl2 !== outerQuestionEl2 && innerQuestionEl2.contains(outerQuestionEl2));
        });
        let currentStepIdx = stepIdx;
        if (!isQuestionListLayout && topQuestionEls2.length <= 1) {
          const detectedStepIdx = findCurrentQuestionIndex(solveSteps);
          if (detectedStepIdx !== null && detectedStepIdx !== undefined && detectedStepIdx >= stepIdx && detectedStepIdx < solveSteps.length) {
            currentStepIdx = detectedStepIdx;
            if (currentStepIdx > stepIdx) {
              stepIdx = currentStepIdx;
            }
          }
        }
        const currentStep = solveSteps[currentStepIdx];
        const displayStepNum = currentStepIdx + 1;
        updateBannerStatus(`⚡ Đang tự động làm Câu ${displayStepNum}/${solveSteps.length}...`);
        showStealthToast(`⚡ Đang tự động làm Câu ${displayStepNum}/${solveSteps.length}...`, true);
        await new Promise(delayResolve => setTimeout(delayResolve, currentStep.delay_ms || 1800));
        if (!isAutoSolving) {
          break;
        }
        let questionScopeEl = document;
        if (isQuestionListLayout) {
          const questionTabEl = document.querySelector(`#question-list .item-q[data-id="${currentStepIdx}"], .item-q[data-id="${currentStepIdx}"]`);
          if (questionTabEl && !questionTabEl.classList.contains("active")) {
            questionTabEl.click();
            await new Promise(tabDelayResolve => setTimeout(tabDelayResolve, 450));
          }
          questionScopeEl = document.querySelector(`#main-contest .quizx[data-id="${currentStepIdx}"], #main-contest .quizx:not([style*="display: none"])`) || document;
        } else if (topQuestionEls2.length > 1 && topQuestionEls2[currentStepIdx]) {
          questionScopeEl = topQuestionEls2[currentStepIdx];
        } else {
          const fallbackContainerEl = (topQuestionEls2.length === 1 ? topQuestionEls2[0] : null) || document.getElementById("exam-hierarchy-container") || document.querySelector(".main-contest-exam-hierarchy") || document.getElementById("main-contest-exam-hierarchy") || document.getElementById("question-container") || document.querySelector(".question-container") || document.querySelector("default-root");
          if (fallbackContainerEl) {
            questionScopeEl = fallbackContainerEl;
          }
        }
        const fallbackQids = collectQuizIds(true);
        const detectedQid = extractQuestionIdentifier(questionScopeEl) || (!isQuestionListLayout && topQuestionEls2.length > 1 ? fallbackQids[currentStepIdx] : null);
        let matchedStep = null;
        if (detectedQid) {
          matchedStep = solveSteps.find(stepItem => String(stepItem.qid || "").trim() === String(detectedQid).trim());
        }
        if (!matchedStep) {
          matchedStep = solveSteps[currentStepIdx] || currentStep;
        }
        if (isQlmsHost() || matchedStep.is_qlms) {
          await answerQuestion(matchedStep);
          if (!isAutoSolving) {
            break;
          }
          continue;
        }
        const solveResult = await solveQuestionElement(questionScopeEl, matchedStep, {
          autoClick: true
        });
        if (!isAutoSolving) {
          break;
        }
        if (isQuestionListLayout) {
          if (currentStepIdx < solveSteps.length - 1) {
            const nextStepIdx = currentStepIdx + 1;
            const nextTabEl = document.querySelector(`#question-list .item-q[data-id="${nextStepIdx}"], .item-q[data-id="${nextStepIdx}"]`);
            const nextQuestionBtn = document.querySelector("#jump-quiz .next-q, .next-q");
            if (nextTabEl) {
              nextTabEl.click();
            } else if (nextQuestionBtn) {
              nextQuestionBtn.click();
            }
            await new Promise(nextClickDelayResolve => setTimeout(nextClickDelayResolve, 400));
          } else {
            const currentTabEl = document.querySelector(`#question-list .item-q[data-id="${currentStepIdx}"], .item-q[data-id="${currentStepIdx}"]`);
            if (currentTabEl) {
              currentTabEl.click();
              await new Promise(currentTabDelayResolve => setTimeout(currentTabDelayResolve, 300));
            }
          }
          try {
            runQuestionMarking();
          } catch (highlightErr) {}
          continue;
        }
        const checkButtons = queryAllDeep("button.btn-check, #btn_check, .btn-kiem-tra, .btn-check-answer, button", document);
        for (const checkBtnEl of checkButtons) {
          const checkBtnText = (checkBtnEl.textContent || "").trim();
          const isCheckButton = checkBtnEl.classList && (checkBtnEl.classList.contains("btn-check") || checkBtnEl.classList.contains("btn-kiem-tra")) || checkBtnText.includes("Kiểm tra");
          if (isCheckButton && checkBtnEl.offsetParent !== null && (!checkBtnEl.closest || !checkBtnEl.closest("#olm-stealth-pill, #olm-auto-modal, #olm-auto-solve-banner"))) {
            await new Promise(checkDelayResolve => setTimeout(checkDelayResolve, 500));
            if (!isAutoSolving) {
              break;
            }
            if (typeof checkBtnEl.click === "function") {
              checkBtnEl.click();
            }
            break;
          }
        }
        if (!isAutoSolving) {
          break;
        }
        await new Promise(postCheckDelayResolve => setTimeout(postCheckDelayResolve, 800));
        if (!isAutoSolving) {
          break;
        }
        const nextButtons = queryAllDeep(".btn-next-question, button.btn-next, .btn-tiep-tuc, #btn-view-result, button, a.btn", document);
        for (const nextBtnEl of nextButtons) {
          const nextBtnText = (nextBtnEl.textContent || "").trim().toLowerCase();
          const isNextButton = nextBtnEl.classList && (nextBtnEl.classList.contains("btn-next") || nextBtnEl.classList.contains("btn-next-question")) || nextBtnEl.id === "btn-view-result" || nextBtnText.includes("tiếp tục") || nextBtnText.includes("câu tiếp") || nextBtnText.includes("bài tiếp") || nextBtnText.includes("xem kết quả") || nextBtnText.includes("hoàn thành");
          if (isNextButton && nextBtnEl.offsetParent !== null && (!nextBtnEl.closest || !nextBtnEl.closest("#olm-stealth-pill, #olm-auto-modal, #olm-auto-solve-banner"))) {
            const rootElBefore = document.querySelector("default-root");
            const qidBefore = String(rootElBefore?.jsonQuestion?.id_script || rootElBefore?.jsonQuestion?.id || "");
            const startNumBefore = rootElBefore?.startQuestionNumber;
            if (typeof nextBtnEl.click === "function") {
              nextBtnEl.click();
            }
            nextBtnEl.dispatchEvent(new MouseEvent("click", {
              bubbles: true,
              cancelable: true,
              view: window
            }));
            const waitStartMs = Date.now();
            while (Date.now() - waitStartMs < 4000) {
              if (!isAutoSolving) {
                break;
              }
              await new Promise(waitTickResolve => setTimeout(waitTickResolve, 200));
              const rootElAfter = document.querySelector("default-root");
              const qidAfter = String(rootElAfter?.jsonQuestion?.id_script || rootElAfter?.jsonQuestion?.id || "");
              const startNumAfter = rootElAfter?.startQuestionNumber;
              if (qidAfter && qidAfter !== qidBefore) {
                break;
              }
              if (startNumAfter !== undefined && startNumAfter !== startNumBefore) {
                break;
              }
            }
            await new Promise(settleDelayResolve => setTimeout(settleDelayResolve, 400));
            break;
          }
        }
        try {
          runQuestionMarking();
        } catch (highlightWarnErr) {
          console.warn("[OLM AutoSolve] Lỗi cập nhật chấm xanh:", highlightWarnErr);
        }
      }
      if (isAutoSolving) {
        showStealthToast("✅ Đã tự động chọn xong tất cả đáp án!", true);
      }
      if (isAutoSolving && shouldAutoSubmit) {
        const elapsedSeconds = Math.round((Date.now() - startTimeMs) / 1000);
        let remainingWaitSec = Math.max(3, durationSeconds - elapsedSeconds);
        if (durationSeconds <= 10) {
          remainingWaitSec = 3;
        }
        showStealthToast(`⏳ Đang đợi đủ thời gian an toàn (${remainingWaitSec}s) rồi tự nộp...`, true);
        addSubmitNowButton(async () => {
          if (submitCountdownTimer) {
            clearInterval(submitCountdownTimer);
            submitCountdownTimer = null;
          }
          await submitExamWithConfirm();
          removeAutoSolveBanner();
          isAutoSolving = false;
          autoSolveAbortCtrl = null;
        });
        submitCountdownTimer = setInterval(async () => {
          if (!isAutoSolving) {
            clearInterval(submitCountdownTimer);
            submitCountdownTimer = null;
            removeAutoSolveBanner();
            return;
          }
          remainingWaitSec -= 1;
          updateBannerStatus(`⏳ Đang đợi thời gian an toàn (${remainingWaitSec}s) rồi tự nộp...`);
          if (remainingWaitSec <= 0) {
            clearInterval(submitCountdownTimer);
            submitCountdownTimer = null;
            await submitExamWithConfirm();
            removeAutoSolveBanner();
            isAutoSolving = false;
            autoSolveAbortCtrl = null;
          }
        }, 1000);
      } else {
        removeAutoSolveBanner();
      }
    } catch (solveErr2) {
      if (solveErr2.name === "AbortError") {
        console.log("[OLM AutoSolve] Đã huỷ tự động làm bài.");
      } else {
        console.warn("[OLM AutoSolve] Lỗi:", solveErr2);
        showStealthToast(`❌ Có lỗi: ${solveErr2.message}`, false);
      }
    } finally {
      if (!submitCountdownTimer) {
        isAutoSolving = false;
        autoSolveAbortCtrl = null;
        removeAutoSolveBanner();
      }
    }
  }
  updateIndicatorStyles();
  installNetworkHooks();

  function initUi() {
    createStealthPill();
    checkLicense();
  }
  if (document.body) {
    initUi();
  } else {
    document.addEventListener("DOMContentLoaded", initUi);
    window.addEventListener("load", initUi);
  }
  (function pollAuthLicense() {
    let pollCount = 0;
    const authPollTimer = setInterval(() => {
      pollCount++;
      if (licenseState.licensed || pollCount >= 25) {
        clearInterval(authPollTimer);
        return;
      }
      if (window.auth && isValidUsername(window.auth.username)) {
        checkLicense(lastCheckedUser !== String(window.auth.username).trim());
      } else if (isPartnerHost()) {
        const enetUsername = findStoredUsername() || extConfig.enetstudyUser;
        if (enetUsername || hasQlmsSession()) {
          checkLicense(Boolean(enetUsername && lastCheckedUser !== enetUsername));
        }
      }
    }, 200);
  })();
  const bodyMutationObserver = new MutationObserver(mutationList => {
    if (isMarkingQuestions) {
      return;
    }
    let onlyOwnMutations = true;
    for (let mutationIdx = 0; mutationIdx < mutationList.length; mutationIdx++) {
      const mutation = mutationList[mutationIdx];
      if (mutation.type === "childList") {
        const isOwnOverlayNode = candidateNode2 => {
          if (!candidateNode2 || candidateNode2.nodeType !== 1) {
            return false;
          }
          const elementClass = candidateNode2.className || "";
          if (typeof elementClass === "string" && (elementClass.includes("olm-green-dot") || elementClass.includes("olm-fill-badge") || elementClass.includes("olm-step-badge") || elementClass.includes("olm-matching-badge") || elementClass.includes("olm-selecttext-badge") || elementClass.includes("olm-drag-badge") || elementClass.includes("olm-slot-num") || elementClass.includes("olm-tf-badge") || elementClass.includes("olm-group-badge") || elementClass.includes("olm-group-summary-box") || elementClass.includes("olm-advance-badge") || elementClass.includes("olm-advance-summary-box") || elementClass.includes("olm-qlms-badge"))) {
            return true;
          }
          if (candidateNode2.id && candidateNode2.id.startsWith("olm-")) {
            return true;
          }
          return false;
        };
        for (let addedIdx = 0; addedIdx < mutation.addedNodes.length; addedIdx++) {
          if (!isOwnOverlayNode(mutation.addedNodes[addedIdx])) {
            onlyOwnMutations = false;
            break;
          }
        }
        if (!onlyOwnMutations) {
          break;
        }
        for (let removedIdx = 0; removedIdx < mutation.removedNodes.length; removedIdx++) {
          if (!isOwnOverlayNode(mutation.removedNodes[removedIdx])) {
            onlyOwnMutations = false;
            break;
          }
        }
        if (!onlyOwnMutations) {
          break;
        }
      } else if (mutation.type === "attributes") {
        if (mutation.attributeName && mutation.attributeName.startsWith("data-olm-")) {
          continue;
        }
        onlyOwnMutations = false;
        break;
      }
    }
    if (onlyOwnMutations) {
      return;
    }
    installNetworkHooks();
    if (!document.getElementById("olm-stealth-pill")) {
      createStealthPill();
    }
    scheduleMarkQuestions(200);
  });
  if (document.body) {
    bodyMutationObserver.observe(document.body, {
      childList: true,
      subtree: true
    });
  } else {
    document.addEventListener("DOMContentLoaded", () => {
      bodyMutationObserver.observe(document.body, {
        childList: true,
        subtree: true
      });
    });
  }
  document.addEventListener("click", docClickEvt => {
    const navTargetEl = docClickEvt.target && docClickEvt.target.closest && docClickEvt.target.closest("#question-list .item-q, .item-q, #jump-quiz .next-q, #jump-quiz .prev-q, .next-q, .prev-q, .btn-next-question, .btn-prev-question, #nav-quiz-container, .list-question-container");
    if (navTargetEl) {
      setTimeout(() => {
        scheduleMarkQuestions(50);
      }, 120);
    }
  }, true);
  let lastHref = window.location.href;

  function handleUrlChange() {
    const currentHref2 = window.location.href;
    if (currentHref2 === lastHref) {
      return;
    }
    let samePagePath = false;
    try {
      const prevUrl = new URL(lastHref);
      const nextUrl = new URL(currentHref2);
      samePagePath = prevUrl.pathname === nextUrl.pathname && prevUrl.origin === nextUrl.origin;
    } catch (urlCompareErr) {
      samePagePath = false;
    }
    lastHref = currentHref2;
    clearIndicatorMarkers();
    if (!samePagePath) {
      pendingNotice = "";
      lastQlmsHomeworkId = "";
      qlmsQuestions = [];
      lastRequestedHomeworkId = "";
      answerMap.clear();
      answersList.length = 0;
      validAnswerSet.clear();
    }
    installNetworkHooks();
    scanPageQuestions();
    scheduleMarkQuestions(50);
  }
  (function patchHistoryApi() {
    try {
      const originalPushState = history.pushState;
      const originalReplaceState = history.replaceState;
      history.pushState = function() {
        const pushResult = originalPushState.apply(this, arguments);
        setTimeout(handleUrlChange, 40);
        return pushResult;
      };
      history.replaceState = function() {
        const replaceResult = originalReplaceState.apply(this, arguments);
        setTimeout(handleUrlChange, 40);
        return replaceResult;
      };
      window.addEventListener("popstate", () => {
        setTimeout(handleUrlChange, 40);
      });
    } catch (patchErr) {}
  })();
  setInterval(() => {
    handleUrlChange();
    installNetworkHooks();
    scanPageQuestions();
    scheduleMarkQuestions(100);
  }, 1000);
})();
