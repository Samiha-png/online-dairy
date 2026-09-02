"use strict";

import { auth, db } from "./js/firebase-init.js";
import * as Auth from "./js/auth.js";
import * as Space from "./js/space.js";
import * as Data from "./js/data.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";

/* =========================================================================
   APP_CONFIG — authored copy only (moods, letters, daily messages). This is
   creative content, not identity/access logic, so it stays as-is.
   ========================================================================= */
const APP_CONFIG = {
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
    { title: "That one day…", image: "assets/images/biqu.png", date: "Add a date",
      text: "Add a short description of this memory here.",
      caption: "Evidence that we should never be trusted with free time. 😂", fromConfig: true }
  ]
};

/* =========================================================================
   LOCAL UI-PREFERENCE STORAGE — harmless device-only settings ONLY.
   Never used for tasks/routines/habits/goals/memories/daily connection/etc.
   ========================================================================= */
const LocalPrefs = (() => {
  const PREFIX = "pwyn_ui_";
  function save(key, value) { try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch (e) {} }
  function load(key, fallback = null) {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) { return fallback; }
  }
  return { save, load };
})();

const DEFAULT_PROFILE = { theme: "her", autoTheme: false, sound: true, animations: true, reducedMotion: false };
const DEFAULT_NOTIF_PREFS = { enabled: false, times: { morning: "08:00", work: "10:00", gym: "17:30", night: "22:00" } };
let profile = Object.assign({}, DEFAULT_PROFILE, LocalPrefs.load("profile", {}));
let notifPrefs = Object.assign({}, DEFAULT_NOTIF_PREFS, LocalPrefs.load("notifPrefs", {}));

/* =========================================================================
   APP STATE — all populated exclusively by Firestore onSnapshot listeners.
   ========================================================================= */
let currentUser = null;     // { uid, email, displayName }
let currentSpace = null;    // { id, name, memberUids, members, legacyMigrated }
let tasks = [];
let userRoutines = [];
let userHabits = [];
let sharedGoals = [];
let userMemories = [];
let sharedNotes = [];
let todayDate = Data.todayKey();
let todayDay = { id: todayDate, users: {} };
let todayConnectionEntries = [];
let recentPings = [];
let todayPrivateMood = null;   // users/{uid}/moods/{today} — private
let periodCycles = [];          // users/{uid}/periodCycles — private
let workouts = [];              // users/{uid}/workouts — private (alt. tracker)
let trackerMode = "period";     // "period" | "fitness" — personal choice, per account
let sharedMoodsToday = [];      // spaces/{spaceId}/sharedMoods/{today}/entries — opt-in only
let unsubscribers = [];     // active listeners, torn down on date-rollover / space change
// Optimistic completion state prevents rapid clicks from using a stale onSnapshot value.
const pendingTaskCompletions = new Map();
const pendingRoutineCompletions = new Map();
const pendingHabitCompletions = new Map();

function $(sel, root = document) { return root.querySelector(sel); }
function $all(sel, root = document) { return Array.from(root.querySelectorAll(sel)); }
function escapeHtml(s) { const d = document.createElement("div"); d.textContent = s == null ? "" : s; return d.innerHTML; }

window.addEventListener("firebase-listener-error", (event) => {
  const error = event.detail?.error;
  const code = error?.code || "";
  console.error("Firebase realtime error", event.detail);
  if (code.includes("permission-denied")) showToast("Firebase permission blocked this section. Check Firestore rules.");
  else if (code.includes("failed-precondition")) showToast("Firebase needs an index for this section.");
  else if (code.includes("unavailable")) showToast("Firebase is temporarily unavailable. Retrying…");
  else showToast("A Firebase sync error occurred — check the console.");
});

window.addEventListener("error", (event) => {
  console.error("Unhandled app error", event.error || event.message);
});
window.addEventListener("unhandledrejection", (event) => {
  console.error("Unhandled promise rejection", event.reason);
});
function todayKey(d) { return Data.todayKey(d); }
function myUid() { return currentUser ? currentUser.uid : null; }
function myName() { return currentUser ? currentUser.displayName : "You"; }
function myDay() { return (todayDay.users && todayDay.users[myUid()]) || {}; }
function partner() {
  const others = currentSpace ? Space.otherMembers(currentSpace, myUid()) : [];
  return others[0] || null;
}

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
    function cleanup(result) { overlay.hidden = true; resolve(result); }
    ok.addEventListener("click", () => cleanup(true), { once: true });
    cancel.addEventListener("click", () => cleanup(false), { once: true });
    overlay.addEventListener("click", (e) => { if (e.target === overlay) cleanup(false); }, { once: true });
  });
}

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
  } catch (e) { /* audio not available */ }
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
   AUTH GATE / SPACE SETUP
   ========================================================================= */
let authMode = "login"; // "login" | "signup"
let myInvitesUnsub = null;

function initAuthGateEvents() {
  $("#auth-toggle-btn").addEventListener("click", () => {
    authMode = authMode === "login" ? "signup" : "login";
    renderAuthMode();
  });
  $("#auth-submit-btn").addEventListener("click", submitAuthForm);
  $all("#auth-form-block input").forEach((el) => {
    el.addEventListener("keydown", (e) => { if (e.key === "Enter") submitAuthForm(); });
  });
  $("#space-create-btn").addEventListener("click", submitCreateSpace);
  $("#auth-signout-btn").addEventListener("click", () => Auth.signOutUser());
}

function renderAuthMode() {
  const isSignup = authMode === "signup";
  $("#auth-title").textContent = isSignup ? "Create your account" : "Welcome back";
  $("#auth-name-row").hidden = !isSignup;
  $("#auth-submit-btn").textContent = isSignup ? "Sign up" : "Log in";
  $("#auth-toggle-copy").textContent = isSignup ? "Already have an account?" : "Don't have an account?";
  $("#auth-toggle-btn").textContent = isSignup ? "Log in" : "Sign up";
  $("#auth-error").hidden = true;
}

async function submitAuthForm() {
  const email = $("#auth-email-input").value.trim();
  const password = $("#auth-password-input").value;
  const name = $("#auth-name-input").value.trim();
  const errEl = $("#auth-error");
  errEl.hidden = true;
  if (!email || !password) { errEl.textContent = "Please fill in email and password."; errEl.hidden = false; return; }
  $("#auth-submit-btn").disabled = true;
  try {
    let user;
    if (authMode === "signup") {
      if (!name) { errEl.textContent = "Please tell us your name."; errEl.hidden = false; $("#auth-submit-btn").disabled = false; return; }
      user = await Auth.signUp(email, password, name);
      currentUser = { uid: user.uid, email: email.toLowerCase(), displayName: name };
    } else {
      user = await Auth.logIn(email, password);
      const userDoc = await Auth.getUserDoc(user.uid);
      currentUser = { uid: user.uid, email: (user.email || "").toLowerCase(), displayName: (userDoc && userDoc.displayName) || user.displayName || email.split("@")[0] };
    }
    const spaceId = await Space.resolveUserSpaceId(currentUser.uid);
    if (spaceId) {
      enterApp(spaceId);
    } else {
      await showSpaceSetup();
    }
  } catch (e) {
    errEl.textContent = Auth.friendlyAuthError(e);
    errEl.hidden = false;
  } finally {
    $("#auth-submit-btn").disabled = false;
  }
}

async function showSpaceSetup() {
  $("#auth-form-block").hidden = true;
  $("#space-setup-block").hidden = false;
  $("#space-setup-intro").textContent = `Hey ${myName()}! Let's set up your shared Space.`;

  if (myInvitesUnsub) myInvitesUnsub();
  myInvitesUnsub = Space.listenToMyInvites(currentUser.email, (invites) => {
    const wrap = $("#space-invites-list");
    wrap.innerHTML = "";
    if (!invites.length) return;
    const label = document.createElement("p");
    label.className = "tiny-note";
    label.textContent = "You've been invited to join:";
    wrap.appendChild(label);
    invites.forEach((inv) => {
      const row = document.createElement("div");
      row.className = "invite-row";
      row.innerHTML = `<span>${escapeHtml(inv.spaceName || "Their Space")} — from ${escapeHtml(inv.invitedByName || "someone")}</span>`;
      const joinBtn = document.createElement("button");
      joinBtn.textContent = "Join";
      joinBtn.className = "btn btn-primary";
      joinBtn.style.cssText = "padding:6px 14px; font-size:0.8rem;";
      joinBtn.addEventListener("click", async () => {
        try {
          await Space.acceptInvite(inv.id, currentUser.uid, currentUser.email, currentUser.displayName);
          showToast("Joined the Space 🤍");
          enterApp(inv.spaceId);
        } catch (e) { showToast(e.message || "Couldn't join that Space."); }
      });
      row.appendChild(joinBtn);
      wrap.appendChild(row);
    });
  });
}

async function submitCreateSpace() {
  const name = $("#space-name-input").value.trim() || "Our Space";
  $("#space-create-btn").disabled = true;
  try {
    const spaceId = await Space.createSpace(currentUser.uid, currentUser.email, currentUser.displayName, name);
    showToast("Space created 🤍");
    enterApp(spaceId);
  } catch (e) {
    showToast("Couldn't create the Space — please try again.");
    console.error(e);
  } finally {
    $("#space-create-btn").disabled = false;
  }
}

function enterApp(spaceId) {
  if (myInvitesUnsub) { myInvitesUnsub(); myInvitesUnsub = null; }
  $("#auth-gate").hidden = true;
  $("#app").hidden = false;
  bootAppForSpace(spaceId);
}

/* =========================================================================
   AUTH STATE -> SPACE RESOLUTION -> APP BOOT
   ========================================================================= */
Auth.watchAuthState(async (user) => {
  try {
    teardownListeners();
  if (myInvitesUnsub) { myInvitesUnsub(); myInvitesUnsub = null; }

  if (!user) {
    currentUser = null; currentSpace = null;
    $("#auth-gate").hidden = false;
    $("#app").hidden = true;
    $("#auth-form-block").hidden = false;
    $("#space-setup-block").hidden = true;
    renderAuthMode();
    return;
  }

  currentUser = { uid: user.uid, email: (user.email || "").toLowerCase(), displayName: user.displayName || (user.email || "").split("@")[0] };

  const spaceId = await Space.resolveUserSpaceId(user.uid);
  if (!spaceId) {
    $("#auth-gate").hidden = false;
    $("#app").hidden = true;
    await showSpaceSetup();
    return;
  }

    $("#auth-gate").hidden = true;
    $("#app").hidden = false;
    bootAppForSpace(spaceId);
  } catch (e) {
    console.error("Auth/Space bootstrap failed", e);
    $("#auth-gate").hidden = false;
    $("#app").hidden = true;
    const err = $("#auth-error");
    if (err) { err.textContent = Auth.friendlyAuthError(e); err.hidden = false; }
  }
});

function teardownListeners() {
  unsubscribers.forEach((u) => { try { u(); } catch (e) {} });
  unsubscribers = [];
  if (dayUnsub) { try { dayUnsub(); } catch (e) {} dayUnsub = null; }
  if (dcUnsub) { try { dcUnsub(); } catch (e) {} dcUnsub = null; }
  if (moodUnsub) { try { moodUnsub(); } catch (e) {} moodUnsub = null; }
  if (sharedMoodUnsub) { try { sharedMoodUnsub(); } catch (e) {} sharedMoodUnsub = null; }
}

function bootAppForSpace(spaceId) {
  teardownListeners();

  let spaceFirstLoad = true;
  unsubscribers.push(Space.listenToSpace(spaceId, (space) => {
    if (!space) return;
    currentSpace = space;
    renderMemberDependentUI();
    if (spaceFirstLoad) {
      spaceFirstLoad = false;
      subscribeToDate(todayKey());
      finalizeYesterdayIfNeeded();
    }
  }));

  unsubscribers.push(Space.listenToMySentInvites(spaceId, currentUser.uid, (invites) => {
    renderPendingInvites(invites);
  }));

  unsubscribers.push(Data.listenTasks(spaceId, (list) => { tasks = list; renderTaskGroups(); renderSmartDailyCard(); }));
  unsubscribers.push(Data.listenRoutines(spaceId, (list) => { userRoutines = list; renderRoutines(); renderSmartDailyCard(); }));
  unsubscribers.push(Data.listenHabits(spaceId, (list) => { userHabits = list; renderHabits(); renderSmartDailyCard(); }));
  unsubscribers.push(Data.listenGoals(spaceId, (list) => { sharedGoals = list; renderSharedGoals(); renderWeeklyGoals(); }));
  unsubscribers.push(Data.listenMemories(spaceId, (list) => { userMemories = list; renderMemories(); renderOnThisDay(); }));
  unsubscribers.push(Data.listenNotes(spaceId, (list) => { sharedNotes = list; renderSharedNotes(); }));
  unsubscribers.push(Data.listenPings(spaceId, (list) => { recentPings = list; renderPings(); }));
  unsubscribers.push(Data.listenPeriodCycles(currentUser.uid, (list) => { periodCycles = list; renderPersonalTrackerMiniCard(); if (getActiveViewId() === "period") renderPeriodView(); }));
  unsubscribers.push(Data.listenWorkouts(currentUser.uid, (list) => { workouts = list; renderPersonalTrackerMiniCard(); if (getActiveViewId() === "fitness") renderFitnessView(); }));

  loadTrackerModePreference();
  renderHome();
  renderEnvelopes();
  renderToday();
  switchView(getActiveViewId());
}

