// Localization Dictionary & Helper (supporting all 54 locales)
const TRANSLATIONS = typeof window !== 'undefined' && window.TRANSLATIONS ? window.TRANSLATIONS : {};
let currentLang = 'vi';

function getT(lang = currentLang) {
    const dict = typeof window !== 'undefined' && window.TRANSLATIONS ? window.TRANSLATIONS : TRANSLATIONS;
    if (!dict) return {};
    if (lang === 'vi') return dict.vi || {};
    return dict[lang] || dict[lang.split('_')[0]] || dict.en || dict.vi || {};
}

const VIEWER_AD_I18N = {
    vi: {
        locketBadge: 'Locket Gold',
        locketText: 'Gói năm <strong>80k</strong> • Quay 30s an toàn',
        googleBadge: 'Google AI Plus',
        googleText: 'Nhận <strong>Miễn phí 12 tháng</strong> • 400 GB Drive',
        spssBadge: 'Dịch vụ SPSS',
        spssText: 'Chạy số liệu & NCKH <strong>trọn gói</strong>',
        cta: 'Khám phá',
        tip: 'Bấm để mở ưu đãi Google AI Plus / Locket Gold / SPSS',
    },
    en: {
        locketBadge: 'Locket Gold IOS',
        locketText: 'Only <strong>5$/year</strong> • 30s Video Safe',
        googleBadge: 'Google AI Plus',
        googleText: 'Claim <strong>Free 12 Months</strong> • 400 GB Drive',
        cta: 'Explore',
        tip: 'Click to explore Google AI Plus / Locket Gold Upgrade',
    },
    mr: {
        locketBadge: 'Locket Gold IOS',
        locketText: 'फक्त <strong>5$/वर्ष</strong> • 30 सेकंद व्हिडिओ सुरक्षित',
        googleBadge: 'Google AI Plus',
        googleText: 'मिळवा <strong>12 महिने विनामूल्य</strong> • 400 GB Drive',
        cta: 'अधिक जाणून घ्या',
        tip: 'Google AI Plus / Locket Gold ऑफर पाहण्यासाठी क्लिक करा',
    },
    hi: {
        locketBadge: 'Locket Gold IOS',
        locketText: 'केवल <strong>5$/वर्ष</strong> • 30s सुरक्षित वीडियो',
        googleBadge: 'Google AI Plus',
        googleText: '<strong>12 महीने मुफ़्त</strong> पाएं • 400 GB Drive',
        cta: 'देखें',
        tip: 'Google AI Plus / Locket Gold ऑफर देखने के लिए क्लिक करें',
    },
    zh_CN: {
        locketBadge: 'Locket Gold IOS',
        locketText: '仅需 <strong>5$/年</strong> • 30秒无限制视频',
        googleBadge: 'Google AI Plus',
        googleText: '免费领取 <strong>12个月</strong> • 400 GB 空间',
        cta: '立即探索',
        tip: '点击查看 Google AI Plus / Locket Gold 专属特惠',
    },
    zh_TW: {
        locketBadge: 'Locket Gold IOS',
        locketText: '僅需 <strong>5$/年</strong> • 30秒無限制影片',
        googleBadge: 'Google AI Plus',
        googleText: '免費領取 <strong>12個月</strong> • 400 GB 空間',
        cta: '立即探索',
        tip: '點擊查看 Google AI Plus / Locket Gold 專屬特惠',
    },
    ja: {
        locketBadge: 'Locket Gold IOS',
        locketText: '年額わずか <strong>5$/年</strong> • 30秒動画撮影',
        googleBadge: 'Google AI Plus',
        googleText: '<strong>12か月間無料</strong> • 400 GB ドライブ',
        cta: '今すぐ確認',
        tip: 'クリックして Google AI Plus / Locket Gold 特典を確認',
    },
    ko: {
        locketBadge: 'Locket Gold IOS',
        locketText: '연간 <strong>5$/년</strong> • 30초 무제한 동영상',
        googleBadge: 'Google AI Plus',
        googleText: '<strong>12개월 무료</strong> 혜택 • 400 GB 드라이브',
        cta: '자세히 보기',
        tip: 'Google AI Plus / Locket Gold 혜택 보러가기',
    },
    es: {
        locketBadge: 'Locket Gold IOS',
        locketText: 'Solo <strong>5$/año</strong> • Video de 30s seguro',
        googleBadge: 'Google AI Plus',
        googleText: 'Reclama <strong>12 Meses Gratis</strong> • 400 GB Drive',
        cta: 'Explorar',
        tip: 'Haz clic para ver las ofertas de Google AI Plus / Locket Gold',
    },
    fr: {
        locketBadge: 'Locket Gold IOS',
        locketText: 'Seulement <strong>5$/an</strong> • Vidéo 30s sécurisée',
        googleBadge: 'Google AI Plus',
        googleText: 'Profitez de <strong>12 Mois Gratuits</strong> • 400 Go Drive',
        cta: 'Explorer',
        tip: 'Cliquez pour voir les offres Google AI Plus / Locket Gold',
    },
    de: {
        locketBadge: 'Locket Gold IOS',
        locketText: 'Nur <strong>5$/Jahr</strong> • 30s Video sicher',
        googleBadge: 'Google AI Plus',
        googleText: '<strong>12 Monate kostenlos</strong> • 400 GB Drive',
        cta: 'Entdecken',
        tip: 'Klicken für Google AI Plus / Locket Gold Angebote',
    },
    ru: {
        locketBadge: 'Locket Gold IOS',
        locketText: 'Всего <strong>5$/год</strong> • Видео 30 сек безопасно',
        googleBadge: 'Google AI Plus',
        googleText: 'Получите <strong>12 месяцев бесплатно</strong> • 400 ГБ Диск',
        cta: 'Узнать больше',
        tip: 'Нажмите, чтобы увидеть предложения Google AI Plus и Locket Gold',
    },
    pt: {
        locketBadge: 'Locket Gold IOS',
        locketText: 'Apenas <strong>5$/ano</strong> • Vídeo de 30s seguro',
        googleBadge: 'Google AI Plus',
        googleText: 'Resgate <strong>12 Meses Grátis</strong> • 400 GB Drive',
        cta: 'Explorar',
        tip: 'Clique para ver as ofertas do Google AI Plus / Locket Gold',
    },
    id: {
        locketBadge: 'Locket Gold IOS',
        locketText: 'Hanya <strong>5$/tahun</strong> • Video 30 dtk aman',
        googleBadge: 'Google AI Plus',
        googleText: 'Klaim <strong>Gratis 12 Bulan</strong> • 400 GB Drive',
        cta: 'Jelajahi',
        tip: 'Klik untuk melihat penawaran Google AI Plus / Locket Gold',
    },
    it: {
        locketBadge: 'Locket Gold IOS',
        locketText: 'Solo <strong>5$/anno</strong> • Video 30s sicuro',
        googleBadge: 'Google AI Plus',
        googleText: 'Richiedi <strong>12 Mesi Gratuiti</strong> • 400 GB Drive',
        cta: 'Scopri',
        tip: 'Clicca per scoprire le offerte Google AI Plus / Locket Gold',
    },
    nl: {
        locketBadge: 'Locket Gold IOS',
        locketText: 'Slechts <strong>5$/jaar</strong> • 30s veilige video',
        googleBadge: 'Google AI Plus',
        googleText: 'Claim <strong>12 Maanden Gratis</strong> • 400 GB Drive',
        cta: 'Ontdekken',
        tip: 'Klik om Google AI Plus / Locket Gold aanbiedingen te bekijken',
    },
    pl: {
        locketBadge: 'Locket Gold IOS',
        locketText: 'Tylko <strong>5$/rok</strong> • Wideo 30s bezpiecznie',
        googleBadge: 'Google AI Plus',
        googleText: 'Odbierz <strong>12 miesięcy za darmo</strong> • 400 GB Drive',
        cta: 'Sprawdź',
        tip: 'Kliknij, aby sprawdzić oferty Google AI Plus / Locket Gold',
    },
    tr: {
        locketBadge: 'Locket Gold IOS',
        locketText: 'Sadece <strong>5$/yıl</strong> • 30sn güvenli video',
        googleBadge: 'Google AI Plus',
        googleText: '<strong>12 Ay Ücretsiz</strong> • 400 GB Drive',
        cta: 'Keşfet',
        tip: 'Google AI Plus / Locket Gold fırsatları için tıklayın',
    },
    th: {
        locketBadge: 'Locket Gold IOS',
        locketText: 'เพียง <strong>5$/ปี</strong> • วิดีโอ 30 วิ ปลอดภัย',
        googleBadge: 'Google AI Plus',
        googleText: 'รับสิทธิ์ <strong>ฟรี 12 เดือน</strong> • 400 GB Drive',
        cta: 'ดูเพิ่ม',
        tip: 'คลิกเพื่อดูข้อเสนอพิเศษ Google AI Plus / Locket Gold',
    },
    ar: {
        locketBadge: 'Locket Gold IOS',
        locketText: 'فقط <strong>5$/سنويًا</strong> • فيديو 30 ثانية آمن',
        googleBadge: 'Google AI Plus',
        googleText: 'احصل على <strong>12 شهرًا مجانًا</strong> • 400 جيجابايت',
        cta: 'استكشف',
        tip: 'انقر لمعرفة عروض Google AI Plus و Locket Gold',
    },
    da: {
        locketBadge: 'Locket Gold IOS',
        locketText: 'Kun <strong>5$/år</strong> • 30s sikker video',
        googleBadge: 'Google AI Plus',
        googleText: 'Få <strong>12 måneder gratis</strong> • 400 GB Drive',
        cta: 'Udforsk',
        tip: 'Klik for at se tilbud på Google AI Plus og Locket Gold',
    },
    sv: {
        locketBadge: 'Locket Gold IOS',
        locketText: 'Endast <strong>5$/år</strong> • 30s säker video',
        googleBadge: 'Google AI Plus',
        googleText: 'Få <strong>12 månader gratis</strong> • 400 GB Drive',
        cta: 'Utforska',
        tip: 'Klicka för att se erbjudanden på Google AI Plus och Locket Gold',
    },
    cs: {
        locketBadge: 'Locket Gold IOS',
        locketText: 'Jen <strong>5$/rok</strong> • 30s bezpečné video',
        googleBadge: 'Google AI Plus',
        googleText: 'Získejte <strong>12 měsíců zdarma</strong> • 400 GB Drive',
        cta: 'Prozkoumat',
        tip: 'Klikněte pro zobrazení nabídek Google AI Plus a Locket Gold',
    },
    hu: {
        locketBadge: 'Locket Gold IOS',
        locketText: 'Csak <strong>5$/év</strong> • 30 mp biztonságos videó',
        googleBadge: 'Google AI Plus',
        googleText: 'Igényeljen <strong>12 hónap ingyen</strong> • 400 GB Drive',
        cta: 'Felfedezés',
        tip: 'Kattintson a Google AI Plus és Locket Gold ajánlatokhoz',
    },
    ro: {
        locketBadge: 'Locket Gold IOS',
        locketText: 'Doar <strong>5$/an</strong> • Video de 30s în siguranță',
        googleBadge: 'Google AI Plus',
        googleText: 'Obțineți <strong>12 luni gratuit</strong> • 400 GB Drive',
        cta: 'Explorează',
        tip: 'Faceți clic pentru ofertele Google AI Plus și Locket Gold',
    },
    uk: {
        locketBadge: 'Locket Gold IOS',
        locketText: 'Лише <strong>5$/рік</strong> • 30с безпечного відео',
        googleBadge: 'Google AI Plus',
        googleText: 'Отримайте <strong>12 місяців безкоштовно</strong> • 400 ГБ Диск',
        cta: 'Дізнатися більше',
        tip: 'Натисніть для перегляду пропозицій Google AI Plus і Locket Gold',
    },
    bn: {
        locketBadge: 'Locket Gold IOS',
        locketText: 'মাত্র <strong>৫$/বছর</strong> • ৩০ সেকেন্ড নিরাপদ ভিডিও',
        googleBadge: 'Google AI Plus',
        googleText: 'পান <strong>১২ মাস বিনামূল্যে</strong> • ৪০০ GB ড্রাইভ',
        cta: 'অন্বেষণ করুন',
        tip: 'Google AI Plus এবং Locket Gold অফার দেখতে ক্লিক করুন',
    },
    pt_BR: {
        locketBadge: 'Locket Gold IOS',
        locketText: 'Apenas <strong>5$/ano</strong> • Vídeo de 30s seguro',
        googleBadge: 'Google AI Plus',
        googleText: 'Resgate <strong>12 Meses Grátis</strong> • 400 GB Drive',
        cta: 'Explorar',
        tip: 'Clique para ver as ofertas do Google AI Plus / Locket Gold',
    },
    es_419: {
        locketBadge: 'Locket Gold IOS',
        locketText: 'Solo <strong>5$/año</strong> • Video de 30s seguro',
        googleBadge: 'Google AI Plus',
        googleText: 'Reclama <strong>12 Meses Gratis</strong> • 400 GB Drive',
        cta: 'Explorar',
        tip: 'Haz clic para ver las ofertas de Google AI Plus / Locket Gold',
    },
};

function getViewerAdData(lang) {
    if (!lang) lang = 'en';
    const rawLang = lang;
    const cleanLang = (lang || '').toLowerCase().replace('-', '_');
    const baseLang = cleanLang.split('_')[0];
    return VIEWER_AD_I18N[rawLang] || VIEWER_AD_I18N[cleanLang] || VIEWER_AD_I18N[baseLang] || VIEWER_AD_I18N.en;
}

let activeTab = null;

// Get target tab (handles normal popup and popped out window)
async function getTargetTab() {
    // Fast path: normal popup mode, query active tab in current window directly
    if (!window.location.search || !window.location.search.includes('windowId')) {
        try {
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
            if (tab) return tab;
        } catch (e) {}
    } else {
        // Slow path: Popout mode (parse parameters and query target window)
        const urlParams = new URLSearchParams(window.location.search);
        const windowIdParam = urlParams.get('windowId');
        if (windowIdParam) {
            const windowId = parseInt(windowIdParam, 10);
            try {
                const [tab] = await chrome.tabs.query({ active: true, windowId: windowId });
                if (tab) return tab;
            } catch (e) {}
        }
    }

    // Fallback 1: Query active tab in the last focused window
    try {
        const [tab] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
        if (tab && !tab.url.startsWith(chrome.runtime.getURL(''))) {
            return tab;
        }
    } catch (e) {}

    // Fallback 2: Query all active tabs and find the one that is not this extension
    try {
        const tabs = await chrome.tabs.query({ active: true });
        const extensionUrlPrefix = chrome.runtime.getURL('');
        const nonExtensionTabs = tabs.filter((t) => t.url && !t.url.startsWith(extensionUrlPrefix));
        if (nonExtensionTabs.length > 0) {
            return nonExtensionTabs[0];
        }
    } catch (e) {}

    // Final fallback
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    return tab;
}

// Clean viewer auto-close: listen for events from inject scripts or content.js
if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.onMessage) {
    chrome.runtime.onMessage.addListener((message) => {
        if (message && (message.action === 'banhmi_close_popup' || message.action === 'clean_viewer_ready')) {
            window.close();
        }
    });
}

let cleanViewerWatcherInterval = null;
function startCleanViewerWatcher(tabId) {
    if (!tabId) return;
    if (cleanViewerWatcherInterval) {
        clearInterval(cleanViewerWatcherInterval);
    }
    let attempts = 0;
    cleanViewerWatcherInterval = setInterval(async () => {
        attempts++;
        if (attempts > 300) {
            // Timeout after 90s
            clearInterval(cleanViewerWatcherInterval);
            cleanViewerWatcherInterval = null;
            return;
        }
        try {
            const [res] = await chrome.scripting.executeScript({
                target: { tabId: tabId },
                func: () => !!document.getElementById('clean-viewer-container'),
            });
            if (res && res.result) {
                clearInterval(cleanViewerWatcherInterval);
                cleanViewerWatcherInterval = null;
                window.close();
            }
        } catch (e) {
            clearInterval(cleanViewerWatcherInterval);
            cleanViewerWatcherInterval = null;
        }
    }, 300);
}

// Start tab query immediately (runs in parallel with DOM parsing)
const activeTabPromise = getTargetTab().then(async (tab) => {
    activeTab = tab;
    return tab;
});

// ==========================================
// SETTINGS & PERSONALIZATION STATE
// ==========================================
const DEFAULT_SETTINGS = {
    aiDefaultModel: 'gemini', // 'gemini' | 'chatgpt'
    aiLaunchMode: 'side_window', // 'side_window' | 'new_tab'
    aiSideWidth: 460, // 400 | 460 | 520
    aiAutoSubmit: true, // true | false
    aiAutoClipboard: true, // true | false
    aiDefaultIncludeDoc: true, // true | false
    docAutoPrint: true, // true | false
    docAutoScrollPrompt: true, // true | false
    docAutoCleanOnVisit: false, // true | false
    docViewerTheme: 'dark', // 'dark' | 'light' (giao diện trang tải PDF)
    extensionTheme: 'light', // 'light' | 'dark' (giao diện tiện ích)
    startupTab: 'last_used', // 'last_used' | 'download' | 'ai'
    popupScale: 100, // 100 | 90 | 80
    customSettingLang: '', // User-selected language in settings
    showSpssService: true, // true | false
    showVpnGuide: true, // true | false
};

let appSettings = Object.assign({}, DEFAULT_SETTINGS);

