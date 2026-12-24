// ==========================================
// SERİ DERSLER - MEDYA YÜKLEYİCİ & KIZ AI app.js
// ==========================================

const CHARACTERS = {
  gojo: {
    name: "Gojo Satoru",
    emoji: "♾️",
    theme: "gojo",
    role: "Limitless Koç",
    avatar: "assets/gojo.jpg",
    projectile: "orb",
    color: "#7b66ff",
    rewardVideoId: "Y7Qj2PlLByY",
    rewardUrl: "https://youtube.com/shorts/Y7Qj2PlLByY",
    welcome: "Sonsuzluk dünyasına hoş geldin!",
    correct: "Ohooo! Bu güç gerçekten etkileyici! 🔥",
    wrong: "Sonsuzlukta kayboldun galiba! 😂",
    enemyTaunt: "Kıpırdayamıyorsun bile!",
    ultName: "Ryōiki Tenkai: Muryō Kūsho"
  },
  jett: {
    name: "Jett",
    emoji: "🌪️",
    theme: "jett",
    role: "Rüzgâr Stratejisti",
    avatar: "assets/jett.png",
    projectile: "knife",
    color: "#22d3ee",
    rewardVideoId: "BdzLQZg5WFI",
    rewardUrl: "https://youtube.com/shorts/BdzLQZg5WFI?si=CdGBkrTQ8xIYtTvA",
    welcome: "Rüzgârın hızına yetişebilecek misin?",
    correct: "İŞTE BU! Hızlı ve temiz! ⚡",
    wrong: "Ahahaha! Biraz fena kaçırdın! 😂",
    enemyTaunt: "Çok yavaştın!",
    ultName: "Blade Storm"
  },
  minecraft: {
    name: "Minecraft Köylüsü",
    emoji: "🟩",
    theme: "minecraft",
    role: "Zümrüt Bilgini",
    avatar: "assets/koylu.png",
    projectile: "emerald",
    color: "#22c55e",
    rewardVideoId: "Ajoky3fjmp8",
    rewardUrl: "https://youtube.com/shorts/Ajoky3fjmp8?si=O7EgwPxLucacjHM7",
    welcome: "Hımmm! Köy maceramız başlıyor!",
    correct: "Hımmm! Mükemmel ticaret!",
    wrong: "Hımmm! Zombi bile daha iyi bilirdi!",
    enemyTaunt: "Hımmm... Kötü ticaret!",
    ultName: "Golem Çağrısı"
  },
  melody: {
    name: "My Melody",
    emoji: "🎀",
    theme: "melody",
    role: "Tatlı Rehber",
    avatar: "assets/melody.png",
    projectile: "heart",
    color: "#ec4899",
    rewardVideoId: "tLGYBNFGn94",
    rewardUrl: "https://youtube.com/shorts/tLGYBNFGn94?si=reL1BvE_Akw6OtSG",
    welcome: "Merhaba! Birlikte öğreneceğiz!",
    correct: "Yaşasın! Harika başarı! 💗",
    wrong: "Ayy! Biraz daha dikkat! 🎀",
    enemyTaunt: "Ayy, sıra bende!",
    ultName: "Rüya Kalkanı"
  },
  sukuna: {
    name: "Ryomen Sukuna",
    emoji: "🩸",
    theme: "gojo",
    role: "Lanet Kralı",
    avatar: "assets/sukuna.jpg",
    projectile: "slash",
    color: "#ef4444",
    rewardVideoId: "Y7Qj2PlLByY",
    rewardUrl: "https://youtube.com/shorts/Y7Qj2PlLByY",
    welcome: "Kafanı eğ, ders başlıyor.",
    correct: "Keskin bir darbe! 🩸",
    wrong: "Bu kadar mıydı? 😂",
    enemyTaunt: "Eğil!",
    ultName: "Malevolent Shrine"
  },
  nezuko: {
    name: "Nezuko",
    emoji: "🌸",
    theme: "melody",
    role: "Alev Koruyucusu",
    avatar: "assets/nezuko.jpg",
    projectile: "flame",
    color: "#fb7185",
    rewardVideoId: "tLGYBNFGn94",
    rewardUrl: "https://youtube.com/shorts/tLGYBNFGn94?si=reL1BvE_Akw6OtSG",
    welcome: "Mmm! Hazırım!",
    correct: "Alev gibi! 🌸",
    wrong: "Mmm... Tekrar dene!",
    enemyTaunt: "Mmm! Dikkatli ol!",
    ultName: "Exploding Blood"
  }
};

const AUDIO_SLOTS = [
  { key: "gojo:domain", label: "Gojo Alan Genişletme", fallback: "audio/shibuya-gojo-domain.mp3" },
  { key: "gojo:streak4", label: "Gojo Ses", fallback: "audio/gojo-yay.mp3" },
  { key: "minecraft:any", label: "Köylü Ses", fallback: "audio/koylu-1-eko.mp3" },
  { key: "jett:any", label: "Jett Ses", fallback: "audio/jett.mp3" },
  { key: "melody:any", label: "My Melody Ses", fallback: "audio/my-melody.mp3" },
  { key: "sukuna:any", label: "Sukuna Ses", fallback: "audio/shibuya-gojo-domain.mp3" },
  { key: "nezuko:any", label: "Nezuko Ses", fallback: "audio/my-melody.mp3" }
];

const PHOTO_SLOTS = [
  { key: "gojo", label: "Gojo Foto" },
  { key: "jett", label: "Jett Foto" },
  { key: "minecraft", label: "Köylü Foto" },
  { key: "melody", label: "My Melody Foto" },
  { key: "sukuna", label: "Sukuna Foto" },
  { key: "nezuko", label: "Nezuko Foto" }
];

const runtimeAudioUrls = {};
let customPhotos = JSON.parse(localStorage.getItem("seriCustomPhotos") || "{}");

// ==========================================
// INDEXEDDB (KALICI SES KAYDI)
// ==========================================

function openAudioDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open("seriAudioDB", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("audios");
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveAudioToDb(slotKey, blob) {
  const db = await openAudioDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("audios", "readwrite");
    tx.objectStore("audios").put(blob, slotKey);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function loadAllAudiosFromDb() {
  try {
    const db = await openAudioDb();
    const tx = db.transaction("audios", "readonly");
    const store = tx.objectStore("audios");
    for (const slot of AUDIO_SLOTS) {
      const req = store.get(slot.key);
      req.onsuccess = () => {
        if (req.result instanceof Blob) {
          runtimeAudioUrls[slot.key] = URL.createObjectURL(req.result);
        }
      };
    }
  } catch (_) {}
}

function getCharAvatar(charId) {
  return customPhotos[charId] || CHARACTERS[charId]?.avatar || "";
}

// ==========================================
// KAYIT & DURUM
// ==========================================

let selectedCharacter = localStorage.getItem("seriCharacter") || "";
let xp = Number(localStorage.getItem("seriXP")) || 0;
let completedTests = Number(localStorage.getItem("seriTests")) || 0;
let battleWins = Number(localStorage.getItem("seriBattleWins")) || 0;
let charXP = Number(localStorage.getItem("seriCharXP")) || 0;
let soundEnabled = localStorage.getItem("seriSound") !== "off";
let controlMode = localStorage.getItem("seriControlMode") || (window.innerWidth < 768 ? "mobile" : "pc");

let upgrades = JSON.parse(localStorage.getItem("seriUpgrades") || '{"hp":0,"dmg":0,"speed":0,"fire":0}');
let activityDone = JSON.parse(localStorage.getItem("seriActivityDone") || "{}");

let currentUnit = 3;
let currentTopicKey = "all";
let questions = [];
let wrongQuestions = [];
let questionIndex = 0;
let score = 0;
let selectedAnswer = null;
let answered = false;
let testFinished = false;
let answerStreak = 0;
let wrongStreak = 0;
let pendingHealAfterTest = 0;

let aiVideoTimer = null;
let robotSpeaking = false;
let arenaLoopId = null;
let arenaState = null;
const pressedKeys = {};
const avatarImgCache = {};

function saveProgress() {
  localStorage.setItem("seriCharacter", selectedCharacter);
  localStorage.setItem("seriXP", String(xp));
  localStorage.setItem("seriTests", String(completedTests));
  localStorage.setItem("seriBattleWins", String(battleWins));
  localStorage.setItem("seriCharXP", String(charXP));
  localStorage.setItem("seriSound", soundEnabled ? "on" : "off");
  localStorage.setItem("seriControlMode", controlMode);
  localStorage.setItem("seriUpgrades", JSON.stringify(upgrades));
  localStorage.setItem("seriActivityDone", JSON.stringify(activityDone));
  localStorage.setItem("seriCustomPhotos", JSON.stringify(customPhotos));
}

function getCharLevel() { return Math.floor(charXP / 120) + 1; }
function getMaxHP() { return 100 + upgrades.hp * 20; }

function updateStats() {
  const level = Math.floor(xp / 100) + 1;
  const map = { xp, homeXP: xp, testCount: completedTests, level, levelHome: level };
  Object.entries(map).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  });
}

// ==========================================
// SES & KIZ AI SESLENDİRME
// ==========================================

let activeAudio = null;
let audioCtx = null;

function playSfx(freq, duration = 0.09, type = "triangle") {
  if (!soundEnabled) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.value = 0.06;
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (_) {}
}

function resolveAudioSrc(charId, key) {
  const candidates = [
    `${charId}:${key}`,
    `${charId}:any`
  ];
  for (const k of candidates) {
    if (runtimeAudioUrls[k]) return runtimeAudioUrls[k];
  }
  const slot = AUDIO_SLOTS.find(s => s.key === `${charId}:${key}` || s.key === `${charId}:any`);
  return slot ? slot.fallback : "";
}

function playCharAudio(charId, key, force = false) {
  if (!soundEnabled || !charId) return;
  if (robotSpeaking && !force) return;
  const src = resolveAudioSrc(charId, key);
  if (!src) return;
  try {
    if (activeAudio) { activeAudio.pause(); activeAudio.currentTime = 0; }
    const a = new Audio(src);
    activeAudio = a;
    a.play().catch(() => {});
  } catch (_) {}
}