async function loadTrackerModePreference() {
  try {
    const userDoc = await Auth.getUserDoc(currentUser.uid);
    trackerMode = (userDoc && userDoc.trackerMode) || "period";
  } catch (e) { trackerMode = "period"; }
  applyTrackerNavMode(trackerMode);
  $("#tracker-mode-period-btn").classList.toggle("active", trackerMode === "period");
  $("#tracker-mode-fitness-btn").classList.toggle("active", trackerMode === "fitness");
  renderPersonalTrackerMiniCard();
}

let dayUnsub = null, dcUnsub = null, moodUnsub = null, sharedMoodUnsub = null;
function subscribeToDate(dateStr) {
  if (!currentSpace?.id) {
    console.warn("subscribeToDate skipped: Space is not loaded yet.");
    return;
  }
  if (dayUnsub) dayUnsub();
  if (dcUnsub) dcUnsub();
  if (moodUnsub) moodUnsub();
  if (sharedMoodUnsub) sharedMoodUnsub();
  todayDate = dateStr;
  const spaceId = currentSpace.id;
  dayUnsub = Data.listenDay(spaceId, dateStr, (d) => {
    todayDay = d;
    const confirmedTasks = d.users?.[myUid()]?.taskCompletions || {};
    for (const [key, expected] of pendingTaskCompletions) {
      const [date, taskId] = key.split(":");
      if (date === todayDate && (!!confirmedTasks[taskId]) === expected) pendingTaskCompletions.delete(key);
    }
    renderTaskGroups();
    renderRoutines();
    renderSmartDailyCard();
    renderReminderCardText();
    renderTodayWeeklyMini();
    const focus = myDay().focus || "";
    if ($("#today-focus-input")) $("#today-focus-input").value = focus;
  });
  dcUnsub = Data.listenDailyConnection(spaceId, dateStr, (entries) => {
    todayConnectionEntries = entries;
    renderDailyConnections();
    renderSharedUpdates();
  });
  moodUnsub = Data.listenMood(currentUser.uid, dateStr, (m) => {
    todayPrivateMood = m;
    renderMoodZoneStatus();
  });
  sharedMoodUnsub = Data.listenSharedMoodsToday(spaceId, dateStr, (list) => {
    sharedMoodsToday = list;
    renderSharedMoods();
  });
}

/* Detect date rollover on load / tab focus / visibility change, per spec. */
async function checkDayRollover() {
  const tk = todayKey();
  if (tk !== todayDate && currentSpace) {
    const oldDate = todayDate;
    const hadConnection = todayConnectionEntries.some((e) => e.uid === myUid() && e.text);
    subscribeToDate(tk);
    renderToday();
    showToast("New day started 🤍");
    try {
      await Data.computeAndFinalizeDaySnapshot(currentSpace.id, oldDate, myUid(), {
        tasks, routines: userRoutines, habits: userHabits, goals: sharedGoals, hadDailyConnection: hadConnection
      });
    } catch (e) { console.error("Couldn't finalize yesterday's snapshot", e); }
  }
}
document.addEventListener("visibilitychange", () => { if (!document.hidden) checkDayRollover(); });
window.addEventListener("focus", checkDayRollover);
setInterval(checkDayRollover, 30000);

/* Catch-up: if the app wasn't open at midnight, make sure yesterday still
   gets its aggregate snapshot computed once (raw data is never at risk
   either way — this only affects the summary fields). */
async function finalizeYesterdayIfNeeded() {
  const y = new Date(); y.setDate(y.getDate() - 1);
  const yStr = todayKey(y);
  try {
    await Data.computeAndFinalizeDaySnapshot(currentSpace.id, yStr, myUid(), {
      tasks, routines: userRoutines, habits: userHabits, goals: sharedGoals,
      hadDailyConnection: false
    });
  } catch (e) { /* best-effort */ }
}

/* =========================================================================
   SETTINGS: SPACE MANAGEMENT (members, invite, migrate, sign out)
   ========================================================================= */
function renderMemberDependentUI() {
  if (!currentSpace) return;
  const p = partner();

  // Home greeting
  const hour = new Date().getHours();
  let timeWord = "Good evening";
  if (hour < 12) timeWord = "Good morning"; else if (hour < 18) timeWord = "Good afternoon";
  if ($("#home-greeting-time")) $("#home-greeting-time").textContent = timeWord;
  if ($("#home-greeting")) $("#home-greeting").textContent = `Hey, ${escapeHtml(myName())}. 🤍`;

  // Settings > Our Space
  if ($("#settings-space-name")) $("#settings-space-name").textContent = currentSpace.name || "Our Space";
  const membersWrap = $("#settings-members-list");
  if (membersWrap) {
    membersWrap.innerHTML = "";
    Object.entries(currentSpace.members || {}).forEach(([uid, m]) => {
      const chip = document.createElement("span");
      chip.className = "member-chip";
      chip.textContent = `${uid === myUid() ? "🌸" : "💙"} ${m.displayName}${uid === myUid() ? " (you)" : ""}`;
      membersWrap.appendChild(chip);
    });
  }
  const migrateBtn = $("#settings-migrate-btn");
  if (migrateBtn) migrateBtn.hidden = !!currentSpace.legacyMigrated;

  // Us tab member list
  const usMembers = $("#us-members-list");
  if (usMembers) {
    usMembers.innerHTML = "";
    Object.entries(currentSpace.members || {}).forEach(([uid, m]) => {
      const chip = document.createElement("span");
      chip.className = "member-chip";
      chip.textContent = `${uid === myUid() ? "🌸" : "💙"} ${m.displayName}`;
      usMembers.appendChild(chip);
    });
    if (!p) {
      const hint = document.createElement("p");
      hint.className = "tiny-note";
      hint.style.marginTop = "8px";
      hint.textContent = "Invite your partner from Settings to share this Space with them.";
      usMembers.appendChild(hint);
    }
  }

  // Journey card labels (Week view removed hardcoded His/My)
  const hisJourneyLabel = $("#his-journey-label");
  if (hisJourneyLabel) hisJourneyLabel.textContent = p ? `${p.displayName}'s Journey` : "Their Journey";

  renderSharedUpdates();
}

function renderPendingInvites(invites) {
  const wrap = $("#settings-pending-invites");
  if (!wrap) return;
  wrap.innerHTML = "";
  invites.forEach((inv) => {
    const row = document.createElement("div");
    row.className = "invite-row";
    row.innerHTML = `<span>Pending: ${escapeHtml(inv.invitedEmail)}</span>`;
    const cancelBtn = document.createElement("button");
    cancelBtn.textContent = "Cancel";
    cancelBtn.addEventListener("click", async () => {
      await Space.cancelInvite(inv.id);
      showToast("Invite cancelled.");
    });
    row.appendChild(cancelBtn);
    wrap.appendChild(row);
  });
}

function bindSpaceSettingsEvents() {
  $("#settings-invite-send-btn").addEventListener("click", async () => {
    const input = $("#settings-invite-email-input");
    const email = input.value.trim();
    if (!email || !email.includes("@")) { showToast("Enter a valid email first."); return; }
    if (email.toLowerCase() === currentUser.email) { showToast("That's your own email 🙂"); return; }
    try {
      await Space.sendInvite(currentSpace.id, currentSpace.name, currentUser.uid, currentUser.displayName, email);
      input.value = "";
      showToast("Invite sent 🤍");
    } catch (e) { showToast("Couldn't send that invite."); }
  });

  $("#settings-migrate-btn").addEventListener("click", async () => {
    const ok = await confirmDialog("Import the old shared data into this Space? This only needs to run once.");
    if (!ok) return;
    const p = partner();
    try {
      const result = await Data.migrateLegacyCoupleData(
        currentSpace.id, currentUser.uid, "me", currentUser.displayName,
        p ? p.uid : null, p ? p.displayName : null
      );
      showToast(result.migrated ? "Old data imported 🤍" : (result.reason || "Nothing to import."));
    } catch (e) {
      showToast("Import failed — see console for details.");
      console.error(e);
    }
  });

  $("#settings-signout-btn").addEventListener("click", async () => {
    const ok = await confirmDialog("Sign out?");
    if (!ok) return;
    await Auth.signOutUser();
    closeSettings();
  });
}

/* =========================================================================
   NAVIGATION
   ========================================================================= */
const NAV_ITEMS = [
  { id: "home", label: "Home", emoji: "🏠" },
  { id: "today", label: "Today", emoji: "🌱" },
  { id: "week", label: "Week", emoji: "📅" },
  { id: "cards", label: "Cards", emoji: "💌" },
  { id: "memories", label: "Memories", emoji: "📸" },
  { id: "period", label: "Period", emoji: "🌸" },
  { id: "us", label: "Us", emoji: "🤍" }
];
function buildNav() {
  const bottom = $("#bottomnav");
  const top = $("#topnav-links");
  bottom.innerHTML = ""; top.innerHTML = "";
  NAV_ITEMS.forEach((item) => {
    const isTracker = item.id === "period";
    const b = document.createElement("button");
    b.innerHTML = `<span class="nav-emoji">${item.emoji}</span><span>${item.label}</span>`;
    b.dataset.view = item.id;
    if (isTracker) b.dataset.slot = "tracker";
    b.setAttribute("aria-label", item.label);
    b.addEventListener("click", () => switchView(b.dataset.view));
    bottom.appendChild(b);
    const tbtn = document.createElement("button");
    tbtn.textContent = `${item.emoji} ${item.label}`;
    tbtn.dataset.view = item.id;
    if (isTracker) tbtn.dataset.slot = "tracker";
    tbtn.addEventListener("click", () => switchView(tbtn.dataset.view));
    top.appendChild(tbtn);
  });
}

/* Each account privately chooses Period Tracker OR Fitness Tracker for this
   nav slot — a personal UI preference (users/{uid}.trackerMode), never a
   hardcoded identity rule. Defaults to Period for everyone. */
function applyTrackerNavMode(mode) {
  const label = mode === "fitness" ? "Fitness" : "Period";
  const emoji = mode === "fitness" ? "🏋️" : "🌸";
  $all('[data-slot="tracker"]').forEach((btn) => {
    btn.dataset.view = mode;
    if (btn.querySelector(".nav-emoji")) {
      btn.innerHTML = `<span class="nav-emoji">${emoji}</span><span>${label}</span>`;
    } else {
      btn.textContent = `${emoji} ${label}`;
    }
  });
}
function getActiveViewId() {
  const active = $(".view.active");
  return active ? active.dataset.view : "home";
}
function switchView(id) {
  $all(".view").forEach((v) => v.classList.toggle("active", v.dataset.view === id));
  $all(".bottomnav button").forEach((b) => b.classList.toggle("active", b.dataset.view === id));
  $all(".topnav-links button").forEach((b) => b.classList.toggle("active", b.dataset.view === id));
  window.scrollTo({ top: 0, behavior: profile.animations ? "smooth" : "auto" });
  if (id === "today") renderToday();
  if (id === "week") renderWeekView();
  if (id === "us") { renderWeekStats(); renderMoodHistory(); renderSharedUpdates(); renderSharedNotes(); renderSharedGoals(); }
  if (id === "memories") renderOnThisDay();
  if (id === "period") renderPeriodView();
  if (id === "fitness") renderFitnessView();
}

/* =========================================================================
   HOME
   ========================================================================= */
function renderHome() {
  renderMemberDependentUI();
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
  renderSmartDailyCard();
  renderDailyConnections();
}

function renderSmartDailyCard() {
  const statsDiv = $("#smart-daily-stats");
  if (!statsDiv) return;
  const mine = myDay();
  const myTasks = tasks.filter((t) => t.ownerUid === myUid());
  const totalTasks = myTasks.length;
  const completedTasks = myTasks.filter((t) => (mine.taskCompletions || {})[t.id]).length;

  const myRoutines = userRoutines.filter((r) => r.ownerUid === myUid());
  let totalRoutineItems = 0, completedRoutineItems = 0;
  myRoutines.forEach((r) => {
    totalRoutineItems += (r.items || []).length;
    completedRoutineItems += ((r.items || []).filter((_, idx) => ((mine.routineCompletions || {})[r.id] || {})[idx])).length;
  });

  const myHabits = userHabits.filter((h) => h.ownerUid === myUid());
  const totalHabits = myHabits.length;
  const completedHabits = myHabits.filter((h) => (h.completions || {})[todayDate]).length;

  let html = "";
  if (totalTasks > 0) html += `<div class="sd-stat-row"><span class="sd-stat-label">Tasks</span><span class="sd-stat-val">${completedTasks} / ${totalTasks} done</span></div>`;
  if (totalRoutineItems > 0) html += `<div class="sd-stat-row"><span class="sd-stat-label">Routines</span><span class="sd-stat-val">${completedRoutineItems} / ${totalRoutineItems} steps done</span></div>`;
  if (totalHabits > 0) html += `<div class="sd-stat-row"><span class="sd-stat-label">Habits</span><span class="sd-stat-val">${completedHabits} / ${totalHabits} done</span></div>`;
  statsDiv.innerHTML = html || `<p class="tiny-note" style="margin:0;">No activities tracked today yet.</p>`;
}

