// TODO: Firebase Konsolundan alacağın kendi web yapılandırma objeni buraya yapıştır
const firebaseConfig = {apiKey: "AIzaSyCe4Y8LaA0_8HlCSdu_K5AzihLVKRox7D8",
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

// Global Veri Yapımız (Firebase çakışması olmaması için değişken isimleri 'green' olarak kalmalı, arayüzde Mavi gösteriyoruz)
let appData = {
    greenRoute: "Kütüphane - REK - Mühendislik Fakülteleri",
    redRoute: "KYK Yurtları - Teknopark - İdari Birimler",
    greenSchedules: [],
    redSchedules: []
};

// --- BUTON TIKLAMA OLAYLARI ---
document.addEventListener("DOMContentLoaded", () => {
    
    // Giriş Modalı Aç/Kapat
    document.getElementById("admin-login-btn").addEventListener("click", () => {
        document.getElementById("login-modal").style.display = "flex";
    });
    document.getElementById("cancel-login-btn").addEventListener("click", () => {
        document.getElementById("login-modal").style.display = "none";
    });

    // Giriş Yapma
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

    // Çıkış
    document.getElementById("admin-logout-btn").addEventListener("click", () => {
        auth.signOut();
    });

    // Kaydet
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
        if(!appData.greenSchedules) appData.greenSchedules = [];
        if(!appData.redSchedules) appData.redSchedules = [];
        
        // Saatleri kronolojik sıraya diz
        appData.greenSchedules.sort((a,b) => a.time.localeCompare(b.time));
        appData.redSchedules.sort((a,b) => a.time.localeCompare(b.time));

        renderUserUI();
        if(auth.currentUser) renderAdminPanel();
    }
});

function renderUserUI() {
    document.getElementById("green-route-text").innerText = appData.greenRoute;
    document.getElementById("red-route-text").innerText = appData.redRoute;
    buildTable("green-table-body", appData.greenSchedules, "green");
    buildTable("red-table-body", appData.redSchedules, "red");
}

// 3. ADIM ENTEGRASYONU: Kullanıcı Tablosuna Yön Bilgisi Eklendi
function buildTable(tbodyId, schedules, type) {
    const tbody = document.getElementById(tbodyId);
    tbody.innerHTML = "";
    if(schedules.length === 0) {
        tbody.innerHTML = `<tr><td colspan="${type === 'red' ? '3' : '2'}">Kayıtlı sefer bulunamadı.</td></tr>`;
        return;
    }

    schedules.forEach(item => {
        let statusHTML = '';
        if(item.status === "OK") statusHTML = `<span class="badge badge-ok">OK</span>`;
        if(item.status === "CANCELLED") statusHTML = `<span class="badge badge-cancelled">CANCELLED</span>`;
        if(item.status === "DELAYED") statusHTML = `<span class="badge badge-delayed">DELAYED TO ${item.delayTime}</span>`;

        // Kırmızı hat ise araya Yön kolonu (badge'i) ekliyoruz, boşsa varsayılan metin yazıyor
        if (type === "red") {
            const directionText = item.direction || "Kampüs İçi Ring";
            const row = `<tr><td><strong>${item.time}</strong></td><td><span class="yon-badge">${directionText}</span></td><td>${statusHTML}</td></tr>`;
            tbody.innerHTML += row;
        } else {
            // Mavi (green) hat eski yapısında kalıyor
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

    // Üste "Yeni Saat Ekleme" kutusu + Kırmızı hat için yön seçim kutusu
    const addBox = document.createElement("div");
    addBox.className = "admin-row";
    addBox.style.background = "#d1ccc0";
    
    let directionSelectHTML = "";
    // Eğer kırmızı hassa yön seçebilmek için bir dropdown ekliyoruz
    if(type === "red") {
        directionSelectHTML = `
            <select id="new-direction-red" style="width:130px; font-size:12px;">
                <option value="Gülbahçe → Kampüs">Gülbahçe → Kampüs (Geliş)</option>
                <option value="Kampüs → Gülbahçe">Kampüs → Gülbahçe (Dönüş)</option>
                <option value="Kampüs İçi Ring">Kampüs İçi Ring</option>
            </select>
        `;
    }

    // Yeşil buton yerine Mavi Buton rengi (#2980b9) yapıldı
    addBox.innerHTML = `
        <input type="text" id="new-time-${type}" placeholder="08:45" style="width:50px;">
        ${directionSelectHTML}
        <button onclick="addTime('${type}')" style="background:#2980b9; color:white; border:none; padding:4px 8px; cursor:pointer; border-radius:4px;">➕ Ekle</button>
    `;
    container.appendChild(addBox);

    // Mevcut saatleri listele
    schedules.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "admin-row";
        
        let rowDirectionHTML = "";
        // Mevcut listelenen kırmızı hatların yönünü de admin panelinden güncel tutabilmek için:
        if(type === "red") {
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

// Listeye yeni saati ve seçilen yönü ekler
function addTime(type) {
    const input = document.getElementById(`new-time-${type}`);
    const timeVal = input.value.trim();
    
    if(!timeVal || !timeVal.includes(":")) {
        alert("Lütfen geçerli bir saat girin (Örn: 08:30)");
        return;
    }

    const targetArray = type === "green" ? appData.greenSchedules : appData.redSchedules;
    
    // Yön değerini al (Sadece kırmızı hat için geçerli)
    let directionVal = "";
    if(type === "red") {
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

// Her şeyi toplayıp tek seferde Firebase'e basar
function saveDataToFirebase() {
    appData.greenRoute = document.getElementById("input-green-route").value;
    appData.redRoute = document.getElementById("input-red-route").value;

    appData.greenSchedules.forEach((item, index) => {
        item.status = document.getElementById(`green-status-${index}`).value;
        item.delayTime = document.getElementById(`green-delay-${index}`).value;
    });
    
    // Kırmızı hat kaydedilirken yön seçim kutularındaki güncel verileri de topluyor
    appData.redSchedules.forEach((item, index) => {
        item.status = document.getElementById(`red-status-${index}`).value;
        item.delayTime = document.getElementById(`red-delay-${index}`).value;
        item.direction = document.getElementById(`red-direction-${index}`).value;
    });

    database.ref('ringSystem').set(appData)
        .then(() => alert("Tüm değişiklikler, yönler ve yeni saatler başarıyla canlı yayına alındı!"))
        .catch(err => alert("Hata: " + err.message));
}

// --- GERI SAYIM MOTORU ---
function updateCountdowns() {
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