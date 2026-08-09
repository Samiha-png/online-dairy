"use strict";

/* =========================================================================
   APP_CONFIG — this is the ONE place Samiha needs to edit to personalize
   everything: his name, daily messages, memories, and the "letters".
   ========================================================================= */
const APP_CONFIG = {
  hisName: "friend",
  myName: "Samiha",
  relationship: "cousin + best friend + crime partner",

  dailyMessages: [
    "Good morning. Don't try to win the entire week today. Just make today count. I'm rooting for you. 🤍",
    "You don't have to feel ready. You just have to start. One tiny thing. That's it.",
    "Reminder: you're allowed to have a slow day. Slow still counts.",
    "Whatever today throws at you, you've survived 100% of your bad days so far. Solid record.",
    "Drink some water, sit up straight, and stop being so hard on yourself. Okay, go be great now.",
    "I'm not going to pretend I know exactly how today will go. But I know you'll be okay.",
    "Today doesn't need to be perfect. It just needs to be yours.",
    "Hey. Just checking in. You're doing better than you think you are.",
    "Small steps still move you forward. Even the tiny annoying ones.",
    "No lecture today. Just — I'm proud of you. Go do your thing."
  ],

  moods: [
    { id: "low", emoji: "😔", title: "Feeling Low", sub: "For the heavier days.",
      message: "Hey. I don't have a magic fix for this one. But I'm glad you opened this instead of just sitting in it alone. You don't have to perform okay right now. Just breathe, and let today be smaller than usual. That's allowed.",
      actionLabel: "Take 3 breaths", actionType: "calm" },
    { id: "frustrated", emoji: "😤", title: "Frustrated", sub: "For when everything is getting annoying.",
      message: "Okay, let it out. Whatever it is, it's allowed to be annoying. You don't have to solve it this second. Step away for a minute, then come back to it if you want.",
      actionLabel: "Start a 5-minute reset", actionType: "calm" },
    { id: "overwhelmed", emoji: "😵", title: "Overwhelmed", sub: "For when everything feels like too much.",
      message: "Too much is too much. You don't need to hold all of it at once. Pick literally one thing. Ignore the rest for now — it'll wait.",
      actionLabel: "Write one thing down", actionType: "focus" },
    { id: "tired", emoji: "😴", title: "Tired", sub: "For when you need rest.",
      message: "Tired is information, not weakness. If you can rest, rest. If you can't yet, just go slower for a bit. I'll still be proud of you either way.",
      actionLabel: "Take a little break", actionType: "calm" },
    { id: "angry", emoji: "😠", title: "Angry", sub: "For when you need to cool down.",
      message: "Valid. Whatever it is, your anger makes sense to me. Let's just cool down for a second before you do anything about it.",
      actionLabel: "Start a 5-minute reset", actionType: "calm" },
    { id: "done", emoji: "🫠", title: "Mentally Done", sub: "For when your brain has officially clocked out.",
      message: "Brain says no more. That's fine. You're not required to be sharp 24/7. Close a few tabs, mental and literal, and let yourself be done for a bit.",
      actionLabel: "Take a little break", actionType: "calm" },
    { id: "motivation", emoji: "💪", title: "Need Motivation", sub: "For when you need a push.",
      message: "Alright. Get up, stretch, and pick ONE thing off your list — doesn't have to be the biggest one. Momentum starts stupid small. Go.",
      actionLabel: "Start my focus timer", actionType: "focus" },
    { id: "happy", emoji: "🥳", title: "Happy", sub: "For the good days.",
      message: "Look at you having a good day. I love that for you. Ride this one out — do something that makes it even better.",
      actionLabel: "Open a memory", actionType: "memory" },
    { id: "missing", emoji: "❤️", title: "Missing Your Crime Partner", sub: "For when you know exactly who you're missing.",
      message: "Yeah, I know. Same. We're still on the same team even from a distance. Go look at proof we've never been responsible people.",
      actionLabel: "Open a memory", actionType: "memory", tag: "love" },
    { id: "reallymissing", emoji: "🥹", title: "Really Missing You", sub: "Not just missing — THAT missing.",
      message: "Okay, this is one of those days, huh. I love you a stupid amount, you know that. Distance doesn't change anything about us. Go look through our memories for a bit — I promise it'll help, even a little.",
      actionLabel: "Open our memories", actionType: "memory", tag: "love" },
    { id: "hug", emoji: "🫂", title: "Need A Hug", sub: "For when you need to feel less alone right now.",
      message: "Consider this your hug from far away. 🤍 You don't have to carry today by yourself — I'm still right here, even from a distance. Breathe with me for a second.",
      actionLabel: "Take 3 breaths", actionType: "calm", tag: "love" }
  ],

  openWhenLetters: [
    { id: "motivation", title: "Open when you need motivation",
      message: "You don't need to feel 100% ready. You just need to start. I've watched you do hard things before — this is no different. Get up, do the one thing, and let momentum handle the rest." },
    { id: "gym", title: "Open before gym",
      message: "You don't have to crush it today. You just have to show up. Showing up is 90% of it. The rest is just moving your body a little. Go be proud of yourself in twenty minutes." },
    { id: "work", title: "Open before work",
      message: "One task at a time. You don't need to finish everything today, just move something forward. I believe in your slightly chaotic productivity style. Go." },
    { id: "sleep", title: "Open before sleeping",
      message: "Whatever happened today, it's done now. Let it go for the night. Tomorrow gets a clean start. Sleep well — you earned it just by getting through today." },
    { id: "bored", title: "Open when you're bored",
      message: "Okay bored human. Go text someone annoying, reorganize something pointless, or just come find me later so I can distract you properly." },
    { id: "badday", title: "Open when today isn't going well",
      message: "Bad days don't cancel out the good ones. This one's just having a moment. You don't need to fix everything right now — just get through today. I've got you." },
    { id: "missme", title: "Open when you miss me", tag: "love",
      message: "I miss you too, obviously. Nothing has changed — still the same team, still the same nonsense energy waiting for you whenever we're back together. Distance is just logistics, it doesn't touch how much I love you." },
    { id: "extrasoft", title: "Open when you're feeling extra soft", tag: "love",
      message: "Okay, soft moment, no judgment. I love you more than I say out loud, and I'm proud of you more often than you probably know. You're one of my favorite people on this entire earth. That's it, that's the letter." },
    { id: "memory", title: "Open when you want a memory",
      message: "Remember we are, somehow, never once been the responsible ones in any situation. And yet — still functioning. Miracle, honestly." },
    { id: "surprise", title: "Open when you need a surprise",
      message: "Surprise: you're doing better than you give yourself credit for. That's it. That's the whole surprise. Now go drink some water." }
  ],

  surpriseMessages: [
    "Drink some water and stop pretending you're a machine. 😂",
    "Today's reminder: you are doing better than you think.",
    "Random memory unlocked 📸 — go check the memories tab.",
    "Your crime partner has officially approved today's effort.",
    "Tiny challenge: do one thing you've been avoiding for 5 minutes. Just 5.",
    "You're allowed to be proud of small things. This is your permission slip.",
    "Compliment incoming: you have great taste in cousins.",
    "Go stretch. You've been sitting weird, I can feel it.",
    "Inside joke reminder: you know exactly which one.",
    "Tiny reminder that I'm rooting for you even on the boring days."
  ],

  memories: [
    { title: "That one day…", image: "assets/images/memory1.jpg", date: "Add a date",
      text: "Add a short description of this memory here.",
      caption: "Evidence that we should never be trusted with free time. 😂" }
  ]
};