const LOW_MOODS = ["low", "overwhelmed", "done"];
function recordMoodPick(moodId) {
  const recent = LocalPrefs.load("recentMoodPicks", []);
  recent.push(moodId);
  while (recent.length > 3) recent.shift();
  LocalPrefs.save("recentMoodPicks", recent);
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
  } else { actionWrap.hidden = true; }
  const note = $("#mood-modal-note");
  if (showGentleNote) {
    note.hidden = false;
    note.textContent = "You've had a few heavy days in a row. That's okay — and if it helps, it might be worth talking to someone you trust too. 🤍";
  } else { note.hidden = true; }
  $("#mood-overlay").hidden = false;
  playSound("open");
}
function closeMoodModal() { $("#mood-overlay").hidden = true; }

/* =========================================================================
   LETTERS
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
function triggerSurprise() {
  const pool = APP_CONFIG.surpriseMessages;
  const msg = pool[Math.floor(Math.random() * pool.length)];
  openLetter({ title: "🎁 A little something", message: msg });
}

/* =========================================================================
   DAILY CONNECTION — both members submit their own entry, neither overwrites
   the other's. Realtime via Data.listenDailyConnection.
   ========================================================================= */
function renderDailyConnections() {
  const feed = $("#daily-connection-feed");
  if (!feed) return;
  feed.innerHTML = "";
  if (!todayConnectionEntries.length) {
    feed.innerHTML = `<div class="empty-state" style="padding:10px;"><span class="ee">🤍</span>No updates yet today. Leave something little.</div>`;
    return;
  }
  todayConnectionEntries.slice().sort((a, b) => (b.updatedAt?.toMillis?.() || 0) - (a.updatedAt?.toMillis?.() || 0)).forEach((dc) => {
    const el = document.createElement("div");
    el.className = "dc-item";
    const name = dc.uid === myUid() ? "You" : (dc.displayName || "Them");
    el.innerHTML = `
      <p class="dc-item-type">${escapeHtml(dc.type)} — <span style="opacity:.7;">${escapeHtml(name)}</span></p>
      <p class="dc-item-text">${escapeHtml(dc.text)}</p>`;
    feed.appendChild(el);
  });
}
function openDcForm() {
  $("#dc-type-input").selectedIndex = 0;
  $("#dc-text-input").value = "";
  $("#dc-form-overlay").hidden = false;
}
function closeDcForm() { $("#dc-form-overlay").hidden = true; }
async function saveDcForm() {
  const text = $("#dc-text-input").value.trim();
  if (!text) { showToast("Write something first 🤍"); return; }
  const type = $("#dc-type-input").value;
  await Data.setMyDailyConnection(currentSpace.id, todayDate, myUid(), myName(), { type, text });
  closeDcForm();
  showToast("Left a little note 🤍");
}

/* =========================================================================
   MEMORIES
   ========================================================================= */
function renderMemories(filterText = "") {
  const grid = $("#memory-grid");
  if (!grid) return;
  grid.innerHTML = "";
  const configMemories = APP_CONFIG.memories;
  let all = [...userMemories, ...configMemories];
  if (filterText) {
    const q = filterText.toLowerCase();
    all = all.filter((m) => `${m.title || ""} ${m.text || ""} ${m.caption || ""}`.toLowerCase().includes(q));
  }

  if (!all.length) {
    grid.innerHTML = `<div class="empty-state"><span class="ee">📸</span>No memories here yet.<br>Add your first little memory. 🤍</div>`;
    return;
  }

  all.forEach((mem) => {
    const card = document.createElement("div");
    card.className = "memory-card";
    const imgUrl = mem.imageUrl || mem.image;
    const imgId = "img_" + Math.random().toString(36).slice(2, 8);
    let imgHtml = imgUrl
      ? `<img class="memory-img" id="${imgId}" src="${imgUrl}" alt="${escapeHtml(mem.title || "")}">`
      : `<div class="memory-img-fallback">📷 photo coming soon</div>`;

    const canManage = !mem.fromConfig && mem.authorUid === myUid();
    const reactions = mem.reactions || {};
    const reactionEmojis = ["🤍", "😂", "🥹"];

    card.innerHTML = `
      ${imgHtml}
      <div class="memory-body">
        ${canManage ? `<button class="memory-del" aria-label="Delete memory">🗑️</button>` : ""}
        ${!mem.fromConfig ? `<span class="memory-badge">Added by ${escapeHtml(mem.authorUid === myUid() ? "you" : (mem.authorName || "them"))}</span><br>` : ""}
        <p class="memory-title">${escapeHtml(mem.title || "Untitled")}</p>
        <p class="memory-date">${escapeHtml(mem.date || "")}</p>
        <p class="memory-text">${escapeHtml(mem.text || "")}</p>
        ${mem.caption ? `<p class="memory-caption">${escapeHtml(mem.caption)}</p>` : ""}
        ${!mem.fromConfig ? `<div class="reactions-row" data-mid="${mem.id}">
          ${reactionEmojis.map((e) => `<button class="reaction-btn${reactions[myUid()] === e ? " mine" : ""}" data-emoji="${e}">${e} ${Object.values(reactions).filter((r) => r === e).length || ""}</button>`).join("")}
        </div>` : ""}
      </div>`;
    grid.appendChild(card);

    if (imgUrl) {
      const imgEl = document.getElementById(imgId);
      imgEl.addEventListener("error", () => {
        const fallback = document.createElement("div");
        fallback.className = "memory-img-fallback";
        fallback.textContent = "📷 photo coming soon";
        imgEl.replaceWith(fallback);
      });
    }
    if (canManage) {
      card.querySelector(".memory-del").addEventListener("click", async () => {
        const ok = await confirmDialog("Delete this memory?");
        if (!ok) return;
        await Data.deleteMemory(currentSpace.id, mem);
        showToast("Memory deleted.");
      });
    }
    if (!mem.fromConfig) {
      $all(".reaction-btn", card).forEach((btn) => {
        btn.addEventListener("click", async () => {
          await Data.setMemoryReaction(currentSpace.id, mem.id, myUid(), btn.dataset.emoji);
        });
      });
    }
  });
}