let lastAppliedTheme = null;
function applyExtensionTheme(theme) {
    const isDark = theme === 'dark';
    const normalized = isDark ? 'dark' : 'light';
    if (isDark) {
        document.documentElement.classList.add('dark-theme');
        if (document.body) document.body.classList.add('dark-theme');
    } else {
        document.documentElement.classList.remove('dark-theme');
        if (document.body) document.body.classList.remove('dark-theme');
    }

    if (lastAppliedTheme !== normalized) {
        lastAppliedTheme = normalized;
        const themeToggleBtn = document.getElementById('themeToggleBtn');
        const t = getT();
        if (themeToggleBtn) {
            themeToggleBtn.title = isDark
                ? t.themeToggleToLight || 'Chuyển sang nền sáng'
                : t.themeToggleToDark || 'Chuyển sang nền tối';
            themeToggleBtn.setAttribute('aria-label', themeToggleBtn.title);
            themeToggleBtn.innerHTML = isDark
                ? `<svg id="themeToggleIcon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`
                : `<svg id="themeToggleIcon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
        }

        document.querySelectorAll('#stExtensionThemeGroup .settings-pill-btn').forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.value === normalized);
        });

        try {
            localStorage.setItem('banhmi_extension_theme', theme);
        } catch (e) {}
    }
}

// Early restore cached extension theme to prevent layout flicker
try {
    const cachedExtTheme = localStorage.getItem('banhmi_extension_theme');
    if (cachedExtTheme === 'dark') {
        document.documentElement.classList.add('dark-theme');
    }
} catch (e) {}

let lastAppliedScale = null;
function applyPopupScale(scalePercent) {
    let pct = parseInt(scalePercent, 10);
    // Backward compatibility fallback for older pixel values
    if (![80, 90, 100].includes(pct)) {
        pct = 100;
    }
    if (lastAppliedScale === pct) return;
    lastAppliedScale = pct;
    const factor = pct / 100;
    document.documentElement.style.setProperty('--popup-scale', factor.toString());
    document.documentElement.style.zoom = factor.toString();
    document.documentElement.style.width = '350px';
    if (document.body) {
        document.body.style.width = '350px';
        document.body.style.maxWidth = '350px';
    }
    try {
        localStorage.setItem('banhmi_popup_scale', pct.toString());
    } catch (e) {}
}

function applyPopupWidth(val) {
    applyPopupScale(val);
}

// Early restore cached popup scale to prevent layout flicker
try {
    const cachedPopupScale = localStorage.getItem('banhmi_popup_scale') || localStorage.getItem('banhmi_popup_width');
    if (cachedPopupScale) {
        applyPopupScale(cachedPopupScale);
    }
} catch (e) {}

async function loadSettings() {
    try {
        const stored = await chrome.storage.local.get(['banhmi_settings', 'banhmi_lang']);
        if (stored && stored.banhmi_settings) {
            appSettings = Object.assign({}, DEFAULT_SETTINGS, stored.banhmi_settings);
        }
        if (
            stored &&
            stored.banhmi_lang &&
            (TRANSLATIONS[stored.banhmi_lang] || ALL_LOCALES.some((l) => l.code === stored.banhmi_lang))
        ) {
            currentLang = stored.banhmi_lang;
            try {
                localStorage.setItem('banhmi_lang', stored.banhmi_lang);
            } catch (e) {}
        }
    } catch (e) {
        console.warn('PhaStudocu: Load settings warning:', e);
    }
}

async function saveSetting(key, value) {
    appSettings[key] = value;
    try {
        await chrome.storage.local.set({ banhmi_settings: appSettings });
    } catch (e) {
        console.warn('PhaStudocu: Save setting warning:', e);
    }
}

function getSetting(key, fallback) {
    if (appSettings && appSettings[key] !== undefined) {
        return appSettings[key];
    }
    return fallback !== undefined ? fallback : DEFAULT_SETTINGS[key];
}

function applySettingsToUI() {
    // 1. AI Settings
    updateCustomDropdownUI('stDefaultModelContainer', getSetting('aiDefaultModel', 'gemini'));
    updateCustomDropdownUI('stLaunchModeContainer', getSetting('aiLaunchMode', 'side_window'));

    const sideWidth = getSetting('aiSideWidth', 460);
    document.querySelectorAll('#stSideWidthGroup .settings-pill-btn').forEach((btn) => {
        btn.classList.toggle('active', parseInt(btn.dataset.value, 10) === sideWidth);
    });

    const stSideWidthRow = document.getElementById('stSideWidthRow');
    if (stSideWidthRow) {
        stSideWidthRow.style.display = getSetting('aiLaunchMode', 'side_window') === 'new_tab' ? 'none' : 'flex';
    }

    const stAutoSubmit = document.getElementById('stAutoSubmit');
    if (stAutoSubmit) stAutoSubmit.checked = getSetting('aiAutoSubmit', true);

    const stAutoClipboard = document.getElementById('stAutoClipboard');
    if (stAutoClipboard) stAutoClipboard.checked = getSetting('aiAutoClipboard', true);

    const stDefaultIncludeDoc = document.getElementById('stDefaultIncludeDoc');
    if (stDefaultIncludeDoc) stDefaultIncludeDoc.checked = getSetting('aiDefaultIncludeDoc', true);

    // 2. Document Settings
    const stAutoPrint = document.getElementById('stAutoPrint');
    if (stAutoPrint) stAutoPrint.checked = getSetting('docAutoPrint', true);

    const stAutoScroll = document.getElementById('stAutoScroll');
    if (stAutoScroll) stAutoScroll.checked = getSetting('docAutoScrollPrompt', true);

    const viewerTheme = getSetting('docViewerTheme', 'dark');
    document.querySelectorAll('#stViewerThemeGroup .settings-pill-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.value === viewerTheme);
    });

    // 3. General Settings
    const extTheme = getSetting('extensionTheme', localStorage.getItem('banhmi_extension_theme') || 'light');
    applyExtensionTheme(extTheme);

    updateCustomDropdownUI('stLanguageContainer', currentLang);
    updateCustomDropdownUI('stStartupTabContainer', getSetting('startupTab', 'last_used'));

    const popupScale = getSetting('popupScale', 100);
    applyPopupScale(popupScale);
    document.querySelectorAll('#stPopupWidthGroup .settings-pill-btn').forEach((btn) => {
        btn.classList.toggle('active', parseInt(btn.dataset.value, 10) === (parseInt(popupScale, 10) || 100));
    });

    const stShowSpss = document.getElementById('stShowSpss');
    if (stShowSpss) stShowSpss.checked = getSetting('showSpssService', true);

    // Live elements toggles
    const spssBtn = document.getElementById('guideLinkBtn');
    if (spssBtn) spssBtn.style.display = getSetting('showSpssService', true) ? 'flex' : 'none';

    const vpnGuide = document.getElementById('vpnGuide');
    if (vpnGuide) vpnGuide.style.display = 'block';

    const tipText = document.getElementById('tipText');
    if (tipText) tipText.style.display = getSetting('docAutoScrollPrompt', true) ? 'flex' : 'none';
}

async function removeAllStudocuCookies(tabUrl) {
    try {
        let currentHost = '';
        if (tabUrl) {
            try {
                currentHost = new URL(tabUrl).hostname;
            } catch (e) {}
        }
        const allCookies = await chrome.cookies.getAll({});
        for (const cookie of allCookies) {
            const d = (cookie.domain || '').toLowerCase();
            if (d.includes('studocu') || d.includes('studeersnel')) {
                let cleanDomain = d.startsWith('.') ? d.substring(1) : d;
                const path = cookie.path || '/';
                const urlsToTry = [`https://${cleanDomain}${path}`, `http://${cleanDomain}${path}`];
                if (currentHost && currentHost !== cleanDomain) {
                    urlsToTry.push(`https://${currentHost}${path}`);
                    urlsToTry.push(`http://${currentHost}${path}`);
                }
                for (const u of urlsToTry) {
                    try {
                        await chrome.cookies.remove({ url: u, name: cookie.name, storeId: cookie.storeId });
                    } catch (e) {}
                }
            }
        }
    } catch (e) {}
}

async function clearStorageInTab(tabId) {
    try {
        await chrome.scripting.executeScript({
            target: { tabId: tabId },
            func: () => {
                try {
                    window.localStorage.clear();
                    window.sessionStorage.clear();
                } catch (e) {}
            },
        });
    } catch (e) {}
}

async function clearCookiesAndReload(tab, btnElement = null) {
    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en || TRANSLATIONS.vi;
    if (btnElement) {
        btnElement.style.opacity = '0.5';
        btnElement.style.pointerEvents = 'none';
        const heading = btnElement.querySelector('.btn-heading');
        if (heading) heading.innerText = t.alertProcessing || 'Đang xử lý...';
    }

    try {
        await removeAllStudocuCookies(tab.url);
        await clearStorageInTab(tab.id);

        // Wait to ensure cookies deletion translates to network
        await new Promise((r) => setTimeout(r, 200));

        chrome.tabs.reload(tab.id);

        // Wait a bit and restore button state
        await new Promise((r) => setTimeout(r, 1500));
        if (btnElement) {
            btnElement.style.opacity = '1';
            btnElement.style.pointerEvents = 'auto';
            updateDynamicTexts();
        }
    } catch (e) {
        alert((t.alertError || 'Lỗi: ') + e.message);
        if (btnElement) {
            btnElement.style.opacity = '1';
            btnElement.style.pointerEvents = 'auto';
            updateDynamicTexts();
        }
    }
}

let currentActiveTab = localStorage.getItem('banhmi_last_tab') || 'download';

// Tab switching helper with smooth transitions
function switchToTab(tabName, isInitial = false) {
    const prevTab = currentActiveTab;
    currentActiveTab = tabName;
    const tabDownloadBtn = document.getElementById('tabDownloadBtn');
    const tabAIBtn = document.getElementById('tabAIBtn');
    const downloadTabContent = document.getElementById('downloadTabContent');
    const aiTabContent = document.getElementById('aiTabContent');
    const navTabsContainer = document.getElementById('navTabsContainer') || document.querySelector('.nav-tabs');
    if (!tabDownloadBtn || !tabAIBtn || !downloadTabContent || !aiTabContent) return;

    if (navTabsContainer) {
        navTabsContainer.setAttribute('data-active', tabName);
    }

    // Reset animation classes across tab contents
    downloadTabContent.classList.remove('slide-from-left', 'slide-from-right');
    aiTabContent.classList.remove('slide-from-left', 'slide-from-right');

    if (tabName === 'ai') {
        tabAIBtn.classList.add('active');
        tabDownloadBtn.classList.remove('active');
        downloadTabContent.classList.remove('active');
        aiTabContent.classList.add('active');
        if (!isInitial && prevTab === 'download') {
            requestAnimationFrame(() => {
                aiTabContent.classList.add('slide-from-right');
            });
        }
        localStorage.setItem('banhmi_last_tab', 'ai');
        const tab = activeTab;
        if (tab && typeof updateDocBadge === 'function') updateDocBadge(tab);
    } else {
        tabDownloadBtn.classList.add('active');
        tabAIBtn.classList.remove('active');
        aiTabContent.classList.remove('active');
        downloadTabContent.classList.add('active');
        if (!isInitial && prevTab === 'ai') {
            requestAnimationFrame(() => {
                downloadTabContent.classList.add('slide-from-left');
            });
        }
        localStorage.setItem('banhmi_last_tab', 'download');
    }
}

// AI Model SVGs & Switcher
const chatGptTriggerSvg = `<svg class="ai-model-logo-svg chatgpt-icon" viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.8956zm16.0993 3.8558L12.5973 8.3829l2.02-1.1638a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.4018-.6818zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.6069 1.4997-2.602-1.4997z"/></svg>`;

const geminiTriggerSvg = `<svg class="ai-model-logo-svg gemini-icon" viewBox="0 0 65 65" width="15" height="15"><use href="#geminiOfficialShape"></use></svg>`;

