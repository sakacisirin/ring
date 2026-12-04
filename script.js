const firebaseConfig = {
  apiKey: "AIzaSyCe4Y8LaA0_8HlCSdu_K5AzihLVKRox7D8",
  authDomain: "iyte-ring-5329d.firebaseapp.com",
  projectId: "iyte-ring-5329d",
  storageBucket: "iyte-ring-5329d.firebasestorage.app",
  messagingSenderId: "114870783558",
  appId: "1:114870783558:web:c4c5517ca996c417138447",
  measurementId: "G-49JQP72ZB1",
  databaseURL: "https://iyte-ring-5329d-default-rtdb.europe-west1.firebasedatabase.app/"
};

// Firebase Başlat
firebase.initializeApp(firebaseConfig);
const database = firebase.database();
const auth = firebase.auth();

// --- ÇOK DİLLİ SÖZLÜK (TR / EN / AR) ---
const TRANSLATIONS = {
    tr: {
        htmlLang: "tr",
        dir: "ltr",
        locale: "tr-TR",
        pageTitle: "İYTE Ring Bilgi Sistemi",
        siteTitle: "İZMİR YÜKSEK TEKNOLOJİ ENSTİTÜSÜ RİNG HİZMETLERİ",
        adminLogin: "Admin Girişi",
        adminLogout: "Çıkış Yap",
        modalTitle: "Yönetici Girişi",
        emailPlaceholder: "E-posta",
        passwordPlaceholder: "Şifre",
        loginSubmit: "Giriş Yap",
        loginCancel: "İptal",
        announcementBadge: "📢 SEFER DUYURUSU",
        noAnnouncement: "Şu an aktif bir sefer duyurusu bulunmamaktadır.",
        greenRouteTitle: "🟢 Yeşil Hat Güzergahı (Kampüs İçi Ring)",
        redRouteTitle: "🔴 Kırmızı Hat Güzergahı (Gülbahçe - Kampüs Ringi)",
        greenCountdownLabel: "🟢 Sonraki Yeşil Ringe Kalan Süre:",
        redCountdownLabel: "🔴 Sonraki Kırmızı Ringe Kalan Süre:",
        greenTableTitle: "🟢 Yeşil Hat Seferleri",
        redTableTitle: "🔴 Kırmızı Hat Seferleri",
        thTime: "Saat",
        thDirection: "Yön",
        thStatus: "Durum",
        noSchedules: "Kayıtlı sefer bulunamadı.",
        noMoreToday: "Bugünlük Başka Sefer Yok",
        hourShort: "sa",
        minShort: "dk",
        statusOk: "OK",
        statusCancelled: "CANCELLED",
        statusDelayedPrefix: "DELAYED TO",
        dirToCampus: "Gülbahçe → Kampüs",
        dirToGulbahce: "Kampüs → Gülbahçe",
        dirCampusLoop: "Kampüs İçi Ring",
        dirNewRedToCampus: "Gülbahçe → Kampüs (Geliş)",
        dirNewRedToGulbahce: "Kampüs → Gülbahçe (Dönüş)",
        addBtn: "➕ Ekle",
        deleteBtn: "❌ Sil",
        adminTitle: "🔧 Ring Yönetim Paneli",
        adminRoutesTitle: "Güzergahları Güncelle",
        adminGreenRouteLabel: "Yeşil Hat Güzergah Metni:",
        adminRedRouteLabel: "Kırmızı Hat Güzergah Metni:",
        adminSchedulesTitle: "Sefer Saatleri ve Durum Yönetimi",
        adminGreenCol: "Yeşil Hat",
        adminRedCol: "Kırmızı Hat",
        saveBtn: "Değişiklikleri Canlı Yayınla",
        alertLoginSuccess: "Giriş Başarılı!",
        alertLoginError: "Giriş Hatası: ",
        alertInvalidTime: "Lütfen geçerli bir saat girin (Örn: 08:30)",
        alertSaved: "Tüm değişiklikler, yönler ve duyuru bandı başarıyla canlı yayına alındı!",
        alertSaveError: "Hata: ",
        newsGreenCancelled: (time) => `⚠️ Yeşil Hat ${time} seferi İPTAL EDİLMİŞTİR.`,
        newsGreenDelayed: (time, delay) => `⏳ Yeşil Hat ${time} seferi ${delay || 'ileri bir'} saatine ERTELENMİŞTİR.`,
        newsRedCancelled: (dir, time) => `⚠️ Kırmızı Hat${dir} ${time} seferi İPTAL EDİLMİŞTİR.`,
        newsRedDelayed: (dir, time, delay) => `⏳ Kırmızı Hat${dir} ${time} seferi ${delay || 'ileri bir'} saatine ERTELENMİŞTİR.`
    },
    en: {
        htmlLang: "en",
        dir: "ltr",
        locale: "en-US",
        pageTitle: "IZTECH Shuttle Information System",
        siteTitle: "İZMİR INSTITUTE OF TECHNOLOGY SHUTTLE SERVICES",
        adminLogin: "Admin Login",
        adminLogout: "Logout",
        modalTitle: "Administrator Login",
        emailPlaceholder: "Email",
        passwordPlaceholder: "Password",
        loginSubmit: "Sign In",
        loginCancel: "Cancel",
        announcementBadge: "📢 SHUTTLE NOTICE",
        noAnnouncement: "There are currently no active shuttle announcements.",
        greenRouteTitle: "🟢 Green Line Route (On-Campus Shuttle)",
        redRouteTitle: "🔴 Red Line Route (Gülbahçe - Campus Shuttle)",
        greenCountdownLabel: "🟢 Next Green Shuttle In:",
        redCountdownLabel: "🔴 Next Red Shuttle In:",
        greenTableTitle: "🟢 Green Line Schedule",
        redTableTitle: "🔴 Red Line Schedule",
        thTime: "Time",
        thDirection: "Direction",
        thStatus: "Status",
        noSchedules: "No scheduled trips found.",
        noMoreToday: "No More Trips Today",
        hourShort: "h",
        minShort: "m",
        statusOk: "OK",
        statusCancelled: "CANCELLED",
        statusDelayedPrefix: "DELAYED TO",
        dirToCampus: "Gülbahçe → Campus",
        dirToGulbahce: "Campus → Gülbahçe",
        dirCampusLoop: "On-Campus Loop",
        dirNewRedToCampus: "Gülbahçe → Campus (Inbound)",
        dirNewRedToGulbahce: "Campus → Gülbahçe (Outbound)",
        addBtn: "➕ Add",
        deleteBtn: "❌ Delete",
        adminTitle: "🔧 Shuttle Management Panel",
        adminRoutesTitle: "Update Routes",
        adminGreenRouteLabel: "Green Line Route Text:",
        adminRedRouteLabel: "Red Line Route Text:",
        adminSchedulesTitle: "Schedule Times & Status Management",
        adminGreenCol: "Green Line",
        adminRedCol: "Red Line",
        saveBtn: "Publish Changes Live",
        alertLoginSuccess: "Login Successful!",
        alertLoginError: "Login Error: ",
        alertInvalidTime: "Please enter a valid time (e.g., 08:30)",
        alertSaved: "All changes, directions, and announcements have been published live!",
        alertSaveError: "Error: ",
        newsGreenCancelled: (time) => `⚠️ Green Line ${time} trip has been CANCELLED.`,
        newsGreenDelayed: (time, delay) => `⏳ Green Line ${time} trip has been DELAYED to ${delay || 'a later time'}.`,
        newsRedCancelled: (dir, time) => `⚠️ Red Line${dir} ${time} trip has been CANCELLED.`,
        newsRedDelayed: (dir, time, delay) => `⏳ Red Line${dir} ${time} trip has been DELAYED to ${delay || 'a later time'}.`
    },
    ar: {
        htmlLang: "ar",
        dir: "rtl",
        locale: "ar-EG",
        pageTitle: "نظام معلومات حافلات معهد إزمير للتكنولوجيا",
        siteTitle: "خدمات النقل الداخلي - معهد إزمير للتكنولوجيا (İYTE)",
        adminLogin: "دخول المشرف",
        adminLogout: "تسجيل الخروج",
        modalTitle: "تسجيل دخول المشرف",
        emailPlaceholder: "البريد الإلكتروني",
        passwordPlaceholder: "كلمة المرور",
        loginSubmit: "دخول",
        loginCancel: "إلغاء",
        announcementBadge: "📢 إعلان الرحلات",
        noAnnouncement: "لا توجد إعلانات نشطة للرحلات حالياً.",
        greenRouteTitle: "🟢 مسار الخط الأخضر (داخل الحرم الجامعي)",
        redRouteTitle: "🔴 مسار الخط الأحمر (غولباهتشي - الحرم الجامعي)",
        greenCountdownLabel: "🟢 الوقت المتبقي للخط الأخضر التالي:",
        redCountdownLabel: "🔴 الوقت المتبقي للخط الأحمر التالي:",
        greenTableTitle: "🟢 مواعيد الخط الأخضر",
        redTableTitle: "🔴 مواعيد الخط الأحمر",
        thTime: "الوقت",
        thDirection: "الاتجاه",
        thStatus: "الحالة",
        noSchedules: "لا توجد رحلات مسجلة.",
        noMoreToday: "لا توجد رحلات أخرى اليوم",
        hourShort: "س",
        minShort: "د",
        statusOk: "في الموعد",
        statusCancelled: "ملغاة",
        statusDelayedPrefix: "مؤجلة إلى",
        dirToCampus: "غولباهتشي ← الحرم",
        dirToGulbahce: "الحرم ← غولباهتشي",
        dirCampusLoop: "مسار داخلي",
        dirNewRedToCampus: "غولباهتشي ← الحرم (ذهاب)",
        dirNewRedToGulbahce: "الحرم ← غولباهتشي (إياب)",
        addBtn: "➕ إضافة",
        deleteBtn: "❌ حذف",
        adminTitle: "🔧 لوحة إدارة الرحلات",
        adminRoutesTitle: "تحديث المسارات",
        adminGreenRouteLabel: "نص مسار الخط الأخضر:",
        adminRedRouteLabel: "نص مسار الخط الأحمر:",
        adminSchedulesTitle: "إدارة مواعيد وحالات الرحلات",
        adminGreenCol: "الخط الأخضر",
        adminRedCol: "الخط الأحمر",
        saveBtn: "نشر التعديلات مباشرة",
        alertLoginSuccess: "تم تسجيل الدخول بنجاح!",
        alertLoginError: "خطأ في تسجيل الدخول: ",
        alertInvalidTime: "يرجى إدخال وقت صحيح (مثال: 08:30)",
        alertSaved: "تم نشر جميع التعديلات والاتجاهات والإعلانات مباشرة!",
        alertSaveError: "خطأ: ",
        newsGreenCancelled: (time) => `⚠️ تم إلغاء رحلة الخط الأخضر الساعة ${time}.`,
        newsGreenDelayed: (time, delay) => `⏳ تم تأجيل رحلة الخط الأخضر الساعة ${time} إلى ${delay || 'وقت لاحق'}.`,
        newsRedCancelled: (dir, time) => `⚠️ تم إلغاء رحلة الخط الأحمر${dir} الساعة ${time}.`,
        newsRedDelayed: (dir, time, delay) => `⏳ تم تأجيل رحلة الخط الأحمر${dir} الساعة ${time} إلى ${delay || 'وقت لاحق'}.`
    }
};