/* =========================================================================
   STORAGE MANAGER — wraps localStorage with graceful fallback
   ========================================================================= */
const StorageManager = (() => {
  const PREFIX = "pwyn_";
  let memoryFallback = {};
  let available = true;

  try {
    const t = "__pwyn_test__";
    localStorage.setItem(t, "1");
    localStorage.removeItem(t);
  } catch (e) {
    available = false;
    console.warn("localStorage unavailable, using in-memory fallback for this session.");
  }

  function save(key, value) {
    const k = PREFIX + key;
    try {
      const json = JSON.stringify(value);
      if (available) localStorage.setItem(k, json);
      else memoryFallback[k] = json;
    } catch (e) {
      console.error("StorageManager.save failed:", e);
    }
  }

  function load(key, fallback = null) {
    const k = PREFIX + key;
    try {
      const raw = available ? localStorage.getItem(k) : memoryFallback[k];
      if (raw === null || raw === undefined) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      console.error("StorageManager.load failed:", e);
      return fallback;
    }
  }

  function remove(key) {
    const k = PREFIX + key;
    try {
      if (available) localStorage.removeItem(k);
      else delete memoryFallback[k];
    } catch (e) { console.error("StorageManager.remove failed:", e); }
  }

  function clear() {
    try {
      if (available) {
        Object.keys(localStorage)
          .filter((k) => k.startsWith(PREFIX))
          .forEach((k) => localStorage.removeItem(k));
      } else {
        memoryFallback = {};
      }
    } catch (e) { console.error("StorageManager.clear failed:", e); }
  }

  function exportData() {
    const all = {};
    try {
      if (available) {
        Object.keys(localStorage)
          .filter((k) => k.startsWith(PREFIX))
          .forEach((k) => { all[k.slice(PREFIX.length)] = JSON.parse(localStorage.getItem(k)); });
      } else {
        Object.keys(memoryFallback).forEach((k) => { all[k.slice(PREFIX.length)] = JSON.parse(memoryFallback[k]); });
      }
    } catch (e) { console.error("exportData failed:", e); }
    return all;
  }

  function importData(obj) {
    if (!obj || typeof obj !== "object") return false;
    try {
      Object.keys(obj).forEach((key) => save(key, obj[key]));
      return true;
    } catch (e) {
      console.error("importData failed:", e);
      return false;
    }
  }

  return { save, load, remove, clear, exportData, importData, isAvailable: () => available };
})();

/* =========================================================================
   STATE
   ========================================================================= */
const DEFAULT_PROFILE = {
  hisName: APP_CONFIG.hisName,
  theme: "night",
  autoTheme: true,
  sound: true,
  animations: true,
  reducedMotion: false
};
const DEFAULT_NOTIF_PREFS = {
  enabled: false,
  times: { morning: "08:00", work: "10:00", gym: "17:30", night: "22:00" }
};

let profile = Object.assign({}, DEFAULT_PROFILE, StorageManager.load("profile", {}));
let tasks = StorageManager.load("tasks", null);
let completionLog = StorageManager.load("completionLog", []); // {taskId,title,category,date}
let moodHistory = StorageManager.load("moodHistory", {});      // {"YYYY-MM-DD": emoji}
let tinyWorld = StorageManager.load("tinyWorld", { totalWins: 0 });
let nightCheckins = StorageManager.load("nightCheckins", {});  // {"YYYY-MM-DD": {...}}
let notifPrefs = Object.assign({}, DEFAULT_NOTIF_PREFS, StorageManager.load("notifPrefs", {}));
let todayFocus = StorageManager.load("todayFocus", {});        // {date, text}
let userMemories = StorageManager.load("userMemories", []);    // memories added live in the app

if (!tasks) {
  tasks = [
    mkTask("Show up", "gym"), mkTask("Workout", "gym"), mkTask("Stretch", "gym"), mkTask("Cool down", "gym"),
    mkTask("Main task", "work"), mkTask("Secondary task", "work"), mkTask("Important message", "work"),
    mkTask("Learning", "personal"), mkTask("Reading", "personal"), mkTask("Hobby", "personal"), mkTask("Personal task", "personal")
  ];
  StorageManager.save("tasks", tasks);
}