function renderOnThisDay() {
  const card = $("#on-this-day-card");
  const list = $("#on-this-day-list");
  if (!card || !list) return;
  const today = new Date();
  const md = `${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const matches = userMemories.filter((m) => (m.date || "").slice(5, 10) === md && (m.date || "").slice(0, 4) !== String(today.getFullYear()));
  if (!matches.length) { card.hidden = true; return; }
  card.hidden = false;
  list.innerHTML = "";
  matches.forEach((m) => {
    const row = document.createElement("div");
    row.className = "on-this-day-item";
    const imgUrl = m.imageUrl;
    row.innerHTML = `${imgUrl ? `<img src="${imgUrl}" alt="">` : ""}<div><strong>${escapeHtml(m.title)}</strong><br><span class="tiny-note">${escapeHtml(m.date)}</span></div>`;
    list.appendChild(row);
  });
}

function openMemoryForm() {
  $("#memory-title-input").value = "";
  $("#memory-date-input").value = todayDate;
  $("#memory-text-input").value = "";
  $("#memory-caption-input").value = "";
  $("#memory-photo-file-input").value = "";
  $("#memory-form-overlay").hidden = false;
}
function closeMemoryForm() { $("#memory-form-overlay").hidden = true; }
async function saveMemoryFromForm() {
  const title = $("#memory-title-input").value.trim();
  const text = $("#memory-text-input").value.trim();
  const file = $("#memory-photo-file-input").files[0] || null;
  if (!title && !text && !file) { showToast("Add at least a title, text, or a photo first."); return; }
  const saveBtn = $("#memory-save-btn");
  saveBtn.disabled = true;
  try {
    await Data.addMemory(currentSpace.id, myUid(), myName(), {
      title, text, file,
      date: $("#memory-date-input").value || todayDate,
      caption: $("#memory-caption-input").value.trim()
    });
    closeMemoryForm();
    showToast("Memory saved 🤍");
  } catch (e) {
    showToast("Couldn't save that memory — try again.");
    console.error(e);
  } finally {
    saveBtn.disabled = false;
  }
}

/* =========================================================================
   TODAY / TASKS & ROUTINES
   ========================================================================= */
const MOOD_ZONE_OPTIONS = [
  { key: "Happy", emoji: "😊" }, { key: "Loved", emoji: "🥰" }, { key: "Calm", emoji: "😌" },
  { key: "Tired", emoji: "😴" }, { key: "Frustrated", emoji: "😤" }, { key: "Emotional", emoji: "🥹" },
  { key: "Low", emoji: "😔" }, { key: "Need comfort", emoji: "🤍" }, { key: "Motivated", emoji: "🔥" },
  { key: "Excited", emoji: "✨" }
];
const MOOD_ZONE_EMOJI_LOOKUP = MOOD_ZONE_OPTIONS.reduce((acc, m) => { acc[m.key] = m.emoji; return acc; }, {});

const CATEGORY_META = {
  gym: { label: "🏋️ Gym", icon: "🏋️" },
  office: { label: "💼 Office", icon: "💼" },
  other_work: { label: "🛠 Other Work", icon: "🛠" },
  work: { label: "💻 Work", icon: "💻" },
  study: { label: "📚 Study", icon: "📚" },
  learning: { label: "🧠 Learning", icon: "🧠" },
  home: { label: "🏠 Home", icon: "🏠" },
  exercise: { label: "🏃 Exercise", icon: "🏃" },
  self_care: { label: "🧴 Self Care", icon: "🧴" },
  personal: { label: "🌱 Personal", icon: "🌱" }
};

let editingRoutineId = null;
function renderRoutines() {
  const list = $("#routines-list");
  if (!list) return;
  list.innerHTML = "";
  const mine = userRoutines.filter((r) => r.ownerUid === myUid());
  if (!mine.length) { list.innerHTML = `<p class="tiny-note" style="margin-top:0;">No routines yet.</p>`; return; }
  const dayCompletions = myDay().routineCompletions || {};

  mine.forEach((r) => {
    const card = document.createElement("div");
    card.className = "routine-card";
    const items = r.items || [];
    const doneMap = dayCompletions[r.id] || {};
    const completedCount = items.filter((_, idx) => doneMap[idx]).length;
    const totalCount = items.length;
    const progressPct = totalCount ? (completedCount / totalCount) * 100 : 0;
    card.innerHTML = `
      <div class="routine-header">
        <h3 class="routine-title"><span>${escapeHtml(r.icon)}</span> ${escapeHtml(r.name)}</h3>
        <span style="font-size:0.75rem; color:var(--text-muted);">${completedCount}/${totalCount}</span>
      </div>
      <div class="routine-progress-wrap"><div class="routine-progress-bar" style="width:${progressPct}%"></div></div>
      <div class="routine-items">
        ${items.map((item, idx) => `
          <div class="routine-item ${doneMap[idx] ? "done" : ""}">
            <button class="r-check" data-rid="${r.id}" data-iidx="${idx}">✓</button>
            <span class="r-text">${escapeHtml(item.text)}</span>
          </div>`).join("")}
      </div>
      <div class="routine-actions">
        <button class="r-edit" data-rid="${r.id}">Edit</button>
        <button class="r-del" data-rid="${r.id}">Delete</button>
      </div>`;
    list.appendChild(card);
  });

  $all(".r-check").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const rid = btn.dataset.rid;
      const idx = btn.dataset.iidx;
      const currentlyDone = !!((myDay().routineCompletions || {})[rid] || {})[idx];
      try {
        await Data.setRoutineItemCompletion(currentSpace.id, todayDate, myUid(), rid, idx, !currentlyDone);
        if (!currentlyDone) playSound("success");
      } catch (error) {
        console.error("Routine check failed", error);
        showToast(error?.code === "permission-denied" ? "Firebase permission blocked this routine." : "Couldn't save the check. Please try again.");
      }
    });
  });
  $all(".r-edit").forEach((btn) => btn.addEventListener("click", () => openRoutineForm(btn.dataset.rid)));
  $all(".r-del").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (await confirmDialog("Delete this routine?")) {
        await Data.deleteRoutine(currentSpace.id, btn.dataset.rid);
      }
    });
  });
}

function openRoutineForm(rid = null) {
  editingRoutineId = rid;
  if (rid) {
    const routine = userRoutines.find((x) => x.id === rid);
    $("#routine-form-title").textContent = "Edit Routine";
    $("#routine-name-input").value = routine.name;
    $("#routine-icon-input").value = routine.icon;
    $("#routine-items-input").value = (routine.items || []).map((i) => i.text).join(", ");
  } else {
    $("#routine-form-title").textContent = "Create a Routine";
    $("#routine-name-input").value = "";
    $("#routine-icon-input").value = "☀️";
    $("#routine-items-input").value = "";
  }
  $("#routine-form-overlay").hidden = false;
}
function closeRoutineForm() { $("#routine-form-overlay").hidden = true; editingRoutineId = null; }
async function saveRoutineForm() {
  const name = $("#routine-name-input").value.trim();
  const icon = $("#routine-icon-input").value.trim() || "☀️";
  const itemsText = $("#routine-items-input").value;
  if (!name) { showToast("Name is required"); return; }
  const items = itemsText.split(",").map((i) => i.trim()).filter(Boolean).map((i) => ({ text: i }));
  if (editingRoutineId) {
    await Data.updateRoutine(currentSpace.id, editingRoutineId, { name, icon, items });
  } else {
    await Data.addRoutine(currentSpace.id, myUid(), { name, icon, items });
  }
  closeRoutineForm();
}

/* --- Habits --- */
function getStartOfWeek(date) {
  const d = new Date(date);
  const day = d.getDay() || 7;
  if (day !== 1) d.setHours(-24 * (day - 1));
  return d;
}
function renderHabits() {
  const list = $("#habits-list");
  if (!list) return;
  list.innerHTML = "";
  const mine = userHabits.filter((h) => h.ownerUid === myUid());
  if (!mine.length) { list.innerHTML = `<p class="tiny-note" style="margin-top:0;">No habits yet.</p>`; return; }

  const today = new Date();
  const todayStr = todayKey(today);
  const startOfWeek = getStartOfWeek(today);
  const weekDays = [];
  for (let i = 0; i < 7; i++) { const d = new Date(startOfWeek); d.setDate(d.getDate() + i); weekDays.push(d); }

  mine.forEach((h) => {
    let currentStreak = 0;
    let bestStreak = h.bestStreak || 0;
    const completions = h.completions || {};
    if (Object.keys(completions).length) {
      let checkDate = new Date(todayStr);
      if (!completions[todayStr]) { const y = new Date(todayStr); y.setDate(y.getDate() - 1); checkDate = y; }
      let checkStr = todayKey(checkDate);
      while (completions[checkStr]) { currentStreak++; checkDate.setDate(checkDate.getDate() - 1); checkStr = todayKey(checkDate); }
      if (currentStreak > bestStreak) bestStreak = currentStreak;
    }
    const card = document.createElement("div");
    card.className = "habit-card";
    const daysHtml = weekDays.map((d) => {
      const dStr = todayKey(d);
      const isDone = completions[dStr];
      const isToday = dStr === todayStr;
      return `<div class="habit-day ${isToday ? "today" : ""}"><span>${d.toLocaleDateString(undefined, { weekday: "narrow" })}</span><button class="${isDone ? "done" : ""}" data-hid="${h.id}" data-date="${dStr}">${isDone ? "✓" : ""}</button></div>`;
    }).join("");
    card.innerHTML = `
      <div class="habit-header">
        <h3 class="habit-title"><span>${escapeHtml(h.icon)}</span> ${escapeHtml(h.name)}</h3>
        <div class="habit-stats"><div class="habit-stat">Streak: <span>${currentStreak}</span></div><div class="habit-stat">Best: <span>${bestStreak}</span></div></div>
      </div>
      <div class="habit-week">${daysHtml}</div>
      <div class="habit-actions"><button class="h-del" data-hid="${h.id}">Delete</button></div>`;
    list.appendChild(card);
  });

  $all(".habit-day button").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const hid = btn.dataset.hid, dStr = btn.dataset.date;
      const habit = userHabits.find((x) => x.id === hid);
      if (!habit) return;
      const completions = habit.completions || {};
      const willBeDone = !completions[dStr];
      // Recompute best streak locally before writing.
      const tempCompletions = Object.assign({}, completions);
      if (willBeDone) tempCompletions[dStr] = true; else delete tempCompletions[dStr];
      let best = habit.bestStreak || 0;
      let streak = 0, d = new Date(todayKey());
      let ds = todayKey(d);
      if (!tempCompletions[ds]) { d.setDate(d.getDate() - 1); ds = todayKey(d); }
      while (tempCompletions[ds]) { streak++; d.setDate(d.getDate() - 1); ds = todayKey(d); }
      if (streak > best) best = streak;
      try {
        await Data.setHabitCompletion(currentSpace.id, hid, dStr, willBeDone, best);
        if (willBeDone && dStr === todayKey()) playSound("success");
      } catch (error) {
        console.error("Habit check failed", error);
        showToast(error?.code === "permission-denied" ? "Firebase permission blocked this habit." : "Couldn't save the check. Please try again.");
      }
    });
  });
  $all(".h-del").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (await confirmDialog("Delete this habit?")) await Data.deleteHabit(currentSpace.id, btn.dataset.hid);
    });
  });
}
function openHabitForm() { $("#habit-name-input").value = ""; $("#habit-icon-input").value = "💧"; $("#habit-form-overlay").hidden = false; }
function closeHabitForm() { $("#habit-form-overlay").hidden = true; }
async function saveHabitForm() {
  const name = $("#habit-name-input").value.trim();
  const icon = $("#habit-icon-input").value.trim() || "💧";
  if (!name) { showToast("Name is required"); return; }
  await Data.addHabit(currentSpace.id, myUid(), { name, icon });
  closeHabitForm();
}

/* =========================================================================
   WEEK VIEW — built from real Firebase daily snapshots (days/{date} docs),
   never mock data.
   ========================================================================= */
async function renderWeekView() {
  renderWeeklyGoals();
  await renderWeekDays();
}

function renderWeeklyGoals() {
  const list = $("#weekly-goals-list");
  if (!list) return;
  list.innerHTML = "";
  const mine = sharedGoals.filter((g) => g.createdByUid === myUid() && g.isWeeklyChecklist);
  if (!mine.length) { list.innerHTML = `<p class="tiny-note" style="margin-top:0;">No weekly goals yet.</p>`; return; }
  mine.forEach((g) => {
    const el = document.createElement("div");
    el.className = "weekly-goal-item";
    el.innerHTML = `<button class="wg-check" data-gid="${g.id}">${g.progress >= 100 ? "✅" : "⬜"}</button><span>${escapeHtml(g.title)}</span><button class="weekly-goal-del" data-gid="${g.id}">🗑️</button>`;
    list.appendChild(el);
  });
  $all(".wg-check").forEach((btn) => btn.addEventListener("click", async (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (!currentSpace || !myUid()) return;
    const g = sharedGoals.find((x) => x.id === btn.dataset.gid);
    if (!g) { showToast("This goal is no longer available."); return; }
    const current = Number(g.progress) || 0;
    const next = current >= 100 ? 0 : 100;
    btn.disabled = true;
    try {
      await Data.updateGoalProgress(currentSpace.id, g.id, next);
      btn.textContent = next >= 100 ? "✅" : "⬜";
      btn.closest(".weekly-goal-item")?.classList.toggle("done", next >= 100);
      if (next >= 100) playSound("success");
    } catch (error) {
      console.error("Weekly goal check failed", error);
      showToast(error?.code === "permission-denied" ? "Firebase permission blocked this goal." : "Couldn't update progress. Please try again.");
    } finally {
      btn.disabled = false;
    }
  }));
  $all(".weekly-goal-del").forEach((btn) => btn.addEventListener("click", async () => {
    if (await confirmDialog("Delete this goal?")) await Data.deleteGoal(currentSpace.id, btn.dataset.gid);
  }));
}

function mondayOf(date) { return getStartOfWeek(date); }
async function renderWeekDays() {
  const container = $("#week-days-container");
  if (!container) return;
  container.innerHTML = `<p class="tiny-note">Loading this week...</p>`;
  const today = new Date();
  const startOfWeek = mondayOf(today);
  const weekDays = [];
  for (let i = 0; i < 7; i++) { const d = new Date(startOfWeek); d.setDate(d.getDate() + i); weekDays.push(d); }
  const startStr = todayKey(weekDays[0]), endStr = todayKey(weekDays[6]);
  const byDate = await Data.getDayRange(currentSpace.id, startStr, endStr, myUid());

  container.innerHTML = "";
  weekDays.forEach((d) => {
    const dayStr = todayKey(d);
    const isToday = dayStr === todayKey();
    const dayDoc = byDate[dayStr] || { users: {} };
    const mine = dayDoc.users ? dayDoc.users[myUid()] : null;
    const completedTaskIds = mine ? Object.keys(mine.taskCompletions || {}) : [];
    const completedHabitsToday = userHabits.filter((h) => h.ownerUid === myUid() && (h.completions || {})[dayStr]);

    let itemsHtml = "";
    if (completedTaskIds.length === 0 && completedHabitsToday.length === 0 && !isToday) {
      itemsHtml = `<p class="tiny-note" style="margin:0;">No activity.</p>`;
    } else {
      if (isToday) itemsHtml += `<p class="tiny-note" style="margin-bottom:4px; color:var(--accent-lamp);">Today</p>`;
      completedTaskIds.forEach((tid) => {
        const t = tasks.find((x) => x.id === tid);
        if (t) itemsHtml += `<div class="weekly-goal-item"><span style="color:var(--text-muted);">✓</span> <span>${escapeHtml(t.title)}</span></div>`;
      });
      completedHabitsToday.forEach((h) => {
        itemsHtml += `<div class="weekly-goal-item"><span style="color:var(--text-muted);">🌱</span> <span>${escapeHtml(h.name)}</span></div>`;
      });
    }
    const card = document.createElement("div");
    card.className = "week-day-card";
    card.innerHTML = `<h3 class="week-day-title">${d.toLocaleDateString(undefined, { weekday: "long" })}</h3><div class="week-day-items">${itemsHtml}</div>`;
    container.appendChild(card);
  });
}

/* =========================================================================
   SHARED UPDATES & NOTES
   ========================================================================= */
function renderSharedUpdates() {
  const myInput = $("#my-update-input");
  const myText = $("#my-update-text");
  const hisText = $("#his-update-text");
  if (!myInput || !currentSpace) return;
  const p = partner();

  const myLabel = myInput.closest(".update-box")?.querySelector(".eyebrow");
  if (myLabel) myLabel.textContent = "🌸 MY UPDATE";
  const hisLabel = hisText.closest(".update-box")?.querySelector(".eyebrow");
  if (hisLabel) hisLabel.textContent = p ? `💙 ${p.displayName.toUpperCase()}'S UPDATE` : "💙 THEIR UPDATE";

  const mine = todayConnectionEntries.find((e) => e.uid === myUid());
  if (mine && mine.text) {
    myText.textContent = mine.text; myText.hidden = false; myInput.hidden = true;
  } else {
    myText.hidden = true; myInput.hidden = false; myInput.value = "";
  }

  const theirs = p ? todayConnectionEntries.find((e) => e.uid === p.uid) : null;
  if (theirs && theirs.text) {
    hisText.textContent = theirs.text; hisText.style.fontStyle = "normal"; hisText.style.color = "var(--text)";
  } else {
    hisText.textContent = p ? `${p.displayName} hasn't updated yet...` : "Waiting for your partner to join...";
    hisText.style.fontStyle = "italic"; hisText.style.color = "var(--text-muted)";
  }
}

function renderSharedNotes() {
  const list = $("#shared-notes-list");
  if (!list) return;
  list.innerHTML = "";
  if (!sharedNotes.length) { list.innerHTML = `<p class="tiny-note" style="margin:0;">No notes left yet.</p>`; return; }
  sharedNotes.forEach((n) => {
    const el = document.createElement("div");
    el.className = "shared-note-item";
    const dStr = n.createdAt?.toDate ? n.createdAt.toDate().toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) : "";
    const fromDisplay = n.authorUid === myUid() ? "🌸 Me" : `💙 ${escapeHtml(n.authorName || "")}`;
    el.innerHTML = `<div class="shared-note-meta"><span>From ${fromDisplay}</span><span>${dStr}</span></div><p class="shared-note-text">${escapeHtml(n.text)}</p>${n.authorUid === myUid() ? `<div class="shared-note-actions"><button class="sn-del" data-nid="${n.id}">Delete</button></div>` : ""}`;
    list.appendChild(el);
  });
  $all(".sn-del").forEach((btn) => btn.addEventListener("click", async () => {
    if (await confirmDialog("Delete this note?")) await Data.deleteNote(currentSpace.id, btn.dataset.nid);
  }));
}
function openNoteForm() { $("#note-text-input").value = ""; $("#note-form-overlay").hidden = false; }
function closeNoteForm() { $("#note-form-overlay").hidden = true; }
async function saveNoteForm() {
  const text = $("#note-text-input").value.trim();
  if (!text) { showToast("Write something first"); return; }
  await Data.addNote(currentSpace.id, myUid(), myName(), text);
  closeNoteForm();
}

/* =========================================================================
   SEARCH
   ========================================================================= */