let currentLang = localStorage.getItem("iyte_ring_lang") || "tr";

function t(key) {
    return TRANSLATIONS[currentLang][key] ?? TRANSLATIONS.tr[key];
}

// Yön değerini seçili dile çevirir (Firebase'deki orijinal değeri bozmadan)
function translateDirection(rawDir) {
    if (!rawDir || rawDir === "Kampüs İçi Ring") return t("dirCampusLoop");
    if (rawDir === "Gülbahçe → Kampüs") return t("dirToCampus");
    if (rawDir === "Kampüs → Gülbahçe") return t("dirToGulbahce");
    return rawDir;
}

// --- DURAK İSİMLERİNİ DİLE GÖRE ÇEVİRME ---
const STOP_TRANSLATIONS = {
    "Shell Durağı": {
        tr: "Shell Durağı",
        en: "Shell Stop",
        ar: "موقف شل (Shell)"
    },
    "Rektörlük Durağı": {
        tr: "Rektörlük Durağı",
        en: "Rectorate Stop",
        ar: "موقف الرئاسة"
    },
    "Biyomühendislik Durağı": {
        tr: "Biyomühendislik Durağı",
        en: "Bioengineering Stop",
        ar: "موقف الهندسة الحيوية"
    },
    "Makine Mühendisliği Durağı": {
        tr: "Makine Mühendisliği Durağı",
        en: "Mechanical Engineering Stop",
        ar: "موقف الهندسة الميكانيكية"
    },
    "YDYO Durağı": {
        tr: "YDYO Durağı",
        en: "School of Foreign Languages Stop",
        ar: "موقف اللغات الأجنبية"
    },
    "Kimya Mühendisliği Durağı": {
        tr: "Kimya Mühendisliği Durağı",
        en: "Chemical Engineering Stop",
        ar: "موقف الهندسة الكيميائية"
    },
    "Kütüphane Durağı": {
        tr: "Kütüphane Durağı",
        en: "Library Stop",
        ar: "موقف المكتبة"
    },
    "Şenlik Alanı Durağı": {
        tr: "Şenlik Alanı Durağı",
        en: "Festival Area Stop",
        ar: "موقف ساحة المهرجانات"
    },
    "İYTE Öğrenci Yurdu Durağı": {
        tr: "İYTE Öğrenci Yurdu Durağı",
        en: "IZTECH Dormitory Stop",
        ar: "موقف سكن الطلاب"
    },
    "KYK Yurtlar Durağı": {
        tr: "KYK Yurtlar Durağı",
        en: "KYK Dormitories Stop",
        ar: "موقف سكن KYK"
    },
    "KYK Yurtlar Duragı": {
        tr: "KYK Yurtlar Durağı",
        en: "KYK Dormitories Stop",
        ar: "موقف سكن KYK"
    },
    "Moleküler Biyoloji Durağı": {
        tr: "Moleküler Biyoloji Durağı",
        en: "Molecular Biology Stop",
        ar: "موقف البيولوجيا الجزيئية"
    },
    "Fen Fakültesi Durağı": {
        tr: "Fen Fakültesi Durağı",
        en: "Faculty of Science Stop",
        ar: "موقف كلية العلوم"
    },
    "İYTE Son Durak": {
        tr: "İYTE Son Durak",
        en: "IZTECH Final Stop",
        ar: "المحطة الأخيرة في الحرم"
    }
};