function mkTask(title, category, opts = {}) {
  return {
    id: "t_" + Math.random().toString(36).slice(2, 10),
    title, category,
    completed: false,
    priority: opts.priority || "normal",
    reminderTime: opts.reminderTime || null,
    repeat: opts.repeat !== undefined ? opts.repeat : true,
    createdAt: Date.now()
  };
}

function todayKey(d = new Date()) {
  return d.toISOString().slice(0, 10);
}

/* Handle day rollover: reset recurring tasks' completed flag on a new day */
(function handleDayRollover() {
  const last = StorageManager.load("lastOpenDate", null);
  const tk = todayKey();
  if (last !== tk) {
    tasks.forEach((t) => { if (t.repeat) t.completed = false; });
    StorageManager.save("tasks", tasks);
    StorageManager.save("lastOpenDate", tk);
  }
})();

/* =========================================================================
   HELPERS
   ========================================================================= */
function $(sel, root = document) { return root.querySelector(sel); }
function $all(sel, root = document) { return Array.from(root.querySelectorAll(sel)); }

function showToast(msg, ms = 2600) {
  const t = $("#toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => { t.hidden = true; }, ms);
}

function confirmDialog(message) {
  return new Promise((resolve) => {
    const overlay = $("#confirm-overlay");
    $("#confirm-message").textContent = message;
    overlay.hidden = false;
    const ok = $("#confirm-ok-btn");
    const cancel = $("#confirm-cancel-btn");
    function cleanup(result) {
      overlay.hidden = true;
      resolve(result);
    }
    ok.addEventListener("click", () => cleanup(true), { once: true });
    cancel.addEventListener("click", () => cleanup(false), { once: true });
    overlay.addEventListener("click", (e) => { if (e.target === overlay) cleanup(false); }, { once: true });
  });
}

/* Tiny sound synth — no audio files needed, nothing autoplays */
let audioCtx = null;
function playSound(type) {
  if (!profile.sound) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.connect(g); g.connect(audioCtx.destination);
    const freqs = { click: 440, open: 520, success: 660, notify: 580 };
    o.frequency.value = freqs[type] || 440;
    o.type = "sine";
    g.gain.setValueAtTime(0.001, audioCtx.currentTime);
    g.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.32);
    o.start();
    o.stop(audioCtx.currentTime + 0.34);
  } catch (e) { /* audio not available, fail silently */ }
}

function applyTheme() {
  let theme = profile.theme;
  if (profile.autoTheme) {
    const hour = new Date().getHours();
    if (hour >= 19 || hour < 6) theme = "night";
  }
  document.body.setAttribute("data-theme", theme);
}

function applyMotionPrefs() {
  document.body.classList.toggle("reduced-motion", !!profile.reducedMotion || !profile.animations);
}

/* =========================================================================
   NAVIGATION
   ========================================================================= */
const NAV_ITEMS = [
  { id: "home", label: "Home", emoji: "🏠" },
  { id: "today", label: "Today", emoji: "🌱" },
  { id: "cards", label: "Cards", emoji: "💌" },
  { id: "memories", label: "Memories", emoji: "📸" },
  { id: "us", label: "Us", emoji: "🤍" }
];

function buildNav() {
  const bottom = $("#bottomnav");
  const top = $("#topnav-links");
  bottom.innerHTML = "";
  top.innerHTML = "";
  NAV_ITEMS.forEach((item) => {
    const b = document.createElement("button");
    b.innerHTML = `<span class="nav-emoji">${item.emoji}</span><span>${item.label}</span>`;
    b.dataset.view = item.id;
    b.setAttribute("aria-label", item.label);
    b.addEventListener("click", () => switchView(item.id));
    bottom.appendChild(b);

    const tbtn = document.createElement("button");
    tbtn.textContent = `${item.emoji} ${item.label}`;
    tbtn.dataset.view = item.id;
    tbtn.addEventListener("click", () => switchView(item.id));
    top.appendChild(tbtn);
  });
}

function switchView(id) {
  $all(".view").forEach((v) => v.classList.toggle("active", v.dataset.view === id));
  $all(".bottomnav button").forEach((b) => b.classList.toggle("active", b.dataset.view === id));
  $all(".topnav-links button").forEach((b) => b.classList.toggle("active", b.dataset.view === id));
  window.scrollTo({ top: 0, behavior: profile.animations ? "smooth" : "auto" });
  if (id === "today") renderToday();
  if (id === "us") { renderWeekStats(); renderMoodHistory(); }
}

/* =========================================================================
   HOME
   ========================================================================= */
function renderHome() {
  const hour = new Date().getHours();
  let timeWord = "Good evening";
  if (hour < 12) timeWord = "Good morning";
  else if (hour < 18) timeWord = "Good afternoon";
  $("#home-greeting-time").textContent = timeWord;
  $("#home-greeting").textContent = `Hey, ${profile.hisName}. 🤍`;

  const drawer = $("#mood-drawer");
  drawer.innerHTML = "";
  APP_CONFIG.moods.forEach((m) => {
    const card = document.createElement("button");
    card.className = "mood-card" + (m.tag === "love" ? " mood-card--love" : "");
    card.setAttribute("role", "listitem");
    card.innerHTML = `<span class="mc-emoji">${m.emoji}</span><span class="mc-title">${m.title}</span><span class="mc-sub">${m.sub}</span>`;
    card.addEventListener("click", () => openMoodModal(m));
    drawer.appendChild(card);
  });
}

/* Track recent mood picks to gently notice a string of low moods */
const LOW_MOODS = ["low", "overwhelmed", "done"];
function recordMoodPick(moodId) {
  moodHistory[todayKey()] = APP_CONFIG.moods.find((m) => m.id === moodId).emoji;
  StorageManager.save("moodHistory", moodHistory);
  const recent = StorageManager.load("recentMoodPicks", []);
  recent.push(moodId);
  while (recent.length > 3) recent.shift();
  StorageManager.save("recentMoodPicks", recent);
  return recent.length === 3 && recent.every((id) => LOW_MOODS.includes(id));
}