function updateAIModelUI(model) {
    if (!['gemini', 'chatgpt'].includes(model)) model = 'gemini';
    const aiModelSelect = document.getElementById('aiModelSelect');
    const aiModelCurrentIcon = document.getElementById('aiModelCurrentIcon');
    const aiModelCurrentName = document.getElementById('aiModelCurrentName');
    const aiModelMenuItems = document.querySelectorAll('.ai-model-menu-item');

    if (aiModelSelect) {
        aiModelSelect.value = model;
    }
    localStorage.setItem('banhmi_ai_model', model);

    if (aiModelCurrentIcon && aiModelCurrentName) {
        if (model === 'chatgpt') {
            aiModelCurrentIcon.innerHTML = chatGptTriggerSvg;
            aiModelCurrentName.textContent = 'ChatGPT';
        } else {
            aiModelCurrentIcon.innerHTML = geminiTriggerSvg;
            aiModelCurrentName.textContent = 'Gemini';
        }
    }

    if (aiModelMenuItems) {
        aiModelMenuItems.forEach((item) => {
            if (item.getAttribute('data-value') === model) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }
}

// Universal SVG Flag icons for 54 Chrome Web Store locales
const FLAG_SVG_CACHE = new Map();
function getFlagSvg(code) {
    if (FLAG_SVG_CACHE.has(code)) return FLAG_SVG_CACHE.get(code);
    let res = '';
    switch (code) {
        case 'vi':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="20" fill="#da251d"/><polygon points="15,4 16.17,7.62 20,7.62 16.9,9.88 18.08,13.5 15,11.25 11.92,13.5 13.1,9.88 10,7.62 13.83,7.62" fill="#ffff00"/></svg>';
            break;
        case 'en':
        case 'en_US':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="20" fill="#fff"/><rect width="30" height="1.54" y="0" fill="#b22234"/><rect width="30" height="1.54" y="3.08" fill="#b22234"/><rect width="30" height="1.54" y="6.16" fill="#b22234"/><rect width="30" height="1.54" y="9.24" fill="#b22234"/><rect width="30" height="1.54" y="12.32" fill="#b22234"/><rect width="30" height="1.54" y="15.4" fill="#b22234"/><rect width="30" height="1.54" y="18.46" fill="#b22234"/><rect width="12" height="10.8" fill="#3c3b6e"/></svg>';
            break;
        case 'en_GB':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="20" fill="#012169"/><path d="M0,0 L30,20 M30,0 L0,20" stroke="#fff" stroke-width="4"/><path d="M0,0 L30,20 M30,0 L0,20" stroke="#c8102e" stroke-width="2"/><path d="M15,0 V20 M0,10 H30" stroke="#fff" stroke-width="6"/><path d="M15,0 V20 M0,10 H30" stroke="#c8102e" stroke-width="3.5"/></svg>';
            break;
        case 'es':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="20" fill="#c60b1e"/><rect width="30" height="10" y="5" fill="#ffc400"/><rect width="2.5" height="4" x="6" y="8" fill="#c60b1e" rx="0.5"/><circle cx="7.25" cy="7" r="1" fill="#ffff00"/></svg>';
            break;
        case 'es_419':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="20" fill="#74acdf"/><rect width="30" height="6.6" y="6.6" fill="#fff"/><circle cx="15" cy="10" r="2.2" fill="#f6b40e"/></svg>';
            break;
        case 'fr':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="10" height="20" fill="#002654"/><rect width="10" height="20" x="10" fill="#fff"/><rect width="10" height="20" x="20" fill="#ed2939"/></svg>';
            break;
        case 'de':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="6.66" fill="#000"/><rect width="30" height="6.66" y="6.66" fill="#dd0000"/><rect width="30" height="6.66" y="13.32" fill="#ffce00"/></svg>';
            break;
        case 'it':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="10" height="20" fill="#009246"/><rect width="10" height="20" x="10" fill="#fff"/><rect width="10" height="20" x="20" fill="#ce2b37"/></svg>';
            break;
        case 'id':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="10" fill="#e21c21"/><rect width="30" height="10" y="10" fill="#fff"/></svg>';
            break;
        case 'pt':
        case 'pt_PT':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="20" fill="#de1219"/><rect width="12" height="20" fill="#00662f"/><circle cx="12" cy="10" r="3.5" fill="#ffd700"/><rect width="2" height="2.5" x="11" y="8.75" fill="#de1219"/></svg>';
            break;
        case 'pt_BR':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="20" fill="#009739"/><polygon points="15,2 27,10 15,18 3,10" fill="#fedd00"/><circle cx="15" cy="10" r="4" fill="#012169"/></svg>';
            break;
        case 'zh_CN':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="20" fill="#de2910"/><polygon points="5,3 5.8,5.4 8,5.4 6.2,6.8 6.9,9 5,7.6 3.1,9 3.8,6.8 2,5.4 4.2,5.4" fill="#ffde00"/></svg>';
            break;
        case 'zh_TW':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="20" fill="#fe0000"/><rect width="15" height="10" fill="#000095"/><circle cx="7.5" cy="5" r="3" fill="#fff"/></svg>';
            break;
        case 'ja':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="5.5" fill="#bc002d"/></svg>';
            break;
        case 'ko':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="4.5" fill="#cd2e3a"/><path d="M15,14.5 A4.5,4.5 0 0,0 15,5.5 A2.25,2.25 0 0,0 15,10 A2.25,2.25 0 0,1 15,14.5" fill="#0047a0"/></svg>';
            break;
        case 'ru':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="6.66" fill="#fff"/><rect width="30" height="6.66" y="6.66" fill="#0039a6"/><rect width="30" height="6.66" y="13.32" fill="#d52b1e"/></svg>';
            break;
        case 'th':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="20" fill="#a51931"/><rect width="30" height="13.3" y="3.3" fill="#f4f5f8"/><rect width="30" height="6.6" y="6.6" fill="#2d2a4a"/></svg>';
            break;
        case 'ar':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="6.66" fill="#000"/><rect width="30" height="6.66" y="6.66" fill="#fff"/><rect width="30" height="6.66" y="13.32" fill="#007a3d"/><polygon points="0,0 10,10 0,20" fill="#ce1126"/></svg>';
            break;
        case 'hi':
        case 'gu':
        case 'kn':
        case 'ml':
        case 'mr':
        case 'ta':
        case 'te':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="6.66" fill="#ff9933"/><rect width="30" height="6.66" y="6.66" fill="#fff"/><rect width="30" height="6.66" y="13.32" fill="#138808"/><circle cx="15" cy="10" r="2.2" fill="#000080"/></svg>';
            break;
        case 'tr':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="20" fill="#e30a17"/><circle cx="13" cy="10" r="4.5" fill="#fff"/><circle cx="14.2" cy="10" r="3.6" fill="#e30a17"/><polygon points="18.5,10 16.5,9.2 17.5,11" fill="#fff"/></svg>';
            break;
        case 'pl':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="10" fill="#fff"/><rect width="30" height="10" y="10" fill="#dc143c"/></svg>';
            break;
        case 'nl':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="6.66" fill="#ae1c28"/><rect width="30" height="6.66" y="6.66" fill="#fff"/><rect width="30" height="6.66" y="13.32" fill="#21468b"/></svg>';
            break;
        case 'sv':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="20" fill="#006aa7"/><rect width="4" height="20" x="9" fill="#fecc00"/><rect width="30" height="4" y="8" fill="#fecc00"/></svg>';
            break;
        case 'uk':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="10" fill="#0057b7"/><rect width="30" height="10" y="10" fill="#ffd700"/></svg>';
            break;
        case 'cs':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="10" fill="#fff"/><rect width="30" height="10" y="10" fill="#d7141a"/><polygon points="0,0 12,10 0,20" fill="#11457e"/></svg>';
            break;
        case 'el':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="20" fill="#0d5eaf"/><rect width="30" height="2.2" y="2.2" fill="#fff"/><rect width="30" height="2.2" y="6.6" fill="#fff"/><rect width="30" height="2.2" y="11" fill="#fff"/><rect width="30" height="2.2" y="15.4" fill="#fff"/><rect width="10" height="10" fill="#0d5eaf"/><rect width="2.2" height="10" x="3.9" fill="#fff"/><rect width="10" height="2.2" y="3.9" fill="#fff"/></svg>';
            break;
        case 'he':
        case 'iw':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="20" fill="#fff"/><rect width="30" height="3" y="2" fill="#0038b8"/><rect width="30" height="3" y="15" fill="#0038b8"/><polygon points="15,6.5 17.5,11.5 12.5,11.5" stroke="#0038b8" fill="none" stroke-width="0.8"/><polygon points="15,12.5 17.5,7.5 12.5,7.5" stroke="#0038b8" fill="none" stroke-width="0.8"/></svg>';
            break;
        case 'ro':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="10" height="20" fill="#002b7f"/><rect width="10" height="20" x="10" fill="#fcd116"/><rect width="10" height="20" x="20" fill="#ce1126"/></svg>';
            break;
        case 'hu':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="6.66" fill="#ce2939"/><rect width="30" height="6.66" y="6.66" fill="#fff"/><rect width="30" height="6.66" y="13.32" fill="#477050"/></svg>';
            break;
        case 'da':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="20" fill="#c8102e"/><rect width="3.5" height="20" x="8" fill="#fff"/><rect width="30" height="3.5" y="8.2" fill="#fff"/></svg>';
            break;
        case 'fi':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="20" fill="#fff"/><rect width="4.5" height="20" x="8" fill="#002f6c"/><rect width="30" height="4.5" y="7.7" fill="#002f6c"/></svg>';
            break;
        case 'no':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="20" fill="#ba0c2f"/><rect width="5" height="20" x="8" fill="#fff"/><rect width="30" height="5" y="7.5" fill="#fff"/><rect width="2.5" height="20" x="9.2" fill="#00205b"/><rect width="30" height="2.5" y="8.7" fill="#00205b"/></svg>';
            break;
        case 'sk':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="6.66" fill="#fff"/><rect width="30" height="6.66" y="6.66" fill="#0b4ea2"/><rect width="30" height="6.66" y="13.32" fill="#ee1c25"/></svg>';
            break;
        case 'bg':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="6.66" fill="#fff"/><rect width="30" height="6.66" y="6.66" fill="#00966e"/><rect width="30" height="6.66" y="13.32" fill="#d62612"/></svg>';
            break;
        case 'hr':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="6.66" fill="#ff0000"/><rect width="30" height="6.66" y="6.66" fill="#fff"/><rect width="30" height="6.66" y="13.32" fill="#171796"/><rect width="4" height="4" x="13" y="8" fill="#ff0000"/></svg>';
            break;
        case 'sr':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="6.66" fill="#c6363c"/><rect width="30" height="6.66" y="6.66" fill="#0c4076"/><rect width="30" height="6.66" y="13.32" fill="#fff"/></svg>';
            break;
        case 'sl':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="6.66" fill="#fff"/><rect width="30" height="6.66" y="6.66" fill="#005ce6"/><rect width="30" height="6.66" y="13.32" fill="#ed1c24"/></svg>';
            break;
        case 'ca':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="20" fill="#fad100"/><rect width="30" height="2.5" y="2.5" fill="#de1219"/><rect width="30" height="2.5" y="7.5" fill="#de1219"/><rect width="30" height="2.5" y="12.5" fill="#de1219"/><rect width="30" height="2.5" y="17.5" fill="#de1219"/></svg>';
            break;
        case 'ms':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="20" fill="#fff"/><rect width="30" height="1.8" fill="#cc0001"/><rect width="30" height="1.8" y="3.6" fill="#cc0001"/><rect width="30" height="1.8" y="7.2" fill="#cc0001"/><rect width="30" height="1.8" y="10.8" fill="#cc0001"/><rect width="30" height="1.8" y="14.4" fill="#cc0001"/><rect width="30" height="1.8" y="18" fill="#cc0001"/><rect width="14" height="10" fill="#010066"/><circle cx="7" cy="5" r="2.5" fill="#ffcc00"/></svg>';
            break;
        case 'fil':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="10" fill="#0038a8"/><rect width="30" height="10" y="10" fill="#ce1126"/><polygon points="0,0 12,10 0,20" fill="#fff"/><circle cx="4" cy="10" r="1.5" fill="#fcd116"/></svg>';
            break;
        case 'bn':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="20" fill="#006a4e"/><circle cx="13" cy="10" r="5" fill="#f42a41"/></svg>';
            break;
        case 'fa':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="6.66" fill="#239f40"/><rect width="30" height="6.66" y="6.66" fill="#fff"/><rect width="30" height="6.66" y="13.32" fill="#da0000"/><circle cx="15" cy="10" r="1.8" fill="#da0000"/></svg>';
            break;
        case 'et':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="6.66" fill="#0072ce"/><rect width="30" height="6.66" y="6.66" fill="#000"/><rect width="30" height="6.66" y="13.32" fill="#fff"/></svg>';
            break;
        case 'lv':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="20" fill="#9e3039"/><rect width="30" height="4" y="8" fill="#fff"/></svg>';
            break;
        case 'lt':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="6.66" fill="#fdb913"/><rect width="30" height="6.66" y="6.66" fill="#006a44"/><rect width="30" height="6.66" y="13.32" fill="#c1272d"/></svg>';
            break;
        case 'sw':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><polygon points="0,0 30,0 0,16" fill="#1eb53a"/><polygon points="30,4 30,20 0,20" fill="#00a3dd"/><polygon points="0,17 0,20 5,20 30,3 30,0 25,0" fill="#fcd116"/><polygon points="0,18.5 0,20 2,20 30,1.5 30,0 28,0" fill="#000"/></svg>';
            break;
        case 'am':
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="6.66" fill="#078930"/><rect width="30" height="6.66" y="6.66" fill="#fcdd09"/><rect width="30" height="6.66" y="13.32" fill="#da121a"/><circle cx="15" cy="10" r="2.5" fill="#0f47af"/></svg>';
            break;
        default:
            res =
                '<svg class="flag-icon" viewBox="0 0 30 20" width="16" height="11"><rect width="30" height="20" fill="#4B5563" rx="2"/><text x="15" y="14" fill="#fff" font-size="9" font-family="sans-serif" font-weight="bold" text-anchor="middle">' +
                code.toUpperCase().slice(0, 2) +
                '</text></svg>';
            break;
    }
    FLAG_SVG_CACHE.set(code, res);
    return res;
}

// 54 Official Chrome Web Store locales
const ALL_LOCALES = [
    { code: 'vi', name: 'Tiếng Việt', en: 'Vietnamese', tag: 'VI' },
    { code: 'en', name: 'English', en: 'English (US)', tag: 'EN' },
    { code: 'en_GB', name: 'English (UK)', en: 'English (UK)', tag: 'EN-GB' },
    { code: 'zh_CN', name: '简体中文', en: 'Chinese (Simplified)', tag: 'ZH-CN' },
    { code: 'zh_TW', name: '繁體中文', en: 'Chinese (Traditional)', tag: 'ZH-TW' },
    { code: 'ja', name: '日本語', en: 'Japanese', tag: 'JA' },
    { code: 'ko', name: '한국어', en: 'Korean', tag: 'KO' },
    { code: 'es', name: 'Español', en: 'Spanish (Spain)', tag: 'ES' },
    { code: 'es_419', name: 'Español (Latinoamérica)', en: 'Spanish (Latin America)', tag: 'ES-419' },
    { code: 'fr', name: 'Français', en: 'French', tag: 'FR' },
    { code: 'de', name: 'Deutsch', en: 'German', tag: 'DE' },
    { code: 'ru', name: 'Русский', en: 'Russian', tag: 'RU' },
    { code: 'pt', name: 'Português', en: 'Portuguese', tag: 'PT' },
    { code: 'pt_BR', name: 'Português (Brasil)', en: 'Portuguese (Brazil)', tag: 'PT-BR' },
    { code: 'pt_PT', name: 'Português (Portugal)', en: 'Portuguese (Portugal)', tag: 'PT-PT' },
    { code: 'id', name: 'Bahasa Indonesia', en: 'Indonesian', tag: 'ID' },
    { code: 'it', name: 'Italiano', en: 'Italian', tag: 'IT' },
    { code: 'th', name: 'ไทย', en: 'Thai', tag: 'TH' },
    { code: 'ar', name: 'العربية', en: 'Arabic', tag: 'AR' },
    { code: 'hi', name: 'हिन्दी', en: 'Hindi', tag: 'HI' },
    { code: 'tr', name: 'Türkçe', en: 'Turkish', tag: 'TR' },
    { code: 'pl', name: 'Polski', en: 'Polish', tag: 'PL' },
    { code: 'nl', name: 'Nederlands', en: 'Dutch', tag: 'NL' },
    { code: 'sv', name: 'Svenska', en: 'Swedish', tag: 'SV' },
    { code: 'uk', name: 'Українська', en: 'Ukrainian', tag: 'UK' },
    { code: 'cs', name: 'Čeština', en: 'Czech', tag: 'CS' },
    { code: 'el', name: 'Ελληνικά', en: 'Greek', tag: 'EL' },
    { code: 'he', name: 'עברית', en: 'Hebrew', tag: 'HE' },
    { code: 'ro', name: 'Română', en: 'Romanian', tag: 'RO' },
    { code: 'hu', name: 'Magyar', en: 'Hungarian', tag: 'HU' },
    { code: 'da', name: 'Dansk', en: 'Danish', tag: 'DA' },
    { code: 'fi', name: 'Suomi', en: 'Finnish', tag: 'FI' },
    { code: 'no', name: 'Norsk', en: 'Norwegian', tag: 'NO' },
    { code: 'sk', name: 'Slovenčina', en: 'Slovak', tag: 'SK' },
    { code: 'bg', name: 'Български', en: 'Bulgarian', tag: 'BG' },
    { code: 'hr', name: 'Hrvatski', en: 'Croatian', tag: 'HR' },
    { code: 'sr', name: 'Српски', en: 'Serbian', tag: 'SR' },
    { code: 'sl', name: 'Slovenščina', en: 'Slovenian', tag: 'SL' },
    { code: 'ca', name: 'Català', en: 'Catalan', tag: 'CA' },
    { code: 'ms', name: 'Bahasa Melayu', en: 'Malay', tag: 'MS' },
    { code: 'fil', name: 'Filipino', en: 'Filipino', tag: 'FIL' },
    { code: 'bn', name: 'বাংলা', en: 'Bengali', tag: 'BN' },
    { code: 'fa', name: 'فارسی', en: 'Persian', tag: 'FA' },
    { code: 'et', name: 'Eesti', en: 'Estonian', tag: 'ET' },
    { code: 'lv', name: 'Latviešu', en: 'Latvian', tag: 'LV' },
    { code: 'lt', name: 'Lietuvių', en: 'Lithuanian', tag: 'LT' },
    { code: 'sw', name: 'Kiswahili', en: 'Swahili', tag: 'SW' },
    { code: 'ta', name: 'தமிழ்', en: 'Tamil', tag: 'TA' },
    { code: 'te', name: 'తెలుగు', en: 'Telugu', tag: 'TE' },
    { code: 'kn', name: 'ಕನ್ನಡ', en: 'Kannada', tag: 'KN' },
    { code: 'ml', name: 'മലയാളം', en: 'Malayalam', tag: 'ML' },
    { code: 'mr', name: 'मराठी', en: 'Marathi', tag: 'MR' },
    { code: 'gu', name: 'ગુજરાતી', en: 'Gujarati', tag: 'GU' },
    { code: 'am', name: 'አማርኛ', en: 'Amharic', tag: 'AM' },
];

const LOCALE_MAP = new Map(ALL_LOCALES.map((loc) => [loc.code, loc]));

let isLanguageDropdownBuilt = false;

function ensureLanguageDropdownBuilt() {
    const list = document.getElementById('stLanguageList');
    if (!list || isLanguageDropdownBuilt) return list;

    list.innerHTML = ALL_LOCALES.map((loc) => {
        const flagSvg = getFlagSvg(loc.code);
        return `
            <div class="settings-dropdown-item" data-value="${loc.code}">
                <div class="settings-dropdown-item-left">
                    <span class="settings-dropdown-flag">${flagSvg}</span>
                    <span class="settings-dropdown-item-name">${loc.name} (${loc.tag})</span>
                </div>
                <svg class="settings-dropdown-check" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </div>
        `;
    }).join('');

    // Single delegated click listener on list container for instant responsiveness
    list.addEventListener('click', (e) => {
        const item = e.target.closest('.settings-dropdown-item');
        if (!item) return;
        e.stopPropagation();
        const val = item.getAttribute('data-value');
        const wrapper = document.getElementById('stLanguageContainer');
        const input = document.getElementById('stLanguage');
        const trigger = document.getElementById('stLanguageTrigger');
        const menu = document.getElementById('stLanguageMenu');

        if (input) {
            input.value = val;
            input.dispatchEvent(new Event('change'));
        }
        updateCustomDropdownUI('stLanguageContainer', val);

        if (wrapper) wrapper.classList.remove('open', 'dropup');
        if (trigger) {
            trigger.classList.remove('open');
            trigger.setAttribute('aria-expanded', 'false');
        }
        if (menu) menu.classList.remove('open');

        // Record as user-chosen language in settings for quick toggle
        saveSetting('customSettingLang', val);
        try {
            localStorage.setItem('banhmi_setting_lang', val);
        } catch (err) {}

        applyLanguage(val, true);
    });

    isLanguageDropdownBuilt = true;
    return list;
}

function renderLanguageDropdown(activeCode) {
    const list = ensureLanguageDropdownBuilt();
    if (!list) return;

    // High performance toggle: update class on previous & active items only
    const prevActive = list.querySelector('.settings-dropdown-item.active');
    if (prevActive && prevActive.getAttribute('data-value') === activeCode) {
        return;
    }
    if (prevActive) {
        prevActive.classList.remove('active');
    }
    const currentActive = list.querySelector(`.settings-dropdown-item[data-value="${activeCode}"]`);
    if (currentActive) {
        currentActive.classList.add('active');
    }
}

function initLanguageSearch() {
    const searchInput = document.getElementById('stLanguageSearch');
    if (!searchInput) return;

    searchInput.addEventListener('click', (e) => e.stopPropagation());
    searchInput.addEventListener('keydown', (e) => e.stopPropagation());

    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.trim().toLowerCase();
        const items = document.querySelectorAll('#stLanguageList .settings-dropdown-item');
        items.forEach((item) => {
            const val = item.getAttribute('data-value');
            const loc = LOCALE_MAP.get(val);
            const text = (item.textContent || '').toLowerCase();
            const enText = loc ? loc.en.toLowerCase() : '';
            if (!term || text.includes(term) || (val && val.toLowerCase().includes(term)) || enText.includes(term)) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    });
}

// Settings Custom Dropdown Helpers
function updateCustomDropdownUI(wrapperId, value) {
    const wrapper = document.getElementById(wrapperId);
    if (!wrapper) return;
    const input = wrapper.querySelector('input[type="hidden"]');
    if (input) input.value = value;

    const triggerText = wrapper.querySelector('.settings-dropdown-text');
    const triggerIcon = wrapper.querySelector('.settings-dropdown-icon');

    if (wrapperId === 'stLanguageContainer') {
        const items = wrapper.querySelectorAll('.settings-dropdown-item');
        items.forEach((item) => {
            if (item.getAttribute('data-value') === value) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        const loc = LOCALE_MAP.get(value);
        if (loc) {
            if (triggerText) triggerText.textContent = loc.name;
            if (triggerIcon) triggerIcon.innerHTML = getFlagSvg(loc.code);
        }
        return;
    }

    const items = wrapper.querySelectorAll('.settings-dropdown-item');
    let matchedItem = null;
    items.forEach((item) => {
        if (item.getAttribute('data-value') === value) {
            item.classList.add('active');
            matchedItem = item;
        } else {
            item.classList.remove('active');
        }
    });

    if (matchedItem) {
        const itemText = matchedItem.querySelector('.settings-dropdown-item-name');
        if (triggerText && itemText) triggerText.textContent = itemText.textContent;
        const itemIcon = matchedItem.querySelector('.dropdown-logo-svg, .settings-dropdown-flag, svg');
        if (triggerIcon && itemIcon) {
            if (wrapperId === 'stDefaultModelContainer' && value === 'gemini') {
                triggerIcon.innerHTML = `<svg class="dropdown-logo-svg gemini-icon" viewBox="0 0 65 65" width="14" height="14"><use href="#geminiOfficialShape"></use></svg>`;
            } else {
                triggerIcon.innerHTML = itemIcon.outerHTML;
            }
        }
    }
}

function initSettingsDropdowns() {
    const dropdownWrappers = document.querySelectorAll('.settings-dropdown-wrapper');

    dropdownWrappers.forEach((wrapper) => {
        const trigger = wrapper.querySelector('.settings-dropdown-trigger');
        const menu = wrapper.querySelector('.settings-dropdown-menu');
        const items = wrapper.querySelectorAll('.settings-dropdown-item');
        const input = wrapper.querySelector('input[type="hidden"]');

        if (!trigger || !menu) return;

        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = wrapper.classList.contains('open');

            // Close all dropdowns
            dropdownWrappers.forEach((w) => {
                w.classList.remove('open', 'dropup');
                const t = w.querySelector('.settings-dropdown-trigger');
                const m = w.querySelector('.settings-dropdown-menu');
                if (t) {
                    t.classList.remove('open');
                    t.setAttribute('aria-expanded', 'false');
                }
                if (m) m.classList.remove('open');
            });

            if (!isOpen) {
                const rect = trigger.getBoundingClientRect();
                if (window.innerHeight - rect.bottom < 180 && rect.top > 160) {
                    wrapper.classList.add('dropup');
                }
                wrapper.classList.add('open');
                trigger.classList.add('open');
                trigger.setAttribute('aria-expanded', 'true');
                menu.classList.add('open');

                if (wrapper.id === 'stLanguageContainer') {
                    const searchInput = document.getElementById('stLanguageSearch');
                    if (searchInput) {
                        searchInput.value = '';
                        const langItems = document.querySelectorAll('#stLanguageList .settings-dropdown-item');
                        langItems.forEach((i) => (i.style.display = 'flex'));
                        setTimeout(() => {
                            searchInput.focus();
                            const activeItem = document.querySelector('#stLanguageList .settings-dropdown-item.active');
                            if (activeItem) {
                                activeItem.scrollIntoView({ block: 'nearest' });
                            }
                        }, 50);
                    }
                }
            }
        });

        // Skip language items as they are dynamically managed by renderLanguageDropdown
        if (wrapper.id === 'stLanguageContainer') return;

        items.forEach((item) => {
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                const val = item.getAttribute('data-value');
                if (input) {
                    input.value = val;
                    input.dispatchEvent(new Event('change'));
                }
                updateCustomDropdownUI(wrapper.id, val);

                wrapper.classList.remove('open', 'dropup');
                trigger.classList.remove('open');
                trigger.setAttribute('aria-expanded', 'false');
                menu.classList.remove('open');

                if (wrapper.id === 'stDefaultModelContainer') {
                    saveSetting('aiDefaultModel', val);
                    updateAIModelUI(val);
                } else if (wrapper.id === 'stLaunchModeContainer') {
                    saveSetting('aiLaunchMode', val);
                    const stSideWidthRow = document.getElementById('stSideWidthRow');
                    if (stSideWidthRow) {
                        stSideWidthRow.style.display = val === 'new_tab' ? 'none' : 'flex';
                    }
                } else if (wrapper.id === 'stStartupTabContainer') {
                    saveSetting('startupTab', val);
                }
            });
        });
    });

    document.addEventListener('click', (e) => {
        dropdownWrappers.forEach((w) => {
            if (!w.contains(e.target)) {
                w.classList.remove('open', 'dropup');
                const t = w.querySelector('.settings-dropdown-trigger');
                const m = w.querySelector('.settings-dropdown-menu');
                if (t) {
                    t.classList.remove('open');
                    t.setAttribute('aria-expanded', 'false');
                }
                if (m) m.classList.remove('open');
            }
        });
    });
}