function translateRouteStops(routeText) {
    if (!routeText) return "";

    const parts = routeText.split(/\s*-\s*/);
    const translatedParts = parts.map(part => {
        const cleanPart = part.trim();
        if (STOP_TRANSLATIONS[cleanPart]) {
            return STOP_TRANSLATIONS[cleanPart][currentLang] || STOP_TRANSLATIONS[cleanPart].tr;
        }
        return cleanPart;
    });

    return translatedParts.join(" - ");
}

// Global Veri Yapımız
let appData = {
    greenRoute: "Kütüphane - REK - Mühendislik Fakülteleri",
    redRoute: "KYK Yurtları - Teknopark - İdari Birimler",
    greenSchedules: [],
    redSchedules: [],
    lastUpdatedDate: "",
    announcements: ""
};

// Bugünün tarihini YYYY-AA-GG formatında döndürür
function getTodayKey() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// --- DİL DEĞİŞTİRME VE STATİK METİNLERİ GÜNCELLEME ---
function applyLanguage(lang) {
    currentLang = TRANSLATIONS[lang] ? lang : "tr";
    localStorage.setItem("iyte_ring_lang", currentLang);

    document.documentElement.lang = t("htmlLang");
    document.documentElement.dir = t("dir");
    document.title = t("pageTitle");

    document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.lang === currentLang);
    });

    document.getElementById("site-title-text").innerText = t("siteTitle");
    document.getElementById("admin-login-btn").innerText = t("adminLogin");
    document.getElementById("admin-logout-btn").innerText = t("adminLogout");
    document.getElementById("modal-login-title").innerText = t("modalTitle");
    document.getElementById("login-email").placeholder = t("emailPlaceholder");
    document.getElementById("login-password").placeholder = t("passwordPlaceholder");
    document.getElementById("submit-login-btn").innerText = t("loginSubmit");
    document.getElementById("cancel-login-btn").innerText = t("loginCancel");
    document.getElementById("announcement-badge-text").innerText = t("announcementBadge");

    document.getElementById("green-route-title").innerText = t("greenRouteTitle");
    document.getElementById("red-route-title").innerText = t("redRouteTitle");
    document.getElementById("green-countdown-label").innerText = t("greenCountdownLabel");
    document.getElementById("red-countdown-label").innerText = t("redCountdownLabel");

    document.getElementById("green-table-title").innerText = t("greenTableTitle");
    document.getElementById("red-table-title").innerText = t("redTableTitle");
    document.getElementById("green-th-time").innerText = t("thTime");
    document.getElementById("green-th-status").innerText = t("thStatus");
    document.getElementById("red-th-time").innerText = t("thTime");
    document.getElementById("red-th-dir").innerText = t("thDirection");
    document.getElementById("red-th-status").innerText = t("thStatus");

    document.getElementById("admin-panel-title").innerText = t("adminTitle");
    document.getElementById("admin-routes-title").innerText = t("adminRoutesTitle");
    document.getElementById("admin-green-route-label").innerText = t("adminGreenRouteLabel");
    document.getElementById("admin-red-route-label").innerText = t("adminRedRouteLabel");
    document.getElementById("admin-schedules-title").innerText = t("adminSchedulesTitle");
    document.getElementById("admin-green-col-title").innerText = t("adminGreenCol");
    document.getElementById("admin-red-col-title").innerText = t("adminRedCol");
    document.getElementById("save-firebase-btn").innerText = t("saveBtn");

    updateDateTimeDisplay();
    renderUserUI();
    updateCountdowns();
    if (auth.currentUser) renderAdminPanel();
}