function openMoodModal(mood) {
  const showGentleNote = recordMoodPick(mood.id);
  $("#mood-modal-emoji").textContent = mood.emoji;
  $("#mood-modal-title").textContent = mood.title;
  $("#mood-modal-message").textContent = mood.message;

  const actionWrap = $("#mood-modal-action-wrap");
  const actionBtn = $("#mood-modal-action-btn");
  if (mood.actionLabel) {
    actionWrap.hidden = false;
    actionBtn.textContent = mood.actionLabel;
    actionBtn.onclick = () => {
      closeMoodModal();
      if (mood.actionType === "calm") openCalmMode();
      else if (mood.actionType === "focus") { switchView("today"); showToast("Pick just one thing. That's it."); }
      else if (mood.actionType === "memory") switchView("memories");
    };
  } else {
    actionWrap.hidden = true;
  }

  const note = $("#mood-modal-note");
  if (showGentleNote) {
    note.hidden = false;
    note.textContent = "You've had a few heavy days in a row. That's okay — and if it helps, it might be worth talking to someone you trust too. 🤍";
  } else {
    note.hidden = true;
  }

  $("#mood-overlay").hidden = false;
  playSound("open");
}
function closeMoodModal() { $("#mood-overlay").hidden = true; }

/* =========================================================================
   LETTERS ("Things I left for you")
   ========================================================================= */
function renderEnvelopes() {
  const grid = $("#envelope-grid");
  grid.innerHTML = "";
  APP_CONFIG.openWhenLetters.forEach((letter) => {
    const el = document.createElement("button");
    el.className = "envelope" + (letter.tag === "love" ? " envelope--love" : "");
    el.innerHTML = `<span class="env-emoji">${letter.tag === "love" ? "🤍" : "💌"}</span><span class="env-title">${letter.title}</span>`;
    el.addEventListener("click", () => openLetter(letter));
    grid.appendChild(el);
  });
}
function openLetter(letter) {
  $("#letter-modal-title").textContent = letter.title;
  $("#letter-modal-body").textContent = letter.message;
  $("#letter-overlay").hidden = false;
  playSound("open");
}
function closeLetter() { $("#letter-overlay").hidden = true; }

/* =========================================================================
   SURPRISE BUTTON
   ========================================================================= */
function triggerSurprise() {
  const pool = APP_CONFIG.surpriseMessages;
  const msg = pool[Math.floor(Math.random() * pool.length)];
  openLetter({ title: "🎁 A little something", message: msg });
}

/* =========================================================================
   MEMORIES
   ========================================================================= */
function renderMemories() {
  const grid = $("#memory-grid");
  grid.innerHTML = "";
  const configMemories = APP_CONFIG.memories.map((m) => Object.assign({ fromConfig: true }, m));
  const all = [...userMemories.slice().reverse(), ...configMemories];

  if (!all.length) {
    grid.innerHTML = `<div class="empty-state"><span class="ee">📸</span>No memories here yet.<br>Add your first little memory. 🤍</div>`;
    return;
  }

  all.forEach((mem) => {
    const card = document.createElement("div");
    card.className = "memory-card";
    const imgId = "img_" + Math.random().toString(36).slice(2, 8);

    let imgHtml;
    if (mem.image) {
      imgHtml = `<img class="memory-img" id="${imgId}" src="${mem.image}" alt="${escapeHtml(mem.title || "")}">`;
    } else {
      imgHtml = `<div class="memory-img-fallback">📷 photo coming soon</div>`;
    }

    card.innerHTML = `
      ${imgHtml}
      <div class="memory-body">
        ${!mem.fromConfig ? `<button class="memory-del" aria-label="Delete memory">🗑️</button>` : ""}
        ${!mem.fromConfig ? `<span class="memory-badge">Added by you</span><br>` : ""}
        <p class="memory-title">${escapeHtml(mem.title || "Untitled")}</p>
        <p class="memory-date">${escapeHtml(mem.date || "")}</p>
        <p class="memory-text">${escapeHtml(mem.text || "")}</p>
        ${mem.caption ? `<p class="memory-caption">${escapeHtml(mem.caption)}</p>` : ""}
      </div>`;
    grid.appendChild(card);

    if (mem.image) {
      const imgEl = document.getElementById(imgId);
      imgEl.addEventListener("error", () => {
        const fallback = document.createElement("div");
        fallback.className = "memory-img-fallback";
        fallback.textContent = "📷 photo coming soon";
        imgEl.replaceWith(fallback);
      });
    }

    if (!mem.fromConfig) {
      card.querySelector(".memory-del").addEventListener("click", async () => {
        const ok = await confirmDialog("Delete this memory?");
        if (!ok) return;
        userMemories = userMemories.filter((m) => m.id !== mem.id);
        StorageManager.save("userMemories", userMemories);
        renderMemories();
        showToast("Memory deleted.");
      });
    }
  });
}

/* --- Add-memory form --- */
let pendingMemoryImage = null;

function openMemoryForm() {
  $("#memory-title-input").value = "";
  $("#memory-date-input").value = todayKey();
  $("#memory-text-input").value = "";
  $("#memory-caption-input").value = "";
  $("#memory-photo-input").value = "";
  pendingMemoryImage = null;
  $("#memory-photo-preview").hidden = true;
  $("#memory-photo-placeholder").hidden = false;
  $("#memory-form-overlay").hidden = false;
}
function closeMemoryForm() { $("#memory-form-overlay").hidden = true; }

