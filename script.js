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

// --- CANLI TARİH VE SAAT ---
function updateDateTimeDisplay() {
    const now = new Date();
    const shortDate = now.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
    const dayName = now.toLocaleDateString('tr-TR', { weekday: 'long' });
    const formattedTime = now.toLocaleTimeString('tr-TR');

    const dateEl = document.getElementById("live-date-display");
    const clockEl = document.getElementById("live-clock-display");
    if (dateEl) dateEl.innerText = `${shortDate} ${dayName}`;
    if (clockEl) clockEl.innerText = formattedTime;

    // Geri sayım kartlarındaki tarih etiketlerini güncelle
    document.querySelectorAll(".card-date-text").forEach(el => {
        el.innerText = shortDate;
    });

    // Sayfa açıkken saat 00:00'ı geçerse otomatik sıfırlama kontrolü yap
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

// --- BUTON TIKLAMA OLAYLARI ---
document.addEventListener("DOMContentLoaded", () => {
    updateDateTimeDisplay();

    document.getElementById("admin-login-btn").addEventListener("click", () => {
        document.getElementById("login-modal").style.display = "flex";
    });
    document.getElementById("cancel-login-btn").addEventListener("click", () => {
        document.getElementById("login-modal").style.display = "none";
    });

    document.getElementById("submit-login-btn").addEventListener("click", () => {
        const email = document.getElementById("login-email").value;
        const pass = document.getElementById("login-password").value;
        
        auth.signInWithEmailAndPassword(email, pass)
            .then(() => {
                document.getElementById("login-modal").style.display = "none";
                alert("Giriş Başarılı!");
            })
            .catch(error => alert("Giriş Hatası: " + error.message));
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
        loginBtn.style.display = "block";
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

        // Gün değişmiş mi kontrol et
        const today = getTodayKey();
        if (appData.lastUpdatedDate !== today) {
            resetDailyStatuses();
            return;
        }
        
        // Saatleri kronolojik sıraya diz
        appData.greenSchedules.sort((a, b) => a.time.localeCompare(b.time));
        appData.redSchedules.sort((a, b) => a.time.localeCompare(b.time));

        renderUserUI();
        if (auth.currentUser) renderAdminPanel();
    }
});

function renderUserUI() {
    document.getElementById("green-route-text").innerText = appData.greenRoute;
    document.getElementById("red-route-text").innerText = appData.redRoute;
    buildTable("green-table-body", appData.greenSchedules, "green");
    buildTable("red-table-body", appData.redSchedules, "red");
    updateAnnouncementTicker();
}

// --- DUYURU BANDI GÜNCELLEME ---
function updateAnnouncementTicker() {
    const tickerContainer = document.getElementById("news-ticker-container");
    const tickerText = document.getElementById("news-ticker-text");

    if (tickerContainer) tickerContainer.style.display = "flex";

    if (appData.announcements && appData.announcements.trim() !== "") {
        tickerText.innerText = appData.announcements;
    } else {
        tickerText.innerText = "Şu an aktif bir sefer duyurusu bulunmamaktadır.";
    }
}

function buildTable(tbodyId, schedules, type) {
    const tbody = document.getElementById(tbodyId);
    tbody.innerHTML = "";
    if (schedules.length === 0) {
        tbody.innerHTML = `<tr><td colspan="${type === 'red' ? '3' : '2'}">Kayıtlı sefer bulunamadı.</td></tr>`;
        return;
    }

    schedules.forEach(item => {
        let statusHTML = '';
        if (item.status === "OK") statusHTML = `<span class="badge badge-ok">OK</span>`;
        if (item.status === "CANCELLED") statusHTML = `<span class="badge badge-cancelled">CANCELLED</span>`;
        if (item.status === "DELAYED") statusHTML = `<span class="badge badge-delayed">DELAYED TO ${item.delayTime}</span>`;

        if (type === "red") {
            const directionText = item.direction || "Kampüs İçi Ring";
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
            <select id="new-direction-red" style="width:130px; font-size:12px;">
                <option value="Gülbahçe → Kampüs">Gülbahçe → Kampüs (Geliş)</option>
                <option value="Kampüs → Gülbahçe">Kampüs → Gülbahçe (Dönüş)</option>
                <option value="Kampüs İçi Ring">Kampüs İçi Ring</option>
            </select>
        `;
    }

    addBox.innerHTML = `
        <input type="text" id="new-time-${type}" placeholder="08:45" style="width:50px;">
        ${directionSelectHTML}
        <button onclick="addTime('${type}')" style="background:#2980b9; color:white; border:none; padding:4px 8px; cursor:pointer; border-radius:4px;">➕ Ekle</button>
    `;
    container.appendChild(addBox);

    schedules.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "admin-row";
        
        let rowDirectionHTML = "";
        if (type === "red") {
            rowDirectionHTML = `
                <select id="red-direction-${index}" style="font-size:11px; width:110px;">
                    <option value="Gülbahçe → Kampüs" ${item.direction === 'Gülbahçe → Kampüs' ? 'selected' : ''}>Gülbahçe → Kampüs</option>
                    <option value="Kampüs → Gülbahçe" ${item.direction === 'Kampüs → Gülbahçe' ? 'selected' : ''}>Kampüs → Gülbahçe</option>
                    <option value="Kampüs İçi Ring" ${item.direction === 'Kampüs İçi Ring' ? 'selected' : ''}>Kampüs İçi Ring</option>
                </select>
            `;
        }

        div.innerHTML = `
            <span><strong>${item.time}</strong></span>
            ${rowDirectionHTML}
            <select id="${type}-status-${index}" onchange="document.getElementById('${type}-delay-${index}').style.display = this.value === 'DELAYED' ? 'inline-block' : 'none'">
                <option value="OK" ${item.status === 'OK' ? 'selected' : ''}>OK</option>
                <option value="CANCELLED" ${item.status === 'CANCELLED' ? 'selected' : ''}>CANCELLED</option>
                <option value="DELAYED" ${item.status === 'DELAYED' ? 'selected' : ''}>DELAYED</option>
            </select>
            <input type="text" id="${type}-delay-${index}" placeholder="10:15" value="${item.delayTime || ''}" style="display: ${item.status === 'DELAYED' ? 'inline-block' : 'none'}; width:45px;">
            <button onclick="deleteTime('${type}', ${index})" style="background:#e74c3c; color:white; border:none; padding:4px 8px; cursor:pointer; border-radius:4px;">❌ Sil</button>
        `;
        container.appendChild(div);
    });
}

function addTime(type) {
    const input = document.getElementById(`new-time-${type}`);
    const timeVal = input.value.trim();
    
    if (!timeVal || !timeVal.includes(":")) {
        alert("Lütfen geçerli bir saat girin (Örn: 08:30)");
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
            newsList.push(`⚠️ Yeşil Hat ${item.time} seferi İPTAL EDİLMİŞTİR.`);
        } else if (item.status === "DELAYED") {
            newsList.push(`⏳ Yeşil Hat ${item.time} seferi ${item.delayTime || 'ileri bir'} saatine ERTELENMİŞTİR.`);
        }
    });
    
    appData.redSchedules.forEach((item, index) => {
        item.status = document.getElementById(`red-status-${index}`).value;
        item.delayTime = document.getElementById(`red-delay-${index}`).value;
        item.direction = document.getElementById(`red-direction-${index}`).value;

        const dirInfo = item.direction ? ` (${item.direction})` : "";
        if (item.status === "CANCELLED") {
            newsList.push(`⚠️ Kırmızı Hat${dirInfo} ${item.time} seferi İPTAL EDİLMİŞTİR.`);
        } else if (item.status === "DELAYED") {
            newsList.push(`⏳ Kırmızı Hat${dirInfo} ${item.time} seferi ${item.delayTime || 'ileri bir'} saatine ERTELENMİŞTİR.`);
        }
    });

    appData.announcements = newsList.join("   •••   ");

    database.ref('ringSystem').set(appData)
        .then(() => alert("Tüm değişiklikler, yönler ve duyuru bandı başarıyla canlı yayına alındı!"))
        .catch(err => alert("Hata: " + err.message));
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

    if (minDiff === Infinity) return "Bugünlük Başka Sefer Yok";
    const remHours = Math.floor(minDiff / 60);
    const remMinutes = minDiff % 60;
    return `${remHours > 0 ? remHours + ' sa ' : ''}${remMinutes} dk`;
}

setInterval(updateCountdowns, 1000);