// --- CANLI TARİH VE SAAT ---
function updateDateTimeDisplay() {
    const now = new Date();
    const locale = t("locale");
    const shortDate = now.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
    const dayName = now.toLocaleDateString(locale, { weekday: 'long' });
    const formattedTime = now.toLocaleTimeString(locale);

    const dateEl = document.getElementById("live-date-display");
    const clockEl = document.getElementById("live-clock-display");
    if (dateEl) dateEl.innerText = `${shortDate} ${dayName}`;
    if (clockEl) clockEl.innerText = formattedTime;

    document.querySelectorAll(".card-date-text").forEach(el => {
        el.innerText = shortDate;
    });

    if (appData.lastUpdatedDate && appData.lastUpdatedDate !== getTodayKey()) {
        resetDailyStatuses();
    }
}

// --- GÜN DEĞİŞİNCE TÜM SEFERLERİ OK YAP ---
function resetDailyStatuses() {
    const today = getTodayKey();
    if (appData.lastUpdatedDate === today) return;

    if (appData.greenSchedules) {
        appData.greenSchedules.forEach(item => {
            item.status = "OK";
            item.delayTime = "";
        });
    }
    if (appData.redSchedules) {
        appData.redSchedules.forEach(item => {
            item.status = "OK";
            item.delayTime = "";
        });
    }

    appData.lastUpdatedDate = today;
    appData.announcements = "";

    database.ref('ringSystem').set(appData);
}