function openSearch() {
  $("#search-input").value = ""; $("#filter-status").value = "all"; $("#filter-type").value = "all";
  $("#search-results").innerHTML = `<div class="empty-state">Type something to search.</div>`;
  $("#search-overlay").hidden = false; $("#search-input").focus();
}
function closeSearch() { $("#search-overlay").hidden = true; }
function performSearch() {
  const query = $("#search-input").value.toLowerCase().trim();
  const statusFilter = $("#filter-status").value;
  const typeFilter = $("#filter-type").value;
  const resultsDiv = $("#search-results");
  if (!query && statusFilter === "all" && typeFilter === "all") { resultsDiv.innerHTML = `<div class="empty-state">Type something to search.</div>`; return; }
  let results = [];
  if (typeFilter === "all" || typeFilter === "tasks") {
    tasks.filter((t) => t.ownerUid === myUid()).forEach((t) => {
      const done = !!(myDay().taskCompletions || {})[t.id];
      if (statusFilter === "completed" && !done) return;
      if (statusFilter === "active" && done) return;
      if (query && !t.title.toLowerCase().includes(query) && !t.category.toLowerCase().includes(query)) return;
      results.push({ type: "Task", title: t.title, text: `Category: ${t.category}`, completed: done });
    });
  }
  if (typeFilter === "all" || typeFilter === "notes") {
    sharedNotes.forEach((n) => {
      if (statusFilter === "completed" || statusFilter === "active") return;
      if (query && !n.text.toLowerCase().includes(query)) return;
      results.push({ type: "Note", title: `From ${n.authorUid === myUid() ? "Me" : n.authorName}`, text: n.text, completed: false });
    });
  }
  if (typeFilter === "all" || typeFilter === "memories") {
    [...userMemories, ...APP_CONFIG.memories].forEach((m) => {
      if (statusFilter === "completed" || statusFilter === "active") return;
      const t = `${m.title || ""} ${m.text || ""} ${m.caption || ""}`.toLowerCase();
      if (query && !t.includes(query)) return;
      results.push({ type: "Memory", title: m.title || "Untitled", text: m.text || m.caption || "", completed: false });
    });
  }
  if (!results.length) { resultsDiv.innerHTML = `<div class="empty-state">No results found.</div>`; return; }
  resultsDiv.innerHTML = "";
  results.forEach((r) => {
    const el = document.createElement("div");
    el.className = "search-result-item";
    el.innerHTML = `<p class="sr-type">${r.type}</p><p class="sr-title ${r.completed ? "sr-completed" : ""}">${escapeHtml(r.title)}</p>${r.text ? `<p class="sr-text">${escapeHtml(r.text)}</p>` : ""}`;
    resultsDiv.appendChild(el);
  });
}

/* =========================================================================
   SHARED GOALS
   ========================================================================= */
function renderSharedGoals() {
  const list = $("#shared-goals-list");
  if (!list) return;
  list.innerHTML = "";
  const goals = sharedGoals.filter((g) => !g.isWeeklyChecklist);
  if (!goals.length) { list.innerHTML = `<p class="tiny-note" style="margin:0;">No shared goals yet.</p>`; return; }
  goals.forEach((g) => {
    const el = document.createElement("div");
    el.className = "shared-goal-card";
    const dateStr = g.targetDate ? new Date(g.targetDate).toLocaleDateString(undefined, { month: "short", day: "numeric" }) : "No date";
    el.innerHTML = `
      <div class="shared-goal-header"><div><h3 class="shared-goal-title">${escapeHtml(g.title)}</h3><p class="shared-goal-meta">By ${escapeHtml(g.createdByUid === myUid() ? "you" : (g.createdByName || ""))} • Target: ${dateStr}</p></div></div>
      <p class="shared-goal-desc">${escapeHtml(g.description)}</p>
      <div class="shared-goal-progress-wrap"><div class="sg-progress-track"><div class="sg-progress-bar" style="width:${g.progress}%"></div></div><div class="sg-progress-text">${g.progress}%</div></div>
      <div class="shared-goal-actions"><div class="sg-btn-group"><button class="sg-prog-btn" data-gid="${g.id}" data-val="-10">-10%</button><button class="sg-prog-btn" data-gid="${g.id}" data-val="10">+10%</button></div>${g.createdByUid === myUid() ? `<button class="sg-del" data-gid="${g.id}">Delete</button>` : ""}</div>`;
    list.appendChild(el);
  });
  $all(".sg-prog-btn").forEach((btn) => btn.addEventListener("click", async (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (!currentSpace || !myUid()) return;
    const g = sharedGoals.find((x) => x.id === btn.dataset.gid);
    if (!g) { showToast("This goal is no longer available."); return; }
    const next = Math.max(0, Math.min(100, (Number(g.progress) || 0) + parseInt(btn.dataset.val, 10)));
    btn.disabled = true;
    try {
      await Data.updateGoalProgress(currentSpace.id, g.id, next);
      if (next === 100) playSound("success");
    } catch (error) {
      console.error("Shared goal progress update failed", error);
      showToast(error?.code === "permission-denied" ? "Firebase permission blocked this goal." : "Couldn't update progress. Please try again.");
    } finally {
      btn.disabled = false;
    }
  }));
  $all(".sg-del").forEach((btn) => btn.addEventListener("click", async () => {
    if (await confirmDialog("Delete this shared goal?")) await Data.deleteGoal(currentSpace.id, btn.dataset.gid);
  }));
}
function openSharedGoalForm() {
  $("#shared-goal-title-input").value = ""; $("#shared-goal-desc-input").value = ""; $("#shared-goal-date-input").value = "";
  $("#shared-goal-form-overlay").hidden = false;
}
function closeSharedGoalForm() { $("#shared-goal-form-overlay").hidden = true; }
async function saveSharedGoalForm() {
  const title = $("#shared-goal-title-input").value.trim();
  if (!title) { showToast("Title is required"); return; }
  await Data.addGoal(currentSpace.id, myUid(), myName(), {
    title, description: $("#shared-goal-desc-input").value.trim(), targetDate: $("#shared-goal-date-input").value
  });
  closeSharedGoalForm();
}

/* =========================================================================
   TODAY DASHBOARD
   ========================================================================= */
function renderToday() {
  const d = new Date();
  $("#today-date").textContent = d.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
  $("#today-focus-input").value = myDay().focus || "";
  renderRoutines(); renderHabits(); renderTaskGroups(); renderTinyWorld(); renderReminderCardText();
  renderMoodZonePicker(); renderPersonalTrackerMiniCard(); renderTodayWeeklyMini();
}

function renderTaskGroups() {
  const wrap = $("#task-groups");
  if (!wrap) return;
  wrap.innerHTML = "";
  const dayCompletions = myDay().taskCompletions || {};
  const p = partner();
  Object.keys(CATEGORY_META).forEach((cat) => {
    const group = document.createElement("div");
    group.className = "task-group";
    const meta = CATEGORY_META[cat];
    const list = tasks.filter((t) => t.category === cat && (t.ownerUid === myUid() || (t.visibility === "shared" && p && t.ownerUid === p.uid)));
    group.innerHTML = `<p class="task-group-title">${meta.label}</p><div class="task-list" data-cat="${cat}"></div>
      <div class="add-task-row">
        <input type="text" placeholder="Add a ${cat} task..." data-add-cat="${cat}">
        <select data-vis-cat="${cat}" style="background:var(--bg-deep);border:1px solid var(--card-border);border-radius:var(--radius-sm);color:var(--text);padding:0 5px;font-size:0.8rem;">
          <option value="private">🔒 Private</option>
          <option value="shared">🤝 Shared</option>
        </select>
        <button data-add-btn="${cat}">Add</button>
      </div>`;
    wrap.appendChild(group);
    const listEl = group.querySelector(".task-list");
    list.forEach((t) => listEl.appendChild(renderTaskItem(t, dayCompletions)));
    const input = group.querySelector(`[data-add-cat="${cat}"]`);
    const visSelect = group.querySelector(`[data-vis-cat="${cat}"]`);
    const btn = group.querySelector(`[data-add-btn="${cat}"]`);
    const addFn = async () => {
      const val = input.value.trim();
      if (!val) return;
      input.value = "";
      await Data.addTask(currentSpace.id, myUid(), { title: val, category: cat, visibility: visSelect.value });
    };
    btn.addEventListener("click", addFn);
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") addFn(); });
  });
}

function renderTaskItem(t, dayCompletions) {
  const isMine = t.ownerUid === myUid();
  const pendingKey = `${todayDate}:${t.id}`;
  const done = pendingTaskCompletions.has(pendingKey) ? pendingTaskCompletions.get(pendingKey) : !!dayCompletions[t.id];
  const row = document.createElement("div");
  row.className = "task-item" + (done ? " done" : "");
  row.innerHTML = `
    <button class="task-check" aria-label="Toggle complete" ${isMine ? "" : "disabled"}>✓</button>
    <input class="task-title" value="${escapeHtml(t.title)}" aria-label="Task title" ${isMine ? "" : "disabled"}>
    <span style="font-size:0.7rem; color:var(--text-muted); margin-right:5px;">${t.visibility === "shared" ? "🤝" : ""}${!isMine ? " 👀" : ""}</span>
    ${isMine ? `<button class="task-del" aria-label="Delete task">🗑️</button>` : ""}`;
  if (isMine) {
    row.querySelector(".task-check").addEventListener("click", async (event) => {
      event.preventDefault();
      event.stopPropagation();
      const check = event.currentTarget;
      const key = `${todayDate}:${t.id}`;
      const current = row.classList.contains("done");
      const next = !current;
      pendingTaskCompletions.set(key, next);
      row.classList.toggle("done", next);
      check.disabled = true;
      try {
        await toggleTask(t.id, next);
        // Keep the optimistic value until the realtime listener confirms it.
      } catch (error) {
        pendingTaskCompletions.delete(key);
        row.classList.toggle("done", current);
        console.error("Task check failed", error);
        showToast(error?.code === "permission-denied" ? "Firebase permission blocked this task." : "Couldn't save the check. Please try again.");
      } finally { check.disabled = false; }
    });
    row.querySelector(".task-title").addEventListener("change", (e) => {
      const val = e.target.value.trim() || t.title;
      Data.renameTask(currentSpace.id, t.id, val);
    });
    row.querySelector(".task-del").addEventListener("click", async () => {
      if (await confirmDialog("Delete this task?")) await Data.deleteTask(currentSpace.id, t.id);
    });
  }
  return row;
}

async function toggleTask(id, forcedDone = null) {
  const t = tasks.find((x) => x.id === id);
  if (!t || !currentSpace || !myUid()) return;
  const key = `${todayDate}:${id}`;
  const wasDone = !!(myDay().taskCompletions || {})[id];
  const willBeDone = forcedDone === null ? !wasDone : !!forcedDone;
  pendingTaskCompletions.set(key, willBeDone);
  // The completion itself is the important write. Do not let the optional
  // Tiny Wins counter make a perfectly valid check appear to fail.
  await Data.setTaskCompletion(currentSpace.id, todayDate, myUid(), id, willBeDone);
  try {
    await Data.bumpTotalWins(myUid(), willBeDone ? 1 : -1);
  } catch (error) {
    console.warn("Tiny Wins counter could not be updated; task completion was saved.", error);
  }
  if (willBeDone) { playSound("success"); reactToCompletion(t.category); }
}
function reactToCompletion(category) {
  const doneCount = Object.keys(myDay().taskCompletions || {}).length;
  let msg;
  if (category === "gym") msg = "Gym done? Respect. 🫡";
  else if (category === "work") msg = "One less thing on your mind.";
  else if (doneCount >= 4) msg = "Okayyy, productive human. I see you. 👀";
  else msg = "Look at you. One thing DONE. 🤍";
  showToast(msg);
}
function saveTodayFocusDebounced(text) {
  if (currentSpace) Data.saveTodayFocus(currentSpace.id, todayDate, myUid(), text);
}

const WORLD_STAGES = [
  { min: 0, name: "Seed", emoji: "🌱" }, { min: 5, name: "Plant", emoji: "🌿" },
  { min: 15, name: "Tree", emoji: "🌳" }, { min: 30, name: "Little House", emoji: "🏡" },
  { min: 50, name: "Tiny Neighborhood", emoji: "🌆" }, { min: 80, name: "Glowing World", emoji: "🌌" }
];
function getWorldStage(total) { let s = WORLD_STAGES[0]; for (const x of WORLD_STAGES) if (total >= x.min) s = x; return s; }
async function renderTinyWorld() {
  if (!currentUser) return;
  const userDoc = await Auth.getUserDoc(currentUser.uid);
  const total = (userDoc && userDoc.totalWins) || 0;
  const stage = getWorldStage(total);
  if (!$("#tw-stage-name")) return;
  $("#tw-stage-name").textContent = stage.name;
  $("#tw-visual").textContent = stage.emoji.repeat(Math.min(5, 1 + Math.floor(total / 20)));
  const next = WORLD_STAGES[WORLD_STAGES.indexOf(stage) + 1];
  $("#tw-hint").textContent = next ? `${next.min - total} more tiny wins to reach ${next.name} ${next.emoji}.` : "You've grown a whole little glowing world. 🌌";
}
function renderReminderCardText() {
  if (!$("#reminders-copy")) return;
  $("#reminders-copy").textContent = notifPrefs.enabled ? "Reminders are on. I'll nudge you gently at your set times while the app is open." : "Want me to remind you about your day?";
}