/* Downscale + compress the chosen photo client-side so it stays small in localStorage */
function compressImage(file, maxDim = 1000, quality = 0.75) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) { reject(new Error("Not an image")); return; }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) { height = Math.round((height * maxDim) / width); width = maxDim; }
          else { width = Math.round((width * maxDim) / height); height = maxDim; }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width; canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        try {
          resolve(canvas.toDataURL("image/jpeg", quality));
        } catch (e) { reject(e); }
      };
      img.onerror = () => reject(new Error("Couldn't read that image"));
      img.src = reader.result;
    };
    reader.onerror = () => reject(new Error("Couldn't read that file"));
    reader.readAsDataURL(file);
  });
}

async function handleMemoryPhotoChosen(file) {
  if (!file) return;
  try {
    showToast("Adding photo...");
    const dataUrl = await compressImage(file);
    pendingMemoryImage = dataUrl;
    const preview = $("#memory-photo-preview");
    preview.src = dataUrl;
    preview.hidden = false;
    $("#memory-photo-placeholder").hidden = true;
  } catch (e) {
    showToast("Couldn't use that photo — try a different one.");
  }
}

function saveMemoryFromForm() {
  const title = $("#memory-title-input").value.trim();
  const text = $("#memory-text-input").value.trim();
  if (!title && !text && !pendingMemoryImage) {
    showToast("Add at least a title or a photo first.");
    return;
  }
  const mem = {
    id: "m_" + Math.random().toString(36).slice(2, 10),
    title: title || "Untitled memory",
    date: $("#memory-date-input").value || todayKey(),
    text,
    caption: $("#memory-caption-input").value.trim(),
    image: pendingMemoryImage
  };
  try {
    userMemories.push(mem);
    StorageManager.save("userMemories", userMemories);
  } catch (e) {
    userMemories.pop();
    showToast("Storage is full — try a smaller photo or delete an old memory.");
    return;
  }
  closeMemoryForm();
  renderMemories();
  showToast("Memory saved 🤍");
}

/* =========================================================================
   TODAY / TASKS
   ========================================================================= */
const CATEGORY_META = {
  gym: { label: "🏋️ Gym", icon: "🏋️" },
  work: { label: "💼 Work", icon: "💼" },
  personal: { label: "🌱 Personal", icon: "🌱" }
};

function renderToday() {
  const d = new Date();
  $("#today-date").textContent = d.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });

  const focus = todayFocus.date === todayKey() ? todayFocus.text : "";
  $("#today-focus-input").value = focus || "";

  renderTaskGroups();
  renderTinyWorld();
  renderReminderCardText();
}

function renderTaskGroups() {
  const wrap = $("#task-groups");
  wrap.innerHTML = "";
  Object.keys(CATEGORY_META).forEach((cat) => {
    const group = document.createElement("div");
    group.className = "task-group";
    const meta = CATEGORY_META[cat];
    const list = tasks.filter((t) => t.category === cat);
    group.innerHTML = `<p class="task-group-title">${meta.label}</p><div class="task-list" data-cat="${cat}"></div>
      <div class="add-task-row"><input type="text" placeholder="Add a ${cat} task..." data-add-cat="${cat}"><button data-add-btn="${cat}">Add</button></div>`;
    wrap.appendChild(group);
    const listEl = group.querySelector(".task-list");
    list.forEach((t) => listEl.appendChild(renderTaskItem(t)));

    const input = group.querySelector(`[data-add-cat="${cat}"]`);
    const btn = group.querySelector(`[data-add-btn="${cat}"]`);
    const addFn = () => {
      const val = input.value.trim();
      if (!val) return;
      const t = mkTask(val, cat);
      tasks.push(t);
      StorageManager.save("tasks", tasks);
      input.value = "";
      renderTaskGroups();
    };
    btn.addEventListener("click", addFn);
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") addFn(); });
  });
}

function renderTaskItem(t) {
  const row = document.createElement("div");
  row.className = "task-item" + (t.completed ? " done" : "");
  row.innerHTML = `
    <button class="task-check" aria-label="Toggle complete">✓</button>
    <input class="task-title" value="${escapeHtml(t.title)}" aria-label="Task title">
    <button class="task-del" aria-label="Delete task">🗑️</button>`;
  row.querySelector(".task-check").addEventListener("click", () => toggleTask(t.id));
  row.querySelector(".task-title").addEventListener("change", (e) => {
    t.title = e.target.value.trim() || t.title;
    StorageManager.save("tasks", tasks);
  });
  row.querySelector(".task-del").addEventListener("click", async () => {
    const ok = await confirmDialog("Delete this task?");
    if (!ok) return;
    tasks = tasks.filter((x) => x.id !== t.id);
    StorageManager.save("tasks", tasks);
    renderTaskGroups();
  });
  return row;
}

function escapeHtml(s) {
  const d = document.createElement("div");
  d.textContent = s;
  return d.innerHTML;
}

function toggleTask(id) {
  const t = tasks.find((x) => x.id === id);
  if (!t) return;
  t.completed = !t.completed;
  StorageManager.save("tasks", tasks);

  const tk = todayKey();
  if (t.completed) {
    completionLog.push({ taskId: t.id, title: t.title, category: t.category, date: tk });
    tinyWorld.totalWins = (tinyWorld.totalWins || 0) + 1;
    StorageManager.save("tinyWorld", tinyWorld);
    playSound("success");
    reactToCompletion(t.category);
  } else {
    const idx = [...completionLog].reverse().findIndex((c) => c.taskId === id && c.date === tk);
    if (idx !== -1) completionLog.splice(completionLog.length - 1 - idx, 1);
    tinyWorld.totalWins = Math.max(0, (tinyWorld.totalWins || 0) - 1);
    StorageManager.save("tinyWorld", tinyWorld);
  }
  StorageManager.save("completionLog", completionLog);
  renderTaskGroups();
  renderTinyWorld();
}

function reactToCompletion(category) {
  const todayCount = completionLog.filter((c) => c.date === todayKey()).length;
  let msg;
  if (category === "gym") msg = "Gym done? Respect. 🫡";
  else if (category === "work") msg = "One less thing on your mind.";
  else if (todayCount >= 4) msg = "Okayyy, productive human. I see you. 👀";
  else msg = "Look at you. One thing DONE. 🤍";
  showToast(msg);
}