// --- LOGOYA 5 KEZ TIKLAMA İLE GİRİŞ MODALI ---
function openAdminLoginModal() {
    if (!auth.currentUser) {
        document.getElementById("login-modal").style.display = "flex";
    }
}

// --- BUTON TIKLAMA OLAYLARI ---
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            applyLanguage(btn.dataset.lang);
        });
    });

    applyLanguage(currentLang);

    // Logo / marka alanına 2 saniye içinde 5 kez tıklanınca şifre ekranını aç
    let logoClicks = 0;
    let logoTimer = null;
    const brandGroup = document.querySelector(".brand-group");
    if (brandGroup) {
        brandGroup.addEventListener("click", () => {
            logoClicks++;
            clearTimeout(logoTimer);

            if (logoClicks >= 5) {
                logoClicks = 0;
                openAdminLoginModal();
            } else {
                logoTimer = setTimeout(() => {
                    logoClicks = 0;
                }, 2000);
            }
        });
    }

    document.getElementById("cancel-login-btn").addEventListener("click", () => {
        document.getElementById("login-modal").style.display = "none";
    });

    document.getElementById("submit-login-btn").addEventListener("click", () => {
        const email = document.getElementById("login-email").value;
        const pass = document.getElementById("login-password").value;
        
        auth.signInWithEmailAndPassword(email, pass)
            .then(() => {
                document.getElementById("login-modal").style.display = "none";
                alert(t("alertLoginSuccess"));
            })
            .catch(error => alert(t("alertLoginError") + error.message));
    });

    document.getElementById("admin-logout-btn").addEventListener("click", () => {
        auth.signOut();
    });

    document.getElementById("save-firebase-btn").addEventListener("click", () => {
        saveDataToFirebase();
    });
});