/* =========================================================================
   MOOD ZONE (Phase 3) — private daily journaling, opt-in Space sharing
   ========================================================================= */
let pendingMoodPick = null;
function renderMoodZonePicker() {
  const wrap = $("#mood-zone-picker");
  if (!wrap) return;
  wrap.innerHTML = "";
  MOOD_ZONE_OPTIONS.forEach((m) => {
    const btn = document.createElement("button");
    btn.className = "mood-card";
    btn.style.padding = "10px 4px";
    btn.innerHTML = `<span class="mc-emoji" style="font-size:1.5rem;">${m.emoji}</span><span class="mc-title" style="font-size:0.68rem;">${m.key}</span>`;
    btn.addEventListener("click", () => openMoodZoneForm(m));
    wrap.appendChild(btn);
  });
  renderMoodZoneStatus();
}
function renderMoodZoneStatus() {
  const el = $("#mood-zone-status");
  if (!el) return;
  if (todayPrivateMood && todayPrivateMood.mood) {
    const emoji = MOOD_ZONE_EMOJI_LOOKUP[todayPrivateMood.mood] || "";
    el.textContent = `Today: ${emoji} ${todayPrivateMood.mood} — ${todayPrivateMood.visibility === "shared" ? "shared with your Space" : "private"}. Tap an emoji to update.`;
  } else {
    el.textContent = "How are you feeling today?";
  }
}
function openMoodZoneForm(moodOption) {
  pendingMoodPick = moodOption;
  $("#mood-zone-form-emoji").textContent = moodOption.emoji;
  $("#mood-zone-form-title").textContent = `Feeling ${moodOption.key.toLowerCase()}?`;
  const existing = (todayPrivateMood && todayPrivateMood.mood === moodOption.key) ? todayPrivateMood : null;
  $("#mood-zone-intensity-input").value = existing ? (existing.intensity || 3) : 3;
  $("#mood-zone-intensity-val").textContent = $("#mood-zone-intensity-input").value;
  $("#mood-zone-reason-input").value = existing ? (existing.reason || "") : "";
  $("#mood-zone-note-input").value = existing ? (existing.note || "") : "";
  const vis = existing ? (existing.visibility || "private") : "private";
  $("#mood-vis-private-btn").classList.toggle("active", vis === "private");
  $("#mood-vis-shared-btn").classList.toggle("active", vis === "shared");
  $("#mood-zone-form-overlay").hidden = false;
}
function closeMoodZoneForm() { $("#mood-zone-form-overlay").hidden = true; }
async function saveMoodZoneForm() {
  if (!pendingMoodPick || !currentSpace) return;
  const visibility = $("#mood-vis-shared-btn").classList.contains("active") ? "shared" : "private";
  const data = {
    mood: pendingMoodPick.key,
    intensity: parseInt($("#mood-zone-intensity-input").value, 10),
    reason: $("#mood-zone-reason-input").value || null,
    note: $("#mood-zone-note-input").value.trim(),
    visibility
  };
  await Data.savePrivateMood(currentUser.uid, todayDate, data);
  if (visibility === "shared") {
    await Data.setSharedMoodStatus(currentSpace.id, todayDate, currentUser.uid, myName(), data);
  } else {
    await Data.clearSharedMoodStatus(currentSpace.id, todayDate, currentUser.uid).catch(() => {});
  }
  closeMoodZoneForm();
  showToast("Mood saved 🤍");
}

async function openMoodHistoryOverlay() {
  $("#mood-history-overlay").hidden = false;
  await loadMoodHistoryRange("week");
}
function closeMoodHistoryOverlay() { $("#mood-history-overlay").hidden = true; }
async function loadMoodHistoryRange(range) {
  $("#mood-history-week-btn").classList.toggle("active", range === "week");
  $("#mood-history-month-btn").classList.toggle("active", range === "month");
  const end = new Date();
  const start = new Date();
  start.setDate(start.getDate() - (range === "week" ? 6 : 29));
  const startStr = todayKey(start), endStr = todayKey(end);
  const moods = await Data.getMoodRange(currentUser.uid, startStr, endStr);
  const entries = Object.values(moods).sort((a, b) => (a.date || "").localeCompare(b.date || ""));

  const statsWrap = $("#mood-history-stats");
  const listWrap = $("#mood-history-list");
  if (!entries.length) {
    statsWrap.innerHTML = "";
    listWrap.innerHTML = `<div class="empty-state"><span class="ee">🌷</span>No mood check-ins in this range yet.</div>`;
    return;
  }
  const counts = {};
  let intensitySum = 0, intensityCount = 0, bestDay = null, bestIntensity = -1;
  entries.forEach((e) => {
    counts[e.mood] = (counts[e.mood] || 0) + 1;
    if (typeof e.intensity === "number") {
      intensitySum += e.intensity; intensityCount++;
      if (e.intensity > bestIntensity) { bestIntensity = e.intensity; bestDay = e.date; }
    }
  });
  const mostCommon = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  const avgIntensity = intensityCount ? (intensitySum / intensityCount).toFixed(1) : "—";
  const stats = [
    { num: entries.length, label: "Days logged" },
    { num: mostCommon ? `${MOOD_ZONE_EMOJI_LOOKUP[mostCommon[0]] || ""} ${mostCommon[0]}` : "—", label: "Most common" },
    { num: avgIntensity, label: "Avg intensity" },
    { num: bestDay ? new Date(bestDay).toLocaleDateString(undefined, { month: "short", day: "numeric" }) : "—", label: "Best mood day" }
  ];
  statsWrap.innerHTML = stats.map((s) => `<div class="week-stat"><div class="ws-num" style="font-size:1rem;">${s.num}</div><div class="ws-label">${s.label}</div></div>`).join("");

  listWrap.innerHTML = "";
  entries.slice().reverse().forEach((e) => {
    const row = document.createElement("div");
    row.className = "shared-note-item";
    const dLabel = new Date(e.date).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
    row.innerHTML = `<div class="shared-note-meta"><span>${MOOD_ZONE_EMOJI_LOOKUP[e.mood] || ""} ${escapeHtml(e.mood)}${e.intensity ? ` · ${e.intensity}/5` : ""}</span><span>${dLabel}</span></div>${e.reason ? `<p class="tiny-note" style="margin:2px 0;">${escapeHtml(e.reason)}</p>` : ""}${e.note ? `<p class="shared-note-text">${escapeHtml(e.note)}</p>` : ""}`;
    listWrap.appendChild(row);
  });
}

/* =========================================================================
   SHARED MOOD STATUS (Our Corner) — opt-in only, minimal record
   ========================================================================= */
function renderSharedMoods() {
  const card = $("#shared-mood-card");
  const list = $("#shared-mood-list");
  if (!card || !list) return;
  if (!sharedMoodsToday.length) { card.hidden = true; return; }
  card.hidden = false;
  list.innerHTML = "";
  sharedMoodsToday.forEach((m) => {
    const row = document.createElement("div");
    row.className = "invite-row";
    const name = m.uid === myUid() ? "You" : m.displayName;
    row.innerHTML = `<span>${MOOD_ZONE_EMOJI_LOOKUP[m.mood] || ""} ${escapeHtml(name)} — feeling ${escapeHtml((m.mood || "").toLowerCase())}${m.reason ? ` (${escapeHtml(m.reason)})` : ""}</span>`;
    list.appendChild(row);
  });
}

/* =========================================================================
   PERIOD TRACKER — PRIVATE (Phase 2). Estimates only, never medical fact.
   ========================================================================= */
function daysBetween(a, b) { return Math.round((new Date(b) - new Date(a)) / 86400000); }
function computePeriodSummary() {
  const cycles = periodCycles.slice().sort((a, b) => a.startDate.localeCompare(b.startDate));
  if (!cycles.length) return null;
  const latest = cycles[cycles.length - 1];
  const gaps = [];
  for (let i = 1; i < cycles.length; i++) gaps.push(daysBetween(cycles[i - 1].startDate, cycles[i].startDate));
  const avgCycleLength = gaps.length ? Math.round(gaps.reduce((a, b) => a + b, 0) / gaps.length) : null;
  const currentCycleDay = daysBetween(latest.startDate, todayKey()) + 1;
  let nextEstimate = null;
  if (avgCycleLength) { nextEstimate = new Date(latest.startDate); nextEstimate.setDate(nextEstimate.getDate() + avgCycleLength); }
  return { latest, avgCycleLength, currentCycleDay, nextEstimate, cycles: cycles.slice().reverse() };
}
function renderPersonalTrackerMiniCard() {
  const titleEl = $("#tracker-mini-title");
  const statusEl = $("#period-mini-status");
  if (!titleEl || !statusEl) return;
  if (trackerMode === "fitness") {
    titleEl.textContent = "🏋️ Fitness Tracker — Private";
    const summary = computeFitnessSummary();
    statusEl.textContent = summary ? `${summary.weekCount} workout${summary.weekCount === 1 ? "" : "s"} this week · streak ${summary.streak}d` : "Tap to log your first workout.";
  } else {
    titleEl.textContent = "🌸 Period Tracker — Private";
    const summary = computePeriodSummary();
    statusEl.textContent = summary ? `Cycle day ${summary.currentCycleDay}${summary.nextEstimate ? ` · next period estimated ${summary.nextEstimate.toLocaleDateString(undefined, { month: "short", day: "numeric" })}` : ""}` : "Tap to set up cycle tracking.";
  }
}
function renderPeriodView() {
  const summary = computePeriodSummary();
  const summaryEl = $("#period-summary");
  if (!summary) {
    summaryEl.innerHTML = `<p class="tiny-note" style="margin:0;">No cycles logged yet. Tap "Period started today" to begin tracking.</p>`;
  } else {
    summaryEl.innerHTML = `
      <div class="sd-stat-row"><span class="sd-stat-label">Current cycle day</span><span class="sd-stat-val">Day ${summary.currentCycleDay}</span></div>
      <div class="sd-stat-row"><span class="sd-stat-label">Last period started</span><span class="sd-stat-val">${new Date(summary.latest.startDate).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</span></div>
      <div class="sd-stat-row"><span class="sd-stat-label">Period duration</span><span class="sd-stat-val">${summary.latest.duration || 5} days</span></div>
      <div class="sd-stat-row"><span class="sd-stat-label">Average cycle length</span><span class="sd-stat-val">${summary.avgCycleLength ? `${summary.avgCycleLength} days` : "Need 2+ cycles"}</span></div>
      <div class="sd-stat-row"><span class="sd-stat-label">Next period</span><span class="sd-stat-val">${summary.nextEstimate ? `Estimated ${summary.nextEstimate.toLocaleDateString(undefined, { month: "short", day: "numeric" })}` : "Not enough history yet"}</span></div>`;
    $("#period-duration-input").value = summary.latest.duration || 5;
    $("#period-flow-input").value = summary.latest.flow || "medium";
    $("#period-symptoms-input").value = (summary.latest.symptoms || []).join(", ");
    $("#period-notes-input").value = summary.latest.notes || "";
  }
  const historyGrid = $("#period-history-list");
  historyGrid.innerHTML = "";
  if (!summary || !summary.cycles.length) {
    historyGrid.innerHTML = `<p class="tiny-note" style="margin:0;">No history yet.</p>`;
  } else {
    const flowEmoji = { light: "💧", medium: "💧💧", heavy: "💧💧💧" };
    summary.cycles.forEach((c) => {
      const card = document.createElement("div");
      card.className = "period-cycle-card";
      card.innerHTML = `
        <span class="pc-date">🌸 ${new Date(c.startDate).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}</span>
        <span class="pc-meta">${c.duration || 5} day${(c.duration || 5) === 1 ? "" : "s"} · ${flowEmoji[c.flow] || "💧💧"} ${escapeHtml(c.flow || "medium")}</span>
        ${c.symptoms && c.symptoms.length ? `<span class="pc-symptoms">${escapeHtml(c.symptoms.join(", "))}</span>` : ""}
        ${c.notes ? `<span class="pc-notes">${escapeHtml(c.notes)}</span>` : ""}`;
      const delBtn = document.createElement("button");
      delBtn.className = "pc-del";
      delBtn.textContent = "Delete";
      delBtn.addEventListener("click", async () => { if (await confirmDialog("Delete this cycle entry?")) await Data.deletePeriodCycle(currentUser.uid, c.id); });
      card.appendChild(delBtn);
      historyGrid.appendChild(card);
    });
  }
}
async function markPeriodStartedToday() {
  const ok = await confirmDialog("Log today as the start of a new period?");
  if (!ok) return;
  await Data.addPeriodCycle(currentUser.uid, { startDate: todayKey(), duration: 5, flow: "medium", notes: "", symptoms: [] });
  showToast("Logged 🌸");
}
async function savePeriodDetails() {
  const summary = computePeriodSummary();
  if (!summary) { showToast("Log a period start date first."); return; }
  const duration = parseInt($("#period-duration-input").value, 10) || 5;
  const flow = $("#period-flow-input").value;
  const symptoms = $("#period-symptoms-input").value.split(",").map((s) => s.trim()).filter(Boolean);
  const notes = $("#period-notes-input").value.trim();
  await Data.updatePeriodCycle(currentUser.uid, summary.latest.id, { duration, flow, symptoms, notes });
  showToast("Saved 🤍");
}