// Deferred initialization of all event listeners & DOM queries to avoid blocking paint
function initEventListeners() {
    // Mở khóa / Xem file & Xóa Watermark click listener
    const clearBtn = document.getElementById('clearBtn');
    if (clearBtn) {
        clearBtn.addEventListener('click', async (e) => {
            const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en || TRANSLATIONS.vi;
            const tab = activeTab || (await getTargetTab());
            if (!tab) {
                alert(t.alertCannotDetectTab || '⚠️ Không thể xác định tab hiện tại.');
                return;
            }

            if (tab.url.includes('studocu') || tab.url.includes('studeersnel')) {
                clearCookiesAndReload(tab, clearBtn);
            } else if (tab.url.includes('scribd.com')) {
                try {
                    await chrome.scripting.executeScript({
                        target: { tabId: tab.id },
                        func: (lang) => {
                            window.__banhmi_lang = lang;
                        },
                        args: [currentLang],
                    });
                    await chrome.scripting.executeScript({
                        target: { tabId: tab.id },
                        files: ['inject_scribd_unblur.js'],
                    });
                    const heading = clearBtn ? clearBtn.querySelector('.btn-heading') : null;
                    if (heading) {
                        const originalText = heading.innerText;
                        heading.innerText = t.btnDone || (currentLang === 'vi' ? 'Hoàn tất!' : 'Done!');
                        setTimeout(() => {
                            if (heading) heading.innerText = originalText;
                        }, 2000);
                    }
                } catch (err) {
                    alert((t.alertError || '⚠️ Lỗi: ') + err.message);
                }
            } else if (tab.url.includes('slideshare.net')) {
                try {
                    await chrome.scripting.executeScript({
                        target: { tabId: tab.id },
                        func: (lang) => {
                            window.__banhmi_lang = lang;
                        },
                        args: [currentLang],
                    });
                    await chrome.scripting.executeScript({
                        target: { tabId: tab.id },
                        files: ['inject_slideshare_unblur.js'],
                    });
                    const heading = clearBtn ? clearBtn.querySelector('.btn-heading') : null;
                    if (heading) {
                        const originalText = heading.innerText;
                        heading.innerText = t.btnDone || (currentLang === 'vi' ? 'Hoàn tất!' : 'Done!');
                        setTimeout(() => {
                            if (heading) heading.innerText = originalText;
                        }, 2000);
                    }
                } catch (err) {
                    alert((t.alertError || '⚠️ Lỗi: ') + err.message);
                }
            } else {
                alert(
                    t.alertSupportedSitesOnly ||
                        '⚠️ Tính năng này chỉ hoạt động trên trang Studocu, Scribd hoặc SlideShare.',
                );
            }
        });
    }

    // Tải File PDF click listener
    const checkBtn = document.getElementById('checkBtn');
    if (checkBtn) {
        checkBtn.addEventListener('click', async (e) => {
            const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en || TRANSLATIONS.vi;
            const tab = activeTab || (await getTargetTab());
            if (!tab) {
                alert(t.alertCannotDetectTab || '⚠️ Không thể xác định tab hiện tại.');
                return;
            }

            if (tab.url.includes('studocu') || tab.url.includes('studeersnel')) {
                const headingEl = checkBtn.querySelector('.btn-heading');
                const subEl = checkBtn.querySelector('.btn-sub');
                const origHeading = headingEl ? headingEl.innerText : '';
                const origSub = subEl ? subEl.innerText : '';

                try {
                    // 1. Kiểm tra chính xác xem tài liệu có trang bị khóa/mờ không
                    let docCheck = null;
                    try {
                        const [{ result }] = await chrome.scripting.executeScript({
                            target: { tabId: tab.id },
                            func: () => {
                                try {
                                    let isGated = false;
                                    let total = 0;
                                    let validAllowed = 0;

                                    // A. Kiểm tra qua __NEXT_DATA__
                                    const el = document.querySelector('#__NEXT_DATA__');
                                    if (el && el.textContent) {
                                        try {
                                            const data = JSON.parse(el.textContent);
                                            const props = data && data.props && data.props.pageProps;
                                            const da = props && props.documentAccess;
                                            const doc = props && props.document;
                                            const sp = da && da.signedQueryParams;
                                            total = doc ? doc.numberOfPages || doc.pageCount || 0 : 0;
                                            const hasBlurred =
                                                !!(da && da.hasBlurredPages) ||
                                                !!(doc && doc.hasBlurredPages) ||
                                                !!(props && props.hasBlurredPages);

                                            // Đếm số trang thực sự có chữ ký (không bị mờ)
                                            if (sp && Array.isArray(sp.pages)) {
                                                sp.pages.forEach((p) => {
                                                    if (
                                                        p &&
                                                        typeof p.signedQueryParams === 'string' &&
                                                        p.signedQueryParams.trim().length > 0
                                                    ) {
                                                        validAllowed++;
                                                    }
                                                });
                                            }

                                            if (hasBlurred) {
                                                isGated = true;
                                            } else if (total > 0 && validAllowed > 0 && total > validAllowed) {
                                                isGated = true;
                                            }
                                        } catch (e) {}
                                    }

                                    // B. Kiểm tra qua DOM phần tử bị làm mờ / banner giới hạn
                                    if (!isGated) {
                                        const blurredEl = document.querySelector(
                                            '.blurred-page, img[src*="/pages/blurred/"], img[src*="/blurred/"], [class*="blurred-page"], [class*="BlurredPage"], [data-test-selector*="blurred"], [class*="PremiumBanner"], .banhmi-gated-note',
                                        );
                                        if (blurredEl) isGated = true;
                                    }

                                    return { isGated, total, validAllowed };
                                } catch (e) {
                                    const domHasBlurred = !!document.querySelector(
                                        '.blurred-page, img[src*="/pages/blurred/"], [class*="blurred"]',
                                    );
                                    return { isGated: domHasBlurred };
                                }
                            },
                        });
                        docCheck = result;
                    } catch (e) {}

                    // 2. Nếu có trang bị khóa: TỰ ĐỘNG XÓA MỜ VÀ TẢI LẠI TRANG
                    if (docCheck && docCheck.isGated) {
                        if (headingEl)
                            headingEl.innerText =
                                t.alertAutoUnlocking ||
                                (currentLang === 'vi' ? 'Đang tự mở khóa...' : 'Unlocking document...');
                        if (subEl)
                            subEl.innerText =
                                t.alertReloadingDoc ||
                                (currentLang === 'vi' ? 'Làm sạch & tải lại trang...' : 'Cleaning & reloading page...');

                        // Xóa sạch cookie và storage rào cản của Studocu
                        await removeAllStudocuCookies(tab.url);
                        await clearStorageInTab(tab.id);

                        // Lưu cờ auto-download vào storage để background service worker hoặc content.js bắt được nếu popup bị đóng
                        await chrome.storage.local.set({
                            banhmi_auto_studocu_tab: tab.id,
                            banhmi_auto_studocu_time: Date.now(),
                            banhmi_auto_lang: currentLang,
                            banhmi_auto_autoprint: getSetting('docAutoPrint', false),
                        });

                        await new Promise((r) => setTimeout(r, 200));
                        chrome.tabs.reload(tab.id);

                        // Chờ tab reload hoàn tất
                        await new Promise((resolve) => {
                            const onUpdated = (updatedTabId, changeInfo) => {
                                if (updatedTabId === tab.id && changeInfo.status === 'complete') {
                                    chrome.tabs.onUpdated.removeListener(onUpdated);
                                    resolve();
                                }
                            };
                            chrome.tabs.onUpdated.addListener(onUpdated);
                            setTimeout(() => {
                                chrome.tabs.onUpdated.removeListener(onUpdated);
                                resolve();
                            }, 8000);
                        });

                        // Chờ 1.5s cho Studocu render React
                        await new Promise((r) => setTimeout(r, 1500));
                    }

                    // 3. Khôi phục text nút và tiến hành nạp bộ tải PDF
                    if (headingEl) headingEl.innerText = origHeading;
                    if (subEl) subEl.innerText = origSub;

                    // Xóa cờ storage vì popup vẫn đang chạy và tự quản lý inject
                    chrome.storage.local.remove(['banhmi_auto_studocu_time', 'banhmi_auto_studocu_tab']);

                    await chrome.scripting.executeScript({
                        target: { tabId: tab.id },
                        func: (lang, autoPrint, logoUrl, locketLogoUrl, locketQrUrl, showSpss, viewerTheme, adData) => {
                            window.__banhmi_lang = lang;
                            window.__banhmi_autoprint = autoPrint;
                            window.__banhmi_logo_url = logoUrl;
                            window.__banhmi_locket_logo = locketLogoUrl;
                            window.__banhmi_locket_qr = locketQrUrl;
                            window.__banhmi_show_spss = showSpss;
                            window.__banhmi_viewer_theme = viewerTheme;
                            window.__banhmi_ad_data = adData;
                        },
                        args: [
                            currentLang,
                            getSetting('docAutoPrint', false),
                            chrome.runtime.getURL('logo_brand.png'),
                            chrome.runtime.getURL('logo_locket.png'),
                            chrome.runtime.getURL('qr_locket_ig.png'),
                            getSetting('showSpssService', true),
                            getSetting('docViewerTheme', 'dark'),
                            getViewerAdData(currentLang),
                        ],
                    });

                    await chrome.scripting.executeScript({
                        target: { tabId: tab.id },
                        files: ['inject_studocu_pdf.js'],
                    });
                    startCleanViewerWatcher(tab.id);
                } catch (err) {
                    alert((t.alertError || '⚠️ Lỗi: ') + err.message);
                    if (headingEl) headingEl.innerText = origHeading;
                    if (subEl) subEl.innerText = origSub;
                }
            } else if (tab.url.includes('scribd.com')) {
                try {
                    await chrome.scripting.executeScript({
                        target: { tabId: tab.id },
                        func: (lang, autoPrint, brandLogoUrl, showSpss, viewerTheme, adData) => {
                            window.__banhmi_lang = lang;
                            window.__banhmi_autoprint = autoPrint;
                            window.__banhmi_logo_url = brandLogoUrl;
                            window.__banhmi_show_spss = showSpss;
                            window.__banhmi_viewer_theme = viewerTheme;
                            window.__banhmi_ad_data = adData;
                        },
                        args: [
                            currentLang,
                            getSetting('docAutoPrint', true),
                            chrome.runtime.getURL('logo_brand.png'),
                            getSetting('showSpssService', true),
                            getSetting('docViewerTheme', 'dark'),
                            getViewerAdData(currentLang),
                        ],
                    });

                    await chrome.scripting.executeScript({
                        target: { tabId: tab.id },
                        files: ['inject_scribd_pdf.js'],
                    });
                    startCleanViewerWatcher(tab.id);
                } catch (err) {
                    alert((t.alertError || '⚠️ Lỗi: ') + err.message);
                }
            } else if (tab.url.includes('slideshare.net')) {
                try {
                    await chrome.scripting.executeScript({
                        target: { tabId: tab.id },
                        func: (lang, autoPrint, brandLogoUrl, showSpss, viewerTheme, adData) => {
                            window.__banhmi_lang = lang;
                            window.__banhmi_autoprint = autoPrint;
                            window.__banhmi_logo_url = brandLogoUrl;
                            window.__banhmi_show_spss = showSpss;
                            window.__banhmi_viewer_theme = viewerTheme;
                            window.__banhmi_ad_data = adData;
                        },
                        args: [
                            currentLang,
                            getSetting('docAutoPrint', true),
                            chrome.runtime.getURL('logo_brand.png'),
                            getSetting('showSpssService', true),
                            getSetting('docViewerTheme', 'dark'),
                            getViewerAdData(currentLang),
                        ],
                    });

                    await chrome.scripting.executeScript({
                        target: { tabId: tab.id },
                        files: ['inject_slideshare_pdf.js'],
                    });
                    startCleanViewerWatcher(tab.id);
                } catch (err) {
                    alert((t.alertError || '⚠️ Lỗi: ') + err.message);
                }
            } else {
                alert(
                    t.alertSupportedSitesOnly ||
                        '⚠️ Tính năng này chỉ hoạt động trên trang Studocu, Scribd hoặc SlideShare.',
                );
            }
        });
    }

    // Language switch click listener (Việt, Anh, Trung, Hàn + ngôn ngữ chọn trong setting)
    const langToggleBtn = document.getElementById('langToggleBtn');
    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            const sequence = getQuickToggleSequence();
            let currentIndex = sequence.indexOf(currentLang);
            if (currentIndex === -1) {
                currentIndex = 0;
            } else {
                currentIndex = (currentIndex + 1) % sequence.length;
            }
            const nextLang = sequence[currentIndex];
            applyLanguage(nextLang, true);
        });
    }

    // QR Modal logic (supports both Download tab and Ask AI tab)
    const qrModal = document.getElementById('qrModal');
    const qrClose = document.querySelector('.qr-close');

    const handleQrOpen = () => {
        const modalContent = document.getElementById('modalContent');
        if (modalContent) {
            modalContent.innerHTML = getDonateModalHTML(currentLang);
        }
        if (qrModal) {
            qrModal.classList.remove('google-ai-modal-active');
            qrModal.style.display = 'flex';
        }
    };

    const handleLocketQrOpen = () => {
        const modalContent = document.getElementById('modalContent');
        if (modalContent) {
            modalContent.innerHTML = getLocketModalHTML(currentLang);
        }
        if (qrModal) {
            qrModal.classList.remove('google-ai-modal-active');
            qrModal.style.display = 'flex';
        }
    };

    document
        .querySelectorAll('#qrPromoBtn, #aiQrPromoBtn, .scan-here-btn, #coffeeBtn, #aiCoffeeBtn, .coffee-btn')
        .forEach((btn) => {
            btn.addEventListener('click', handleQrOpen);
        });

    const locketCard = document.getElementById('locketGoldCard');
    if (locketCard) {
        locketCard.addEventListener('click', (e) => {
            e.preventDefault();
            handleLocketQrOpen();
        });
    }

    const handleGoogleAiModalOpen = () => {
        const qrModal = document.getElementById('qrModal');
        const modalContent = document.getElementById('modalContent');
        if (qrModal && modalContent) {
            modalContent.innerHTML = getGoogleAiModalHTML(currentLang);
            qrModal.classList.add('google-ai-modal-active');
            qrModal.style.display = 'flex';
        }
    };

    const googleAiCard = document.getElementById('googleAiCard');
    if (googleAiCard) {
        googleAiCard.addEventListener('click', (e) => {
            e.preventDefault();
            handleGoogleAiModalOpen();
        });
    }

    if (qrModal && qrClose) {
        qrClose.addEventListener('click', () => {
            qrModal.classList.remove('google-ai-modal-active');
            qrModal.style.display = 'none';
        });

        qrModal.addEventListener('click', (e) => {
            if (e.target === qrModal) {
                qrModal.classList.remove('google-ai-modal-active');
                qrModal.style.display = 'none';
            }
            const igAction = e.target.closest('#modalLocketIgBtn, #modalLocketQrLink');
            if (igAction) {
                e.preventDefault();
                chrome.tabs.create({ url: 'https://www.instagram.com/bami.cam_pha/?hl=en' });
            }
            const googleAiClaimBtn = e.target.closest('#modalGoogleAiClaimBtn');
            if (googleAiClaimBtn) {
                e.preventDefault();
                chrome.tabs.create({
                    url:
                        googleAiClaimBtn.href ||
                        'https://one.google.com/ai-student?utm_source=g1&utm_medium=paid_social&utm_campaign=slap_3_campus_vn-gsa-ambassador-phanthihongnhung-GSAVN27010910_offer&fbclid=IwY2xjawVB8YJleHRuA2FlbQIxMABwZG9mBWJyaWQRMXl3dm4xRURjTjY5MmlMcHlzcnRjBmFwcF9pZBAyMjIwMzkxNzg4MjAwODkyAAEeMRmA-pyrr72uRzlnPSQ-8sbtgLYd4JJlCNkZtHbjOd3v6KvGEjPBV2qzpY8_aem_UTM6ujMD_Sy6AZfugpMsTA&g1_landing_page=75',
                });
            }
            const googleAiFbBtn = e.target.closest('#modalGoogleAiFbBtn');
            if (googleAiFbBtn) {
                e.preventDefault();
                chrome.tabs.create({ url: googleAiFbBtn.href || 'https://www.facebook.com/p.trungg206' });
            }
        });
    }

    // Support links click listeners
    const studocuBtn = document.getElementById('studocuBtn');
    if (studocuBtn) {
        studocuBtn.addEventListener('click', () => {
            const url = currentLang === 'vi' ? 'https://www.studocu.vn/vn' : 'https://www.studocu.com/';
            chrome.tabs.create({ url: url });
        });
    }

    const scribdBtn = document.getElementById('scribdBtn');
    if (scribdBtn) {
        scribdBtn.addEventListener('click', () => {
            chrome.tabs.create({ url: 'https://www.scribd.com/' });
        });
    }

    const slideshareBtn = document.getElementById('slideshareBtn');
    if (slideshareBtn) {
        slideshareBtn.addEventListener('click', () => {
            chrome.tabs.create({ url: 'https://www.slideshare.net/' });
        });
    }

    const vpnBtn = document.getElementById('vpnBtn');
    if (vpnBtn) {
        vpnBtn.addEventListener('click', () => {
            chrome.tabs.create({ url: 'https://one.one.one.one/' });
        });
    }

    const guideLinkBtn = document.getElementById('guideLinkBtn');
    if (guideLinkBtn) {
        guideLinkBtn.addEventListener('click', (e) => {
            e.preventDefault();
            chrome.tabs.create({ url: 'https://banhmicampha-bio.ngocchien5170.workers.dev/' });
        });
    }

    // Interactive 5-star Rating Experience (playful hover reactions & celebratory click)
    const ratingFeedback = {
        vi: {
            5: 'Tuyệt vời nhất! ❤️‍🔥',
            4: 'Rất hài lòng! 💖',
            3: 'Khá ổn! 💝',
            2: 'Cần cải thiện 💓',
            1: 'Góp ý thêm 💔',
            thank: 'Cảm ơn bạn! 🎉',
        },
        default: {
            5: 'Awesome! ❤️‍🔥',
            4: 'Great! 💖',
            3: 'Good! 💝',
            2: 'Could be better 💓',
            1: 'Feedback 💔',
            thank: 'Thank you! 🎉',
        },
    };

    document.querySelectorAll('#rateBtn, #aiRateBtn, .rate-stars-btn').forEach((card) => {
        const label = card.querySelector('.rate-stars-label');
        const stars = card.querySelectorAll('.star-svg');

        stars.forEach((star) => {
            star.addEventListener('mouseenter', (e) => {
                e.stopPropagation();
                const val = parseInt(star.getAttribute('data-value'), 10);
                const fb = ratingFeedback[currentLang] || ratingFeedback['default'];
                if (label && fb && fb[val]) {
                    label.textContent = fb[val];
                    label.style.color = '#EA580C';
                }
            });
        });

        const starsGroup = card.querySelector('.stars-group');
        if (starsGroup) {
            starsGroup.addEventListener('mouseleave', () => {
                if (label) {
                    label.textContent = getT().rateTitle || 'Đánh giá 5 sao';
                    label.style.color = '';
                }
            });
        }

        card.addEventListener('mouseleave', () => {
            if (label) {
                label.textContent = getT().rateTitle || 'Đánh giá 5 sao';
                label.style.color = '';
            }
        });

        card.addEventListener('click', () => {
            card.classList.add('star-celebrate');
            if (label) {
                const fb = ratingFeedback[currentLang] || ratingFeedback['default'];
                label.textContent = fb.thank;
                label.style.color = '#EA580C';
            }
            setTimeout(() => {
                chrome.tabs.create({
                    url: 'https://chromewebstore.google.com/detail/hakfedklifkcbkjakhdaebokggdcnagf?utm_source=item-share-cb',
                });
                setTimeout(() => {
                    card.classList.remove('star-celebrate');
                    if (label) {
                        label.textContent = getT().rateTitle || 'Đánh giá 5 sao';
                        label.style.color = '';
                    }
                }, 400);
            }, 250);
        });
    });

    // Popout button standalone logic
    const popoutBtn = document.getElementById('popoutBtn');
    if (popoutBtn) {
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('mode') === 'standalone') {
            popoutBtn.style.display = 'none';
        } else {
            popoutBtn.addEventListener('click', async () => {
                const tab = activeTab || (await getTargetTab());
                const targetWindowId = tab ? tab.windowId : null;

                let url = chrome.runtime.getURL('popup.html?mode=standalone');
                if (targetWindowId) {
                    url += `&windowId=${targetWindowId}`;
                }

                const scale = getSetting('popupScale', 100);
                const factor = (parseInt(scale, 10) || 100) / 100;
                const targetWidth = Math.round(360 * factor);
                const targetHeight = Math.round(640 * factor);
                chrome.windows.create({
                    url: url,
                    type: 'popup',
                    width: targetWidth,
                    height: targetHeight,
                });
                window.close(); // Close the dropdown popup
            });
        }
    }

    const tabDownloadBtn = document.getElementById('tabDownloadBtn');
    const tabAIBtn = document.getElementById('tabAIBtn');
    if (tabDownloadBtn) tabDownloadBtn.addEventListener('click', () => switchToTab('download'));
    if (tabAIBtn) tabAIBtn.addEventListener('click', () => switchToTab('ai'));

    // Settings View Navigation (Toggle on settingsBtn click and restore current active tab)
    const settingsBtn = document.getElementById('settingsBtn');
    const settingsBackBtn = document.getElementById('settingsBackBtn');
    const mainView = document.getElementById('mainView');
    const settingsView = document.getElementById('settingsView');

    let isTransitioningSettings = false;

    function openSettingsView() {
        if (isTransitioningSettings) return;
        mainView.style.display = 'none';
        settingsView.classList.remove('closing');
        settingsView.style.display = 'flex';
        if (settingsBtn) settingsBtn.classList.add('active');
        applySettingsToUI();
        const stContent = document.querySelector('.settings-content');
        if (stContent) stContent.scrollTop = 0;
        window.scrollTo(0, 0);
    }

    function closeSettingsView() {
        if (isTransitioningSettings || settingsView.style.display === 'none') return;
        isTransitioningSettings = true;
        if (settingsBtn) settingsBtn.classList.remove('active');

        settingsView.classList.add('closing');
        setTimeout(() => {
            settingsView.style.display = 'none';
            settingsView.classList.remove('closing');

            mainView.style.display = 'block';
            mainView.classList.remove('slide-back');
            void mainView.offsetWidth; // Force reflow
            mainView.classList.add('slide-back');
            if (mainView) mainView.scrollTop = 0;

            const tabToRestore = currentActiveTab || localStorage.getItem('banhmi_last_tab') || 'download';
            switchToTab(tabToRestore, true);
            window.scrollTo(0, 0);
            isTransitioningSettings = false;
        }, 180);
    }

    if (settingsBtn && settingsBackBtn && mainView && settingsView) {
        settingsBtn.addEventListener('click', () => {
            const isSettingsOpen =
                settingsView.style.display !== 'none' && getComputedStyle(settingsView).display !== 'none';
            if (isSettingsOpen) {
                closeSettingsView();
            } else {
                openSettingsView();
            }
        });

        settingsBackBtn.addEventListener('click', () => {
            closeSettingsView();
        });
    }

    // Initialize Language Dropdown & Search
    renderLanguageDropdown(currentLang);
    initLanguageSearch();

    // Initialize Settings Custom Dropdowns
    initSettingsDropdowns();

    document.querySelectorAll('#stSideWidthGroup .settings-pill-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            document
                .querySelectorAll('#stSideWidthGroup .settings-pill-btn')
                .forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            saveSetting('aiSideWidth', parseInt(btn.dataset.value, 10));
        });
    });

    const stAutoSubmit = document.getElementById('stAutoSubmit');
    if (stAutoSubmit) {
        stAutoSubmit.addEventListener('change', (e) => saveSetting('aiAutoSubmit', e.target.checked));
    }

    const stAutoClipboard = document.getElementById('stAutoClipboard');
    if (stAutoClipboard) {
        stAutoClipboard.addEventListener('change', (e) => saveSetting('aiAutoClipboard', e.target.checked));
    }

    const stDefaultIncludeDoc = document.getElementById('stDefaultIncludeDoc');
    if (stDefaultIncludeDoc) {
        stDefaultIncludeDoc.addEventListener('change', (e) => {
            saveSetting('aiDefaultIncludeDoc', e.target.checked);
            const aiIncludeDocCheck = document.getElementById('aiIncludeDocCheck');
            if (aiIncludeDocCheck) aiIncludeDocCheck.checked = e.target.checked;
        });
    }

    const stAutoPrint = document.getElementById('stAutoPrint');
    if (stAutoPrint) {
        stAutoPrint.addEventListener('change', (e) => saveSetting('docAutoPrint', e.target.checked));
    }

    const stAutoScroll = document.getElementById('stAutoScroll');
    if (stAutoScroll) {
        stAutoScroll.addEventListener('change', (e) => {
            saveSetting('docAutoScrollPrompt', e.target.checked);
            const tipText = document.getElementById('tipText');
            if (tipText) tipText.style.display = e.target.checked ? 'flex' : 'none';
        });
    }

    const themeToggleBtn = document.getElementById('themeToggleBtn');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.classList.contains('dark-theme') ? 'dark' : 'light';
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            applyExtensionTheme(newTheme);
            saveSetting('extensionTheme', newTheme);
            chrome.storage.local.set({ banhmi_extension_theme: newTheme });
        });
    }

    document.querySelectorAll('#stExtensionThemeGroup .settings-pill-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            document
                .querySelectorAll('#stExtensionThemeGroup .settings-pill-btn')
                .forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const val = btn.dataset.value;
            applyExtensionTheme(val);
            saveSetting('extensionTheme', val);
            chrome.storage.local.set({ banhmi_extension_theme: val });
        });
    });

    document.querySelectorAll('#stViewerThemeGroup .settings-pill-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            document
                .querySelectorAll('#stViewerThemeGroup .settings-pill-btn')
                .forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const val = btn.dataset.value;
            saveSetting('docViewerTheme', val);
            chrome.storage.local.set({ banhmi_viewer_theme: val });
        });
    });

    const stShowSpss = document.getElementById('stShowSpss');
    if (stShowSpss) {
        stShowSpss.addEventListener('change', (e) => {
            saveSetting('showSpssService', e.target.checked);
            const spssBtn = document.getElementById('guideLinkBtn');
            if (spssBtn) spssBtn.style.display = e.target.checked ? 'flex' : 'none';
        });
    }

    document.querySelectorAll('#stPopupWidthGroup .settings-pill-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            document
                .querySelectorAll('#stPopupWidthGroup .settings-pill-btn')
                .forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const val = parseInt(btn.dataset.value, 10);
            saveSetting('popupScale', val);
            applyPopupScale(val);
        });
    });

    const stResetBtn = document.getElementById('stResetBtn');
    if (stResetBtn) {
        stResetBtn.addEventListener('click', async () => {
            const t = TRANSLATIONS[currentLang] || TRANSLATIONS.vi;
            if (confirm(t.stResetConfirm || 'Bạn có chắc muốn đặt lại tất cả cài đặt về mặc định không?')) {
                appSettings = Object.assign({}, DEFAULT_SETTINGS);
                await chrome.storage.local.set({ banhmi_settings: appSettings });
                try {
                    localStorage.removeItem('banhmi_setting_lang');
                    localStorage.removeItem('banhmi_popup_scale');
                    localStorage.removeItem('banhmi_popup_width');
                    localStorage.removeItem('banhmi_extension_theme');
                } catch (err) {}
                applySettingsToUI();
                updateAIModelUI(DEFAULT_SETTINGS.aiDefaultModel);
            }
        });
    }

    // AI Custom Model Selector Dropdown
    const aiModelSelect = document.getElementById('aiModelSelect');
    const aiModelDropdownContainer = document.getElementById('aiModelDropdownContainer');
    const aiModelTriggerBtn = document.getElementById('aiModelTriggerBtn');
    const aiModelMenu = document.getElementById('aiModelMenu');
    const aiModelCurrentIcon = document.getElementById('aiModelCurrentIcon');
    const aiModelCurrentName = document.getElementById('aiModelCurrentName');
    if (aiModelTriggerBtn && aiModelMenu) {
        // Load initial model from settings, storage or fallback
        const initialModel = getSetting('aiDefaultModel', localStorage.getItem('banhmi_ai_model') || 'gemini');
        updateAIModelUI(initialModel);

        // Toggle dropdown open/close
        aiModelTriggerBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = aiModelMenu.classList.toggle('open');
            aiModelTriggerBtn.classList.toggle('open', isOpen);
            aiModelTriggerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });

        // Item selection
        const aiModelMenuItems = document.querySelectorAll('.ai-model-menu-item');
        aiModelMenuItems.forEach((item) => {
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                const selectedModel = item.getAttribute('data-value');
                updateAIModelUI(selectedModel);
                aiModelMenu.classList.remove('open');
                aiModelTriggerBtn.classList.remove('open');
                aiModelTriggerBtn.setAttribute('aria-expanded', 'false');
            });
        });

        // Click outside closes dropdown
        document.addEventListener('click', (e) => {
            if (aiModelDropdownContainer && !aiModelDropdownContainer.contains(e.target)) {
                aiModelMenu.classList.remove('open');
                aiModelTriggerBtn.classList.remove('open');
                aiModelTriggerBtn.setAttribute('aria-expanded', 'false');
            }
        });
    } else if (aiModelSelect) {
        const savedModel = localStorage.getItem('banhmi_ai_model');
        if (savedModel && ['gemini', 'chatgpt'].includes(savedModel)) {
            aiModelSelect.value = savedModel;
        }
        aiModelSelect.addEventListener('change', () => {
            localStorage.setItem('banhmi_ai_model', aiModelSelect.value);
        });
    }

    // AI Quick Action Chips
    const aiSummarizeBtn = document.getElementById('aiSummarizeBtn');
    if (aiSummarizeBtn) {
        aiSummarizeBtn.addEventListener('click', () => {
            handleAIAction('summarize');
        });
    }

    const aiTranslateBtn = document.getElementById('aiTranslateBtn');
    if (aiTranslateBtn) {
        aiTranslateBtn.addEventListener('click', () => {
            handleAIAction('translate');
        });
    }

    const aiKeyPointsBtn = document.getElementById('aiKeyPointsBtn');
    if (aiKeyPointsBtn) {
        aiKeyPointsBtn.addEventListener('click', () => {
            handleAIAction('keypoints');
        });
    }

    // AI Send button & Enter key
    const aiSendBtn = document.getElementById('aiSendBtn');
    const aiPromptInput = document.getElementById('aiPromptInput');
    if (aiSendBtn && aiPromptInput) {
        const sendCustomQuestion = () => {
            const question = aiPromptInput.value.trim();
            if (!question) {
                aiPromptInput.focus();
                return;
            }
            handleAIAction('custom', question);
        };

        aiSendBtn.addEventListener('click', sendCustomQuestion);

        aiPromptInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendCustomQuestion();
            }
        });
    }
}