function pickFemaleTurkishVoice() {
  if (!("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  const trVoices = voices.filter(v => (v.lang || "").toLowerCase().startsWith("tr"));
  const femaleHints = ["yelda", "emel", "female", "woman", "girl", "seda", "defne", "zeynep"];
  const trFemale = trVoices.find(v => femaleHints.some(h => (v.name || "").toLowerCase().includes(h)));
  if (trFemale) return trFemale;
  if (trVoices.length) return trVoices[0];
  return voices.find(v => femaleHints.some(h => (v.name || "").toLowerCase().includes(h))) || null;
}

function speakFemaleAi(text) {
  if (!soundEnabled || !("speechSynthesis" in window)) return;
  try {
    if (activeAudio) { activeAudio.pause(); activeAudio.currentTime = 0; }
    window.speechSynthesis.cancel();
    robotSpeaking = true;

    const clean = String(text || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
    if (!clean) { robotSpeaking = false; return; }

    const u = new SpeechSynthesisUtterance(clean);
    u.lang = "tr-TR";
    u.pitch = 1.25;
    u.rate = 1.0;
    const voice = pickFemaleTurkishVoice();
    if (voice) u.voice = voice;
    u.onend = () => { robotSpeaking = false; };
    u.onerror = () => { robotSpeaking = false; };
    window.speechSynthesis.speak(u);
  } catch (_) { robotSpeaking = false; }
}

function stopFemaleAi() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  robotSpeaking = false;
}

function triggerStreakFourAudio(charId) {
  if (answerStreak === 4) {
    playCharAudio(charId, "streak4", true);
    playSfx(660, 0.22, "sawtooth");
    toast("🔥 4 ÜST ÜSTE DOĞRU! Özel ses!");
    return true;
  }
  return false;
}

// ==========================================
// SES & FOTOĞRAF YÜKLEME MODALI
// ==========================================

function openMediaUploaderModal() {
  const old = document.getElementById("mediaUploaderModal");
  if (old) old.remove();

  const modal = document.createElement("div");
  modal.id = "mediaUploaderModal";
  modal.style.cssText = "position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto;";
  modal.innerHTML = `
    <div style="background:var(--card);color:var(--text);max-width:680px;width:100%;max-height:88vh;overflow:auto;padding:24px;border-radius:22px;box-shadow:var(--shadow);">
      <h2>🎵 Ses &amp; 📷 Fotoğraf Yükle</h2>
      <p style="font-size:14px;margin:6px 0 16px;">Sesler tarayıcıda (IndexedDB), fotoğraflar kalıcı olarak (localStorage) saklanır.</p>

      <h3>🔊 Ses Dosyaları</h3>
      ${AUDIO_SLOTS.map(s => `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:10px 0;padding:10px;border-radius:12px;background:var(--soft);">
          <b>${s.label}</b>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <input type="file" accept="audio/*" onchange="handleAudioUpload('${s.key}', this.files[0])" />
            <button class="seri-chip-btn" onclick="previewSlotAudio('${s.key}')">▶ Dinle</button>
          </div>
        </div>
      `).join("")}

      <h3 style="margin-top:20px;">📷 Karakter Fotoğrafları</h3>
      ${PHOTO_SLOTS.map(p => `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:10px 0;padding:10px;border-radius:12px;background:var(--soft);">
          <div style="display:flex;align-items:center;gap:10px;">
            <img src="${getCharAvatar(p.key)}" style="width:44px;height:44px;object-fit:cover;border-radius:10px;" onerror="this.style.display='none'" />
            <b>${p.label}</b>
          </div>
          <input type="file" accept="image/*" onchange="handlePhotoUpload('${p.key}', this.files[0])" />
        </div>
      `).join("")}

      <div class="seri-pills" style="margin-top:18px;">
        <button class="primary-btn" onclick="document.getElementById('mediaUploaderModal').remove()">Tamam</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}

async function handleAudioUpload(slotKey, file) {
  if (!file) return;
  runtimeAudioUrls[slotKey] = URL.createObjectURL(file);
  try { await saveAudioToDb(slotKey, file); } catch (_) {}
  toast(`✅ Ses yüklendi: ${file.name}`);
}

function previewSlotAudio(slotKey) {
  stopFemaleAi();
  const src = runtimeAudioUrls[slotKey] || (AUDIO_SLOTS.find(s => s.key === slotKey)?.fallback || "");
  if (!src) return toast("Bu slot için ses yok.");
  if (activeAudio) { activeAudio.pause(); activeAudio.currentTime = 0; }
  const a = new Audio(src);
  activeAudio = a;
  a.play().catch(() => {});
}

function handlePhotoUpload(charId, file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    customPhotos[charId] = reader.result;
    delete avatarImgCache[charId];
    saveProgress();
    renderCharacterSelectorCards();
    if (selectedCharacter === charId) chooseCharacter(charId);
    toast(`📷 ${CHARACTERS[charId].name} fotoğrafı güncellendi!`);
  };
  reader.readAsDataURL(file);
}

// ==========================================
// 3 YANLIŞ -> KIZGIN KÖYLÜ (2 SN)
// ==========================================

function registerWrongAndCheckAngry() {
  wrongStreak++;
  if (wrongStreak >= 3) {
    wrongStreak = 0;
    playCharAudio("minecraft", "any", true);
    const old = document.getElementById("angryVillagerOverlay");
    if (old) old.remove();
    const ov = document.createElement("div");
    ov.id = "angryVillagerOverlay";
    ov.style.cssText = "position:fixed;inset:0;z-index:9999;background:rgba(15,10,18,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;text-align:center;padding:20px;";
    ov.innerHTML = `<div style="font-size:15px;font-weight:900;color:#ff6b6b;margin-bottom:10px;">3 YANLIŞ! KIZGIN KÖYLÜ!</div><img src="${getCharAvatar("minecraft")}" style="max-width:420px;width:90%;border-radius:20px;" onerror="this.replaceWith('😡🟩')"/>`;
    document.body.appendChild(ov);
    setTimeout(() => ov.remove(), 2000);
  }
}

// ==========================================
// KARAKTER KARTLARI & TEMALAR
// ==========================================

function renderCharacterSelectorCards() {
  const container = document.querySelector(".characters");
  if (!container) return;
  container.style.gridTemplateColumns = "repeat(auto-fit, minmax(170px, 1fr))";
  container.innerHTML = Object.keys(CHARACTERS).map(id => {
    const c = CHARACTERS[id];
    return `
      <button class="character" type="button" onclick="chooseCharacter('${id}')">
        <img src="${getCharAvatar(id)}" alt="${c.name}" onerror="this.style.display='none';this.nextElementSibling.style.display='block';" />
        <div class="character-fallback">${c.emoji}</div>
        <h2>${c.name}</h2>
        <p>${c.role}</p>
        <span class="choose-label">SEÇ VE BAŞLA</span>
      </button>
    `;
  }).join("");
}

function injectStyles() {
  if (document.getElementById("seriArenaStyles")) return;
  const s = document.createElement("style");
  s.id = "seriArenaStyles";
  s.textContent = `
    body[data-theme="gojo"] { background: radial-gradient(circle at top right, #2e1f6e 0%, #14102b 70%); color:#f3f0ff; --main:#7b66ff; --second:#b79cff; --card:#1d173d; --soft:#2c245a; --text:#f3f0ff; }
    body[data-theme="melody"] { background: linear-gradient(160deg,#ffe3f1,#fff4fa,#ffd9ec); --main:#eb579a; --second:#ff9ec9; --card:#fff; --soft:#ffdcef; --text:#4a2338; }
    body[data-theme="jett"] { background: linear-gradient(150deg,#d7f4ff,#effbff,#c2ebff); --main:#0f8bc0; --second:#4edbff; --card:#fff; --soft:#cdefff; --text:#163347; }
    body[data-theme="minecraft"] { background: linear-gradient(180deg,#dff5d3,#f1fbe9,#d2e8c4); --main:#3f8a32; --second:#7bc452; --card:#fcfef9; --soft:#d4ecc7; --text:#22351b; }
    .seri-toast { position:fixed;top:78px;left:50%;transform:translateX(-50%);background:var(--main);color:#fff;padding:11px 20px;border-radius:999px;font-weight:900;z-index:999; }
    .seri-chip-btn { border:0;background:var(--soft);color:var(--main);padding:8px 12px;border-radius:18px;font-weight:900;font-size:12px; }
    .seri-pills { display:flex;flex-wrap:wrap;gap:10px;margin:12px 0; }
    .seri-pill { border:2px solid var(--soft);background:var(--card);color:var(--text);padding:9px 15px;border-radius:999px;font-weight:800;font-size:14px; }
    .seri-pill.active,.seri-pill:hover { border-color:var(--main);background:var(--soft);color:var(--main); }
    .seri-canvas { width:100%;max-width:860px;display:block;margin:12px auto;border-radius:18px;background:#0f172a;border:3px solid var(--main);touch-action:none; }
    .seri-dpad { display:grid;grid-template-columns:repeat(3,62px);gap:8px;justify-content:center;margin:12px auto; }
    .seri-dpad button { height:56px;border-radius:14px;border:2px solid var(--main);background:var(--card);color:var(--text);font-weight:900;font-size:18px; }
    .seri-upg-grid { display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;margin:14px 0; }
    .seri-upg-card { background:var(--soft);padding:14px;border-radius:16px; }
  `;
  document.head.appendChild(s);
}

function renderTopControls() {
  const stats = document.querySelector(".top-stats");
  if (!stats) return;
  const add = (id, label, fn) => {
    let b = document.getElementById(id);
    if (!b) { b = document.createElement("button"); b.id = id; b.className = "seri-chip-btn"; stats.appendChild(b); }
    b.textContent = label;
    b.onclick = fn;
  };
  add("seriUploadBtn", "🎵 Medya Yükle", openMediaUploaderModal);
  add("seriModeBtn", controlMode === "pc" ? "💻 PC (WASD)" : "📱 Mobil", () => {
    controlMode = controlMode === "pc" ? "mobile" : "pc";
    saveProgress();
    renderTopControls();
    if (arenaState) openLiveArena(arenaState.unitId, arenaState.enemyId);
  });
  add("seriSoundBtn", soundEnabled ? "🔊 Ses" : "🔇 Sessiz", () => {
    soundEnabled = !soundEnabled;
    if (!soundEnabled) stopFemaleAi();
    saveProgress();
    renderTopControls();
  });
  add("seriArenaTopBtn", "⚔️ Savaş", () => openArenaLobby());
}

function toast(msg) {
  const old = document.querySelector(".seri-toast");
  if (old) old.remove();
  const el = document.createElement("div");
  el.className = "seri-toast";
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2200);
}

function showScreen(id) {
  stopArenaLoop();
  if (aiVideoTimer) { clearInterval(aiVideoTimer); aiVideoTimer = null; }
  stopFemaleAi();
  document.querySelectorAll(".screen").forEach(s => s.classList.add("hidden"));
  const target = document.getElementById(id);
  if (target) target.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==========================================
// KARAKTER & ANA EKRAN
// ==========================================

function getCharacter() { return CHARACTERS[selectedCharacter] || CHARACTERS.jett; }

function chooseCharacter(id) {
  if (!CHARACTERS[id]) return;
  selectedCharacter = id;
  const c = getCharacter();
  document.body.dataset.theme = c.theme;
  const map = {
    welcomeTitle: `${c.name} ile bilim & arena!`,
    welcomeMessage: c.welcome,
    heroCharacter: c.emoji,
    talkEmoji: c.emoji,
    talkName: `${c.name} • Lv.${getCharLevel()}`,
    talkMessage: c.welcome
  };
  Object.entries(map).forEach(([k, v]) => { const el = document.getElementById(k); if (el) el.textContent = v; });
  saveProgress();
  updateStats();
  playCharAudio(id, "any", true);
  showScreen("homeScreen");
  renderUpgradeHub();
}

function renderUpgradeHub() {
  const home = document.getElementById("homeScreen");
  if (!home) return;
  let box = document.getElementById("seriUpgradeHub");
  if (!box) {
    box = document.createElement("section");
    box.id = "seriUpgradeHub";
    home.appendChild(box);
  }
  const cost = lv => 40 + lv * 30;
  box.innerHTML = `
    <article class="lesson-box">
      <h2>⚡ Özellik Geliştirme (XP: ${xp})</h2>
      <div class="seri-upg-grid">
        ${[
          ["hp", "❤️ Can (Max HP)", "+20 HP"],
          ["dmg", "⚔️ Mermi Hasarı", "+6 Hasar"],
          ["speed", "🏃 Hareket Hızı", "+0.6 Hız"],
          ["fire", "🔫 Atış Hızı", "Daha hızlı"]
        ].map(([k, title, desc]) => `
          <div class="seri-upg-card">
            <b>${title} (Lv.${upgrades[k]})</b>
            <p style="font-size:14px;">${desc}</p>
            <button class="seri-pill" onclick="buyUpgrade('${k}')">Geliştir (${cost(upgrades[k])} XP)</button>
          </div>
        `).join("")}
      </div>
      <div class="seri-pills">
        <button class="primary-btn" onclick="openArenaLobby()">⚔️ CANLI SAVAŞ ARENASI</button>
        <button class="seri-pill" onclick="startHardTest(currentUnit)">💀 ZOR TEST (Can Yeniler)</button>
        <button class="seri-pill" onclick="openMediaUploaderModal()">🎵 Ses &amp; Foto Yükle</button>
      </div>
    </article>
  `;
}

function buyUpgrade(key) {
  const need = 40 + upgrades[key] * 30;
  if (xp < need) return toast("Yeterli XP yok! Test çöz.");
  xp -= need;
  upgrades[key]++;
  saveProgress();
  updateStats();
  playSfx(520, 0.14, "sine");
  toast("⚡ Özellik geliştirildi!");
  renderUpgradeHub();
}

function showHome() {
  if (!selectedCharacter || !CHARACTERS[selectedCharacter]) return showScreen("characterScreen");
  updateStats();
  showScreen("homeScreen");
  renderUpgradeHub();
}

function showUnits() {
  if (!selectedCharacter) return showScreen("characterScreen");
  showHome();
  document.querySelector(".units")?.scrollIntoView({ behavior: "smooth" });
}

// ==========================================
// KONU ANLATIMI (KIZ AI OKUMA) & TESTLER
// ==========================================

const TOPIC_META = {
  3: [
    { key: "all", label: "📚 Tüm Ünite" },
    { key: "sindirim", label: "🥗 Sindirim" },
    { key: "dolasim", label: "❤️ Dolaşım" },
    { key: "solunum", label: "🫁 Solunum" },
    { key: "bosaltim", label: "💧 Boşaltım" }
  ],
  4: [
    { key: "all", label: "📚 Tüm Ünite" },
    { key: "kirilma", label: "🌈 Kırılma" },
    { key: "mercek", label: "🔍 Mercekler" },
    { key: "goz", label: "👁️ Göz" },
    { key: "araclar", label: "🔭 Araçlar" }
  ]
};

function getQuestionsByTopic(unitId, topicKey) {
  const u = SERI_DATA.units[unitId];
  if (!u) return [];
  if (!topicKey || topicKey === "all") return u.questions;
  return u.questions.filter(q => q.topic === topicKey);
}

function openUnit(id) {
  const u = SERI_DATA.units[id];
  if (!u) return;
  currentUnit = id;
  showScreen("unitScreen");
  const topicBtns = (TOPIC_META[id] || []).filter(t => t.key !== "all").map(t => {
    const cnt = getQuestionsByTopic(id, t.key).length;
    return `<button class="seri-pill" onclick="startTest(${id},'${t.key}')">${t.label} (${cnt})</button>`;
  }).join("");

  document.getElementById("unitContent").innerHTML = `
    <div class="welcome"><h1>${u.emoji} ${u.title}</h1><p>${u.description || ""}</p></div>
    <article class="lesson-box">
      <h2>📖 Konu Anlatımları</h2>
      ${u.lessons.map((l, i) => `<button class="option" onclick="openLesson(${id},${i})">${l.emoji} ${l.title} 🎙️ →</button>`).join("")}
    </article>
    <article class="lesson-box">
      <h2>🎯 Sadece O Konunun Testi</h2>
      <div class="seri-pills">${topicBtns}</div>
      <button class="primary-btn" onclick="startHardTest(${id})">💀 ZOR TEST (Can Yeniler)</button>
    </article>
    <article class="lesson-box">
      <h2>🎮 Etkinlik &amp; Savaş</h2>
      <div class="seri-pills">
        <button class="primary-btn" style="margin:0" onclick="showActivities(${id})">Etkinlikler</button>
        <button class="seri-pill" onclick="openArenaLobby(${id})">⚔️ Canlı Arena</button>
      </div>
    </article>
  `;
}

function openLesson(unitId, index) {
  const lesson = SERI_DATA.units[unitId]?.lessons?.[index];
  if (!lesson) return;
  showScreen("lessonScreen");
  document.getElementById("lessonContent").innerHTML = `
    <article class="lesson-box">
      <h1>${lesson.emoji} ${lesson.title}</h1>
      <div class="seri-pills">
        <button class="primary-btn" style="margin:0" onclick="readLessonWithFemaleAi(${unitId},${index})">🎙️ Konu Anlatımını Oku (Kız AI)</button>
        <button class="seri-pill" onclick="stopFemaleAi()">⏹ Durdur</button>
      </div>
      <div id="lessonBodyText" class="lesson-text">${lesson.content}</div>
      <button class="primary-btn" onclick="startTest(${unitId},'${lesson.topic || "all"}')">📝 Konu Testi</button>
      <button class="option" onclick="openUnit(${unitId})">← Üniteye Dön</button>
    </article>
  `;
}

function readLessonWithFemaleAi(unitId, index) {
  const lesson = SERI_DATA.units[unitId]?.lessons?.[index];
  if (!lesson) return;
  const plain = `${lesson.title}. ${String(lesson.content || "").replace(/<[^>]*>/g, " ")}`;
  speakFemaleAi(plain);
  toast("🎙️ Kız AI konu anlatımını okuyor...");
}

function showTests() {
  showScreen("testScreen");
  document.getElementById("testContent").innerHTML = `
    <div class="welcome"><h1>📝 TEST ARENASI</h1><p>Konu bazlı test veya can yenileyen Zor Test!</p></div>
    ${[3, 4].map(id => {
      const u = SERI_DATA.units[id];
      const pills = (TOPIC_META[id] || []).filter(t => t.key !== "all").map(t => `<button class="seri-pill" onclick="startTest(${id},'${t.key}')">${t.label}</button>`).join("");
      return `<article class="lesson-box"><h2>${u.emoji} ${id}. Ünite</h2><div class="seri-pills">${pills}</div><button class="primary-btn" onclick="startHardTest(${id})">💀 Zor Test (Can Yeniler)</button></article>`;
    }).join("")}
  `;
}

function startHardTest(id) {
  pendingHealAfterTest = 50;
  startTest(id, "all", null, true);
}

function startTest(id, topicKey = "all", customPool = null, isHard = false) {
  const pool = customPool || getQuestionsByTopic(id, topicKey);
  if (!pool.length) return alert("Bu konuda soru bulunamadı!");
  currentUnit = id;
  currentTopicKey = topicKey;
  questions = [...pool].sort(() => Math.random() - 0.5).slice(0, isHard ? 8 : pool.length).map(q => {
    const tagged = q.options.map((t, i) => ({ t, ok: i === q.answer })).sort(() => Math.random() - 0.5);
    return { ...q, options: tagged.map(x => x.t), answer: tagged.findIndex(x => x.ok) };
  });
  wrongQuestions = []; questionIndex = 0; score = 0; selectedAnswer = null; answered = false; testFinished = false; answerStreak = 0; wrongStreak = 0;
  showScreen("testScreen");
  showQuestion();
}

function showQuestion() {
  if (questionIndex >= questions.length) return finishTest();
  const q = questions[questionIndex];
  selectedAnswer = null; answered = false;
  const pct = Math.round((questionIndex / questions.length) * 100);
  document.getElementById("testContent").innerHTML = `
    <article class="test-box">
      <div class="eyebrow">KONU: ${currentTopicKey.toUpperCase()} • SERİ: ${answerStreak}/4 • YANLIŞ: ${wrongStreak}/3</div>
      <h2>📝 Soru ${questionIndex + 1}/${questions.length}</h2>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      <h2>${q.q}</h2>
      <div id="answerArea"></div>
      <div id="feedbackArea"></div>
      <button id="answerButton" class="primary-btn">CEVABI KONTROL ET</button>
    </article>
  `;
  const area = document.getElementById("answerArea");
  q.options.forEach((opt, i) => {
    const b = document.createElement("button");
    b.className = "option";
    b.textContent = `${String.fromCharCode(65 + i)}) ${opt}`;
    b.onclick = () => { if (answered) return; selectedAnswer = i; area.querySelectorAll("button").forEach(x => x.classList.remove("selected")); b.classList.add("selected"); };
    area.appendChild(b);
  });
  document.getElementById("answerButton").onclick = checkAnswer;
}

function checkAnswer() {
  if (answered) return questionIndex === questions.length - 1 ? finishTest() : (questionIndex++, showQuestion());
  if (selectedAnswer === null) return alert("Şık seç!");
  answered = true;
  const q = questions[questionIndex];
  const ok = selectedAnswer === q.answer;
  if (ok) { score++; xp += 15; charXP += 15; answerStreak++; wrongStreak = 0; triggerStreakFourAudio(selectedCharacter); }
  else { answerStreak = 0; wrongQuestions.push(q); registerWrongAndCheckAngry(); }
  saveProgress(); updateStats();
  document.querySelectorAll("#answerArea button").forEach((b, i) => { b.disabled = true; if (i === q.answer) b.classList.add("correct"); else if (i === selectedAnswer) b.classList.add("incorrect"); });
  document.getElementById("feedbackArea").innerHTML = `<div class="feedback ${ok ? "" : "wrong"}"><b>${ok ? "🎉 DOĞRU!" : "❌ YANLIŞ!"}</b> ${q.info || ""}</div>`;
  document.getElementById("answerButton").textContent = questionIndex === questions.length - 1 ? "TESTİ BİTİR 🏆" : "SONRAKİ SORU →";
}

function finishTest() {
  if (testFinished) return;
  testFinished = true; completedTests++;
  const pct = Math.round((score / questions.length) * 100);
  const heal = pendingHealAfterTest || 35;
  pendingHealAfterTest = 0;
  if (arenaState) arenaState.player.hp = Math.min(arenaState.playerMaxHp, arenaState.player.hp + heal);
  saveProgress(); updateStats();
  const c = getCharacter();
  document.getElementById("testContent").innerHTML = `
    <article class="test-box" style="text-align:center;">
      <h1>🏆 TEST BİTTİ! ${score}/${questions.length} (%${pct})</h1>
      <p>❤️ Arena canın +${heal} yenilendi!</p>
      <div class="seri-pills" style="justify-content:center">
        <button class="primary-btn" onclick="openLiveArena(${currentUnit})">⚔️ ARENAYA DÖN</button>
        <button class="seri-pill" onclick="openUnit(${currentUnit})">Üniteye Dön</button>
      </div>
      <div style="max-width:400px;margin:16px auto;">
        <iframe src="https://www.youtube.com/embed/${c.rewardVideoId}" style="width:100%;aspect-ratio:9/16;border:0;border-radius:16px;" allowfullscreen></iframe>
      </div>
    </article>
  `;
  playCharAudio(selectedCharacter, selectedCharacter === "gojo" ? "domain" : "streak4", true);
}

// ==========================================
// GERÇEK ZAMANLI DUVARLI SAVAŞ ARENASI
// ==========================================

function openArenaLobby(unitId = currentUnit || 3) {
  currentUnit = unitId;
  showScreen("testScreen");
  const pId = selectedCharacter || "jett";
  const enemies = Object.keys(CHARACTERS).filter(k => k !== pId);
  document.getElementById("testContent").innerHTML = `
    <div class="welcome"><h1>⚔️ CANLI SAVAŞ ARENASI</h1><p>Mod: <b>${controlMode === "pc" ? "PC (WASD + Tıkla)" : "Mobil (D-Pad + Tıkla)"}</b> • Max HP: ${getMaxHP()}</p></div>
    <article class="lesson-box">
      <h2>Rakip Seç</h2>
      <div class="seri-pills">
        ${enemies.map(e => `<button class="primary-btn" onclick="openLiveArena(${unitId},'${e}')">${CHARACTERS[e].emoji} ${CHARACTERS[e].name}</button>`).join("")}
      </div>
    </article>
  `;
}

function getCachedAvatarImg(charId) {
  const src = getCharAvatar(charId);
  if (!avatarImgCache[charId] || avatarImgCache[charId].src !== src) {
    const img = new Image();
    img.src = src;
    avatarImgCache[charId] = img;
  }
  return avatarImgCache[charId];
}

function openLiveArena(unitId = 3, enemyId = null) {
  const pId = selectedCharacter || "jett";
  const enemies = Object.keys(CHARACTERS).filter(k => k !== pId);
  const eId = enemyId || (arenaState && arenaState.enemyId) || enemies[0];
  showScreen("testScreen");

  const maxHp = getMaxHP();
  const prevHp = arenaState && arenaState.enemyId === eId ? arenaState.player.hp : maxHp;

  arenaState = {
    unitId, enemyId: eId,
    player: { x: 110, y: 230, r: 24, hp: Math.max(40, prevHp), cooldown: 0 },
    playerMaxHp: maxHp,
    enemy: { x: 730, y: 230, r: 24, hp: 120, cooldown: 0, dir: 1 },
    walls: [
      { x: 260, y: 90, w: 36, h: 130 },
      { x: 560, y: 240, w: 36, h: 130 },
      { x: 410, y: 165, w: 40, h: 120 }
    ],
    bullets: [],
    status: "Savaş başladı! Duvar arkasına saklan, ateş et!"
  };

  document.getElementById("testContent").innerHTML = `
    <article class="test-box">
      <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
        <b>${CHARACTERS[pId].emoji} ${CHARACTERS[pId].name}: <span id="hudP">${arenaState.player.hp}</span>/${maxHp}</b>
        <span id="hudStatus">${arenaState.status}</span>
        <b>${CHARACTERS[eId].emoji} ${CHARACTERS[eId].name}: <span id="hudE">120</span>/120</b>
      </div>
      <canvas id="arenaCanvas" width="840" height="460" class="seri-canvas"></canvas>
      ${controlMode === "mobile" ? `
        <div class="seri-dpad">
          <div></div><button ontouchstart="setPad('w',1)" ontouchend="setPad('w',0)">▲</button><div></div>
          <button ontouchstart="setPad('a',1)" ontouchend="setPad('a',0)">◀</button>
          <button ontouchstart="setPad('s',1)" ontouchend="setPad('s',0)">▼</button>
          <button ontouchstart="setPad('d',1)" ontouchend="setPad('d',0)">▶</button>
        </div>
      ` : `<p style="text-align:center;font-size:14px;">WASD ile yürü • Ekrana tıklayarak mermi at</p>`}
      <div class="seri-pills" style="justify-content:center;">
        <button class="primary-btn" style="margin:0" onclick="startHardTest(${unitId})">💀 Zor Test (Can Yenile)</button>
        <button class="seri-pill" onclick="openArenaLobby(${unitId})">Rakip Değiştir</button>
      </div>
    </article>
  `;

  const canvas = document.getElementById("arenaCanvas");
  const shootAt = (tx, ty) => {
    const p = arenaState.player;
    if (p.cooldown > 0) return;
    const ang = Math.atan2(ty - p.y, tx - p.x);
    const dmg = 18 + upgrades.dmg * 6;
    arenaState.bullets.push({ x: p.x + Math.cos(ang) * 28, y: p.y + Math.sin(ang) * 28, vx: Math.cos(ang) * 8.5, vy: Math.sin(ang) * 8.5, fromPlayer: true, dmg });
    p.cooldown = Math.max(10, 22 - upgrades.fire * 2);
    playSfx(740, 0.06, "square");
  };

  canvas.onpointerdown = e => {
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height;
    shootAt(x, y);
  };

  arenaLoopId = requestAnimationFrame(arenaTick);
}

function setPad(key, down) { pressedKeys[key] = down; }

function rectHit(cx, cy, r, w) {
  const nx = Math.max(w.x, Math.min(cx, w.x + w.w));
  const ny = Math.max(w.y, Math.min(cy, w.y + w.h));
  const dx = cx - nx, dy = cy - ny;
  return dx * dx + dy * dy < r * r;
}

function bulletHitWall(b, walls) {
  return walls.some(w => b.x >= w.x && b.x <= w.x + w.w && b.y >= w.y && b.y <= w.y + w.h);
}

function arenaTick() {
  if (!arenaState) return;
  const canvas = document.getElementById("arenaCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const st = arenaState;
  const p = st.player, e = st.enemy;
  const pId = selectedCharacter || "jett", eId = st.enemyId;

  const spd = 4.2 + upgrades.speed * 0.6;
  let nx = p.x, ny = p.y;
  if (pressedKeys["w"] || pressedKeys["arrowup"]) ny -= spd;
  if (pressedKeys["s"] || pressedKeys["arrowdown"]) ny += spd;
  if (pressedKeys["a"] || pressedKeys["arrowleft"]) nx -= spd;
  if (pressedKeys["d"] || pressedKeys["arrowright"]) nx += spd;
  nx = Math.max(p.r, Math.min(canvas.width - p.r, nx));
  ny = Math.max(p.r, Math.min(canvas.height - p.r, ny));
  if (!st.walls.some(w => rectHit(nx, p.y, p.r, w))) p.x = nx;
  if (!st.walls.some(w => rectHit(p.x, ny, p.r, w))) p.y = ny;

  if (p.cooldown > 0) p.cooldown--;
  if (e.cooldown > 0) e.cooldown--;

  e.y += e.dir * 2.1;
  if (e.y < 60 || e.y > canvas.height - 60) e.dir *= -1;
  if (e.cooldown === 0) {
    const ang = Math.atan2(p.y - e.y, p.x - e.x);
    st.bullets.push({ x: e.x - 26, y: e.y, vx: Math.cos(ang) * 5.2, vy: Math.sin(ang) * 5.2, fromPlayer: false, dmg: 12 });
    e.cooldown = 58;
  }

  st.bullets = st.bullets.filter(b => {
    b.x += b.vx; b.y += b.vy;
    if (b.x < 0 || b.x > canvas.width || b.y < 0 || b.y > canvas.height) return false;
    if (bulletHitWall(b, st.walls)) return false;
    if (b.fromPlayer) {
      if (Math.hypot(b.x - e.x, b.y - e.y) < e.r + 8) { e.hp = Math.max(0, e.hp - b.dmg); playSfx(320, 0.08, "sawtooth"); return false; }
    } else {
      if (Math.hypot(b.x - p.x, b.y - p.y) < p.r + 8) {
        p.hp = Math.max(0, p.hp - b.dmg);
        playSfx(160, 0.12, "sawtooth");
        if (e.hp > p.hp) playCharAudio(eId, "any");
        return false;
      }
    }
    return true;
  });

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#1e293b";
  st.walls.forEach(w => { ctx.fillRect(w.x, w.y, w.w, w.h); ctx.strokeStyle = "#64748b"; ctx.strokeRect(w.x, w.y, w.w, w.h); });

  const drawFighter = (f, charId) => {
    ctx.save();
    ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.clip();
    const img = getCachedAvatarImg(charId);
    if (img.complete && img.naturalWidth > 0) ctx.drawImage(img, f.x - f.r, f.y - f.r, f.r * 2, f.r * 2);
    else { ctx.fillStyle = CHARACTERS[charId].color; ctx.fillRect(f.x - f.r, f.y - f.r, f.r * 2, f.r * 2); }
    ctx.restore();
    ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.strokeStyle = CHARACTERS[charId].color; ctx.lineWidth = 3; ctx.stroke();
  };
  drawFighter(p, pId);
  drawFighter(e, eId);

  st.bullets.forEach(b => {
    ctx.beginPath(); ctx.arc(b.x, b.y, 7, 0, Math.PI * 2);
    ctx.fillStyle = b.fromPlayer ? CHARACTERS[pId].color : CHARACTERS[eId].color;
    ctx.fill();
  });

  const hudP = document.getElementById("hudP"), hudE = document.getElementById("hudE");
  if (hudP) hudP.textContent = p.hp;
  if (hudE) hudE.textContent = e.hp;

  if (e.hp <= 0 || p.hp <= 0) {
    const won = e.hp <= 0;
    if (won) { battleWins++; xp += 35; charXP += 40; saveProgress(); updateStats(); }
    else playCharAudio(eId, "any", true);
    document.getElementById("hudStatus").textContent = won ? "🏆 KAZANDIN!" : "😵 KAYBETTİN! Zor Test ile can yenile.";
    return;
  }
  arenaLoopId = requestAnimationFrame(arenaTick);
}

function stopArenaLoop() {
  if (arenaLoopId) { cancelAnimationFrame(arenaLoopId); arenaLoopId = null; }
}

// ==========================================
// ETKİNLİKLER & BAŞARILAR
// ==========================================

function showActivitiesNavigation() {
  showScreen("activityScreen");
  document.getElementById("activityContent").innerHTML = `
    <div class="welcome"><h1>🎮 ETKİNLİK DÜNYASI</h1></div>
    ${[3, 4].map(id => `<article class="lesson-box"><h2>${SERI_DATA.units[id].emoji} ${id}. Ünite</h2><button class="primary-btn" onclick="showActivities(${id})">Aç</button></article>`).join("")}
  `;
}

function showActivities(id) {
  const u = SERI_DATA.units[id];
  if (!u) return;
  currentUnit = id; wrongStreak = 0;
  showScreen("activityScreen");
  let html = `<div class="welcome"><h1>🎮 ETKİNLİKLER</h1><p>${u.title}</p></div>`;
  u.activities.forEach((act, i) => {
    html += `<article class="activity-box"><h2>${act.title}</h2><h3>${act.prompt}</h3><div id="activity-${i}"></div><div id="activity-feedback-${i}"></div></article>`;
  });
  document.getElementById("activityContent").innerHTML = html;
  u.activities.forEach((act, i) => {
    const area = document.getElementById("activity-" + i);
    const key = `${id}-${i}`;
    act.options.forEach((opt, oi) => {
      const btn = document.createElement("button");
      btn.className = "option"; btn.textContent = opt;
      if (activityDone[key]) btn.disabled = true;
      btn.onclick = () => {
        if (activityDone[key]) return;
        activityDone[key] = true;
        const ok = oi === act.answer;
        if (ok) { xp += 5; charXP += 6; answerStreak++; triggerStreakFourAudio(selectedCharacter); }
        else { answerStreak = 0; registerWrongAndCheckAngry(); }
        saveProgress(); updateStats();
        area.querySelectorAll("button").forEach(b => (b.disabled = true));
        btn.classList.add(ok ? "correct" : "incorrect");
        document.getElementById("activity-feedback-" + i).innerHTML = `<div class="feedback ${ok ? "" : "wrong"}">${ok ? "✅ +5 XP" : "❌"} ${act.info || ""}</div>`;
      };
      area.appendChild(btn);
    });
  });
}

function showAchievements() {
  showScreen("achievementScreen");
  document.getElementById("achievementContent").innerHTML = `
    <div class="welcome"><h1>🏆 BAŞARILARIM</h1></div>
    <article class="lesson-box">
      <h2>⭐ XP: ${xp} • Seviye: ${Math.floor(xp / 100) + 1}</h2>
      <h2>${getCharacter().emoji} Karakter Lv.${getCharLevel()} • ⚔️ Galibiyet: ${battleWins}</h2>
    </article>
  `;
}

// ==========================================
// BAŞLANGIÇ
// ==========================================

window.addEventListener("keydown", e => { pressedKeys[e.key.toLowerCase()] = true; });
window.addEventListener("keyup", e => { pressedKeys[e.key.toLowerCase()] = false; });

document.addEventListener("DOMContentLoaded", async () => {
  await loadAllAudiosFromDb();
  if ("speechSynthesis" in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => pickFemaleTurkishVoice();
  }
  injectStyles();
  renderCharacterSelectorCards();
  renderTopControls();
  updateStats();
  if (selectedCharacter && CHARACTERS[selectedCharacter]) document.body.dataset.theme = CHARACTERS[selectedCharacter].theme;
  showScreen("characterScreen");
});