/* =========================================================================
   FITNESS TRACKER — PRIVATE. Alternative tracker slot to Period Tracker,
   chosen per-account in Settings (never a hardcoded identity rule).
   ========================================================================= */
function computeFitnessSummary() {
  if (!workouts.length) return null;
  const weekDates = last7Days().map((d) => todayKey(d));
  const weekCount = workouts.filter((w) => weekDates.includes(w.date)).length;
  const doneDates = new Set(workouts.map((w) => w.date));
  let streak = 0;
  const d = new Date();
  let ds = todayKey(d);
  if (!doneDates.has(ds)) { d.setDate(d.getDate() - 1); ds = todayKey(d); }
  while (doneDates.has(ds)) { streak++; d.setDate(d.getDate() - 1); ds = todayKey(d); }
  return { weekCount, streak, total: workouts.length };
}
const WORKOUT_TYPE_EMOJI = { strength: "🏋️", cardio: "🏃", flexibility: "🧘", sports: "⚽", other: "✨" };
function renderFitnessView() {
  const summary = computeFitnessSummary();
  const summaryEl = $("#fitness-summary");
  if (!summary) {
    summaryEl.innerHTML = `<p class="tiny-note" style="margin:0;">No workouts logged yet. Log your first one below.</p>`;
  } else {
    summaryEl.innerHTML = `
      <div class="sd-stat-row"><span class="sd-stat-label">This week</span><span class="sd-stat-val">${summary.weekCount} workout${summary.weekCount === 1 ? "" : "s"}</span></div>
      <div class="sd-stat-row"><span class="sd-stat-label">Current streak</span><span class="sd-stat-val">${summary.streak} day${summary.streak === 1 ? "" : "s"}</span></div>
      <div class="sd-stat-row"><span class="sd-stat-label">Total logged</span><span class="sd-stat-val">${summary.total}</span></div>`;
  }
  const grid = $("#workout-history-list");
  grid.innerHTML = "";
  if (!workouts.length) { grid.innerHTML = `<p class="tiny-note" style="margin:0;">No history yet.</p>`; return; }
  workouts.forEach((w) => {
    const card = document.createElement("div");
    card.className = "period-cycle-card";
    card.innerHTML = `
      <span class="pc-date">${WORKOUT_TYPE_EMOJI[w.type] || "✨"} ${escapeHtml(w.exercise)}</span>
      <span class="pc-meta">${new Date(w.date).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}${w.duration ? ` · ${w.duration} min` : ""} · ${escapeHtml(w.type)}</span>
      ${w.notes ? `<span class="pc-notes">${escapeHtml(w.notes)}</span>` : ""}`;
    const delBtn = document.createElement("button");
    delBtn.className = "pc-del";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", async () => { if (await confirmDialog("Delete this workout entry?")) await Data.deleteWorkout(currentUser.uid, w.id); });
    card.appendChild(delBtn);
    grid.appendChild(card);
  });
}
async function saveWorkoutForm() {
  const exercise = $("#workout-exercise-input").value.trim();
  if (!exercise) { showToast("Add an exercise name first."); return; }
  const type = $("#workout-type-input").value;
  const duration = parseInt($("#workout-duration-input").value, 10) || null;
  const notes = $("#workout-notes-input").value.trim();
  await Data.addWorkout(currentUser.uid, { date: todayKey(), exercise, type, duration, notes });
  $("#workout-exercise-input").value = ""; $("#workout-duration-input").value = ""; $("#workout-notes-input").value = "";
  showToast("Workout logged 💪");
}

async function setMyTrackerMode(mode) {
  if (mode === trackerMode) return;
  trackerMode = mode;
  applyTrackerNavMode(mode);
  $("#tracker-mode-period-btn").classList.toggle("active", mode === "period");
  $("#tracker-mode-fitness-btn").classList.toggle("active", mode === "fitness");
  renderPersonalTrackerMiniCard();
  await Data.setTrackerMode(currentUser.uid, mode).catch(() => {});
  // If the tracker tab happened to be open, snap it to the newly chosen mode.
  if (getActiveViewId() === "period" || getActiveViewId() === "fitness") switchView(mode);
}

/* =========================================================================
   TODAY — WEEKLY MINI SUMMARY
   ========================================================================= */
async function renderTodayWeeklyMini() {
  const wrap = $("#today-weekly-mini-stats");
  if (!wrap || !currentSpace) return;
  const days = last7Days();
  const startStr = todayKey(days[0]), endStr = todayKey(days[6]);
  const byDate = await Data.getDayRange(currentSpace.id, startStr, endStr, myUid());
  let daysActive = 0, totalDone = 0;
  days.forEach((d) => {
    const dd = byDate[todayKey(d)];
    const mine = dd && dd.users ? dd.users[myUid()] : null;
    if (!mine) return;
    const count = Object.keys(mine.taskCompletions || {}).length;
    if (count > 0) daysActive++;
    totalDone += count;
  });
  wrap.innerHTML = `<p class="tiny-note" style="margin:0;">${daysActive}/7 days active this week · ${totalDone} tasks completed. Tap to see the full breakdown.</p>`;
}

/* =========================================================================
   WEEKLY PROGRESS + MOOD HISTORY (Us tab) — from real day docs
   ========================================================================= */
function last7Days() { const days = []; for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push(d); } return days; }

async function renderWeekStats() {
  if (!currentSpace) return;
  const days = last7Days();
  const startStr = todayKey(days[0]), endStr = todayKey(days[6]);
  const byDate = await Data.getDayRange(currentSpace.id, startStr, endStr, myUid());
  const moodsByDate = await Data.getMoodRange(currentUser.uid, startStr, endStr);
  let tasksCompleted = 0, gymDays = 0, workDone = 0, personalDone = 0, moodCheckins = Object.keys(moodsByDate).length;
  days.forEach((d) => {
    const dStr = todayKey(d);
    const dayDoc = byDate[dStr];
    const mine = dayDoc && dayDoc.users ? dayDoc.users[myUid()] : null;
    if (!mine) return;
    const ids = Object.keys(mine.taskCompletions || {});
    tasksCompleted += ids.length;
    let hasGym = false;
    ids.forEach((tid) => {
      const t = tasks.find((x) => x.id === tid);
      if (!t) return;
      if (t.category === "gym") hasGym = true;
      if (t.category === "work") workDone++;
      if (t.category === "personal") personalDone++;
    });
    if (hasGym) gymDays++;
  });
  const stats = [
    { num: tasksCompleted, label: "Tasks completed" }, { num: gymDays, label: "Gym days" },
    { num: workDone, label: "Work tasks" }, { num: personalDone, label: "Personal tasks" },
    { num: moodCheckins, label: "Mood check-ins" }, { num: tasksCompleted, label: "Tiny wins" }
  ];
  const wrap = $("#week-stats");
  if (!wrap) return;
  wrap.innerHTML = stats.map((s) => `<div class="week-stat"><div class="ws-num">${s.num}</div><div class="ws-label">${s.label}</div></div>`).join("");
  const daysShownUp = Object.values(byDate).filter((d) => d.users && d.users[myUid()] && Object.keys(d.users[myUid()].taskCompletions || {}).length > 0).length;
  const encourageEl = document.createElement("p");
  encourageEl.className = "tiny-note";
  encourageEl.style.marginTop = "10px";
  encourageEl.textContent = daysShownUp > 0 ? `You showed up ${daysShownUp} day${daysShownUp === 1 ? "" : "s"} this week. That's something worth being proud of.` : "This week is just getting started. Every small thing counts.";
  const card = wrap.closest(".week-card");
  const old = card.querySelector(".tiny-note");
  if (old) old.remove();
  card.appendChild(encourageEl);
}

/* Small weekly mood strip in Our Corner — reads the PRIVATE mood collection
   (only your own entries, rendered only in your own session). */
async function renderMoodHistory() {
  if (!currentUser) return;
  const days = last7Days();
  const wrap = $("#mood-history");
  if (!wrap) return;
  const startStr = todayKey(days[0]), endStr = todayKey(days[6]);
  const moodsByDate = await Data.getMoodRange(currentUser.uid, startStr, endStr);
  wrap.innerHTML = "";
  if (!Object.keys(moodsByDate).length) { wrap.innerHTML = `<div class="empty-state"><span class="ee">🤍</span>Your first Mood Zone check-in will appear here.</div>`; return; }
  days.forEach((d) => {
    const key = todayKey(d);
    const entry = moodsByDate[key];
    const emoji = entry ? MOOD_ZONE_EMOJI_LOOKUP[entry.mood] : null;
    const row = document.createElement("div");
    row.className = "mh-row";
    const label = d.toLocaleDateString(undefined, { weekday: "short" });
    if (emoji) {
      row.innerHTML = `<button data-date="${key}"><span>${label}</span><span>${emoji}</span></button>`;
      row.querySelector("button").addEventListener("click", () => showToast(`${d.toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" })}: felt ${entry.mood}${entry.intensity ? ` (${entry.intensity}/5)` : ""}`));
    } else {
      row.innerHTML = `<span>${label}</span><span style="color:var(--text-muted)">—</span>`;
    }
    wrap.appendChild(row);
  });
}

/* =========================================================================
   THINKING OF YOU
   ========================================================================= */
function renderPings() {
  const feed = $("#thinking-of-you-feed");
  if (!feed) return;
  feed.innerHTML = "";
  if (!recentPings.length) return;
  recentPings.forEach((p) => {
    const el = document.createElement("div");
    el.className = "ping-item";
    const name = p.uid === myUid() ? "You" : p.displayName;
    const t = p.createdAt?.toDate ? p.createdAt.toDate().toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) : "just now";
    el.textContent = `💭 ${name} was thinking of you — ${t}`;
    feed.appendChild(el);
  });
}

/* =========================================================================
   CALM MODE
   ========================================================================= */
let calmInterval = null, calmSecondsLeft = 0, breathCycleTimer = null;
function openCalmMode() {
  $("#calm-overlay").hidden = false; $("#calm-timer").hidden = true; $("#calm-end-message").hidden = true;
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
  breathCycleTimer = setInterval(() => { i = (i + 1) % words.length; wordEl.textContent = words[i]; }, profile.animations ? 2666 : 4000);
}
function startCalmTimer(seconds) {
  clearInterval(calmInterval);
  calmSecondsLeft = seconds;
  $("#calm-timer").hidden = false;
  updateCalmTimerText();
  calmInterval = setInterval(() => { calmSecondsLeft--; updateCalmTimerText(); if (calmSecondsLeft <= 0) { clearInterval(calmInterval); finishCalm(); } }, 1000);
}
function updateCalmTimerText() { const m = Math.floor(calmSecondsLeft / 60), s = calmSecondsLeft % 60; $("#calm-timer").textContent = `${m}:${s.toString().padStart(2, "0")} remaining`; }
function finishCalm() { clearInterval(breathCycleTimer); $("#calm-end-message").hidden = false; $("#calm-timer").hidden = true; $("#calm-stop-btn").textContent = "Close"; playSound("success"); }
function stopCalmMode() { clearInterval(calmInterval); clearInterval(breathCycleTimer); $("#calm-overlay").hidden = true; $("#calm-stop-btn").textContent = "Stop"; }

/* =========================================================================
   NIGHT CHECK-IN
   ========================================================================= */
let selectedNightMood = null;
function openNightCheckin() {
  selectedNightMood = null;
  $all("#night-mood-scale button").forEach((b) => b.classList.remove("active"));
  $("#night-tomorrow-input").value = "";
  $("#night-end-message").hidden = true;
  const doneIds = Object.keys(myDay().taskCompletions || {});
  const listEl = $("#night-completed-list");
  listEl.innerHTML = doneIds.length
    ? doneIds.map((tid) => { const t = tasks.find((x) => x.id === tid); return t ? `<div class="nc-item">${CATEGORY_META[t.category]?.icon || "•"} ${escapeHtml(t.title)}</div>` : ""; }).join("")
    : `<div class="nc-item">Nothing marked yet — and that's okay.</div>`;
  $("#night-overlay").hidden = false;
}
function closeNightCheckin() { $("#night-overlay").hidden = true; }
async function saveNightCheckin() {
  await Data.saveNightCheckin(currentSpace.id, todayDate, myUid(), {
    mood: selectedNightMood,
    tomorrow: $("#night-tomorrow-input").value.trim(),
    completed: Object.keys(myDay().taskCompletions || {}).map((tid) => tasks.find((x) => x.id === tid)?.title).filter(Boolean)
  });
  $("#night-end-message").hidden = false;
  playSound("success");
  setTimeout(closeNightCheckin, 1600);
}