// --- FIREBASE AUTH TAKİPÇİSİ ---
auth.onAuthStateChanged(user => {
    const adminPanel = document.getElementById("admin-panel");
    const loginBtn = document.getElementById("admin-login-btn");
    const logoutBtn = document.getElementById("admin-logout-btn");

    if (user) {
        adminPanel.style.display = "block";
        loginBtn.style.display = "none";
        logoutBtn.style.display = "block";
        renderAdminPanel();
    } else {
        adminPanel.style.display = "none";
        loginBtn.style.display = "none";
        logoutBtn.style.display = "none";
    }
});

// --- VERİ TABANI DİNLEME ---
database.ref('ringSystem').on('value', (snapshot) => {
    const data = snapshot.val();
    if (data) {
        appData = data;
        if (!appData.greenSchedules) appData.greenSchedules = [];
        if (!appData.redSchedules) appData.redSchedules = [];

        const today = getTodayKey();
        if (appData.lastUpdatedDate !== today) {
            resetDailyStatuses();
            return;
        }
        
        appData.greenSchedules.sort((a, b) => a.time.localeCompare(b.time));
        appData.redSchedules.sort((a, b) => a.time.localeCompare(b.time));

        renderUserUI();
        updateCountdowns();
        if (auth.currentUser) renderAdminPanel();
    }
});

function renderUserUI() {
    document.getElementById("green-route-text").innerText = translateRouteStops(appData.greenRoute);
    document.getElementById("red-route-text").innerText = translateRouteStops(appData.redRoute);
    buildTable("green-table-body", appData.greenSchedules, "green");
    buildTable("red-table-body", appData.redSchedules, "red");
    updateAnnouncementTicker();
}

// --- DUYURU BANDI GÜNCELLEME ---
function updateAnnouncementTicker() {
    const tickerContainer = document.getElementById("news-ticker-container");
    const tickerText = document.getElementById("news-ticker-text");

    if (tickerContainer) tickerContainer.style.display = "flex";

    const activeItems = [];
    (appData.greenSchedules || []).forEach(item => {
        if (item.status === "CANCELLED") {
            activeItems.push(t("newsGreenCancelled")(item.time));
        } else if (item.status === "DELAYED") {
            activeItems.push(t("newsGreenDelayed")(item.time, item.delayTime));
        }
    });
    (appData.redSchedules || []).forEach(item => {
        const dirText = item.direction ? ` (${translateDirection(item.direction)})` : "";
        if (item.status === "CANCELLED") {
            activeItems.push(t("newsRedCancelled")(dirText, item.time));
        } else if (item.status === "DELAYED") {
            activeItems.push(t("newsRedDelayed")(dirText, item.time, item.delayTime));
        }
    });

    if (activeItems.length > 0) {
        tickerText.innerText = activeItems.join("   •••   ");
    } else if (appData.announcements && appData.announcements.trim() !== "") {
        tickerText.innerText = appData.announcements;
    } else {
        tickerText.innerText = t("noAnnouncement");
    }
}