/* Today's focus */
function saveTodayFocus(text) {
  todayFocus = { date: todayKey(), text };
  StorageManager.save("todayFocus", todayFocus);
}

/* Tiny wins world */
const WORLD_STAGES = [
  { min: 0, name: "Seed", emoji: "🌱" },
  { min: 5, name: "Plant", emoji: "🌿" },
  { min: 15, name: "Tree", emoji: "🌳" },
  { min: 30, name: "Little House", emoji: "🏡" },
  { min: 50, name: "Tiny Neighborhood", emoji: "🌆" },
  { min: 80, name: "Glowing World", emoji: "🌌" }
];
function getWorldStage(total) {
  let stage = WORLD_STAGES[0];
  for (const s of WORLD_STAGES) if (total >= s.min) stage = s;
  return stage;
}
function renderTinyWorld() {
  const total = tinyWorld.totalWins || 0;
  const stage = getWorldStage(total);
  $("#tw-stage-name").textContent = stage.name;
  $("#tw-visual").textContent = stage.emoji.repeat(Math.min(5, 1 + Math.floor(total / 20)));
  const next = WORLD_STAGES[WORLD_STAGES.indexOf(stage) + 1];
  $("#tw-hint").textContent = next
    ? `${next.min - total} more tiny wins to reach ${next.name} ${next.emoji}.`
    : "You've grown a whole little glowing world. 🌌";
}

function renderReminderCardText() {
  $("#reminders-copy").textContent = notifPrefs.enabled
    ? "Reminders are on. I'll nudge you gently at your set times while the app is open."
    : "Want me to remind you about your day?";
}

/* =========================================================================
   WEEKLY PROGRESS + MOOD HISTORY (Us tab)
   ========================================================================= */
function last7Days() {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d);
  }
  return days;
}

function renderWeekStats() {
  const days = last7Days().map((d) => todayKey(d));
  const weekLog = completionLog.filter((c) => days.includes(c.date));
  const gymDays = new Set(weekLog.filter((c) => c.category === "gym").map((c) => c.date)).size;
  const workDone = weekLog.filter((c) => c.category === "work").length;
  const personalDone = weekLog.filter((c) => c.category === "personal").length;
  const moodCheckins = days.filter((d) => moodHistory[d]).length;

  const stats = [
    { num: weekLog.length, label: "Tasks completed" },
    { num: gymDays, label: "Gym days" },
    { num: workDone, label: "Work tasks" },
    { num: personalDone, label: "Personal tasks" },
    { num: moodCheckins, label: "Mood check-ins" },
    { num: weekLog.length, label: "Tiny wins" }
  ];
  const wrap = $("#week-stats");
  wrap.innerHTML = stats.map((s) => `<div class="week-stat"><div class="ws-num">${s.num}</div><div class="ws-label">${s.label}</div></div>`).join("");

  const daysShownUp = new Set(weekLog.map((c) => c.date)).size;
  showToast; // no-op reference guard
  const encourageEl = document.createElement("p");
  encourageEl.className = "tiny-note";
  encourageEl.style.marginTop = "10px";
  encourageEl.textContent = daysShownUp > 0
    ? `You showed up ${daysShownUp} day${daysShownUp === 1 ? "" : "s"} this week. That's something worth being proud of.`
    : "This week is just getting started. Every small thing counts.";
  const card = wrap.closest(".week-card");
  const old = card.querySelector(".tiny-note");
  if (old) old.remove();
  card.appendChild(encourageEl);
}

function renderMoodHistory() {
  const days = last7Days();
  const wrap = $("#mood-history");
  wrap.innerHTML = "";
  const any = days.some((d) => moodHistory[todayKey(d)]);
  if (!any) {
    wrap.innerHTML = `<div class="empty-state"><span class="ee">🤍</span>Your first check-in will appear here.</div>`;
    return;
  }
  days.forEach((d) => {
    const key = todayKey(d);
    const emoji = moodHistory[key];
    const row = document.createElement("div");
    row.className = "mh-row";
    const label = d.toLocaleDateString(undefined, { weekday: "short" });
    if (emoji) {
      row.innerHTML = `<button data-date="${key}"><span>${label}</span><span>${emoji}</span></button>`;
      row.querySelector("button").addEventListener("click", () => {
        showToast(`${d.toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" })}: felt ${emoji}`);
      });
    } else {
      row.innerHTML = `<span>${label}</span><span style="color:var(--text-muted)">—</span>`;
    }
    wrap.appendChild(row);
  });
}

/* =========================================================================
   CALM MODE
   ========================================================================= */
let calmInterval = null;
let calmSecondsLeft = 0;
let breathCycleTimer = null;

function openCalmMode() {
  $("#calm-overlay").hidden = false;
  $("#calm-timer").hidden = true;
  $("#calm-end-message").hidden = true;
  $("#calm-stop-btn").hidden = false;
  $all("#calm-durations .chip").forEach((c) => c.classList.remove("active"));
  startBreathCycle();
}

function startBreathCycle() {
  const words = ["Breathe in", "Hold", "Breathe out"];
  let i = 0;
  const wordEl = $("#breathing-word");
  wordEl.textContent = words[0];
  clearInterval(breathCycleTimer);
  breathCycleTimer = setInterval(() => {
    i = (i + 1) % words.length;
    wordEl.textContent = words[i];
  }, profile.animations ? 2666 : 4000);
}