/* =========================================================================
   REMINDERS / NOTIFICATIONS (local, device-only — not shared/relationship data)
   ========================================================================= */
const REMINDER_LABELS = { morning: "☀️ Morning", work: "💼 Work time", gym: "🏋️ Gym time", night: "🌙 Night" };
function renderReminderTimeGrid() {
  const wrap = $("#reminder-time-grid");
  wrap.innerHTML = "";
  Object.keys(REMINDER_LABELS).forEach((key) => {
    const row = document.createElement("div");
    row.className = "reminder-time-item";
    row.innerHTML = `<span>${REMINDER_LABELS[key]}</span><input type="time" value="${notifPrefs.times[key]}" data-time-key="${key}">`;
    row.querySelector("input").addEventListener("change", (e) => { notifPrefs.times[key] = e.target.value; LocalPrefs.save("notifPrefs", notifPrefs); });
    wrap.appendChild(row);
  });
}
async function enableNotifications() {
  if (!("Notification" in window)) { showToast("Your browser doesn't support notifications."); return; }
  try {
    const perm = await Notification.requestPermission();
    notifPrefs.enabled = perm === "granted";
    LocalPrefs.save("notifPrefs", notifPrefs);
    $("#setting-notif-status").textContent = notifPrefs.enabled ? "Enabled. I'll nudge you gently while the app is open or installed." : "Permission was not granted, so reminders are off.";
    if (notifPrefs.enabled) { showToast("Reminders are on 🤍"); renderReminderCardText(); }
  } catch (e) { showToast("Couldn't enable notifications on this browser."); }
}
function checkReminders() {
  if (!notifPrefs.enabled || !("Notification" in window) || Notification.permission !== "granted") return;
  const now = new Date();
  const hhmm = now.toTimeString().slice(0, 5);
  const stamp = todayKey() + "_" + hhmm;
  if (stamp === LocalPrefs.load("lastFiredMinute", "")) return;
  Object.entries(notifPrefs.times).forEach(([key, time]) => {
    if (time === hhmm) {
      const msgs = { morning: "Good morning. Pick one thing and start there. 🤍", work: "Work time — one task at a time.", gym: "Gym time. You don't have to crush it, just show up. 🏋️", night: "Before you sleep — come do your tiny check-in. 🌙" };
      try { new Notification("Pick What You Need 🤍", { body: msgs[key] || "Just checking in on you." }); playSound("notify"); } catch (e) {}
      LocalPrefs.save("lastFiredMinute", stamp);
    }
  });
}

/* =========================================================================
   SETTINGS (theme/sound/animations — device UI prefs only)
   ========================================================================= */
function openSettings() {
  $("#setting-auto-theme").checked = profile.autoTheme;
  $("#setting-sound").checked = profile.sound;
  $("#setting-animations").checked = profile.animations;
  $("#setting-reduced-motion").checked = profile.reducedMotion;
  renderThemeSwatches();
  renderReminderTimeGrid();
  $("#setting-notif-status").textContent = notifPrefs.enabled ? "Enabled." : "Not enabled yet.";
  renderMemberDependentUI();
  $("#tracker-mode-period-btn").classList.toggle("active", trackerMode === "period");
  $("#tracker-mode-fitness-btn").classList.toggle("active", trackerMode === "fitness");
  $("#settings-overlay").hidden = false;
}
function closeSettings() { $("#settings-overlay").hidden = true; }
function renderThemeSwatches() { $all(".theme-swatch").forEach((btn) => btn.classList.toggle("active", btn.dataset.theme === profile.theme)); }

/* =========================================================================
   INIT
   ========================================================================= */
function bindEvents() {
  initAuthGateEvents();
  bindSpaceSettingsEvents();

  $("#mood-modal-close").addEventListener("click", closeMoodModal);
  $("#mood-overlay").addEventListener("click", (e) => { if (e.target.id === "mood-overlay") closeMoodModal(); });
  $("#letter-modal-close").addEventListener("click", closeLetter);
  $("#letter-overlay").addEventListener("click", (e) => { if (e.target.id === "letter-overlay") closeLetter(); });
  $("#surprise-btn").addEventListener("click", triggerSurprise);

  $("#add-daily-connection-btn").addEventListener("click", openDcForm);
  $("#dc-form-close").addEventListener("click", closeDcForm);
  $("#dc-form-overlay").addEventListener("click", (e) => { if (e.target.id === "dc-form-overlay") closeDcForm(); });
  $("#dc-save-btn").addEventListener("click", saveDcForm);

  $("#add-routine-btn").addEventListener("click", () => openRoutineForm());
  $("#routine-form-close").addEventListener("click", closeRoutineForm);
  $("#routine-form-overlay").addEventListener("click", (e) => { if (e.target.id === "routine-form-overlay") closeRoutineForm(); });
  $("#routine-save-btn").addEventListener("click", saveRoutineForm);

  $("#search-btn-desktop").addEventListener("click", openSearch);
  $("#search-btn-mobile").addEventListener("click", openSearch);
  $("#search-close-btn").addEventListener("click", closeSearch);
  $("#search-overlay").addEventListener("click", (e) => { if (e.target.id === "search-overlay") closeSearch(); });
  $("#search-input").addEventListener("input", performSearch);
  $("#filter-status").addEventListener("change", performSearch);
  $("#filter-type").addEventListener("change", performSearch);

  $("#add-habit-btn").addEventListener("click", openHabitForm);
  $("#habit-form-close").addEventListener("click", closeHabitForm);
  $("#habit-form-overlay").addEventListener("click", (e) => { if (e.target.id === "habit-form-overlay") closeHabitForm(); });
  $("#habit-save-btn").addEventListener("click", saveHabitForm);

  $("#add-weekly-goal-btn").addEventListener("click", async () => {
    const input = $("#weekly-goal-input");
    const val = input.value.trim();
    if (!val) return;
    input.value = "";
    await Data.addGoal(currentSpace.id, myUid(), myName(), { title: val, isWeeklyChecklist: true });
  });
  $("#weekly-goal-input").addEventListener("keydown", (e) => { if (e.key === "Enter") $("#add-weekly-goal-btn").click(); });

  $("#my-update-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const text = e.target.value.trim();
      if (text) Data.setMyDailyConnection(currentSpace.id, todayDate, myUid(), myName(), { type: "Today's little message", text });
    }
  });
  $("#my-update-text").addEventListener("click", () => {
    Data.setMyDailyConnection(currentSpace.id, todayDate, myUid(), myName(), { type: "Today's little message", text: "" });
  });

  $("#add-note-btn").addEventListener("click", openNoteForm);
  $("#note-form-close").addEventListener("click", closeNoteForm);
  $("#note-form-overlay").addEventListener("click", (e) => { if (e.target.id === "note-form-overlay") closeNoteForm(); });
  $("#note-save-btn").addEventListener("click", saveNoteForm);

  $("#add-shared-goal-btn").addEventListener("click", openSharedGoalForm);
  $("#shared-goal-form-close").addEventListener("click", closeSharedGoalForm);
  $("#shared-goal-form-overlay").addEventListener("click", (e) => { if (e.target.id === "shared-goal-form-overlay") closeSharedGoalForm(); });
  $("#shared-goal-save-btn").addEventListener("click", saveSharedGoalForm);

  $("#add-memory-btn").addEventListener("click", openMemoryForm);
  $("#memory-form-close").addEventListener("click", closeMemoryForm);
  $("#memory-form-overlay").addEventListener("click", (e) => { if (e.target.id === "memory-form-overlay") closeMemoryForm(); });
  $("#memory-save-btn").addEventListener("click", saveMemoryFromForm);
  $("#memory-search-input").addEventListener("input", (e) => renderMemories(e.target.value));

  $("#thinking-of-you-btn").addEventListener("click", async () => {
    await Data.sendPing(currentSpace.id, myUid(), myName());
    showToast("Sent 💭");
  });

  // Mood Zone (Phase 3)
  $("#mood-zone-form-close").addEventListener("click", closeMoodZoneForm);
  $("#mood-zone-form-overlay").addEventListener("click", (e) => { if (e.target.id === "mood-zone-form-overlay") closeMoodZoneForm(); });
  $("#mood-zone-intensity-input").addEventListener("input", (e) => { $("#mood-zone-intensity-val").textContent = e.target.value; });
  $("#mood-vis-private-btn").addEventListener("click", () => { $("#mood-vis-private-btn").classList.add("active"); $("#mood-vis-shared-btn").classList.remove("active"); });
  $("#mood-vis-shared-btn").addEventListener("click", () => { $("#mood-vis-shared-btn").classList.add("active"); $("#mood-vis-private-btn").classList.remove("active"); });
  $("#mood-zone-save-btn").addEventListener("click", saveMoodZoneForm);
  $("#mood-zone-history-btn").addEventListener("click", openMoodHistoryOverlay);
  $("#mood-history-close").addEventListener("click", closeMoodHistoryOverlay);
  $("#mood-history-overlay").addEventListener("click", (e) => { if (e.target.id === "mood-history-overlay") closeMoodHistoryOverlay(); });
  $("#mood-history-week-btn").addEventListener("click", () => loadMoodHistoryRange("week"));
  $("#mood-history-month-btn").addEventListener("click", () => loadMoodHistoryRange("month"));

  // Period Tracker (Phase 2, private)
  $("#open-period-tracker-btn").addEventListener("click", () => switchView(trackerMode));
  $("#period-started-btn").addEventListener("click", markPeriodStartedToday);
  $("#period-save-details-btn").addEventListener("click", savePeriodDetails);

  // Fitness Tracker (alternative to Period Tracker)
  $("#workout-save-btn").addEventListener("click", saveWorkoutForm);

  // Personal tracker mode toggle (Settings)
  $("#tracker-mode-period-btn").addEventListener("click", () => setMyTrackerMode("period"));
  $("#tracker-mode-fitness-btn").addEventListener("click", () => setMyTrackerMode("fitness"));

  // Today weekly mini-summary -> jump to full Week view
  $("#today-view-week-btn").addEventListener("click", () => switchView("week"));

  $("#calm-mode-btn").addEventListener("click", openCalmMode);
  $("#calm-stop-btn").addEventListener("click", stopCalmMode);
  $all("#calm-durations .chip").forEach((chip) => chip.addEventListener("click", () => {
    $all("#calm-durations .chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    startCalmTimer(parseInt(chip.dataset.seconds, 10));
  }));

  $("#night-checkin-btn").addEventListener("click", openNightCheckin);
  $("#night-close-btn").addEventListener("click", closeNightCheckin);
  $all("#night-mood-scale button").forEach((b) => b.addEventListener("click", () => {
    selectedNightMood = b.dataset.mood;
    $all("#night-mood-scale button").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
  }));
  $("#night-save-btn").addEventListener("click", saveNightCheckin);

  let focusDebounce;
  $("#today-focus-input").addEventListener("input", (e) => {
    clearTimeout(focusDebounce);
    focusDebounce = setTimeout(() => saveTodayFocusDebounced(e.target.value.trim()), 500);
  });

  $("#enable-reminders-btn").addEventListener("click", enableNotifications);
  $("#skip-reminders-btn").addEventListener("click", () => showToast("No worries — you can turn these on anytime in Settings."));

  $("#settings-btn-desktop").addEventListener("click", openSettings);
  $("#settings-btn-mobile").addEventListener("click", openSettings);
  $("#settings-close-btn").addEventListener("click", closeSettings);

  $all(".theme-swatch").forEach((btn) => btn.addEventListener("click", () => {
    profile.theme = btn.dataset.theme;
    LocalPrefs.save("profile", profile);
    applyTheme(); renderThemeSwatches();
  }));
  $("#setting-auto-theme").addEventListener("change", (e) => { profile.autoTheme = e.target.checked; LocalPrefs.save("profile", profile); applyTheme(); });
  $("#setting-sound").addEventListener("change", (e) => { profile.sound = e.target.checked; LocalPrefs.save("profile", profile); });
  $("#setting-animations").addEventListener("change", (e) => { profile.animations = e.target.checked; LocalPrefs.save("profile", profile); applyMotionPrefs(); });
  $("#setting-reduced-motion").addEventListener("change", (e) => { profile.reducedMotion = e.target.checked; LocalPrefs.save("profile", profile); applyMotionPrefs(); });
  $("#setting-notif-btn").addEventListener("click", enableNotifications);

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    closeMoodModal(); closeLetter(); closeSettings(); closeNightCheckin(); closeMemoryForm();
    closeDcForm(); closeRoutineForm(); closeHabitForm(); closeNoteForm(); closeSharedGoalForm(); closeSearch();
    closeMoodZoneForm(); closeMoodHistoryOverlay();
    if (!$("#calm-overlay").hidden) stopCalmMode();
  });
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => console.warn("Service worker registration failed — offline support may be limited."));
  }
}

function init() {
  applyTheme();
  applyMotionPrefs();
  buildNav();
  bindEvents();
  registerServiceWorker();
  setInterval(checkReminders, 30000);
  setInterval(applyTheme, 5 * 60000);
  renderAuthMode();
}
document.addEventListener("DOMContentLoaded", init);