function buildTable(tbodyId, schedules, type) {
    const tbody = document.getElementById(tbodyId);
    tbody.innerHTML = "";
    if (!schedules || schedules.length === 0) {
        tbody.innerHTML = `<tr><td colspan="${type === 'red' ? '3' : '2'}">${t("noSchedules")}</td></tr>`;
        return;
    }

    schedules.forEach(item => {
        let statusHTML = '';
        if (item.status === "OK") statusHTML = `<span class="badge badge-ok">${t("statusOk")}</span>`;
        if (item.status === "CANCELLED") statusHTML = `<span class="badge badge-cancelled">${t("statusCancelled")}</span>`;
        if (item.status === "DELAYED") statusHTML = `<span class="badge badge-delayed">${t("statusDelayedPrefix")} ${item.delayTime}</span>`;

        if (type === "red") {
            const directionText = translateDirection(item.direction);
            const row = `<tr><td><strong>${item.time}</strong></td><td><span class="yon-badge">${directionText}</span></td><td>${statusHTML}</td></tr>`;
            tbody.innerHTML += row;
        } else {
            const row = `<tr><td><strong>${item.time}</strong></td><td>${statusHTML}</td></tr>`;
            tbody.innerHTML += row;
        }
    });
}

// --- ADMIN PANELİ VE DİNAMİK SAAT EKLEME/SİLME ---
function renderAdminPanel() {
    document.getElementById("input-green-route").value = appData.greenRoute;
    document.getElementById("input-red-route").value = appData.redRoute;

    buildAdminList("admin-green-list", appData.greenSchedules, "green");
    buildAdminList("admin-red-list", appData.redSchedules, "red");
}

function buildAdminList(containerId, schedules, type) {
    const container = document.getElementById(containerId);
    container.innerHTML = "";

    const addBox = document.createElement("div");
    addBox.className = "admin-row";
    addBox.style.background = "#d1ccc0";
    
    let directionSelectHTML = "";
    if (type === "red") {
        directionSelectHTML = `
            <select id="new-direction-red" style="width:140px; font-size:12px;">
                <option value="Gülbahçe → Kampüs">${t("dirNewRedToCampus")}</option>
                <option value="Kampüs → Gülbahçe">${t("dirNewRedToGulbahce")}</option>
                <option value="Kampüs İçi Ring">${t("dirCampusLoop")}</option>
            </select>
        `;
    }

    addBox.innerHTML = `
        <input type="text" id="new-time-${type}" placeholder="08:45" style="width:55px;">
        ${directionSelectHTML}
        <button onclick="addTime('${type}')" style="background:#2980b9; color:white; border:none; padding:4px 8px; cursor:pointer; border-radius:4px;">${t("addBtn")}</button>
    `;
    container.appendChild(addBox);

    schedules.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "admin-row";
        
        let rowDirectionHTML = "";
        if (type === "red") {
            rowDirectionHTML = `
                <select id="red-direction-${index}" style="font-size:11px; width:125px;">
                    <option value="Gülbahçe → Kampüs" ${item.direction === 'Gülbahçe → Kampüs' ? 'selected' : ''}>${t("dirToCampus")}</option>
                    <option value="Kampüs → Gülbahçe" ${item.direction === 'Kampüs → Gülbahçe' ? 'selected' : ''}>${t("dirToGulbahce")}</option>
                    <option value="Kampüs İçi Ring" ${item.direction === 'Kampüs İçi Ring' ? 'selected' : ''}>${t("dirCampusLoop")}</option>
                </select>
            `;
        }

        div.innerHTML = `
            <span><strong>${item.time}</strong></span>
            ${rowDirectionHTML}
            <select id="${type}-status-${index}" onchange="document.getElementById('${type}-delay-${index}').style.display = this.value === 'DELAYED' ? 'inline-block' : 'none'">
                <option value="OK" ${item.status === 'OK' ? 'selected' : ''}>${t("statusOk")}</option>
                <option value="CANCELLED" ${item.status === 'CANCELLED' ? 'selected' : ''}>${t("statusCancelled")}</option>
                <option value="DELAYED" ${item.status === 'DELAYED' ? 'selected' : ''}>DELAYED</option>
            </select>
            <input type="text" id="${type}-delay-${index}" placeholder="10:15" value="${item.delayTime || ''}" style="display: ${item.status === 'DELAYED' ? 'inline-block' : 'none'}; width:48px;">
            <button onclick="deleteTime('${type}', ${index})" style="background:#e74c3c; color:white; border:none; padding:4px 8px; cursor:pointer; border-radius:4px;">${t("deleteBtn")}</button>
        `;
        container.appendChild(div);
    });
}