// Base 4 languages: Vietnamese, English, Chinese (Simplified), Korean + user-chosen setting language
const BASE_QUICK_LANGS = ['vi', 'en', 'zh_CN', 'ko'];

function getQuickToggleSequence() {
    let settingLang = getSetting('customSettingLang', '') || localStorage.getItem('banhmi_setting_lang') || '';

    // If not set yet, check if currently saved banhmi_lang is a non-base language
    if (!settingLang) {
        const savedLang = localStorage.getItem('banhmi_lang');
        if (savedLang && !BASE_QUICK_LANGS.includes(savedLang)) {
            settingLang = savedLang;
        }
    }

    const seq = [...BASE_QUICK_LANGS];
    if (settingLang && !seq.includes(settingLang) && (TRANSLATIONS[settingLang] || LOCALE_MAP.has(settingLang))) {
        seq.push(settingLang);
    }
    return seq;
}

function getHeaderLangTag(lang) {
    if (!lang) return 'VI';
    if (lang === 'zh_CN' || lang === 'zh_TW' || lang === 'zh') return 'ZH';
    if (lang === 'en_US' || lang === 'en_GB' || lang === 'en') return 'EN';
    if (lang === 'pt_BR' || lang === 'pt_PT' || lang === 'pt') return 'PT';
    if (lang === 'es_419' || lang === 'es') return 'ES';
    const loc = LOCALE_MAP.get(lang);
    if (loc && loc.tag) {
        return loc.tag.split('-')[0].toUpperCase();
    }
    return lang.toUpperCase().slice(0, 2);
}

function getInitialLanguage() {
    const saved = localStorage.getItem('banhmi_lang');
    if (saved && (TRANSLATIONS[saved] || LOCALE_MAP.has(saved))) {
        return saved;
    }

    // Auto-detect browser language
    const browserLang = (
        (typeof chrome !== 'undefined' && chrome.i18n && chrome.i18n.getUILanguage && chrome.i18n.getUILanguage()) ||
        navigator.language ||
        navigator.userLanguage ||
        'en'
    )
        .toLowerCase()
        .replace('-', '_');

    // Exact match in ALL_LOCALES (e.g. "en_gb", "pt_br", "zh_cn")
    const exact = ALL_LOCALES.find((l) => l.code.toLowerCase() === browserLang);
    if (exact) return exact.code;

    // Normalization mapping for regional & legacy variants:
    if (browserLang.startsWith('nb') || browserLang.startsWith('nn')) return 'no';
    if (browserLang.startsWith('iw')) return 'he';
    if (browserLang.startsWith('in')) return 'id';
    if (browserLang === 'zh_tw' || browserLang === 'zh_hk' || browserLang === 'zh_mo' || browserLang.includes('hant'))
        return 'zh_TW';
    if (browserLang.startsWith('zh')) return 'zh_CN';
    if (['es_419', 'es_mx', 'es_ar', 'es_co', 'es_cl', 'es_pe', 'es_ve'].includes(browserLang)) return 'es_419';
    if (browserLang === 'pt' || browserLang === 'pt_pt') return 'pt_PT';
    if (browserLang === 'pt_br') return 'pt_BR';

    // Prefix match (e.g. "vi_vn" -> "vi", "es_mx" -> "es", "fr_ca" -> "fr")
    const prefix = browserLang.split('_')[0];
    const prefixMatch = ALL_LOCALES.find((l) => l.code.toLowerCase() === prefix);
    if (prefixMatch) return prefixMatch.code;

    return 'en';
}

currentLang = getInitialLanguage();

function applyLanguage(lang, persist = true) {
    currentLang = lang;
    if (persist) {
        localStorage.setItem('banhmi_lang', lang);
    }
    try {
        if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
            chrome.storage.local.set({ banhmi_lang: lang });
        }
    } catch (e) {}

    try {
        const htmlLang = lang.replace('_', '-');
        document.documentElement.lang = htmlLang;
        document.documentElement.setAttribute('data-lang', lang);
        if (document.body) {
            document.body.setAttribute('data-lang', lang);
        }
    } catch (e) {}

    const t = TRANSLATIONS[lang] || TRANSLATIONS.en || TRANSLATIONS.vi;
    if (!t) return;

    const mainTitle = document.getElementById('mainTitle');
    if (mainTitle) mainTitle.textContent = t.mainTitle;

    const devTag = document.getElementById('devTag') || document.querySelector('.dev-tag');
    if (devTag) {
        devTag.innerHTML =
            t && t.devTag
                ? t.devTag
                : lang === 'vi'
                  ? 'Developed by <strong>npdk1</strong> · Discord: @npdk1'
                  : 'Developed by <strong>npdk1</strong> · Discord: @npdk1';
    }

    const tipText = document.getElementById('tipText');
    if (tipText) tipText.innerHTML = t.tipText;

    const supportTitle = document.getElementById('supportTitle');
    if (supportTitle) supportTitle.textContent = t.supportTitle;

    const studocuSub = document.getElementById('studocuSub');
    if (studocuSub) studocuSub.textContent = t.studocuSub;

    const studocuBtn = document.getElementById('studocuBtn');
    if (studocuBtn) {
        const heading = studocuBtn.querySelector('.support-btn-heading');
        if (heading) heading.textContent = t.studocuTitle;
    }

    const scribdSub = document.getElementById('scribdSub');
    if (scribdSub) scribdSub.textContent = t.scribdSub;

    const slideshareSub = document.getElementById('slideshareSub');
    if (slideshareSub) slideshareSub.textContent = t.slideshareSub;

    const vpnTitle = document.getElementById('vpnTitle');
    if (vpnTitle) vpnTitle.textContent = t.vpnTitle;

    const vpnSub = document.getElementById('vpnSub');
    if (vpnSub) vpnSub.textContent = t.vpnSub;

    const vpnGuide = document.getElementById('vpnGuide');
    if (vpnGuide) vpnGuide.innerHTML = t.vpnGuide;

    const serviceTitle = document.getElementById('serviceTitle');
    if (serviceTitle && t.serviceTitle) serviceTitle.textContent = t.serviceTitle;

    const serviceSub = document.getElementById('serviceSub');
    if (serviceSub && t.serviceSub) serviceSub.textContent = t.serviceSub;

    const serviceIcon = document.getElementById('serviceIcon');
    if (serviceIcon) {
        if (lang === 'vi') {
            serviceIcon.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect><line x1="9" y1="12" x2="15" y2="12"></line><line x1="9" y1="16" x2="13" y2="16"></line></svg>`;
        } else {
            serviceIcon.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`;
        }
    }

    // Dịch vụ Up Locket Gold iOS
    const locketGoldCard = document.getElementById('locketGoldCard');
    if (locketGoldCard) {
        locketGoldCard.style.display = 'flex';
        const titleEl = document.getElementById('locketTitle');
        if (titleEl && t.locketTitle) titleEl.textContent = t.locketTitle;
        const priceEl = document.getElementById('locketPricePill');
        if (priceEl && t.locketPrice) priceEl.textContent = t.locketPrice;
        const subEl = document.getElementById('locketSub');
        if (subEl && t.locketSub) subEl.textContent = t.locketSub;
        const moreBtnText = document.getElementById('locketMoreBtnText');
        if (moreBtnText && t.locketMoreBtn) moreBtnText.textContent = t.locketMoreBtn;
        if (t.locketCardTitle) {
            locketGoldCard.title = t.locketCardTitle;
            const moreBtn = document.getElementById('locketMoreBtn');
            if (moreBtn) moreBtn.title = t.locketCardTitle;
        }
    }

    // Nhận tài khoản Google AI Plus 1 năm
    const googleAiCard = document.getElementById('googleAiCard');
    if (googleAiCard) {
        googleAiCard.style.display = 'flex';
        const titleEl = document.getElementById('googleAiTitle');
        if (titleEl && t.googleAiTitle) titleEl.textContent = t.googleAiTitle;
        const priceEl = document.getElementById('googleAiPricePill');
        if (priceEl && t.googleAiPrice) priceEl.textContent = t.googleAiPrice;
        const subEl = document.getElementById('googleAiSub');
        if (subEl && t.googleAiSub) subEl.textContent = t.googleAiSub;
        const moreBtnText = document.getElementById('googleAiMoreBtnText');
        if (moreBtnText && t.googleAiMoreBtn) moreBtnText.textContent = t.googleAiMoreBtn;
        if (t.googleAiCardTitle) {
            googleAiCard.title = t.googleAiCardTitle;
            const moreBtn = document.getElementById('googleAiMoreBtn');
            if (moreBtn) moreBtn.title = t.googleAiCardTitle;
        }
    }

    document.querySelectorAll('#coffeeTitle, #aiCoffeeTitle, .coffee-title-text').forEach((el) => {
        el.textContent = t.coffeeTitle;
    });

    document.querySelectorAll('#coffeeScanText, #aiCoffeeScanText, .coffee-scan-text').forEach((el) => {
        el.textContent = (t.coffeeScanText || '').replace(/\s*[➔?➜➝→]\s*$/, '').trim();
    });

    document.querySelectorAll('#rateLabel, #aiRateLabel, .rate-stars-label').forEach((el) => {
        el.textContent = t.rateTitle;
    });

    // AI Tab Elements
    const tabDownloadText = document.getElementById('tabDownloadText');
    if (tabDownloadText && t.tabDownloadText) tabDownloadText.textContent = t.tabDownloadText;

    const tabAIText = document.getElementById('tabAIText');
    if (tabAIText && t.tabAIText) tabAIText.textContent = t.tabAIText;

    const aiPromptInput = document.getElementById('aiPromptInput');
    if (aiPromptInput && t.aiPlaceholder) aiPromptInput.placeholder = t.aiPlaceholder;

    const aiIncludeDocText = document.getElementById('aiIncludeDocText');
    if (aiIncludeDocText && t.aiIncludeDocText) aiIncludeDocText.textContent = t.aiIncludeDocText;

    const aiSummarizeText = document.getElementById('aiSummarizeText');
    if (aiSummarizeText && t.aiSummarizeText) aiSummarizeText.textContent = t.aiSummarizeText;

    const aiTranslateText = document.getElementById('aiTranslateText');
    if (aiTranslateText && t.aiTranslateText) aiTranslateText.textContent = t.aiTranslateText;

    const aiKeyPointsText = document.getElementById('aiKeyPointsText');
    if (aiKeyPointsText && t.aiKeyPointsText) aiKeyPointsText.textContent = t.aiKeyPointsText;

    const aiModelLabel = document.getElementById('aiModelLabel');
    if (aiModelLabel && t.aiModelLabel) aiModelLabel.textContent = t.aiModelLabel;

    const popoutBtn = document.getElementById('popoutBtn');
    if (popoutBtn && t.popoutBtnTitle) popoutBtn.title = t.popoutBtnTitle;

    const settingsBtn = document.getElementById('settingsBtn');
    if (settingsBtn && (t.settingsBtnTitle || t.settingsTitle))
        settingsBtn.title = t.settingsBtnTitle || t.settingsTitle;

    const aiSendBtn = document.getElementById('aiSendBtn');
    if (aiSendBtn && t.aiSendBtnTitle) aiSendBtn.title = t.aiSendBtnTitle;

    const stLanguageSearch = document.getElementById('stLanguageSearch');
    if (stLanguageSearch && (t.searchLangPlaceholder || t.stSearchPlaceholder)) {
        stLanguageSearch.placeholder = t.searchLangPlaceholder || t.stSearchPlaceholder;
    }

    // Settings Elements Localization
    const settingsBackText = document.getElementById('settingsBackText');
    if (settingsBackText && t.settingsBack) settingsBackText.textContent = t.settingsBack;

    const settingsHeaderTitle = document.getElementById('settingsHeaderTitle');
    if (settingsHeaderTitle && t.settingsTitle) settingsHeaderTitle.textContent = t.settingsTitle;

    const stGroupAITitle = document.getElementById('stGroupAITitle');
    if (stGroupAITitle && t.stGroupAITitle) stGroupAITitle.textContent = t.stGroupAITitle;

    const stDefaultModelLabel = document.getElementById('stDefaultModelLabel');
    if (stDefaultModelLabel && t.stDefaultModelLabel) stDefaultModelLabel.textContent = t.stDefaultModelLabel;

    const stDefaultModelSub = document.getElementById('stDefaultModelSub');
    if (stDefaultModelSub && t.stDefaultModelSub) stDefaultModelSub.textContent = t.stDefaultModelSub;

    const stLaunchModeLabel = document.getElementById('stLaunchModeLabel');
    if (stLaunchModeLabel && t.stLaunchModeLabel) stLaunchModeLabel.textContent = t.stLaunchModeLabel;

    const stLaunchModeSub = document.getElementById('stLaunchModeSub');
    if (stLaunchModeSub && t.stLaunchModeSub) stLaunchModeSub.textContent = t.stLaunchModeSub;

    const stLaunchModeSide = document.getElementById('stLaunchModeSide');
    if (stLaunchModeSide && t.stLaunchModeSide) stLaunchModeSide.textContent = t.stLaunchModeSide;

    const stLaunchModeTab = document.getElementById('stLaunchModeTab');
    if (stLaunchModeTab && t.stLaunchModeTab) stLaunchModeTab.textContent = t.stLaunchModeTab;

    const stSideWidthLabel = document.getElementById('stSideWidthLabel');
    if (stSideWidthLabel && t.stSideWidthLabel) stSideWidthLabel.textContent = t.stSideWidthLabel;

    const stSideWidthSub = document.getElementById('stSideWidthSub');
    if (stSideWidthSub && t.stSideWidthSub) stSideWidthSub.textContent = t.stSideWidthSub;

    const stAutoSubmitLabel = document.getElementById('stAutoSubmitLabel');
    if (stAutoSubmitLabel && t.stAutoSubmitLabel) stAutoSubmitLabel.textContent = t.stAutoSubmitLabel;

    const stAutoSubmitSub = document.getElementById('stAutoSubmitSub');
    if (stAutoSubmitSub && t.stAutoSubmitSub) stAutoSubmitSub.textContent = t.stAutoSubmitSub;

    const stAutoClipboardLabel = document.getElementById('stAutoClipboardLabel');
    if (stAutoClipboardLabel && t.stAutoClipboardLabel) stAutoClipboardLabel.textContent = t.stAutoClipboardLabel;

    const stAutoClipboardSub = document.getElementById('stAutoClipboardSub');
    if (stAutoClipboardSub && t.stAutoClipboardSub) stAutoClipboardSub.textContent = t.stAutoClipboardSub;

    const stDefaultIncludeDocLabel = document.getElementById('stDefaultIncludeDocLabel');
    if (stDefaultIncludeDocLabel && t.stDefaultIncludeDocLabel)
        stDefaultIncludeDocLabel.textContent = t.stDefaultIncludeDocLabel;

    const stDefaultIncludeDocSub = document.getElementById('stDefaultIncludeDocSub');
    if (stDefaultIncludeDocSub && t.stDefaultIncludeDocSub)
        stDefaultIncludeDocSub.textContent = t.stDefaultIncludeDocSub;

    const stGroupDocTitle = document.getElementById('stGroupDocTitle');
    if (stGroupDocTitle && t.stGroupDocTitle) stGroupDocTitle.textContent = t.stGroupDocTitle;

    const stAutoPrintLabel = document.getElementById('stAutoPrintLabel');
    if (stAutoPrintLabel && t.stAutoPrintLabel) stAutoPrintLabel.textContent = t.stAutoPrintLabel;

    const stAutoPrintSub = document.getElementById('stAutoPrintSub');
    if (stAutoPrintSub && t.stAutoPrintSub) stAutoPrintSub.textContent = t.stAutoPrintSub;

    const stExtensionThemeLabel = document.getElementById('stExtensionThemeLabel');
    if (stExtensionThemeLabel && t.stExtensionThemeLabel) stExtensionThemeLabel.textContent = t.stExtensionThemeLabel;

    const stExtensionThemeSub = document.getElementById('stExtensionThemeSub');
    if (stExtensionThemeSub && t.stExtensionThemeSub) stExtensionThemeSub.textContent = t.stExtensionThemeSub;

    const stExtThemeDarkBtn = document.getElementById('stExtThemeDarkBtn');
    if (stExtThemeDarkBtn && t.stDocThemeDark) {
        stExtThemeDarkBtn.setAttribute('title', t.stDocThemeDark);
        stExtThemeDarkBtn.setAttribute('aria-label', t.stDocThemeDark);
    }

    const stExtThemeLightBtn = document.getElementById('stExtThemeLightBtn');
    if (stExtThemeLightBtn && t.stDocThemeLight) {
        stExtThemeLightBtn.setAttribute('title', t.stDocThemeLight);
        stExtThemeLightBtn.setAttribute('aria-label', t.stDocThemeLight);
    }

    const themeToggleBtn = document.getElementById('themeToggleBtn');
    if (themeToggleBtn) {
        const isDark = document.documentElement.classList.contains('dark-theme');
        themeToggleBtn.title = isDark
            ? t.themeToggleToLight || 'Chuyển sang nền sáng'
            : t.themeToggleToDark || 'Chuyển sang nền tối';
        themeToggleBtn.setAttribute('aria-label', themeToggleBtn.title);
    }

    const stViewerThemeLabel = document.getElementById('stViewerThemeLabel');
    if (stViewerThemeLabel && t.stViewerThemeLabel) stViewerThemeLabel.textContent = t.stViewerThemeLabel;

    const stViewerThemeSub = document.getElementById('stViewerThemeSub');
    if (stViewerThemeSub && t.stViewerThemeSub) stViewerThemeSub.textContent = t.stViewerThemeSub;

    const stDocThemeDarkBtn = document.getElementById('stDocThemeDarkBtn');
    if (stDocThemeDarkBtn && t.stDocThemeDark) {
        stDocThemeDarkBtn.setAttribute('title', t.stDocThemeDark);
        stDocThemeDarkBtn.setAttribute('aria-label', t.stDocThemeDark);
    }

    const stDocThemeLightBtn = document.getElementById('stDocThemeLightBtn');
    if (stDocThemeLightBtn && t.stDocThemeLight) {
        stDocThemeLightBtn.setAttribute('title', t.stDocThemeLight);
        stDocThemeLightBtn.setAttribute('aria-label', t.stDocThemeLight);
    }

    const stAutoScrollLabel = document.getElementById('stAutoScrollLabel');
    if (stAutoScrollLabel && t.stAutoScrollLabel) stAutoScrollLabel.textContent = t.stAutoScrollLabel;

    const stAutoScrollSub = document.getElementById('stAutoScrollSub');
    if (stAutoScrollSub && t.stAutoScrollSub) stAutoScrollSub.textContent = t.stAutoScrollSub;

    const stAutoCleanLabel = document.getElementById('stAutoCleanLabel');
    if (stAutoCleanLabel && t.stAutoCleanLabel) stAutoCleanLabel.textContent = t.stAutoCleanLabel;

    const stAutoCleanSub = document.getElementById('stAutoCleanSub');
    if (stAutoCleanSub && t.stAutoCleanSub) stAutoCleanSub.textContent = t.stAutoCleanSub;

    const stGroupGeneralTitle = document.getElementById('stGroupGeneralTitle');
    if (stGroupGeneralTitle && t.stGroupGeneralTitle) stGroupGeneralTitle.textContent = t.stGroupGeneralTitle;

    const stLanguageLabel = document.getElementById('stLanguageLabel');
    if (stLanguageLabel && t.stLanguageLabel) stLanguageLabel.textContent = t.stLanguageLabel;

    const stLanguageSub = document.getElementById('stLanguageSub');
    if (stLanguageSub && t.stLanguageSub) stLanguageSub.textContent = t.stLanguageSub;

    const stStartupTabLabel = document.getElementById('stStartupTabLabel');
    if (stStartupTabLabel && t.stStartupTabLabel) stStartupTabLabel.textContent = t.stStartupTabLabel;

    const stStartupTabSub = document.getElementById('stStartupTabSub');
    if (stStartupTabSub && t.stStartupTabSub) stStartupTabSub.textContent = t.stStartupTabSub;

    const stStartupTabLast = document.getElementById('stStartupTabLast');
    if (stStartupTabLast && t.stStartupTabLast) stStartupTabLast.textContent = t.stStartupTabLast;

    const stStartupTabDownload = document.getElementById('stStartupTabDownload');
    if (stStartupTabDownload && t.stStartupTabDownload) stStartupTabDownload.textContent = t.stStartupTabDownload;

    const stStartupTabAI = document.getElementById('stStartupTabAI');
    if (stStartupTabAI && t.stStartupTabAI) stStartupTabAI.textContent = t.stStartupTabAI;

    const stPopupWidthLabel = document.getElementById('stPopupWidthLabel');
    if (stPopupWidthLabel && t.stPopupWidthLabel) stPopupWidthLabel.textContent = t.stPopupWidthLabel;

    const stPopupWidthSub = document.getElementById('stPopupWidthSub');
    if (stPopupWidthSub && t.stPopupWidthSub) stPopupWidthSub.textContent = t.stPopupWidthSub;

    const stShowSpssLabel = document.getElementById('stShowSpssLabel');
    if (stShowSpssLabel && t.stShowSpssLabel) stShowSpssLabel.textContent = t.stShowSpssLabel;

    const stShowSpssSub = document.getElementById('stShowSpssSub');
    if (stShowSpssSub && t.stShowSpssSub) stShowSpssSub.textContent = t.stShowSpssSub;

    const stResetBtnText = document.getElementById('stResetBtnText');
    if (stResetBtnText && t.stResetBtn) stResetBtnText.textContent = t.stResetBtn;

    // Refresh custom dropdown triggers with new language texts
    const defaultModel = document.getElementById('stDefaultModel')?.value || getSetting('aiDefaultModel', 'gemini');
    updateCustomDropdownUI('stDefaultModelContainer', defaultModel);

    const launchMode = document.getElementById('stLaunchMode')?.value || getSetting('aiLaunchMode', 'side_window');
    updateCustomDropdownUI('stLaunchModeContainer', launchMode);

    updateCustomDropdownUI('stLanguageContainer', lang);

    const startupTab = document.getElementById('stStartupTab')?.value || getSetting('startupTab', 'last_used');
    updateCustomDropdownUI('stStartupTabContainer', startupTab);

    // Refresh language dropdown active state
    renderLanguageDropdown(lang);

    const langFlag = document.getElementById('langFlag');
    const langText = document.getElementById('langText');
    const langToggleBtn = document.getElementById('langToggleBtn');
    if (langFlag && langText) {
        langFlag.innerHTML = getFlagSvg(lang);
        langText.textContent = getHeaderLangTag(lang);
    }
    if (langToggleBtn) {
        const seq = getQuickToggleSequence();
        const nextIdx = (seq.indexOf(lang) + 1) % seq.length;
        const nextLang = seq[nextIdx];
        const nextTag = getHeaderLangTag(nextLang);
        langToggleBtn.title = (t.switchLanguage || 'Chuyển ngôn ngữ') + ` (${nextTag})`;
    }

    updateDynamicTexts();
    if (activeTab) {
        updateDocBadge(activeTab);
    }
}