function startCalmTimer(seconds) {
  clearInterval(calmInterval);
  calmSecondsLeft = seconds;
  const timerEl = $("#calm-timer");
  timerEl.hidden = false;
  updateCalmTimerText();
  calmInterval = setInterval(() => {
    calmSecondsLeft--;
    updateCalmTimerText();
    if (calmSecondsLeft <= 0) {
      clearInterval(calmInterval);
      finishCalm();
    }
  }, 1000);
}
function updateCalmTimerText() {
  const m = Math.floor(calmSecondsLeft / 60);
  const s = calmSecondsLeft % 60;
  $("#calm-timer").textContent = `${m}:${s.toString().padStart(2, "0")} remaining`;
}
function finishCalm() {
  clearInterval(breathCycleTimer);
  $("#calm-end-message").hidden = false;
  $("#calm-timer").hidden = true;
  $("#calm-stop-btn").textContent = "Close";
  playSound("success");
}
function stopCalmMode() {
  clearInterval(calmInterval);
  clearInterval(breathCycleTimer);
  $("#calm-overlay").hidden = true;
  $("#calm-stop-btn").textContent = "Stop";
}

/* =========================================================================
   NIGHT CHECK-IN
   ========================================================================= */
let selectedNightMood = null;
function openNightCheckin() {
  selectedNightMood = null;
  $all("#night-mood-scale button").forEach((b) => b.classList.remove("active"));
  $("#night-tomorrow-input").value = "";
  $("#night-end-message").hidden = true;

  const tk = todayKey();
  const todays = completionLog.filter((c) => c.date === tk);
  const listEl = $("#night-completed-list");
  listEl.innerHTML = todays.length
    ? todays.map((c) => `<div class="nc-item">${CATEGORY_META[c.category]?.icon || "•"} ${escapeHtml(c.title)}</div>`).join("")
    : `<div class="nc-item">Nothing marked yet — and that's okay.</div>`;

  $("#night-overlay").hidden = false;
}
function closeNightCheckin() { $("#night-overlay").hidden = true; }

function saveNightCheckin() {
  const tk = todayKey();
  nightCheckins[tk] = {
    mood: selectedNightMood,
    tomorrow: $("#night-tomorrow-input").value.trim(),
    completed: completionLog.filter((c) => c.date === tk).map((c) => c.title)
  };
  StorageManager.save("nightCheckins", nightCheckins);
  $("#night-end-message").hidden = false;
  playSound("success");
  setTimeout(closeNightCheckin, 1600);
}

/* =========================================================================
   REMINDERS / NOTIFICATIONS
   ========================================================================= */
const REMINDER_LABELS = { morning: "☀️ Morning", work: "💼 Work time", gym: "🏋️ Gym time", night: "🌙 Night" };

function renderReminderTimeGrid() {
  const wrap = $("#reminder-time-grid");
  wrap.innerHTML = "";
  Object.keys(REMINDER_LABELS).forEach((key) => {
    const row = document.createElement("div");
    row.className = "reminder-time-item";
    row.innerHTML = `<span>${REMINDER_LABELS[key]}</span><input type="time" value="${notifPrefs.times[key]}" data-time-key="${key}">`;
    row.querySelector("input").addEventListener("change", (e) => {
      notifPrefs.times[key] = e.target.value;
      StorageManager.save("notifPrefs", notifPrefs);
    });
    wrap.appendChild(row);
  });
}

async function enableNotifications() {
  if (!("Notification" in window)) {
    showToast("Your browser doesn't support notifications. In-app reminders still work while it's open.");
    $("#setting-notif-status").textContent = "Not supported on this browser — in-app reminders will still show while the app is open.";
    return;
  }
  try {
    const perm = await Notification.requestPermission();
    if (perm === "granted") {
      notifPrefs.enabled = true;
      StorageManager.save("notifPrefs", notifPrefs);
      $("#setting-notif-status").textContent = "Enabled. I'll nudge you gently while the app is open or installed.";
      showToast("Reminders are on 🤍");
      renderReminderCardText();
    } else {
      notifPrefs.enabled = false;
      StorageManager.save("notifPrefs", notifPrefs);
      $("#setting-notif-status").textContent = "Permission was not granted, so reminders are off.";
    }
  } catch (e) {
    showToast("Couldn't enable notifications on this browser.");
  }
}

function checkReminders() {
  if (!notifPrefs.enabled || !("Notification" in window) || Notification.permission !== "granted") return;
  const now = new Date();
  const hhmm = now.toTimeString().slice(0, 5);
  const lastFired = StorageManager.load("lastFiredMinute", "");
  const stamp = todayKey() + "_" + hhmm;
  if (stamp === lastFired) return;

  Object.entries(notifPrefs.times).forEach(([key, time]) => {
    if (time === hhmm) {
      const msgs = {
        morning: "Good morning. Pick one thing and start there. 🤍",
        work: "Work time — one task at a time.",
        gym: "Gym time. You don't have to crush it, just show up. 🏋️",
        night: "Before you sleep — come do your tiny check-in. 🌙"
      };
      try {
        new Notification("Pick What You Need 🤍", { body: msgs[key] || "Just checking in on you." });
        playSound("notify");
      } catch (e) { /* notification blocked or unavailable */ }
      StorageManager.save("lastFiredMinute", stamp);
    }
  });
}

/* =========================================================================
   SETTINGS
   ========================================================================= */
function openSettings() {
  $("#setting-name").value = profile.hisName;
  $("#setting-auto-theme").checked = profile.autoTheme;
  $("#setting-sound").checked = profile.sound;
  $("#setting-animations").checked = profile.animations;
  $("#setting-reduced-motion").checked = profile.reducedMotion;
  renderThemeSwatches();
  renderReminderTimeGrid();
  $("#setting-notif-status").textContent = notifPrefs.enabled ? "Enabled." : "Not enabled yet.";
  $("#settings-overlay").hidden = false;
}
function closeSettings() { $("#settings-overlay").hidden = true; }

function renderThemeSwatches() {
  $all(".theme-swatch").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.theme === profile.theme);
  });
}

function saveProfile() { StorageManager.save("profile", profile); }

/* =========================================================================
   EXPORT / IMPORT
   ========================================================================= */
function exportDataToFile() {
  const data = StorageManager.exportData();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "pick-what-you-need-backup.json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast("Data exported 🤍");
}

function importDataFromFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const obj = JSON.parse(reader.result);
      const ok = StorageManager.importData(obj);
      if (ok) {
        showToast("Data imported. Reloading...");
        setTimeout(() => location.reload(), 1200);
      } else {
        showToast("That file couldn't be imported.");
      }
    } catch (e) {
      showToast("That doesn't look like a valid backup file.");
    }
  };
  reader.onerror = () => showToast("Couldn't read that file.");
  reader.readAsText(file);
}

/* =========================================================================
   INIT
   ========================================================================= */
function bindEvents() {
  $("#mood-modal-close").addEventListener("click", closeMoodModal);
  $("#mood-overlay").addEventListener("click", (e) => { if (e.target.id === "mood-overlay") closeMoodModal(); });

  $("#letter-modal-close").addEventListener("click", closeLetter);
  $("#letter-overlay").addEventListener("click", (e) => { if (e.target.id === "letter-overlay") closeLetter(); });

  $("#surprise-btn").addEventListener("click", triggerSurprise);

  $("#add-memory-btn").addEventListener("click", openMemoryForm);
  $("#memory-form-close").addEventListener("click", closeMemoryForm);
  $("#memory-form-overlay").addEventListener("click", (e) => { if (e.target.id === "memory-form-overlay") closeMemoryForm(); });
  $("#memory-photo-picker").addEventListener("click", () => $("#memory-photo-input").click());
  $("#memory-photo-input").addEventListener("change", (e) => { if (e.target.files[0]) handleMemoryPhotoChosen(e.target.files[0]); });
  $("#memory-save-btn").addEventListener("click", saveMemoryFromForm);

  $("#calm-mode-btn").addEventListener("click", openCalmMode);
  $("#calm-stop-btn").addEventListener("click", stopCalmMode);
  $all("#calm-durations .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      $all("#calm-durations .chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      startCalmTimer(parseInt(chip.dataset.seconds, 10));
    });
  });

  $("#night-checkin-btn").addEventListener("click", openNightCheckin);
  $("#night-close-btn").addEventListener("click", closeNightCheckin);
  $all("#night-mood-scale button").forEach((b) => {
    b.addEventListener("click", () => {
      selectedNightMood = b.dataset.mood;
      $all("#night-mood-scale button").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
    });
  });
  $("#night-save-btn").addEventListener("click", saveNightCheckin);

  $("#today-focus-input").addEventListener("change", (e) => saveTodayFocus(e.target.value.trim()));

  $("#enable-reminders-btn").addEventListener("click", enableNotifications);
  $("#skip-reminders-btn").addEventListener("click", () => showToast("No worries — you can turn these on anytime in Settings."));

  $("#settings-btn-desktop").addEventListener("click", openSettings);
  $("#settings-btn-mobile").addEventListener("click", openSettings);
  $("#settings-close-btn").addEventListener("click", closeSettings);

  $("#setting-name").addEventListener("change", (e) => {
    profile.hisName = e.target.value.trim() || "friend";
    saveProfile(); renderHome();
  });
  $all(".theme-swatch").forEach((btn) => {
    btn.addEventListener("click", () => {
      profile.theme = btn.dataset.theme;
      saveProfile(); applyTheme(); renderThemeSwatches();
    });
  });
  $("#setting-auto-theme").addEventListener("change", (e) => { profile.autoTheme = e.target.checked; saveProfile(); applyTheme(); });
  $("#setting-sound").addEventListener("change", (e) => { profile.sound = e.target.checked; saveProfile(); });
  $("#setting-animations").addEventListener("change", (e) => { profile.animations = e.target.checked; saveProfile(); applyMotionPrefs(); });
  $("#setting-reduced-motion").addEventListener("change", (e) => { profile.reducedMotion = e.target.checked; saveProfile(); applyMotionPrefs(); });
  $("#setting-notif-btn").addEventListener("click", enableNotifications);

  $("#export-data-btn").addEventListener("click", exportDataToFile);
  $("#import-data-btn").addEventListener("click", () => $("#import-file-input").click());
  $("#import-file-input").addEventListener("change", (e) => { if (e.target.files[0]) importDataFromFile(e.target.files[0]); });

  $("#reset-tasks-btn").addEventListener("click", async () => {
    const ok = await confirmDialog("Reset all tasks? This can't be undone.");
    if (!ok) return;
    tasks = [
      mkTask("Show up", "gym"), mkTask("Workout", "gym"), mkTask("Stretch", "gym"), mkTask("Cool down", "gym"),
      mkTask("Main task", "work"), mkTask("Secondary task", "work"), mkTask("Important message", "work"),
      mkTask("Learning", "personal"), mkTask("Reading", "personal"), mkTask("Hobby", "personal"), mkTask("Personal task", "personal")
    ];
    StorageManager.save("tasks", tasks);
    renderTaskGroups();
    showToast("Tasks reset.");
  });
  $("#clear-mood-btn").addEventListener("click", async () => {
    const ok = await confirmDialog("Clear your mood history? This can't be undone.");
    if (!ok) return;
    moodHistory = {};
    StorageManager.save("moodHistory", moodHistory);
    renderMoodHistory();
    showToast("Mood history cleared.");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    closeMoodModal(); closeLetter(); closeSettings(); closeNightCheckin(); closeMemoryForm();
    if (!$("#calm-overlay").hidden) stopCalmMode();
  });
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {
      console.warn("Service worker registration failed — offline support may be limited.");
    });
  }
}

function init() {
  applyTheme();
  applyMotionPrefs();
  buildNav();
  renderHome();
  renderEnvelopes();
  renderMemories();
  renderToday();
  renderWeekStats();
  renderMoodHistory();
  bindEvents();
  registerServiceWorker();
  setInterval(checkReminders, 30000);
  setInterval(applyTheme, 5 * 60000);
}

document.addEventListener("DOMContentLoaded", init);