function addTime(type) {
    const input = document.getElementById(`new-time-${type}`);
    const timeVal = input.value.trim();
    
    if (!timeVal || !timeVal.includes(":")) {
        alert(t("alertInvalidTime"));
        return;
    }

    const targetArray = type === "green" ? appData.greenSchedules : appData.redSchedules;
    
    let directionVal = "";
    if (type === "red") {
        directionVal = document.getElementById("new-direction-red").value;
    }

    targetArray.push({ time: timeVal, status: "OK", delayTime: "", direction: directionVal });
    renderAdminPanel();
}

function deleteTime(type, index) {
    const targetArray = type === "green" ? appData.greenSchedules : appData.redSchedules;
    targetArray.splice(index, 1);
    renderAdminPanel();
}

// --- HER ŞEYİ KAYDET VE OTOMATİK DUYURU OLUŞTUR ---
function saveDataToFirebase() {
    appData.greenRoute = document.getElementById("input-green-route").value;
    appData.redRoute = document.getElementById("input-red-route").value;
    appData.lastUpdatedDate = getTodayKey();

    let newsList = [];

    appData.greenSchedules.forEach((item, index) => {
        item.status = document.getElementById(`green-status-${index}`).value;
        item.delayTime = document.getElementById(`green-delay-${index}`).value;

        if (item.status === "CANCELLED") {
            newsList.push(t("newsGreenCancelled")(item.time));
        } else if (item.status === "DELAYED") {
            newsList.push(t("newsGreenDelayed")(item.time, item.delayTime));
        }
    });
    
    appData.redSchedules.forEach((item, index) => {
        item.status = document.getElementById(`red-status-${index}`).value;
        item.delayTime = document.getElementById(`red-delay-${index}`).value;
        item.direction = document.getElementById(`red-direction-${index}`).value;

        const dirInfo = item.direction ? ` (${translateDirection(item.direction)})` : "";
        if (item.status === "CANCELLED") {
            newsList.push(t("newsRedCancelled")(dirInfo, item.time));
        } else if (item.status === "DELAYED") {
            newsList.push(t("newsRedDelayed")(dirInfo, item.time, item.delayTime));
        }
    });

    appData.announcements = newsList.join("   •••   ");

    database.ref('ringSystem').set(appData)
        .then(() => alert(t("alertSaved")))
        .catch(err => alert(t("alertSaveError") + err.message));
}

// --- GERI SAYIM VE SAAT MOTORU ---
function updateCountdowns() {
    updateDateTimeDisplay();
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    document.getElementById("green-countdown").innerText = calculateRemaining(appData.greenSchedules, currentMinutes);
    document.getElementById("red-countdown").innerText = calculateRemaining(appData.redSchedules, currentMinutes);
}

function calculateRemaining(schedules, currentMinutes) {
    if (!schedules || schedules.length === 0) return "--:--";
    let minDiff = Infinity;

    schedules.forEach(item => {
        if (item.status === "CANCELLED") return;
        let targetTime = item.time;
        if (item.status === "DELAYED" && item.delayTime) targetTime = item.delayTime;

        const [hours, minutes] = targetTime.split(":").map(Number);
        const targetMinutes = hours * 60 + minutes;
        let diff = targetMinutes - currentMinutes;
        if (diff > 0 && diff < minDiff) minDiff = diff;
    });

    if (minDiff === Infinity) return t("noMoreToday");
    const remHours = Math.floor(minDiff / 60);
    const remMinutes = minDiff % 60;
    return `${remHours > 0 ? remHours + ' ' + t("hourShort") + ' ' : ''}${remMinutes} ${t("minShort")}`;
}

setInterval(updateCountdowns, 1000);