function updateDynamicTexts() {
    const tab = activeTab;
    const checkBtn = document.getElementById('checkBtn');
    const clearBtn = document.getElementById('clearBtn');
    if (checkBtn && clearBtn) {
        const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en || TRANSLATIONS.vi;
        if (t) {
            const url = tab && tab.url ? tab.url : '';
            const checkHeading = checkBtn.querySelector('.btn-heading');
            const checkSub = checkBtn.querySelector('.btn-sub');
            const clearHeading = clearBtn.querySelector('.btn-heading');
            const clearSub = clearBtn.querySelector('.btn-sub');

            if (url.includes('scribd.com')) {
                if (checkHeading) checkHeading.textContent = t.scribdCheckHeading;
                if (checkSub) checkSub.textContent = t.scribdCheckSub;
                if (clearHeading) clearHeading.textContent = t.scribdClearHeading;
                if (clearSub) clearSub.textContent = t.scribdClearSub;
            } else if (url.includes('studocu') || url.includes('studeersnel')) {
                if (checkHeading) checkHeading.textContent = t.studocuCheckHeading;
                if (checkSub) checkSub.textContent = t.studocuCheckSub;
                if (clearHeading) clearHeading.textContent = t.studocuClearHeading;
                if (clearSub) clearSub.textContent = t.studocuClearSub;
            } else if (url.includes('slideshare.net')) {
                if (checkHeading) checkHeading.textContent = t.slideshareCheckHeading;
                if (checkSub) checkSub.textContent = t.slideshareCheckSub;
                if (clearHeading) clearHeading.textContent = t.slideshareClearHeading;
                if (clearSub) clearSub.textContent = t.slideshareClearSub;
            } else {
                if (checkHeading) checkHeading.textContent = t.outsideCheckHeading;
                if (checkSub) checkSub.textContent = t.outsideCheckSub;
                if (clearHeading) clearHeading.textContent = t.outsideClearHeading;
                if (clearSub) clearSub.textContent = t.outsideClearSub;
            }
        }
    }

    const locketGoldCard = document.getElementById('locketGoldCard');
    if (locketGoldCard) {
        locketGoldCard.style.display = 'flex';
    }

    const googleAiCard = document.getElementById('googleAiCard');
    if (googleAiCard) {
        googleAiCard.style.display = 'flex';
    }
}

// Helper to get Locket Gold modal HTML content
const LOCKET_MODAL_CACHE = new Map();
function getLocketModalHTML(lang = currentLang) {
    if (LOCKET_MODAL_CACHE.has(lang)) return LOCKET_MODAL_CACHE.get(lang);
    const t = TRANSLATIONS[lang] || TRANSLATIONS.en || TRANSLATIONS.vi;
    const checkSvg = `
      <span class="locket-chk-wrap">
        <svg width="12" height="12" viewBox="0 0 20 20" fill="none">
          <circle cx="10" cy="10" r="9" fill="#ECFDF5" stroke="#10B981" stroke-width="1.5"/>
          <path d="M6 10l2.8 2.8L14.2 7.2" stroke="#059669" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
    `;

    const starSvg = `
      <svg width="10" height="10" viewBox="0 0 24 24" fill="#F59E0B">
        <path d="M12 1l2.8 7.2L22 11l-7.2 2.8L12 21l-2.8-7.2L2 11l7.2-2.8z"/>
      </svg>
    `;

    const qrTitle =
        lang === 'vi'
            ? 'Bấm hoặc quét mã QR để mở Instagram @bami.cam_pha'
            : 'Click or scan QR to open Instagram @bami.cam_pha';

    const html = `
        <div class="locket-modal-wrapper">
          <div class="locket-modal-head">
            <div class="locket-modal-title-row">
              <svg class="locket-modal-logo-img" width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="width: 22px !important; height: 22px !important; max-width: 22px !important; border-radius: 5.5px; display: inline-block; vertical-align: middle; margin: 0; flex-shrink: 0;">
                <defs>
                  <linearGradient id="locketGoldGradModal" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#FDE047"/>
                    <stop offset="50%" stop-color="#F59E0B"/>
                    <stop offset="100%" stop-color="#D97706"/>
                  </linearGradient>
                </defs>
                <rect width="24" height="24" rx="6.5" fill="url(#locketGoldGradModal)"/>
                <path d="M12 18.2C12 18.2 5.5 14.2 5.5 9.8C5.5 7.5 7.3 5.8 9.5 5.8C10.8 5.8 11.8 6.4 12 7C12.2 6.4 13.2 5.8 14.5 5.8C16.7 5.8 18.5 7.5 18.5 9.8C18.5 14.2 12 18.2 12 18.2Z" fill="#FFFFFF"/>
                <path d="M17 3.5L17.6 5.4L19.5 6L17.6 6.6L17 8.5L16.4 6.6L14.5 6L16.4 5.4L17 3.5Z" fill="#FFFBEB"/>
              </svg>
              <h3 class="locket-modal-title">${t.locketModalTitle || t.locketTitle || 'Up Locket Gold IOS'}</h3>
              <span class="locket-modal-price-pill">${t.locketModalPrice || t.locketPrice || '80k/năm'}</span>
            </div>
          </div>

          <div class="locket-modal-qr-section">
            <div class="locket-modal-qr-frame">
              <a href="https://www.instagram.com/bami.cam_pha/?hl=en" target="_blank" id="modalLocketQrLink" title="${qrTitle}" style="display: block; text-decoration: none;">
                <img src="qr_locket_ig.png" alt="Instagram QR Code @bami.cam_pha" class="locket-modal-qr-img" style="width: 142px !important; max-width: 142px !important; height: 142px !important; object-fit: contain; border-radius: 6px; display: block; margin: 0 auto;">
              </a>
            </div>
            <div class="locket-modal-qr-sub">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                <circle cx="12" cy="13" r="4"></circle>
              </svg>
              <span>${t.locketModalQrSub || 'Quét QR để liên hệ tư vấn'}</span>
            </div>
          </div>

          <div class="locket-modal-commitments">
            <div class="locket-modal-commit-title">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#D97706" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              <strong>${t.locketModalCommitTitle || 'Cam kết an toàn:'}</strong>
            </div>
            <ul class="locket-modal-list">
              <li>${checkSvg}<span>${t.locketCommit1 || 'Quay video được 30s'}</span></li>
              <li>${checkSvg}<span>${t.locketCommit2 || 'Không yêu cầu đăng xuất/đăng nhập iCloud lạ'}</span></li>
              <li>${checkSvg}<span>${t.locketCommit3 || 'Không cần email, mật khẩu'}</span></li>
              <li>${checkSvg}<span>${t.locketCommit4 || 'Không up qua app, web nào khác'}</span></li>
              <li>${checkSvg}<span>${t.locketCommit5 || 'Xoá app tải lại vẫn còn Gold'}</span></li>
              <li>${checkSvg}<span>${t.locketCommit6 || 'Đăng xuất → đăng nhập lại vẫn còn Gold'}</span></li>
              <li>${checkSvg}<span>${t.locketCommit7 || 'Đăng nhập tài khoản đã mua Gold trên thiết bị khác vẫn còn Gold'}</span></li>
              <li>${checkSvg}<span>${t.locketCommit8 || 'CẦN CÀI DNS ĐẢM BẢO BẢO MẬT'}</span></li>
            </ul>
            <div class="locket-modal-badge-slogan">
              ${starSvg}
              <span>${t.locketModalSlogan || 'Nhanh gọn — An toàn — Bảo mật'}</span>
              ${starSvg}
            </div>
          </div>

          <a href="https://www.instagram.com/bami.cam_pha/?hl=en" target="_blank" id="modalLocketIgBtn" class="locket-modal-cta">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
            <span>${t.locketModalCta || 'Nâng cấp Locket Gold'}</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </a>
        </div>
    `;
    LOCKET_MODAL_CACHE.set(lang, html);
    return html;
}

// Helper to get Google AI Plus modal HTML content
const GOOGLE_AI_MODAL_CACHE = new Map();
function getGoogleAiModalHTML(lang = currentLang) {
    if (GOOGLE_AI_MODAL_CACHE.has(lang)) return GOOGLE_AI_MODAL_CACHE.get(lang);
    const t = TRANSLATIONS[lang] || TRANSLATIONS.en || TRANSLATIONS.vi;
    const html = `
        <div class="google-ai-modal-wrapper">
          <div class="google-ai-modal-head">
            <div class="google-ai-modal-title-row">
              <svg class="google-ai-modal-logo-img" width="24" height="24" viewBox="0 0 65 65" fill="none" xmlns="http://www.w3.org/2000/svg">
                <use href="#geminiOfficialShape"></use>
              </svg>
              <h3 class="google-ai-modal-title">${t.googleAiModalTitle || t.googleAiTitle || 'Google AI Plus'}</h3>
              <span class="google-ai-modal-price-pill">${t.googleAiModalPrice || t.googleAiPrice || 'Miễn phí 12 tháng'}</span>
            </div>
            <div class="google-ai-modal-sub-note">
              ${t.googleAiModalSubNote || 'Gói ưu đãi chính thức từ Google trị giá ~5.000.000đ dành cho học sinh, sinh viên và người dùng đủ điều kiện.'}
            </div>
          </div>

          <div class="google-ai-modal-perks">
            <div class="google-ai-modal-perk-item">
              <div class="google-ai-perk-icon-wrap" title="${t.googleAiPerk1Title}">
                <svg class="google-ai-perk-svg" width="18" height="18" viewBox="0 -960 960 960" fill="currentColor">
                  <path d="M480-80q-6 0-11-4t-7-10q-17-67-51-126t-83-108q-49-49-108-83T94-462q-6-2-10-7t-4-11q0-6 4-11t10-7q67-17 126-51t108-83q49-49 83-108t51-126q2-6 7-10t11-4q6 0 10.5 4t6.5 10q18 67 52 126t83 108q49 49 108 83t126 51q6 2 10 7t4 11q0 6-4 11t-10 7q-67 17-126 51t-108 83q-49 49-83 108T498-94q-2 6-7 10t-11 4Z"/>
                </svg>
              </div>
              <div class="google-ai-perk-text">
                <strong>${t.googleAiPerk1Title || 'Ứng dụng Gemini'}</strong>
                <span>${t.googleAiPerk1Desc}</span>
              </div>
            </div>

            <div class="google-ai-modal-perk-item">
              <div class="google-ai-perk-icon-wrap" title="${t.googleAiPerk2Title}">
                <svg class="google-ai-perk-svg" width="18" height="18" viewBox="0 -960 960 960" fill="currentColor">
                  <path d="M260-160q-91 0-155.5-63T40-377q0-78 47-139t123-78q25-92 100-149t170-57q117 0 198.5 81.5T760-520q69 8 114.5 59.5T920-340q0 75-52.5 127.5T740-160H260Zm0-80h480q42 0 71-29t29-71q0-42-29-71t-71-29h-60v-80q0-83-58.5-141.5T480-720q-83 0-141.5 58.5T280-520h-20q-58 0-99 41t-41 99q0 58 41 99t99 41Zm220-240Z"/>
                </svg>
              </div>
              <div class="google-ai-perk-text">
                <strong>${t.googleAiPerk2Title || 'Bộ nhớ 400 GB'}</strong>
                <span>${t.googleAiPerk2Desc}</span>
              </div>
            </div>

            <div class="google-ai-modal-perk-item">
              <div class="google-ai-perk-icon-wrap" title="${t.googleAiPerk3Title}">
                <svg class="google-ai-perk-svg" width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M19.685 7.133c0-.916-.77-1.644-1.686-1.591l-11.441.66a1.237 1.237 0 0 0-1.165 1.235v9.623l12.57 1.019a1.594 1.594 0 0 0 1.722-1.589V7.133z" fill="currentColor" fill-opacity="0.4"/>
                  <path d="M3.82 7.244c0-1.005.92-1.76 1.906-1.563l11.232 2.24a1.313 1.313 0 0 1 1.056 1.286v5.508c0 .626-.442 1.165-1.056 1.287L5.726 18.241a1.594 1.594 0 0 1-1.906-1.563V7.244z" fill="currentColor"/>
                </svg>
              </div>
              <div class="google-ai-perk-text">
                <strong>${t.googleAiPerk3Title || 'Google Flow'}</strong>
                <span>${t.googleAiPerk3Desc}</span>
              </div>
            </div>

            <div class="google-ai-modal-perk-item">
              <div class="google-ai-perk-icon-wrap" title="${t.googleAiPerk4Title}">
                <svg class="google-ai-perk-svg" width="18" height="18" viewBox="0 -960 960 960" fill="currentColor">
                  <path d="M740-560q-6 0-8-6-16-61-60.5-105.5T566-732q-6-2-6-8 0-7 6-8 61-16 105.5-60.5T732-914q2-6 8-6 7 0 8 6 17 61 61 105.5T914-748q6 1 6 8 0 6-6 8-61 16-105.5 60.5T748-566q-1 6-8 6Zm44 440L534-370q-34 25-73 37.5T380-320q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q29 0 57 6.5t54 18.5l-40 70q-17-8-35-11.5t-36-3.5q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400q69 0 120-45.5T559-560h80q-3 36-15 70.5T590-426l250 250-56 56Z"/>
                </svg>
              </div>
              <div class="google-ai-perk-text">
                <strong>${t.googleAiPerk4Title || 'Google Tìm kiếm'}</strong>
                <span>${t.googleAiPerk4Desc}</span>
              </div>
            </div>

            <div class="google-ai-modal-perk-item">
              <div class="google-ai-perk-icon-wrap" title="${t.googleAiPerk5Title}">
                <svg class="google-ai-perk-svg" width="18" height="18" viewBox="0 -960 960 960" fill="currentColor">
                  <path d="M240-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T857-647L330-120H160Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Zm-439 59q-6 0-8-6-16-61-60.5-105.5T46-732q-6-2-6-8 0-7 6-8 61-16 105.5-60.5T212-914q2-6 8-6 7 0 8 6 17 61 61 105.5T394-748q6 1 6 8 0 6-6 8-61 16-105.5 60.5T228-566q-1 6-8 6Z"/>
                </svg>
              </div>
              <div class="google-ai-perk-text">
                <strong>${t.googleAiPerk5Title || 'Gemini trong Gmail'}</strong>
                <span>${t.googleAiPerk5Desc}</span>
              </div>
            </div>

            <div class="google-ai-modal-perk-item">
              <div class="google-ai-perk-icon-wrap" title="${t.googleAiPerk6Title}">
                <svg class="google-ai-perk-svg" width="18" height="18" viewBox="0 -960 960 960" fill="currentColor">
                  <path d="M160-381v221H80v-221q0-86 31-162t85-133q54-57 127-90.5T480-800q83 0 156 32t127 87.5q54 55.5 85.5 129T880-394v234h-80v-234q0-135-93-230.5T480-720q-89 0-163 47.5T201-546l-29-69q45-48 104.5-74T402-715q135 0 228 95.5T723-388v228h-80v-228q0-102-70-174.5T402-635q-75 0-136 44t-88 114l-24-85q35-34 79-51.5t92-17.5q103 0 174 72.5T570-383v223h-80v-223q0-69-48-118.5T325-551q-69 0-117 50t-48 120Z"/>
                </svg>
              </div>
              <div class="google-ai-perk-text">
                <strong>${t.googleAiPerk6Title || 'Gemini Notebook'}</strong>
                <span>${t.googleAiPerk6Desc}</span>
              </div>
            </div>

            <div class="google-ai-modal-perk-item">
              <div class="google-ai-perk-icon-wrap" title="${t.googleAiPerk7Title}">
                <svg class="google-ai-perk-svg" width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M20.252 11.516a.653.653 0 0 1 .004 1.07l-6.076 4.286a1.188 1.188 0 0 1-1.873-.971V8.277a1.188 1.188 0 0 1 1.865-.976l6.08 4.215z" fill="currentColor" fill-opacity="0.4"/>
                  <path d="M14.19 10.553c.95.624.97 2.011.039 2.663l-7.012 4.902c-1.066.745-2.53-.017-2.53-1.318V7.298c0-1.279 1.421-2.046 2.49-1.344l7.012 4.6z" fill="currentColor"/>
                </svg>
              </div>
              <div class="google-ai-perk-text">
                <strong>${t.googleAiPerk7Title || 'Google Flow Music'}</strong>
                <span>${t.googleAiPerk7Desc}</span>
              </div>
            </div>
          </div>

          <div class="google-ai-modal-actions">
            <a href="https://one.google.com/ai-student?utm_source=g1&utm_medium=paid_social&utm_campaign=slap_3_campus_vn-gsa-ambassador-phanthihongnhung-GSAVN27010910_offer&fbclid=IwY2xjawVB8YJleHRuA2FlbQIxMABwZG9mBWJyaWQRMXl3dm4xRURjTjY5MmlMcHlzcnRjBmFwcF9pZBAyMjIwMzkxNzg4MjAwODkyAAEeMRmA-pyrr72uRzlnPSQ-8sbtgLYd4JJlCNkZtHbjOd3v6KvGEjPBV2qzpY8_aem_UTM6ujMD_Sy6AZfugpMsTA&g1_landing_page=75" target="_blank" id="modalGoogleAiClaimBtn" class="google-ai-cta-primary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
              <span>${t.googleAiModalCtaClaim || 'Nhận tài khoản Google AI Plus 1 năm'}</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
              </svg>
            </a>

            <a href="https://www.facebook.com/p.trungg206" target="_blank" id="modalGoogleAiFbBtn" class="google-ai-cta-secondary" title="${t.googleAiModalCtaGsaTitle || 'Kênh hỗ trợ chính thức từ Đại sứ Sinh viên Google'}">
              <svg class="google-ai-fb-icon" width="16" height="16" viewBox="0 0 24 24" fill="#1877F2">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <div class="google-ai-gsa-col">
                <span class="google-ai-gsa-title">${t.googleAiModalCtaGsaTitle || 'Kênh hỗ trợ chính thức từ Đại sứ Sinh viên Google'}</span>
                <span class="google-ai-gsa-badge">${t.googleAiModalCtaGsaBadge || 'GOOGLE STUDENT AMBASSADOR 2026'}</span>
              </div>
              <svg class="google-ai-gsa-arrow" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
              </svg>
            </a>
          </div>
        </div>
    `;
    GOOGLE_AI_MODAL_CACHE.set(lang, html);
    return html;
}

// Helper to get donate modal HTML content based on language
const DONATE_MODAL_CACHE = new Map();
function getDonateModalHTML(lang = currentLang) {
    if (DONATE_MODAL_CACHE.has(lang)) return DONATE_MODAL_CACHE.get(lang);
    const coffeeIconSvg = `<svg class="modal-coffee-icon" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="display: inline-block; vertical-align: -3px; margin-left: 4px; color: var(--bami-orange); flex-shrink: 0;"><path d="M17 8h1a4 4 0 1 1 0 8h-1"></path><path d="M3 8h14v7a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" fill="currentColor" fill-opacity="0.15"></path><path d="M6 2c.5 1-.5 2 0 3"></path><path d="M10 1c.5 1.2-.5 2.2 0 3.5"></path><path d="M14 2c.5 1-.5 2 0 3"></path><line x1="1" y1="21" x2="19" y2="21"></line></svg>`;

    const heartIconSvg = `<svg width="12" height="12" viewBox="0 0 24 24" fill="#E11D48" style="vertical-align: -1px; display: inline-block; margin-left: 2px;"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;

    let res = '';
    if (lang === 'vi') {
        res = `
            <div style="font-family: sans-serif; text-align: center;">
              <h3 style="margin: 0 0 6px 0; font-size: 15px; color: var(--bami-orange); display: flex; align-items: center; justify-content: center; gap: 4px;">
                <span>Mời Tôi Một Ly Cà Phê</span>
                ${coffeeIconSvg}
              </h3>
              <img src="https://img.vietqr.io/image/hdbank-291704070007289-compact.png" alt="VietQR HDBank" style="max-width: 185px; width: 185px; height: auto; border-radius: 6px; margin: 0 auto 6px auto; display: block;">
              <div style="background: var(--bami-light); border: 1px dashed #fad1a6; border-radius: 8px; padding: 7px 10px; margin-top: 6px; font-size: 11px; line-height: 1.5; text-align: left;">
                <div>Ngân hàng: <strong style="color: var(--bami-dark);">HDBank</strong></div>
                <div>Số tài khoản: <strong style="font-family: monospace; font-size: 13.5px; color: var(--bami-orange); letter-spacing: 0.5px; user-select: all;">291704070007289</strong></div>
                <div>Chủ tài khoản: <strong style="color: var(--bami-dark);">NGUYỄN NGỌC CHIẾN</strong></div>
              </div>
            </div>
        `;
    } else {
        const donateDetails = {
            zh_CN: {
                title: `<span>支持 PhaStudocu 开发者</span> ${coffeeIconSvg}`,
                desc: '如果您觉得 PhaStudocu 对您的学习或工作有所帮助，欢迎通过 PayPal 请作者喝杯咖啡，支持扩展的持续维护与更新！',
                paypalBtn: '通过 PayPal 赞助支持',
                thanks: `非常感谢您的支持！ ${heartIconSvg}`,
            },
            zh_TW: {
                title: `<span>贊助 PhaStudocu 開發者</span> ${coffeeIconSvg}`,
                desc: '如果您覺得 PhaStudocu 對您的學習或工作有所幫助，歡迎透過 PayPal 請作者喝杯咖啡，支持擴充功能的持續維護與更新！',
                paypalBtn: '透過 PayPal 贊助支持',
                thanks: `非常感謝您的支持！ ${heartIconSvg}`,
            },
            ja: {
                title: `<span>PhaStudocu を支援する</span> ${coffeeIconSvg}`,
                desc: 'PhaStudocu がお役に立ちましたら、今後の継続的なアップデートとメンテナンスのため、PayPal 経由で開発者を支援していただけると幸いです。',
                paypalBtn: 'PayPal で寄付する',
                thanks: `温かいご支援に心より感謝申し上げます！ ${heartIconSvg}`,
            },
            ko: {
                title: `<span>PhaStudocu 후원하기</span> ${coffeeIconSvg}`,
                desc: 'PhaStudocu이 유용하셨다면 앞으로의 지속적인 업데이트와 유지보수를 위해 PayPal을 통한 커피 한 잔 후원을 부탁드립니다!',
                paypalBtn: 'PayPal로 후원하기',
                thanks: `따뜻한 응원과 후원에 감사드립니다! ${heartIconSvg}`,
            },
            de: {
                title: `<span>PhaStudocu unterstützen</span> ${coffeeIconSvg}`,
                desc: 'Wenn PhaStudocu Ihnen hilft, unterstützen Sie bitte die Weiterentwicklung und Wartung via PayPal. Jeder Kaffee zählt!',
                paypalBtn: 'Spenden mit PayPal',
                thanks: `Vielen Dank für Ihre Unterstützung! ${heartIconSvg}`,
            },
            ru: {
                title: `<span>Поддержать PhaStudocu</span> ${coffeeIconSvg}`,
                desc: 'Если PhaStudocu полезен для вас, пожалуйста, поддержите его разработку через PayPal. Каждая чашка кофе важна!',
                paypalBtn: 'Пожертвовать через PayPal',
                thanks: `Большое спасибо за вашу поддержку! ${heartIconSvg}`,
            },
            es: {
                title: `<span>Apoyar a PhaStudocu</span> ${coffeeIconSvg}`,
                desc: 'Si PhaStudocu te resulta útil, considera apoyar su desarrollo y mantenimiento continuo a través de PayPal. ¡Cada café cuenta!',
                paypalBtn: 'Donar con PayPal',
                thanks: `¡Muchas gracias por tu apoyo! ${heartIconSvg}`,
            },
            id: {
                title: `<span>Dukung PhaStudocu</span> ${coffeeIconSvg}`,
                desc: 'Jika PhaStudocu bermanfaat bagi Anda, silakan dukung pengembangan dan pemeliharaannya melalui PayPal. Terima kasih!',
                paypalBtn: 'Donasi via PayPal',
                thanks: `Terima kasih banyak atas dukungan Anda! ${heartIconSvg}`,
            },
            pt: {
                title: `<span>Apoiar o PhaStudocu</span> ${coffeeIconSvg}`,
                desc: 'Se o PhaStudocu é útil para você, considere apoiar seu desenvolvimento e manutenção contínua através do PayPal. Todo café ajuda!',
                paypalBtn: 'Doar via PayPal',
                thanks: `Muito obrigado pelo seu apoio! ${heartIconSvg}`,
            },
            fr: {
                title: `<span>Soutenir PhaStudocu</span> ${coffeeIconSvg}`,
                desc: 'Si PhaStudocu vous est utile, vous pouvez soutenir son développement et sa maintenance via PayPal. Chaque café compte !',
                paypalBtn: 'Faire un don via PayPal',
                thanks: `Merci beaucoup pour votre soutien ! ${heartIconSvg}`,
            },
            en: {
                title: `<span>Support PhaStudocu</span> ${coffeeIconSvg}`,
                desc: 'If you find PhaStudocu helpful, please consider supporting its development and maintenance via PayPal. Every coffee helps!',
                paypalBtn: 'Donate via PayPal',
                thanks: `Thank you for your generous support! ${heartIconSvg}`,
            },
        };

        const t = TRANSLATIONS[lang] || TRANSLATIONS.en || TRANSLATIONS.vi;
        const fallback = donateDetails[lang] || donateDetails.en;
        const title = t.donateTitle ? `<span>${t.donateTitle}</span> ${coffeeIconSvg}` : fallback.title;
        const desc = t.donateDesc || fallback.desc;
        const paypalBtn = t.donatePaypalBtn || fallback.paypalBtn;
        const thanks = t.donateThanks ? `${t.donateThanks} ${heartIconSvg}` : fallback.thanks;

        res = `
        <div style="font-family: sans-serif; padding: 8px 4px; max-width: 260px; text-align: center;">
          <h3 style="margin: 0 0 8px 0; font-size: 16px; color: var(--bami-orange); font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 4px;">${title}</h3>
          <p style="font-size: 11.5px; line-height: 1.5; color: var(--bami-dark); margin: 0 0 16px 0;">
            ${desc}
          </p>
          <a href="https://www.paypal.me/bamicampha" target="_blank" style="display: inline-flex; align-items: center; justify-content: center; gap: 8px; width: 100%; box-sizing: border-box; background: #0070ba; color: white; padding: 10px 14px; border-radius: 8px; font-size: 13px; font-weight: bold; text-decoration: none; box-shadow: 0 3px 8px rgba(0,112,186,0.3);">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19l-1.42 7.558a.64.64 0 0 1-.63.518l-.12-.07z"/><path fill="#003087" d="M18.89 6.438c-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19l-1.42 7.558a.64.64 0 0 1-.63.518H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287z" opacity=".2"/><path fill="#0079C1" d="M9.166 13.672l1.096-5.833h3.087c2.329 0 4.145.492 5.15 1.639.914 1.042 1.18 2.192.915 3.882-.89 4.573-3.937 6.155-7.828 6.155h-1.983l-.437 2.328z"/></svg>
            <span>${paypalBtn}</span>
          </a>
          <div style="margin-top: 14px; font-size: 11px; color: var(--text-muted); font-weight: 500;">
            ${thanks}
          </div>
        </div>
        `;
    }
    DONATE_MODAL_CACHE.set(lang, res);
    return res;
}

// ==========================================
// ASK AI HELPER FUNCTIONS (Cốc Cốc style)
// ==========================================

function updateDocBadge(tab) {
    const aiDocTitle = document.getElementById('aiDocTitle');
    const aiDocUrl = document.getElementById('aiDocUrl');
    const aiIncludeDocCheck = document.getElementById('aiIncludeDocCheck');
    if (!aiDocTitle || !aiDocUrl) return;

    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en || TRANSLATIONS.vi;

    if (!tab || !tab.url || tab.url.startsWith('chrome://') || tab.url.startsWith('chrome-extension://')) {
        aiDocTitle.textContent = t.aiDocNoActive || 'No active document page';
        aiDocUrl.textContent = '---';
        if (aiIncludeDocCheck) {
            aiIncludeDocCheck.checked = false;
            aiIncludeDocCheck.disabled = true;
        }
        return;
    }

    try {
        const urlObj = new URL(tab.url);
        aiDocTitle.textContent = tab.title || t.aiDocActive || 'Active document';
        aiDocUrl.textContent = urlObj.hostname;
        if (aiIncludeDocCheck) {
            aiIncludeDocCheck.disabled = false;
            aiIncludeDocCheck.checked = true;
        }
    } catch (e) {
        aiDocTitle.textContent = tab.title || 'Document';
        aiDocUrl.textContent = tab.url;
    }
}

async function extractDocContent(tab) {
    if (!tab || !tab.id || !tab.url || tab.url.startsWith('chrome://') || tab.url.startsWith('chrome-extension://')) {
        return {
            title: tab ? tab.title : 'Document',
            url: tab ? tab.url : '',
            text: '',
        };
    }

    try {
        const executePromise = chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: () => {
                let extractedText = '';
                const url = window.location.href;

                // 1. Studocu
                if (url.includes('studocu.com') || url.includes('studocu.vn')) {
                    const pageNodes = document.querySelectorAll(
                        '.page-content, .textLayer, [data-page-no], #document-wrapper, .document-container',
                    );
                    if (pageNodes.length > 0) {
                        const texts = [];
                        pageNodes.forEach((node) => {
                            const t = node.innerText ? node.innerText.trim() : '';
                            if (t.length > 25) texts.push(t);
                        });
                        extractedText = texts.join('\n\n');
                    }
                }

                // 2. Scribd
                if (!extractedText && url.includes('scribd.com')) {
                    const docWrapper = document.querySelector(
                        '.document_scroller, .document_column, .text_layer, .page_missing_explanation_wrapper, [data-page]',
                    );
                    if (docWrapper) {
                        extractedText = docWrapper.innerText ? docWrapper.innerText.trim() : '';
                    }
                }

                // 3. SlideShare
                if (!extractedText && url.includes('slideshare.net')) {
                    const slideNodes = document.querySelectorAll(
                        '.slide-content, .slide_text, .transcription, #transcription, [data-testid="slide-container"]',
                    );
                    if (slideNodes.length > 0) {
                        const texts = [];
                        slideNodes.forEach((node) => {
                            const t = node.innerText ? node.innerText.trim() : '';
                            if (t) texts.push(t);
                        });
                        extractedText = texts.join('\n\n');
                    }
                }

                // 4. General fallback: article, main, or content container
                if (!extractedText) {
                    const mainNode = document.querySelector(
                        'article, main, #content, .content, .main-content, .post-content',
                    );
                    if (mainNode) {
                        extractedText = mainNode.innerText ? mainNode.innerText.trim() : '';
                    }
                }

                // 5. Body fallback
                if (!extractedText && document.body) {
                    extractedText = document.body.innerText ? document.body.innerText.trim() : '';
                }

                // Clean up whitespace
                extractedText = extractedText.replace(/\n{3,}/g, '\n\n').replace(/[ \t]{2,}/g, ' ');

                // Truncate to ~15,000 characters to keep prompt responsive and avoid deep-link limits
                if (extractedText.length > 15000) {
                    extractedText = extractedText.substring(0, 15000) + '\n\n...';
                }

                return {
                    title: document.title || '',
                    url: window.location.href || '',
                    text: extractedText,
                };
            },
        });

        const timeoutPromise = new Promise((_, reject) =>
            setTimeout(() => reject(new Error('Extraction timeout')), 2500),
        );

        const results = await Promise.race([executePromise, timeoutPromise]);

        if (results && results[0] && results[0].result) {
            return results[0].result;
        }
    } catch (err) {
        console.warn('PhaStudocu extractDocContent warning:', err);
    }

    return {
        title: tab.title || '',
        url: tab.url || '',
        text: '',
    };
}

function buildSummarizePrompt(docInfo, lang) {
    const loc = LOCALE_MAP.get(lang);
    const targetLangName = loc ? (lang === 'vi' ? 'Tiếng Việt' : loc.name) : 'English';
    const contentText =
        docInfo.text ||
        (lang === 'vi'
            ? `(Không thể trích xuất văn bản trực tiếp từ trang. Vui lòng tham khảo theo đường dẫn: ${docInfo.url})`
            : lang.startsWith('zh')
              ? `(无法直接提取文本。请参考链接：${docInfo.url})`
              : `(Could not extract direct text. Please refer to: ${docInfo.url})`);

    switch (lang) {
        case 'vi':
            return `Dựa trên tài liệu/trang web sau:\nTiêu đề: ${docInfo.title}\nNguồn: ${docInfo.url}\n\nNội dung tài liệu:\n"""\n${contentText}\n"""\n\nHãy tóm tắt ngắn gọn, mạch lạc các ý chính của tài liệu này bằng Tiếng Việt (sử dụng gạch đầu dòng rõ ràng, làm nổi bật ý trọng tâm và có kết luận súc tích).`;
        case 'zh_CN':
            return `基于以下文档/网页：\n标题: ${docInfo.title}\n来源: ${docInfo.url}\n\n文档内容：\n"""\n${contentText}\n"""\n\n请用简体中文清晰、简洁地总结本文档的核心要点（使用要点列表列出关键点，突出核心结论）。`;
        case 'zh_TW':
            return `基於以下文檔/網頁：\n標題: ${docInfo.title}\n來源: ${docInfo.url}\n\n文檔內容：\n"""\n${contentText}\n"""\n\n請用繁體中文清晰、簡潔地總結本文檔的核心要點（使用清單列出關鍵點，突出核心結論）。`;
        case 'ja':
            return `以下のドキュメント/ウェブページに基づいて：\nタイトル: ${docInfo.title}\n出典: ${docInfo.url}\n\nドキュメント内容：\n"""\n${contentText}\n"""\n\nこのドキュメントの要点を日本語で箇条書きにし、分かりやすく簡潔に要約してください。`;
        case 'ko':
            return `다음 문서/웹페이지를 바탕으로：\n제목: ${docInfo.title}\n출처: ${docInfo.url}\n\n문서 내용：\n"""\n${contentText}\n"""\n\n이 문서의 핵심 요점을 글머리 기호를 사용하여 한국어로 명확하고 간결하게 요약해 주세요.`;
        case 'es':
        case 'es_419':
            return `Basándote en el siguiente documento/página web:\nTítulo: ${docInfo.title}\nFuente: ${docInfo.url}\n\nContenido:\n"""\n${contentText}\n"""\n\nPor favor, resume los puntos clave de forma concisa y clara en español (utiliza viñetas, resalta las conclusiones principales y añade una conclusión breve).`;
        case 'fr':
            return `En vous basant sur le document/la page web suivante :\nTitre: ${docInfo.title}\nSource: ${docInfo.url}\n\nContenu :\n"""\n${contentText}\n"""\n\nVeuillez résumer les points clés de manière concise et claire en français (avec des puces, en mettant en valeur les éléments essentiels).`;
        case 'de':
            return `Basierend auf folgendem Dokument / folgender Webseite:\nTitel: ${docInfo.title}\nQuelle: ${docInfo.url}\n\nInhalt:\n"""\n${contentText}\n"""\n\nBitte fassen Sie die Kernpunkte auf Deutsch prägnant und strukturiert mit Aufzählungspunkten zusammen.`;
        case 'ru':
            return `На основе следующего документа/веб-страницы:\nЗаголовок: ${docInfo.title}\nИсточник: ${docInfo.url}\n\nСодержание:\n"""\n${contentText}\n"""\n\nПожалуйста, кратко и четко выделите ключевые моменты на русском языке (используйте маркированный список, выделите главное).`;
        case 'pt':
        case 'pt_BR':
        case 'pt_PT':
            return `Com base no seguinte documento/página web:\nTítulo: ${docInfo.title}\nFonte: ${docInfo.url}\n\nConteúdo:\n"""\n${contentText}\n"""\n\nPor favor, resuma os pontos principais de forma concisa e clara em português (usando marcadores e destacando as conclusões centrais).`;
        default:
            return `Based on the following document/webpage:\nTitle: ${docInfo.title}\nSource: ${docInfo.url}\n\nDocument Content:\n"""\n${contentText}\n"""\n\nPlease summarize the key points concisely and clearly in ${targetLangName} with bullet points, highlighted takeaways, and a brief conclusion.`;
    }
}

function buildTranslatePrompt(docInfo, lang) {
    const loc = LOCALE_MAP.get(lang);
    const targetLangName = loc ? (lang === 'vi' ? 'Tiếng Việt' : loc.name) : 'English';
    const contentText =
        docInfo.text || (lang === 'vi' ? `(Tham khảo tài liệu tại: ${docInfo.url})` : `(Refer to: ${docInfo.url})`);

    switch (lang) {
        case 'vi':
            return `Dựa trên tài liệu/trang web sau:\nTiêu đề: ${docInfo.title}\nNguồn: ${docInfo.url}\n\nNội dung tài liệu:\n"""\n${contentText}\n"""\n\nHãy dịch tóm tắt cốt lõi và các phần quan trọng của tài liệu này sang Tiếng Việt một cách tự nhiên, chuẩn xác theo văn phong học thuật/chuyên môn.`;
        case 'zh_CN':
            return `基于以下文档/网页：\n标题: ${docInfo.title}\n来源: ${docInfo.url}\n\n文档内容：\n"""\n${contentText}\n"""\n\n请将本文档的核心摘要及重要部分准确、通顺地翻译为简体中文（符合学术/专业表达习惯）。`;
        case 'zh_TW':
            return `基於以下文檔/網頁：\n標題: ${docInfo.title}\n來源: ${docInfo.url}\n\n文檔內容：\n"""\n${contentText}\n"""\n\n請將本文檔的核心摘要及重要部分準確、通順地翻譯為繁體中文（符合學術/專業表達習慣）。`;
        case 'ja':
            return `以下のドキュメント/ウェブページに基づいて：\nタイトル: ${docInfo.title}\n出典: ${docInfo.url}\n\nドキュメント内容：\n"""\n${contentText}\n"""\n\nこのドキュメントの重要な要約と主要部分を、自然で正確な日本語（学術・専門用語に適した表現）に翻訳してください。`;
        case 'ko':
            return `다음 문서/웹페이지를 바탕으로：\n제목: ${docInfo.title}\n출처: ${docInfo.url}\n\n문서 내용：\n"""\n${contentText}\n"""\n\n이 문서의 핵심 요약과 중요 부분을 자연스럽고 정확한 한국어로 번역해 주세요.`;
        case 'es':
        case 'es_419':
            return `Basándote en el siguiente documento/página web:\nTítulo: ${docInfo.title}\nFuente: ${docInfo.url}\n\nContenido:\n"""\n${contentText}\n"""\n\nPor favor, traduce el resumen fundamental và las partes más importantes de este documento al español con precisión y fluidez profesional.`;
        case 'fr':
            return `En vous basant sur le document/la page web suivante :\nTitre: ${docInfo.title}\nSource: ${docInfo.url}\n\nContenu :\n"""\n${contentText}\n"""\n\nVeuillez traduire le résumé essentiel et les passages importants en français de manière fluide et fidèle au ton académique.`;
        case 'de':
            return `Basierend auf folgendem Dokument / folgender Webseite:\nTitel: ${docInfo.title}\nQuelle: ${docInfo.url}\n\nInhalt:\n"""\n${contentText}\n"""\n\nBitte übersetzen Sie die Kerninhalte und wesentlichen Passagen präzise und fachgerecht ins Deutsche.`;
        case 'ru':
            return `На основе следующего документа/веб-страницы:\nЗаголовок: ${docInfo.title}\nИсточник: ${docInfo.url}\n\nСодержание:\n"""\n${contentText}\n"""\n\nПожалуйста, переведите основные положения и важные разделы этого документа на русский язык точно и профессионально.`;
        default:
            return `Based on the following document/webpage:\nTitle: ${docInfo.title}\nSource: ${docInfo.url}\n\nDocument Content:\n"""\n${contentText}\n"""\n\nPlease translate the core summary and key parts of this document into ${targetLangName} naturally and accurately according to academic/professional standards.`;
    }
}

function buildKeyPointsPrompt(docInfo, lang) {
    const loc = LOCALE_MAP.get(lang);
    const targetLangName = loc ? (lang === 'vi' ? 'Tiếng Việt' : loc.name) : 'English';
    const contentText =
        docInfo.text || (lang === 'vi' ? `(Tham khảo tài liệu tại: ${docInfo.url})` : `(Refer to: ${docInfo.url})`);

    switch (lang) {
        case 'vi':
            return `Dựa trên tài liệu/trang web sau:\nTiêu đề: ${docInfo.title}\nNguồn: ${docInfo.url}\n\nNội dung tài liệu:\n"""\n${contentText}\n"""\n\nHãy trích xuất các kiến thức cốt lõi, công thức/định nghĩa quan trọng và những điểm trọng tâm cần lưu ý khi ôn thi từ tài liệu trên bằng Tiếng Việt.`;
        case 'zh_CN':
            return `基于以下文档/网页：\n标题: ${docInfo.title}\n来源: ${docInfo.url}\n\n文档内容：\n"""\n${contentText}\n"""\n\n请用简体中文提炼出本文档的核心概念、重要定义/公式以及备考复习时必须掌握的关键知识点。`;
        case 'zh_TW':
            return `基於以下文檔/網頁：\n標題: ${docInfo.title}\n來源: ${docInfo.url}\n\n文檔內容：\n"""\n${contentText}\n"""\n\n請用繁體中文提煉出本文檔的核心概念、重要定義/公式以及備考複習時必須掌握的關鍵知識點。`;
        case 'ja':
            return `以下のドキュメント/ウェブページに基づいて：\nタイトル: ${docInfo.title}\n出典: ${docInfo.url}\n\nドキュメント内容：\n"""\n${contentText}\n"""\n\nこのドキュメントから、重要な基本概念、重要公式/定義、および試験対策に必須の重要ポイントを日本語で抽出してください。`;
        case 'ko':
            return `다음 문서/웹페이지를 바탕으로：\n제목: ${docInfo.title}\n출처: ${docInfo.url}\n\n문서 내용：\n"""\n${contentText}\n"""\n\n이 문서에서 핵심 개념, 주요 공식/정의, 시험 대비를 위한 필수 핵심 포인트를 한국어로 정리해 주세요.`;
        case 'es':
        case 'es_419':
            return `Basándote en el siguiente documento/página web:\nTítulo: ${docInfo.title}\nFuente: ${docInfo.url}\n\nContenido:\n"""\n${contentText}\n"""\n\nPor favor, extrae los conceptos clave, fórmulas/definiciones fundamentales y los puntos esenciales para el estudio/examen en español.`;
        case 'fr':
            return `En vous basant sur le document/la page web suivante :\nTitre: ${docInfo.title}\nSource: ${docInfo.url}\n\nContenu :\n"""\n${contentText}\n"""\n\nVeuillez extraire les notions fondamentales, définitions/formules clés et points essentiels pour réviser en français.`;
        case 'de':
            return `Basierend auf folgendem Dokument / folgender Webseite:\nTitel: ${docInfo.title}\nQuelle: ${docInfo.url}\n\nInhalt:\n"""\n${contentText}\n"""\n\nBitte arbeiten Sie die grundlegenden Konzepte, Schlüsseldefinitionen/-formeln und prüfungsrelevanten Schwerpunkte auf Deutsch heraus.`;
        case 'ru':
            return `На основе следующего документа/веб-страницы:\nЗаголовок: ${docInfo.title}\nИсточник: ${docInfo.url}\n\nСодержание:\n"""\n${contentText}\n"""\n\nПожалуйста, выделите основные понятия, важные определения/формулы и ключевые пункты для подготовки к экзаменам на русском языке.`;
        default:
            return `Based on the following document/webpage:\nTitle: ${docInfo.title}\nSource: ${docInfo.url}\n\nDocument Content:\n"""\n${contentText}\n"""\n\nPlease extract the essential core concepts, key definitions/formulas, and critical revision takeaways for exams from this document in ${targetLangName}.`;
    }
}

function buildCustomQuestionPrompt(question, docInfo, includeDoc, lang) {
    if (!includeDoc || (!docInfo.text && !docInfo.url)) {
        return question;
    }
    const contentText = docInfo.text || `(Refer to: ${docInfo.url})`;

    switch (lang) {
        case 'vi':
            return `${question}\n\n(Dựa trên nội dung tài liệu sau đây để trả lời):\nTiêu đề: ${docInfo.title}\nNguồn: ${docInfo.url}\n\nNội dung:\n"""\n${contentText}\n"""`;
        case 'zh_CN':
            return `${question}\n\n（请依据以下文档内容作答）：\n标题: ${docInfo.title}\n来源: ${docInfo.url}\n\n内容:\n"""\n${contentText}\n"""`;
        case 'zh_TW':
            return `${question}\n\n（請依據以下文檔內容作答）：\n標題: ${docInfo.title}\n來源: ${docInfo.url}\n\n內容:\n"""\n${contentText}\n"""`;
        case 'ja':
            return `${question}\n\n（以下のドキュメント内容に基づいて回答してください）：\nタイトル: ${docInfo.title}\n出典: ${docInfo.url}\n\n内容:\n"""\n${contentText}\n"""`;
        case 'ko':
            return `${question}\n\n(다음 문서 내용을 바탕으로 답변해 주세요):\n제목: ${docInfo.title}\n출처: ${docInfo.url}\n\n내용:\n"""\n${contentText}\n"""`;
        case 'es':
        case 'es_419':
            return `${question}\n\n(Por favor responde basándote en el siguiente documento):\nTítulo: ${docInfo.title}\nFuente: ${docInfo.url}\n\nContenido:\n"""\n${contentText}\n"""`;
        default:
            return `${question}\n\n(Please answer based on the following document):\nTitle: ${docInfo.title}\nSource: ${docInfo.url}\n\nContent:\n"""\n${contentText}\n"""`;
    }
}

async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (e) {
        try {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.left = '-9999px';
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            return true;
        } catch (err) {
            console.warn('Clipboard write error:', err);
            return false;
        }
    }
}

async function forwardToAI(promptText, model) {
    // 1. Copy full prompt to clipboard based on user setting
    if (getSetting('aiAutoClipboard', true)) {
        await copyToClipboard(promptText);
    }

    const t = getT();
    const autoSubmit = getSetting('aiAutoSubmit', true);

    let targetUrl = '';
    if (model === 'chatgpt') {
        showAIStatus(t.aiNoticeForwardingChatGPT || 'Đang chuyển tiếp câu hỏi sang ChatGPT...', 'loading');
        await chrome.storage.local.set({
            banhmi_chatgpt_pending_prompt: {
                prompt: promptText,
                autoSubmit: autoSubmit,
                timestamp: Date.now(),
            },
        });
        targetUrl = 'https://chatgpt.com/';
    } else {
        showAIStatus(t.aiNoticeForwardingGemini || 'Đang chuyển tiếp câu hỏi sang Google Gemini...', 'loading');
        await chrome.storage.local.set({
            banhmi_gemini_pending_prompt: {
                prompt: promptText,
                autoSubmit: autoSubmit,
                timestamp: Date.now(),
            },
        });
        targetUrl = 'https://gemini.google.com/app';
    }

    // 2. Launch mode: open in New Tab if configured
    const launchMode = getSetting('aiLaunchMode', 'side_window');
    if (launchMode === 'new_tab') {
        chrome.tabs.create({ url: targetUrl });
        return;
    }

    // 3. Otherwise open as a docked Side Window on the right of the screen
    const screenWidth = window.screen.availWidth || 1440;
    const screenHeight = window.screen.availHeight || 900;
    const sideWidth = parseInt(getSetting('aiSideWidth', 460), 10) || 460;
    const sideLeft = Math.max(0, screenWidth - sideWidth);

    try {
        // Check if an AI companion window is already open
        const stored = await chrome.storage.local.get(['banhmi_ai_window_id']);
        let existingWin = null;
        if (stored && stored.banhmi_ai_window_id) {
            try {
                existingWin = await chrome.windows.get(stored.banhmi_ai_window_id, { populate: true });
            } catch (e) {
                existingWin = null;
            }
        }

        if (existingWin && existingWin.tabs && existingWin.tabs.length > 0) {
            // Window already open! Update tab and bring to focus
            const targetDomain = model === 'chatgpt' ? 'chatgpt.com' : 'gemini.google.com';
            const existingTab =
                existingWin.tabs.find((t) => t.url && t.url.includes(targetDomain)) ||
                existingWin.tabs.find((t) => t.active) ||
                existingWin.tabs[0];

            if (existingTab && existingTab.url && existingTab.url.includes(targetDomain)) {
                // Same AI platform already open: bring window to focus
                await chrome.windows.update(existingWin.id, { focused: true, state: 'normal' });

                if (model === 'chatgpt') {
                    // For ChatGPT: always open a brand new conversation as requested
                    const isRoot =
                        existingTab.url === 'https://chatgpt.com/' || existingTab.url === 'https://chatgpt.com';
                    if (isRoot) {
                        try {
                            await chrome.tabs.sendMessage(existingTab.id, {
                                action: 'banhmi_chatgpt_prompt',
                                prompt: promptText,
                                autoSubmit: autoSubmit,
                                timestamp: Date.now(),
                            });
                        } catch (msgErr) {
                            await chrome.tabs.reload(existingTab.id);
                        }
                    } else {
                        // In an existing conversation (/c/..., /g/...): navigate to fresh root to start a new chat
                        await chrome.tabs.update(existingTab.id, { url: 'https://chatgpt.com/' });
                    }
                    return;
                }

                const actionName = 'banhmi_gemini_prompt';
                const scriptFile = 'gemini_bridge.js';

                try {
                    await chrome.tabs.sendMessage(existingTab.id, {
                        action: actionName,
                        prompt: promptText,
                        autoSubmit: autoSubmit,
                        timestamp: Date.now(),
                    });
                } catch (msgErr) {
                    try {
                        await chrome.scripting.executeScript({
                            target: { tabId: existingTab.id },
                            files: [scriptFile],
                        });
                        setTimeout(() => {
                            chrome.tabs
                                .sendMessage(existingTab.id, {
                                    action: actionName,
                                    prompt: promptText,
                                    autoSubmit: autoSubmit,
                                    timestamp: Date.now(),
                                })
                                .catch(() => {});
                        }, 250);
                    } catch (injErr) {
                        console.warn('PhaStudocu: Bridge reinjection fallback failed:', injErr);
                    }
                }
            } else {
                // Different platform: navigate to target URL
                await chrome.tabs.update(existingTab.id, { url: targetUrl });
                await chrome.windows.update(existingWin.id, { focused: true, state: 'normal' });
            }
        } else {
            // Create a new docked side-by-side popup window
            const newWin = await chrome.windows.create({
                url: targetUrl,
                type: 'popup',
                width: sideWidth,
                height: screenHeight,
                left: sideLeft,
                top: 0,
                focused: true,
            });
            if (newWin && newWin.id) {
                await chrome.storage.local.set({ banhmi_ai_window_id: newWin.id });
            }
        }
    } catch (err) {
        console.warn('Could not create popup window, fallback to tab:', err);
        chrome.tabs.create({ url: targetUrl });
    }
}

function showAIStatus(message, type = 'loading') {
    const noticeEl = document.getElementById('aiStatusNotice');
    if (!noticeEl) return;

    let iconSvg = '';
    if (type === 'loading') {
        iconSvg = `
            <svg class="ai-status-icon-svg ai-status-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                <circle cx="12" cy="12" r="9" stroke-opacity="0.25"></circle>
                <path d="M12 3a9 9 0 0 1 9 9"></path>
            </svg>
        `;
    } else if (type === 'success') {
        iconSvg = `
            <svg class="ai-status-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
        `;
    } else if (type === 'error') {
        iconSvg = `
            <svg class="ai-status-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
        `;
    } else {
        iconSvg = `
            <svg class="ai-status-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
            </svg>
        `;
    }

    noticeEl.className = `ai-status-notice status-${type}`;
    noticeEl.innerHTML = `
        <div class="ai-status-icon-box">${iconSvg}</div>
        <span class="ai-status-message">${message}</span>
    `;
    noticeEl.style.display = 'flex';

    if (noticeEl._hideTimer) {
        clearTimeout(noticeEl._hideTimer);
    }
    noticeEl._hideTimer = setTimeout(() => {
        if (noticeEl) {
            noticeEl.style.display = 'none';
        }
    }, 4500);
}

async function handleAIAction(actionType, customQuestion = '') {
    try {
        const aiModelSelect = document.getElementById('aiModelSelect');
        const selectedModel = aiModelSelect ? aiModelSelect.value : 'gemini';
        const aiIncludeDocCheck = document.getElementById('aiIncludeDocCheck');
        const includeDoc = aiIncludeDocCheck ? aiIncludeDocCheck.checked : true;

        const t = getT();
        showAIStatus(t.aiPreparingPrompt || 'Đang chuẩn bị nội dung tài liệu...', 'loading');

        const tab = activeTab || (await getTargetTab());
        let docInfo = { title: '', url: '', text: '' };
        if (includeDoc && tab) {
            docInfo = await extractDocContent(tab);
        }

        let finalPrompt = '';
        if (actionType === 'summarize') {
            finalPrompt = buildSummarizePrompt(docInfo, currentLang);
        } else if (actionType === 'translate') {
            finalPrompt = buildTranslatePrompt(docInfo, currentLang);
        } else if (actionType === 'keypoints') {
            finalPrompt = buildKeyPointsPrompt(docInfo, currentLang);
        } else if (actionType === 'custom') {
            finalPrompt = buildCustomQuestionPrompt(customQuestion, docInfo, includeDoc, currentLang);
        }

        if (!finalPrompt.trim()) {
            showAIStatus(t.aiPromptEmpty || 'Vui lòng nhập hoặc chọn câu hỏi!', 'error');
            return;
        }

        await forwardToAI(finalPrompt, selectedModel);
    } catch (err) {
        console.error('PhaStudocu handleAIAction error:', err);
        const t = getT();
        showAIStatus((t.alertError || '⚠️ Lỗi: ') + err.message, 'error');
    }
}

// Initialization
document.addEventListener('DOMContentLoaded', async () => {
    // 0. Load persisted settings
    await loadSettings();
    applyPopupScale(getSetting('popupScale', 100));

    // 1. Bind event listeners immediately (interactivity has zero delay)
    initEventListeners();

    // 2. Apply initial language (whether from saved preferences or auto-detected)
    applyLanguage(currentLang, false);

    // 3. Apply settings to UI controls & layout
    applySettingsToUI();

    // 4. Default AI model
    const preferredModel = getSetting('aiDefaultModel', 'gemini');
    if (typeof updateAIModelUI === 'function') {
        updateAIModelUI(preferredModel);
    }

    // 5. Default tab based on settings
    const startTabSetting = getSetting('startupTab', 'last_used');
    if (startTabSetting === 'ai') {
        switchToTab('ai', true);
    } else if (startTabSetting === 'download') {
        switchToTab('download', true);
    } else {
        const lastTab = localStorage.getItem('banhmi_last_tab') || 'download';
        switchToTab(lastTab, true);
    }

    // 6. Default Include Doc checkbox
    const aiIncludeDocCheck = document.getElementById('aiIncludeDocCheck');
    if (aiIncludeDocCheck) {
        aiIncludeDocCheck.checked = getSetting('aiDefaultIncludeDoc', true);
    }

    // 7. Update dynamic texts & AI badge as soon as the tab query resolves
    activeTabPromise.then((tab) => {
        updateDynamicTexts();
        if (tab) {
            updateDocBadge(tab);
        }
    });
});
