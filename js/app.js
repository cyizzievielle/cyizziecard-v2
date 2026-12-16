/**
 * cyizziecard v2 — Application Engine
 * Handles themes, audio player, CAS lyric deck, sip lab, midnight jar, and canvas particles.
 */
(() => {
  "use strict";

// ===== EDIT THESE =====
const EMAIL = "cyizzie@email.com";
const USERNAME = "cyizzie";
const DISCORD_USER_ID = "776022128092774410";
const DISCORD_PROFILE_URL = `https://discord.com/users/${DISCORD_USER_ID}`;

// ganti kalau mau:
const DISCORD_INVITE = DISCORD_PROFILE_URL;
const WEBSITE_URL = "https://littlethingsbycisa.tech";
const PORTFOLIO_URL = "https://cyizzievielle.github.io/cyizzie-portofolio/index.html";
// ======================

// year + email
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("emailText").textContent = EMAIL;
document.getElementById("emailText2").textContent = EMAIL;

// toast
const toast = document.getElementById("toast");
let toastT;
const showToast = (msg) => {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastT);
  toastT = setTimeout(() => toast.classList.remove("show"), 1200);
};

// copy email
document.getElementById("copyBtn")?.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(EMAIL); showToast("copied ✓"); }
  catch (e) { showToast("copy failed"); }
});

// copy username
document.getElementById("copyUserBtn")?.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(USERNAME); showToast("username copied ✓"); }
  catch (e) { showToast("copy failed"); }
});

// share
document.getElementById("shareBtn")?.addEventListener("click", async () => {
  try {
    const url = location.href;
    if (navigator.share) {
      await navigator.share({ title: document.title, url });
      showToast("shared ✓");
    } else {
      await navigator.clipboard.writeText(url);
      showToast("link copied ✓");
    }
  } catch (e) {
    showToast("share canceled");
  }
});

// ===== THEME ARCHIVE (Gen-Z Aesthetic Switcher) =====
const themePicker = document.getElementById("themePicker");
const moodBtn = document.getElementById("moodBtn");
const themeTriggerDot = document.getElementById("themeTriggerDot");
const themeTriggerText = document.getElementById("themeTriggerText");
const themeTriggerIcon = document.getElementById("themeTriggerIcon");
const themeOptions = document.querySelectorAll(".themeOption");
const mMoodBtn = document.getElementById("mMoodBtn");

const themes = ["monochrome", "strawberry-matcha", "aurora", "pixel", "kidcore", "liquid-glass", "glassmorph", "terminal", "y2k", "vaporwave", "material", "handdrawn", "bauhaus", "manga"];
const themeMeta = {
  "strawberry-matcha": {
    label: "strawberry matcha 🍓🍵",
    shortName: "strawberry matcha",
    mobileIcon: "🍓",
    triggerIcon: "🍓🍵",
    pillText: "calm nights • matcha",
    toast: "theme: strawberry matcha 🍓🍵",
    accent: "#ff7597",
    sip: {
      title: "sip lab 🍓🍵",
      drink: "strawberry matcha mix",
      slider1: "🍓 Sweetness",
      slider2: "🍵 Matcha",
      color1: "#ff7597",
      color2: "#88c278",
      glowColor1: "rgba(255, 117, 151",
      glowColor2: "rgba(136, 194, 120",
      emojis: ["🥤", "🍓", "🍵", "✨", "🫧"],
      toast: "delicious strawberry matcha sip! 🍓🍵"
    }
  },
  "monochrome": {
    label: "midnight monochrome 📼🖤",
    shortName: "CAS monochrome",
    mobileIcon: "📼",
    triggerIcon: "📼🖤",
    pillText: "calm nights • noir",
    toast: "theme: CAS noir monochrome 📼🖤",
    accent: "#ffffff",
    sip: {
      title: "midnight brew 📼☕",
      drink: "noir espresso latte",
      slider1: "☕ Espresso Roast",
      slider2: "🥛 Steamed Milk",
      color1: "#ffffff",
      color2: "#555555",
      glowColor1: "rgba(255, 255, 255",
      glowColor2: "rgba(160, 160, 160",
      emojis: ["☕", "📼", "🖤", "✨", "☁️"],
      toast: "warm midnight coffee sip... ☕🖤"
    }
  },
  "pixel": {
    label: "pixel mode 👾",
    shortName: "pixel mode",
    mobileIcon: "👾",
    triggerIcon: "👾🕹️",
    pillText: "calm nights • 8-bit",
    pillText: "calm nights • 8-bit lofi",
    toast: "theme: pixel mode 👾🕹️",
    accent: "#00f5ff",
    accent: "#38bdf8",
    sip: {
      title: "potion lab 👾🧪",
      drink: "8-bit mana elixir",
      slider1: "💖 HP Elixir",
      slider2: "⚡ Mana Surge",
      color1: "#ff007f",
      color2: "#00f5ff",
      glowColor1: "rgba(255, 0, 127",
      glowColor2: "rgba(0, 245, 255",
      emojis: ["🧪", "👾", "💖", "⚡", "🕹️"],
      color1: "#c084fc",
      color2: "#38bdf8",
      glowColor1: "rgba(192, 132, 252",
      glowColor2: "rgba(56, 189, 248",
      emojis: ["🧪", "👾", "✨", "⚡", "🕹️"],
      toast: "8-bit mana potion consumed! +100 HP 👾🧪"
    }
  },
  "aurora": {
    label: "aurora peaks 🏔️🌌",
    shortName: "aurora peaks",
    mobileIcon: "🌌",
    triggerIcon: "🏔️🌌",
    pillText: "calm nights • aurora",
    toast: "theme: aurora peaks 🏔️🌌",
    accent: "#5eead4",
    sip: {
      title: "summit thermos 🏔️🍵",
      drink: "glacier mint cocoa",
      slider1: "🌌 Aurora Mint",
      slider2: "🍫 Warm Cocoa",
      color1: "#5eead4",
      color2: "#a78bfa",
      glowColor1: "rgba(94, 234, 212",
      glowColor2: "rgba(167, 139, 250",
      emojis: ["🌌", "🏔️", "✨", "🌲", "🍵"],
      toast: "warm cocoa under the northern lights 🌌🍵"
    }
  },
  "liquid-glass": {
    label: "liquid glass 💧✨",
    shortName: "liquid glass",
    mobileIcon: "💧",
    triggerIcon: "💧✨",
    pillText: "calm nights • liquid",
    toast: "theme: liquid glass 💧✨",
    accent: "#7dd3fc",
    sip: {
      title: "glass bottle 💧🫧",
      drink: "sparkling yuzu water",
      slider1: "💧 Sparkle",
      slider2: "🍋 Yuzu",
      color1: "#7dd3fc",
      color2: "#fde68a",
      glowColor1: "rgba(125, 211, 252",
      glowColor2: "rgba(253, 230, 138",
      emojis: ["💧","🫧","✨","🧊","🌊"],
      toast: "crisp, cold, glassy sip 💧🫧"
    }
  },
  "glassmorph": {
    label: "glassmorphism 🔮🫧",
    shortName: "glassmorphism",
    mobileIcon: "🔮",
    triggerIcon: "🔮🫧",
    pillText: "calm nights • frosted",
    toast: "theme: glassmorphism 🔮🫧",
    accent: "#f0abfc",
    sip: {
      title: "frosted bar 🔮🍸",
      drink: "butterfly pea lemonade",
      slider1: "🔮 Butterfly Pea",
      slider2: "🍋 Lemon",
      color1: "#8b5cf6",
      color2: "#f472b6",
      glowColor1: "rgba(139, 92, 246",
      glowColor2: "rgba(244, 114, 182",
      emojis: ["🔮","🫧","💜","✨","🍸"],
      toast: "it changed color! magic sip 🔮✨"
    }
  },
  "terminal": {
    label: "terminal >_",
    shortName: "terminal",
    mobileIcon: "💻",
    triggerIcon: ">_",
    pillText: "user@cyizzie:~$ online",
    toast: "theme: terminal >_",
    accent: "#33ff66",
    sip: {
      title: "$ brew --coffee",
      drink: "black coffee.exe",
      slider1: "☕ caffeine_level",
      slider2: "🔋 uptime",
      color1: "#33ff66",
      color2: "#0f3d1a",
      glowColor1: "rgba(51, 255, 102",
      glowColor2: "rgba(15, 61, 26",
      emojis: ["☕","💾","⌨️","🟩","0️⃣"],
      toast: "> coffee loaded. compiling feelings... done ✓"
    }
  },
  "y2k": {
    label: "y2k chrome 💿🦋",
    shortName: "y2k chrome",
    mobileIcon: "💿",
    triggerIcon: "💿🦋",
    pillText: "online • 2000 vibes",
    toast: "theme: y2k chrome 💿🦋",
    accent: "#ff7ad9",
    sip: {
      title: "juice bar 💿🧃",
      drink: "bubblegum slushie",
      slider1: "🦋 Bubblegum",
      slider2: "💎 Blue Ice",
      color1: "#ff7ad9",
      color2: "#7dd3fc",
      glowColor1: "rgba(255, 122, 217",
      glowColor2: "rgba(125, 211, 252",
      emojis: ["💿","🦋","💖","⭐","📟"],
      toast: "sooo fetch slushie sip 💿💖"
    }
  },
  "vaporwave": {
    label: "vaporwave 🌴🌅",
    shortName: "vaporwave",
    mobileIcon: "🌴",
    triggerIcon: "🌴🌅",
    pillText: "ａｅｓｔｈｅｔｉｃ • online",
    toast: "theme: vaporwave 🌴🌅",
    accent: "#ff71ce",
    sip: {
      title: "mall food court 🌴🥤",
      drink: "arizona tea (99¢)",
      slider1: "🌴 Peach",
      slider2: "🐬 Ice",
      color1: "#ff71ce",
      color2: "#01cdfe",
      glowColor1: "rgba(255, 113, 206",
      glowColor2: "rgba(1, 205, 254",
      emojis: ["🌴","🐬","🗿","🌅","💾"],
      toast: "ｓｉｐ ｓｉｐ ｓｉｐ 🌴🐬"
    }
  },
  "material": {
    label: "material you 🎨🌸",
    shortName: "material you",
    mobileIcon: "🎨",
    triggerIcon: "🎨🌸",
    pillText: "calm days • material",
    toast: "theme: material you 🎨🌸",
    accent: "#6750a4",
    sip: {
      title: "café 🎨☕",
      drink: "lavender oat latte",
      slider1: "💜 Lavender",
      slider2: "🥛 Oat Milk",
      color1: "#6750a4",
      color2: "#ffd8e4",
      glowColor1: "rgba(103, 80, 164",
      glowColor2: "rgba(255, 216, 228",
      emojis: ["🎨","💜","🌸","☕","✨"],
      toast: "smooth lavender latte 💜☕"
    }
  },
  "handdrawn": {
    label: "hand drawn ✏️📒",
    shortName: "hand drawn",
    mobileIcon: "✏️",
    triggerIcon: "✏️📒",
    pillText: "doodling • online",
    toast: "theme: hand drawn ✏️📒",
    accent: "#e4572e",
    sip: {
      title: "sketchbook ✏️🧃",
      drink: "crayon fruit punch",
      slider1: "🖍️ Crayon Red",
      slider2: "🖊️ Ballpoint Blue",
      color1: "#e4572e",
      color2: "#2d6cdf",
      glowColor1: "rgba(228, 87, 46",
      glowColor2: "rgba(45, 108, 223",
      emojis: ["✏️","📒","🖍️","⭐","💭"],
      toast: "scribbled a happy sip ✏️💭"
    }
  },
  "bauhaus": {
    label: "bauhaus 🔴🟦🔺",
    shortName: "bauhaus",
    mobileIcon: "🔺",
    triggerIcon: "🔴🟦🔺",
    pillText: "form • function • online",
    toast: "theme: bauhaus 🔴🟦🔺",
    accent: "#d62828",
    sip: {
      title: "studio canteen 🔺☕",
      drink: "black tea, no sugar",
      slider1: "🔴 Strong",
      slider2: "🟦 Hot",
      color1: "#d62828",
      color2: "#1d3c8f",
      glowColor1: "rgba(214, 40, 40",
      glowColor2: "rgba(29, 60, 143",
      emojis: ["🔴","🟦","🔺","⬛","🟡"],
      toast: "geometric sip. perfectly balanced 🔺"
    }
  },
  "manga": {
    label: "manga 💥📖",
    shortName: "manga",
    mobileIcon: "💥",
    triggerIcon: "💥📖",
    pillText: "next chapter • online",
    toast: "theme: manga 💥📖",
    accent: "#e10600",
    sip: {
      title: "konbini 💥🥤",
      drink: "melon soda",
      slider1: "🍈 Melon",
      slider2: "🧊 Fizz",
      color1: "#3fbf5f",
      color2: "#ffffff",
      glowColor1: "rgba(63, 191, 95",
      glowColor2: "rgba(255, 255, 255",
      emojis: ["💥","📖","⚡","💢","✨"],
      toast: "ＳＩＰ！ドン！💥"
    }
  },
  "kidcore": {
    label: "kidcore 🧸🌈",
    shortName: "kidcore",
    mobileIcon: "🧸",
    triggerIcon: "🧸🌈",
    pillText: "calm nights • retro",
    toast: "theme: kidcore 🧸🌈",
    accent: "#ffd166",
    sip: {
      title: "bubble juice 🧸🧃",
      drink: "rainbow gummy fizz",
      slider1: "🍬 Bubblegum Pop",
      slider2: "🍋 Fizzy Soda",
      color1: "#ff4d6d",
      color2: "#ffd166",
      glowColor1: "rgba(255, 77, 109",
      glowColor2: "rgba(255, 209, 102",
      emojis: ["🧃", "🧸", "🌈", "🍬", "⭐"],
      toast: "fizzy bubblegum sip! 🧸🧃"
    }
  }
};

let activeThemeKey = "monochrome";

// Sip Lab Elements
const strawSlider = document.getElementById("strawSlider");
const matchaSlider = document.getElementById("matchaSlider");
const strawVal = document.getElementById("strawVal");
const matchaVal = document.getElementById("matchaVal");
const sipCup = document.getElementById("sipCup");
const sipBtn = document.getElementById("sipBtn");
const sipLabTitle = document.getElementById("sipLabTitle");
const slider1Label = document.getElementById("slider1Label");
const slider2Label = document.getElementById("slider2Label");

function updateSipLab() {
  if (!strawSlider || !matchaSlider || !sipCup) return;
  const s = parseInt(strawSlider.value, 10);
  const m = parseInt(matchaSlider.value, 10);
  if (strawVal) strawVal.textContent = `${s}%`;
  if (matchaVal) matchaVal.textContent = `${m}%`;
  sipCup.style.setProperty("--straw-pct", `${s}%`);

  const info = themeMeta[activeThemeKey] || themeMeta["monochrome"];
  if (info && info.sip) {
    sipCup.style.background = `linear-gradient(90deg, ${info.sip.color1} ${s}%, ${info.sip.color2} ${s}%)`;
    const glow1 = (s / 100 * 0.38).toFixed(2);
    const glow2 = (m / 100 * 0.35).toFixed(2);
    document.body.style.setProperty("--glow-1", `${info.sip.glowColor1}, ${glow1})`);
    document.body.style.setProperty("--glow-2", `${info.sip.glowColor2}, ${glow2})`);
  }
}

function updateSipLabTheme(theme) {
  const info = themeMeta[theme] || themeMeta["monochrome"];
  if (!info || !info.sip) return;
  if (sipLabTitle) sipLabTitle.textContent = info.sip.title;
  if (sipCup) {
    sipCup.textContent = info.sip.drink;
    sipCup.style.background = `linear-gradient(90deg, ${info.sip.color1} var(--straw-pct, 50%), ${info.sip.color2} var(--straw-pct, 50%))`;
  }
  if (slider1Label) slider1Label.textContent = info.sip.slider1;
  if (slider2Label) slider2Label.textContent = info.sip.slider2;
  if (strawSlider) strawSlider.style.accentColor = info.sip.color1;
  if (matchaSlider) matchaSlider.style.accentColor = info.sip.color2;
  updateSipLab();
}

strawSlider?.addEventListener("input", updateSipLab);
matchaSlider?.addEventListener("input", updateSipLab);

sipBtn?.addEventListener("click", () => {
  if (!sipCup) return;
  sipCup.classList.add("sipped");
  setTimeout(() => sipCup.classList.remove("sipped"), 300);
  const rect = sipBtn.getBoundingClientRect();
  const info = themeMeta[activeThemeKey] || themeMeta["monochrome"];
  const emojis = info?.sip?.emojis || ["☕", "📼", "🖤", "✨", "☁️"];
  spawnFloatingEmoji(rect.left + rect.width / 2, rect.top, emojis);
  playChord();
  showToast(info?.sip?.toast || "warm midnight coffee sip... ☕🖤");
});

function setTheme(theme) {
  if (!themeMeta[theme]) theme = "monochrome";
  activeThemeKey = theme;
  [...document.body.classList]
    .filter((c) => c.startsWith("theme-") || c === "mood-green")
    .forEach((c) => document.body.classList.remove(c));
  document.body.classList.add(`theme-${theme}`);
  document.body.style.removeProperty("--glow-1");
  document.body.style.removeProperty("--glow-2");
  localStorage.setItem("cy_theme_v2", theme);
  localStorage.setItem("cy_theme", theme);

  const info = themeMeta[theme];
  if (themeTriggerText) themeTriggerText.textContent = info.shortName;
  if (themeTriggerIcon) themeTriggerIcon.textContent = info.triggerIcon || info.mobileIcon;
  if (themeTriggerDot) {
    themeTriggerDot.style.background = info.accent;
    themeTriggerDot.style.boxShadow = `0 0 10px ${info.accent}`;
  }
  if (mMoodBtn) mMoodBtn.title = info.label;

  const livePill = document.querySelector(".topline .pill");
  if (livePill) {
    livePill.innerHTML = `<span class="live"></span> ${info.pillText}`;
  }

  // Update active state in dropdown
  themeOptions.forEach(opt => {
    const optTheme = opt.getAttribute("data-theme");
    opt.classList.toggle("active", optTheme === theme);
  });

  // Pixel theme extras
  const isPixel = theme === "pixel";
  const pixelDot = document.getElementById("pixelModeDot");
  const pixelWm = document.getElementById("pixelWatermark");
  if (pixelDot) pixelDot.style.display = isPixel ? "inline-block" : "none";
  if (pixelWm) pixelWm.style.display = isPixel ? "block" : "none";

  // Update Sip Lab per theme
  updateSipLabTheme(theme);

  // Close dropdown if open
  themePicker?.classList.remove("open");
}

let savedTheme = localStorage.getItem("cy_theme_v2") || localStorage.getItem("cy_theme");
if (!savedTheme || savedTheme === "strawberry-matcha" || !themeMeta[savedTheme]) {
  savedTheme = "monochrome";
  localStorage.setItem("cy_theme_v2", "monochrome");
}
function switchThemeWithRipple(theme, event, fallbackEl) {
  if (theme === activeThemeKey) {
    themePicker?.classList.remove("open");
    return;
  }

  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;

  if (event && typeof event.clientX === "number" && (event.clientX || event.clientY)) {
    x = event.clientX;
    y = event.clientY;
  } else {
    const el = fallbackEl || moodBtn;
    if (el) {
      const r = el.getBoundingClientRect();
      x = r.left + r.width / 2;
      y = r.top + r.height / 2;
    }
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reducedMotion) {
    setTheme(theme);
    themePicker?.classList.remove("open");
    return;
  }

  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  const transition = document.startViewTransition(() => {
    setTheme(theme);
    themePicker?.classList.remove("open");
  });

  transition.ready.then(() => {
    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${endRadius}px at ${x}px ${y}px)`
        ]
      },
      {
        duration: 580,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        pseudoElement: "::view-transition-new(root)"
      }
    );
  }).catch(() => {});
}

setTheme(savedTheme);

// Toggle dropdown
moodBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  themePicker?.classList.toggle("open");
});

// Mobile mood button toggles dropdown too
mMoodBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  themePicker?.classList.toggle("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Select theme from dropdown
themeOptions.forEach(opt => {
  opt.addEventListener("click", (e) => {
    e.stopPropagation();
    const theme = opt.getAttribute("data-theme");
    switchThemeWithRipple(theme, e, opt);
    showToast(themeMeta[theme].toast);
  });
  opt.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      opt.click();
    }
  });
});

// Close on click outside & Escape
document.addEventListener("click", (e) => {
  if (!themePicker?.contains(e.target)) {
    themePicker?.classList.remove("open");
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    themePicker?.classList.remove("open");
  }
});

// typewriter (cool, minimal, cas vibe)
const lines = [
  "userwholovecas.",
  "quiet logs.",
  "calm nights.",
  "minimal noise.",
  "listening to cas.",
  "midnight atmosphere.",
  "stay gentle."
];
const typeEl = document.getElementById("typeText");
let li = 0, ci = 0, deleting = false;
function tick() {
  const current = lines[li];
  if (!deleting) {
    typeEl.textContent = current.slice(0, ci++);
    if (ci > current.length) {
      deleting = true;
      setTimeout(tick, 900);
      return;
    }
  } else {
    typeEl.textContent = current.slice(0, ci--);
    if (ci < 0) {
      deleting = false;
      li = (li + 1) % lines.length;
      ci = 0;
    }
  }
  setTimeout(tick, deleting ? 26 : 40);
}
tick();

// live clock with seconds & timezone
const clockEl = document.getElementById("clock");
const pad = (n) => String(n).padStart(2, "0");
function updateClock() {
  const d = new Date();
  clockEl.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())} WIB 🌙`;
}
setInterval(updateClock, 1000);
updateClock();

// guest note (localStorage)
const noteInput = document.getElementById("noteInput");
const noteSaved = document.getElementById("noteSaved");
const clearNoteBtn = document.getElementById("clearNoteBtn");

function renderSavedNote(text) {
  if (!noteSaved) return;
  if (text) {
    noteSaved.textContent = `“${text}”`;
    noteSaved.classList.remove("empty");
    if (clearNoteBtn) clearNoteBtn.style.display = "inline-flex";
  } else {
    noteSaved.textContent = "no notes pinned yet • write something soft 🌙";
    noteSaved.classList.add("empty");
    if (clearNoteBtn) clearNoteBtn.style.display = "none";
  }
}

const savedNote = localStorage.getItem("cy_note") || "";
renderSavedNote(savedNote);

function saveCurrentNote() {
  if (!noteInput) return;
  const v = noteInput.value.trim();
  if (!v) { showToast("write a note first"); return; }
  localStorage.setItem("cy_note", v);
  renderSavedNote(v);
  noteInput.value = "";
  showToast("note pinned ✓");
  playChord();
}

document.getElementById("saveNoteBtn")?.addEventListener("click", saveCurrentNote);
noteInput?.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    saveCurrentNote();
  }
});

clearNoteBtn?.addEventListener("click", () => {
  localStorage.removeItem("cy_note");
  renderSavedNote("");
  showToast("note cleared");
  playPop();
});

// Contact interactive copy clicks
document.getElementById("copyContactEmailBtn")?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    showToast("email copied ✓");
    playPop();
  } catch (e) {
    showToast("copy failed");
  }
});

document.getElementById("copyContactDiscordBtn")?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("776022128092774410");
    showToast("discord ID copied ✓");
    playPop();
  } catch (e) {
    showToast("copy failed");
  }
});

// scroll progress + top button
const topBtn = document.getElementById("topBtn");
const updateProgress = () => {
  const doc = document.documentElement;
  const scrolled = doc.scrollTop;
  const height = doc.scrollHeight - doc.clientHeight;
  const p = height > 0 ? (scrolled / height) * 100 : 0;
  document.documentElement.style.setProperty("--progress", p + "%");
  topBtn.classList.toggle("show", scrolled > 420);
};
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();
topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ===== NAV HIGHLIGHT (SYNC DESKTOP + MOBILE) =====
const navAll = Array.from(document.querySelectorAll("[data-nav]"));
const secIds = ["top", "aboutCard", "social", "extras", "music"];
const secEls = secIds.map(id => document.getElementById(id)).filter(Boolean);

function setActiveAll(id) {
  navAll.forEach(a => a.classList.toggle("active", a.dataset.nav === id));
}

const io = new IntersectionObserver((entries) => {
  const visible = entries.filter(e => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
  if (visible[0]) setActiveAll(visible[0].target.id);
}, { threshold: [0.2, 0.35, 0.5] });
secEls.forEach(el => io.observe(el));
setActiveAll("top");

// ===== NOW PLAYING & ALBUM GALLERY DATA =====
const trackList = [
  {
    title: "Keep On Loving You",
    artist: "Cigarettes After Sex",
    album: "Cigarettes After Sex",
    year: "2015",
    cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e023c7b93e728351de613fe816b",
    spotifyId: "5VYBergVrUDcb8QyEg70cF",
    audio: "assets/audio/keep_on_loving_you.mp3"
  },
  {
    title: "Apocalypse",
    artist: "Cigarettes After Sex",
    album: "Cigarettes After Sex",
    year: "2017",
    cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e026b701428ed4c6e053902174a",
    spotifyId: "0yc6Gst2xkRu0eMLeRMGCX",
    audio: "assets/audio/apocalypse.mp3"
  },
  {
    title: "Touch",
    artist: "Cigarettes After Sex",
    album: "Cigarettes After Sex",
    year: "2019",
    cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e028324db1ae37be249aed887e7",
    spotifyId: "1v7ptGUBS2DbbRmfIG0hU2",
    audio: "assets/audio/touch.mp3"
  },
  {
    title: "K.",
    artist: "Cigarettes After Sex",
    album: "Cigarettes After Sex",
    year: "2017",
    cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02dfed999f959177dfc4f33cdc",
    spotifyId: "2xGjfbXZnI8uQDhukoQURQ",
    audio: "assets/audio/k.mp3"
  },
  {
    title: "Sunsetz",
    artist: "Cigarettes After Sex",
    album: "Cigarettes After Sex",
    year: "2017",
    cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e026b701428ed4c6e053902174a",
    spotifyId: "1OJhOioMqidSWYx0O30hBS",
    audio: "assets/audio/sunsetz.mp3"
  },
  {
    title: "Sweet",
    artist: "Cigarettes After Sex",
    album: "Cigarettes After Sex",
    year: "2017",
    cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e026b701428ed4c6e053902174a",
    spotifyId: "4VxgNjIxoyvvYDqBVyP53n",
    audio: "assets/audio/sweet.mp3"
  },
  {
    title: "Each Time You Fall In Love",
    artist: "Cigarettes After Sex",
    album: "Cigarettes After Sex",
    year: "2017",
    cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e026b701428ed4c6e053902174a",
    spotifyId: "6YbqjyoqQx9p13IndkOzeP",
    audio: "assets/audio/each_time_you_fall_in_love.mp3"
  },
  {
    title: "Heavenly",
    artist: "Cigarettes After Sex",
    album: "Cigarettes After Sex",
    year: "2019",
    cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e028324db1ae37be249aed887e7",
    spotifyId: "1HxY20WxyNEiuJPC9M0Iis",
    audio: "assets/audio/heavenly.mp3"
  }
];

const nowBar = document.getElementById("nowBar");
const npCoverImg = document.getElementById("npCoverImg");
const npAlbum = document.getElementById("npAlbum");
const npSub = document.getElementById("npSub");
const npCollapse = document.getElementById("npCollapse");
const npNext = document.getElementById("npNext");
const npPlayBtn = document.getElementById("npPlayBtn");

const activeCoverImg = document.getElementById("activeCoverImg");
const activeAlbumBadge = document.getElementById("activeAlbumBadge");
const activeTitle = document.getElementById("activeTitle");
const activeArtist = document.getElementById("activeArtist");
const openSpotifyBtn = document.getElementById("openSpotifyBtn");
const mainSpotifyIframe = document.getElementById("mainSpotifyIframe");
const playNowBtn = document.getElementById("playNowBtn");
const tracklistGrid = document.getElementById("tracklistGrid");

// Audio Player Engine state
const bgAudio = document.getElementById("bgAudio");
let isPlaying = false;

let currentTrackIdx = parseInt(localStorage.getItem("cy_track") || "0", 10) || 0;

if (bgAudio && trackList[currentTrackIdx]) {
  bgAudio.src = trackList[currentTrackIdx].audio || "assets/audio/music.mp3";
}

function renderTracklist() {
  if (!tracklistGrid) return;
  tracklistGrid.innerHTML = trackList.map((t, idx) => `
    <div class="trackItem ${idx === currentTrackIdx ? 'active' : ''}" data-idx="${idx}">
      <div class="trackThumb">
        <img src="${t.cover}" alt="${t.title}" loading="lazy" onerror="this.onerror=null; this.src='assets/images/pp.jpg';" />
      </div>
      <div class="trackMeta">
        <div class="trackItemTitle">${t.title}</div>
        <div class="trackItemAlbum">${t.album} • ${t.year}</div>
      </div>
      <div class="trackPlayIndicator">${idx === currentTrackIdx ? '▶' : '♫'}</div>
    </div>
  `).join("");

  tracklistGrid.querySelectorAll(".trackItem").forEach(item => {
    item.addEventListener("click", () => {
      const idx = parseInt(item.dataset.idx, 10);
      selectTrack(idx);
      playAudioTrack(true);
      playPop();
    });
  });
}

function selectTrack(idx, showNotification = true) {
  currentTrackIdx = idx % trackList.length;
  const t = trackList[currentTrackIdx];
  localStorage.setItem("cy_track", String(currentTrackIdx));

  // Update Now Playing Bar (Disc Cover, Song Title on top, Artist + Year below)
  if (npCoverImg) npCoverImg.src = t.cover;
  if (npAlbum) npAlbum.textContent = t.title;
  if (npSub) npSub.textContent = `${t.artist} • ${t.year}`;

  // Update Active Spotlight in Music Section
  if (activeCoverImg) activeCoverImg.src = t.cover;
  if (activeAlbumBadge) activeAlbumBadge.textContent = `${t.album} • ${t.year}`;
  if (activeTitle) activeTitle.textContent = t.title;
  if (activeArtist) activeArtist.textContent = t.artist;
  if (openSpotifyBtn) openSpotifyBtn.href = `https://open.spotify.com/track/${t.spotifyId}`;
  if (mainSpotifyIframe) mainSpotifyIframe.src = `https://open.spotify.com/embed/track/${t.spotifyId}`;

  // Update Active Highlight in Tracklist
  if (tracklistGrid) {
    tracklistGrid.querySelectorAll(".trackItem").forEach((item, i) => {
      const isActive = i === currentTrackIdx;
      item.classList.toggle("active", isActive);
      const ind = item.querySelector(".trackPlayIndicator");
      if (ind) ind.textContent = isActive ? '▶' : '♫';
    });
  }

  if (showNotification) {
    showToast(`track: ${t.title} ♫`);
  }

  if (isPlaying) {
    playAudioTrack(true);
  }
}

renderTracklist();
selectTrack(currentTrackIdx, false);

const ICON_PLAY_SVG = '<svg class="uiIco" viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
const ICON_PAUSE_SVG = '<svg class="uiIco" viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>';
const ICON_MINUS_SVG = '<svg class="uiIco" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>';
const ICON_PLUS_SVG = '<svg class="uiIco" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>';

// Sync UI states with native audio events
bgAudio?.addEventListener("play", () => {
  isPlaying = true;
  nowBar?.classList.remove("paused");
  if (npPlayBtn) npPlayBtn.innerHTML = ICON_PAUSE_SVG;
});

bgAudio?.addEventListener("pause", () => {
  isPlaying = false;
  nowBar?.classList.add("paused");
  if (npPlayBtn) npPlayBtn.innerHTML = ICON_PLAY_SVG;
});

function playAudioTrack(showNotice = true) {
  if (!bgAudio) return;
  const t = trackList[currentTrackIdx];
  const targetAudio = t.audio || `assets/audio/${t.title.toLowerCase().replace(/[^a-z0-9]/g, "_")}.mp3`;

  if (!bgAudio.src || !bgAudio.src.endsWith(targetAudio)) {
    bgAudio.src = targetAudio;
  }

  const p = bgAudio.play();
  if (p !== undefined) {
    p.then(() => {
      if (showNotice) showToast(`playing: ${t.title} ♫`);
    }).catch((err) => {
      console.warn("Primary audio failed, fallback to music.mp3:", err);
      if (!bgAudio.src.endsWith("assets/audio/music.mp3")) {
        bgAudio.src = "assets/audio/music.mp3";
        bgAudio.play().then(() => {
          if (showNotice) showToast(`playing: ${t.title} ♫`);
        }).catch(() => {
          // Online backup stream
          bgAudio.src = "https://archive.org/download/apocalypse-cigarettes-after-sex/Cigarettes%20After%20Sex%20-%20Apocalypse.mp3";
          bgAudio.play().then(() => {
            if (showNotice) showToast(`playing: ${t.title} ♫`);
          }).catch(() => {
            handleNoAudio();
          });
        });
      } else {
        handleNoAudio();
      }
    });
  }
}

function handleNoAudio() {
  isPlaying = false;
  nowBar?.classList.add("paused");
  if (npPlayBtn) npPlayBtn.innerHTML = ICON_PLAY_SVG;
  showToast("Gagal memutar audio ♫");
}

function pauseAudioTrack() {
  if (!bgAudio) return;
  bgAudio.pause();
}

// Play / Pause toggle
npPlayBtn?.addEventListener("click", () => {
  if (!bgAudio.paused && isPlaying) {
    pauseAudioTrack();
    showToast("paused");
  } else {
    playAudioTrack(true);
  }
  playPop();
});

// Hero "play music" button
document.getElementById("heroPlayBtn")?.addEventListener("click", () => {
  playAudioTrack(true);
  playPop();
});

// Music section "▶ listen here" button
playNowBtn?.addEventListener("click", () => {
  playAudioTrack(true);
  playPop();
});

// Clicking Now Playing info scrolls to Spotify music section
document.getElementById("npNowLeft")?.addEventListener("click", () => {
  mainSpotifyIframe?.scrollIntoView({ behavior: "smooth", block: "center" });
  showToast(`Cigarettes After Sex — ${trackList[currentTrackIdx].title} ♫`);
});

// Auto next track when song finishes
bgAudio?.addEventListener("ended", () => {
  selectTrack(currentTrackIdx + 1);
  playAudioTrack(true);
});

npNext?.addEventListener("click", () => {
  selectTrack(currentTrackIdx + 1);
  if (isPlaying) {
    playAudioTrack(true);
  } else {
    playChord();
  }
});

const collapsed = localStorage.getItem("cy_np_collapsed") === "1";
if (collapsed) {
  nowBar.classList.add("collapsed");
  npCollapse.innerHTML = ICON_PLUS_SVG;
}
npCollapse.addEventListener("click", () => {
  nowBar.classList.toggle("collapsed");
  const isC = nowBar.classList.contains("collapsed");
  localStorage.setItem("cy_np_collapsed", isC ? "1" : "0");
  npCollapse.innerHTML = isC ? ICON_PLUS_SVG : ICON_MINUS_SVG;
  playPop();
});

// ===== MOBILE RIGHT DRAWER (SINGLE) =====
const mDrawerEl = document.getElementById("mDrawer");
const mBackdropEl = document.getElementById("mBackdrop");
const mCloseEl = document.getElementById("mClose");
const mMenuBtnEl = document.getElementById("mMenuBtn");

function openDrawer() {
  if (!mDrawerEl) return;
  mDrawerEl.classList.add("open");
  mDrawerEl.setAttribute("aria-hidden", "false");
  document.body.classList.add("menuOpen");
  document.body.style.overflow = "hidden";
  playPop();
}
function closeDrawer() {
  if (!mDrawerEl) return;
  mDrawerEl.classList.remove("open");
  mDrawerEl.setAttribute("aria-hidden", "true");
  document.body.classList.remove("menuOpen");
  document.body.style.overflow = "";
}

mMenuBtnEl?.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  mDrawerEl?.classList.contains("open") ? closeDrawer() : openDrawer();
});
mBackdropEl?.addEventListener("click", closeDrawer);
mCloseEl?.addEventListener("click", closeDrawer);

document.querySelectorAll(".mSheet a").forEach(a => {
  a.addEventListener("click", closeDrawer);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && mDrawerEl?.classList.contains("open")) closeDrawer();
});

document.getElementById("mCtaBtn")?.addEventListener("click", () => {
  closeDrawer();
  window.open(DISCORD_INVITE, "_blank", "noopener");
});

document.getElementById("mGlobeBtn")?.addEventListener("click", () => {
  window.open(WEBSITE_URL, "_blank", "noopener");
});

// ===== WEB AUDIO CHIMES (Pure native synth, zero external deps) =====
let soundEnabled = localStorage.getItem("cy_sound") !== "0";
let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

function playChime(freq = 528, duration = 0.28, gainVal = 0.05) {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    if (ctx.state === "suspended") ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(gainVal, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) { }
}

function playChord() {
  playChime(659.25, 0.35, 0.05); // E5
  setTimeout(() => playChime(830.61, 0.4, 0.05), 65); // G#5
  setTimeout(() => playChime(987.77, 0.5, 0.04), 130); // B5
}

function playPop() {
  playChime(784, 0.16, 0.04);
}

const soundBtn = document.getElementById("soundBtn");
const mSoundBtn = document.getElementById("mSoundBtn");

const ICON_VOL_ON = '<svg class="uiIco" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
const ICON_VOL_OFF = '<svg class="uiIco" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';

function renderSoundButtons(enabled) {
  if (soundBtn) soundBtn.innerHTML = enabled ? `${ICON_VOL_ON}<span>sound on</span>` : `${ICON_VOL_OFF}<span>muted</span>`;
  if (mSoundBtn) mSoundBtn.innerHTML = enabled ? ICON_VOL_ON : ICON_VOL_OFF;
}

function setSoundState(enabled) {
  soundEnabled = enabled;
  localStorage.setItem("cy_sound", enabled ? "1" : "0");
  renderSoundButtons(enabled);
  showToast(enabled ? "sound enabled ♫" : "sound muted");
  if (enabled) playChord();
}

renderSoundButtons(soundEnabled);
setSoundState(soundEnabled);

soundBtn?.addEventListener("click", () => setSoundState(!soundEnabled));
mSoundBtn?.addEventListener("click", () => setSoundState(!soundEnabled));

// ===== FLOATING EMOJI CLICK REACTION =====
function spawnFloatingEmoji(x, y, emojiList) {
  const emojis = emojiList || ["🍓", "🍵", "✨", "🌸", "💖"];
  const count = 3 + Math.floor(Math.random() * 3);
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "floating-reaction";
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.setProperty("--dx", `${(Math.random() - 0.5) * 80}px`);
    el.style.setProperty("--rot", `${(Math.random() - 0.5) * 60}deg`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1250);
  }
}

document.addEventListener("click", (e) => {
  if (e.target.closest("input, textarea, button, a")) return;
  spawnFloatingEmoji(e.clientX, e.clientY);
  playPop();
});

// ===== AVATAR & SPARKLE INTERACTIVE CELEBRATION =====
const avatarEl = document.querySelector(".pp");
avatarEl?.addEventListener("click", (e) => {
  const rect = avatarEl.getBoundingClientRect();
  const emojis = activeThemeKey === "monochrome"
    ? ["🖤", "📼", "✨", "☁️", "🤍"]
    : ["💖", "🍓", "🍵", "✨", "🌸"];
  spawnFloatingEmoji(rect.left + rect.width / 2, rect.top + rect.height / 2, emojis);
  playChord();
  showToast(activeThemeKey === "monochrome"
    ? "cyizzie: calm nights, minimal noise • CAS vibe 📼🖤"
    : "cyizzie: thanks for dropping by my quiet corner 🍓🍵✨");
});

const heroSparkleEl = document.querySelector(".heroSparkle");
heroSparkleEl?.addEventListener("click", () => {
  const rect = heroSparkleEl.getBoundingClientRect();
  const emojis = activeThemeKey === "monochrome" 
    ? ["✨", "⟡", "⭐", "🖤", "☁️"] 
    : ["✨", "⟡", "⭐", "🌸", "🍓"];
  spawnFloatingEmoji(rect.left + rect.width / 2, rect.top, emojis);
  playChime(987.77, 0.45, 0.05);
});

// ===== CAS LYRIC DECK =====
const casLyrics = [
  {
    lyric: "It's leading me on, every time we touch<br />Leading me on, every time it hurts",
    song: "Touch",
    album: "Cry • 2019",
    cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e028324db1ae37be249aed887e7"
  },
  {
    lyric: "And I'm gonna keep on loving you<br />'Cause it's the only thing I wanna do",
    song: "Keep On Loving You",
    album: "Cigarettes After Sex • 2015",
    cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e023c7b93e728351de613fe816b"
  },
  {
    lyric: "Each time you fall in love<br />It's clearly not enough",
    song: "Each Time You Fall In Love",
    album: "Cigarettes After Sex • 2017",
    cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e026b701428ed4c6e053902174a"
  },
  {
    lyric: "Wish I was good, wish that I could<br />Give you my love now",
    song: "Cry",
    album: "Cry • 2019",
    cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e028324db1ae37be249aed887e7"
  },
  {
    lyric: "Come to me now<br />Don't let me go<br />Stay by my side",
    song: "Don't Let Me Go",
    album: "Cry • 2019",
    cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e028324db1ae37be249aed887e7"
  },
  {
    lyric: "and last night I could hear the waves<br />As I heard you say, “all that I want is to be yours”",
    song: "Falling In Love",
    album: "Cry • 2019",
    cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e028324db1ae37be249aed887e7"
  },
  {
    lyric: "and when you say you want it all<br />I know you want it all<br />Baby, take it all from me",
    song: "Tejano Blue",
    album: "X's • 2024",
    cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02a75692c013a4888b0c51a78d"
  },
  {
    lyric: "Well, I never wanted to be with you,<br />But I think I’m falling so what can I do?",
    song: "Bubblegum",
    album: "Bubblegum • 2023",
    cover: "https://cdn.prod.website-files.com/64a7cb363036f38e45836eb8/6a0ad31458ed3d07c39e5c67_new%20song%20%E2%80%9CTwizzler%E2%80%9D%20out%20tomorrow%205-19%20at%20midnight%20PST.%20obsessed%20with%20you%F0%9F%96%A4%E2%80%A6.jpg"
  },
  {
    lyric: "You’ve been on my mind so long I can’t deal with it",
    song: "Pistol",
    album: "Pistol • 2022",
    cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02ff2267bd3886891025bf1c09"
  },
  {
    lyric: "Everything is wrong, but it’s alright<br />You’re the only good thing in my life",
    song: "You're The Only Good Thing In My Life",
    album: "Cry • 2019",
    cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e028324db1ae37be249aed887e7"
  },
  {
    lyric: "Could you love me instead of all the boyfriends you get?<br />Know I’d make you forget about all of those rich fuckboys",
    song: "Kiss It Off Me",
    album: "Cry • 2019",
    cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e028324db1ae37be249aed887e7"
  }
];
let lyricIdx = 0;
const lyricCard = document.getElementById("lyricCard");
const lyricCoverImg = document.getElementById("lyricCoverImg");
const lyricQuote = document.getElementById("lyricQuote");
const lyricSong = document.getElementById("lyricSong");
const drawLyricBtn = document.getElementById("drawLyricBtn");

function drawNextLyric() {
  lyricIdx = (lyricIdx + 1 + Math.floor(Math.random() * (casLyrics.length - 1))) % casLyrics.length;
  const cur = casLyrics[lyricIdx];
  lyricCard.classList.remove("shimmer");
  void lyricCard.offsetWidth;
  lyricCard.classList.add("shimmer");
  if (lyricCoverImg) lyricCoverImg.src = cur.cover;
  if (lyricQuote) lyricQuote.innerHTML = `“${cur.lyric}”`;
  if (lyricSong) lyricSong.textContent = `— ${cur.song}`;
  const rect = drawLyricBtn ? drawLyricBtn.getBoundingClientRect() : lyricCard.getBoundingClientRect();
  const lyricEmojis = activeThemeKey === "monochrome"
    ? ["🎴", "♪", "🖤", "✨", "☁️"]
    : ["🎴", "♪", "🌸", "✨", "🍓"];
  spawnFloatingEmoji(rect.left + rect.width / 2, rect.top, lyricEmojis);
  showToast(`new lyric: ${cur.song} 🎴`);
  playChord();
}

drawLyricBtn?.addEventListener("click", drawNextLyric);
lyricCard?.addEventListener("click", (e) => {
  if (e.target.closest("button")) return;
  drawNextLyric();
});

// ===== FAVORITES CAS INTERACTIVE CHIPS =====
document.querySelectorAll(".casSongTag").forEach(tag => {
  tag.addEventListener("click", () => {
    const songName = tag.dataset.song;
    document.querySelectorAll(".casSongTag").forEach(t => t.classList.remove("active"));
    tag.classList.add("active");

    // Find and display matching lyric in casLyrics
    const foundIdx = casLyrics.findIndex(c => c.song.toLowerCase() === songName.toLowerCase() || c.song.toLowerCase().includes(songName.toLowerCase()));
    if (foundIdx !== -1) {
      lyricIdx = foundIdx;
      const cur = casLyrics[lyricIdx];
      if (lyricCard) {
        lyricCard.classList.remove("shimmer");
        void lyricCard.offsetWidth;
        lyricCard.classList.add("shimmer");
      }
      if (lyricCoverImg) lyricCoverImg.src = cur.cover;
      if (lyricQuote) lyricQuote.innerHTML = `“${cur.lyric}”`;
      if (lyricSong) lyricSong.textContent = `— ${cur.song}`;
    }

    const rect = tag.getBoundingClientRect();
    const tagEmojis = activeThemeKey === "monochrome"
      ? ["♪", "🖤", "✨", "☁️"]
      : ["♪", "💖", "✨", "🌸"];
    spawnFloatingEmoji(rect.left + rect.width / 2, rect.top, tagEmojis);
    playChime(659.25, 0.4, 0.04);
    showToast(`CAS — ${songName} ♫`);
  });
});

// ===== COMFORT LIST INTERACTIVE CHECKLIST =====
document.querySelectorAll(".comfortItem").forEach(item => {
  item.addEventListener("click", () => {
    const isChecked = item.classList.toggle("checked");
    const rect = item.getBoundingClientRect();
    if (isChecked) {
      const checkEmojis = activeThemeKey === "monochrome"
        ? ["🤍", "✨", "☁️"]
        : ["🤍", "✨", "🌸", "🫧"];
      spawnFloatingEmoji(rect.left + rect.width / 2, rect.top, checkEmojis);
      playChime(784.0, 0.35, 0.03); // G5 chime
      showToast("checked ✓");
    } else {
      playChime(523.25, 0.25, 0.02); // C5 soft chime
    }
  });
});

// ===== JAR OF MIDNIGHT THOUGHTS =====
const midnightThoughts = [
  { quote: "“sometimes the quietest nights hold the warmest memories.”", mood: "02:14 AM vibe" },
  { quote: "“listening to Apocalypse on repeat with the lights low, letting the ceiling swallow the noise.”", mood: "headphones in silence" },
  { quote: "“hoping tomorrow brings warm matcha, soft wind, and someone who understands without words.”", mood: "quiet wish" },
  { quote: "“it’s okay to disappear for a little while to find your own peace.”", mood: "gentle reminder" },
  { quote: "“cold breeze through the window, warm oversized hoodie, and Cigarettes After Sex playing softly.”", mood: "room atmosphere" },
  { quote: "“some songs feel like places we can never go back to, but visit every night anyway.”", mood: "late night nostalgia" },
  { quote: "“sweet strawberry milk on tired lips, sleepy eyes, and a heart that still cares.”", mood: "strawberry matcha hour" },
  { quote: "“nothing to explain, nothing to prove. just existing quietly in this little corner.”", mood: "peaceful solitude" },
  { quote: "“you don’t have to have it all figured out tonight. just rest.”", mood: "soft comfort" },
  { quote: "“staring at the city lights wondering if someone somewhere is listening to the same song.”", mood: "midnight frequency" },
  { quote: "“the best kind of love is the one that lets you be entirely silent without feeling lonely.”", mood: "CAS frequency" },
  { quote: "“rain taps against the glass like a metronome for overthinking, so let the music take over.”", mood: "rainy night" }
];

let lastThoughtIdx = -1;
const openThoughtBtn = document.getElementById("openThoughtBtn");
const jarBottle = document.getElementById("jarBottle");
const jarQuoteText = document.getElementById("jarQuoteText");
const jarMoodBadge = document.getElementById("jarMoodBadge");

function openMidnightThought() {
  if (!jarQuoteText) return;
  let nextIdx;
  do {
    nextIdx = Math.floor(Math.random() * midnightThoughts.length);
  } while (nextIdx === lastThoughtIdx && midnightThoughts.length > 1);
  lastThoughtIdx = nextIdx;
  const t = midnightThoughts[nextIdx];

  // Bottle shake & sparkle
  if (jarBottle) {
    jarBottle.classList.remove("shake");
    void jarBottle.offsetWidth;
    jarBottle.classList.add("shake");
    const rect = jarBottle.getBoundingClientRect();
    spawnFloatingEmoji(rect.left + rect.width / 2, rect.top + rect.height / 2, ["✨", "🌙", "⭐", "🫙", "🍵"]);
  }

  playChord();

  // Smooth fade transition
  jarQuoteText.classList.add("fading");
  setTimeout(() => {
    jarQuoteText.textContent = t.quote;
    if (jarMoodBadge) jarMoodBadge.textContent = t.mood;
    jarQuoteText.classList.remove("fading");
  }, 180);

  showToast("uncorked a midnight thought 🌙✨");
}

openThoughtBtn?.addEventListener("click", openMidnightThought);
jarBottle?.addEventListener("click", openMidnightThought);

// ===== LOVE REACTION COUNTER =====
const loveBtn = document.getElementById("loveBtn");
const loveCount = document.getElementById("loveCount");
let storedLoves = parseInt(localStorage.getItem("cy_loves_v2") || localStorage.getItem("cy_loves") || "108", 10);
// Set to 100-an (default 108) if it was previously over-incremented or outside 100-an
if (isNaN(storedLoves) || storedLoves > 250 || storedLoves < 100) {
  storedLoves = 108;
  localStorage.setItem("cy_loves_v2", "108");
}
let loves = storedLoves;
loveCount.textContent = loves;

function handleLoveReaction(x, y) {
  loves++;
  localStorage.setItem("cy_loves_v2", String(loves));
  localStorage.setItem("cy_loves", String(loves));
  loveCount.textContent = loves;
  const rect = loveBtn.getBoundingClientRect();
  const spawnX = typeof x === "number" ? x : (rect.left + rect.width / 2);
  const spawnY = typeof y === "number" ? y : rect.top;
  spawnFloatingEmoji(spawnX, spawnY, ["💖", "🍓", "✨", "🌸"]);
  playPop();
  showToast("love sent! 💖");
}

let lastLoveTouch = 0;
// Prevent iOS double-tap zoom gesture during rapid multi-clicking
loveBtn?.addEventListener("touchend", (e) => {
  const now = Date.now();
  if (now - lastLoveTouch < 450) {
    e.preventDefault(); // Stop iOS double-tap to zoom
    const touch = e.changedTouches ? e.changedTouches[0] : null;
    handleLoveReaction(touch ? touch.clientX : null, touch ? touch.clientY : null);
  }
  lastLoveTouch = now;
}, { passive: false });

loveBtn?.addEventListener("click", (e) => {
  // If touchend already handled this within 450ms, avoid double firing
  if (Date.now() - lastLoveTouch < 450) return;
  handleLoveReaction(e.clientX, e.clientY);
});

// ===== AMBIENT CANVAS PARTICLES (Strawberry petals & Matcha leaves) =====
const canvas = document.getElementById("ambientCanvas");
const ctx = canvas?.getContext("2d");
let particles = [];

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

class AmbientParticle {
  constructor() {
    this.reset(true);
  }
  reset(init = false) {
    const isPixel = document.body.classList.contains("theme-pixel");
    const isRain = document.body.classList.contains("theme-rainy-city");
    const isMono = document.body.classList.contains("theme-monochrome");
    const isKid = document.body.classList.contains("theme-kidcore");
    const isAurora = document.body.classList.contains("theme-aurora");

    this.x = Math.random() * (canvas?.width || window.innerWidth);
    this.y = init ? Math.random() * (canvas?.height || window.innerHeight) : -20;

    if (isPixel) {
      this.size = (Math.floor(Math.random() * 4) + 3) * 2;
      this.speedY = Math.random() * 0.6 + 0.3;
      this.speedX = (Math.random() < 0.5 ? -1 : 1) * (Math.floor(Math.random() * 3) * 0.5);
    } else if (isRain) {
      this.size = Math.random() * 4 + 4;
      this.speedY = Math.random() * 2.5 + 2.2;
      this.speedX = -0.5 + (Math.random() - 0.5) * 0.3; // wind tilt
    } else if (isMono) {
      this.size = Math.random() * 4 + 2.5;
      this.speedY = Math.random() * 0.35 + 0.15;
      this.speedX = (Math.random() - 0.5) * 0.25;
    } else if (isAurora) {
      this.size = Math.random() * 3 + 1.5;
      this.speedY = Math.random() * 0.25 + 0.08;
      this.speedX = (Math.random() - 0.5) * 0.3;
    } else if (isKid) {
      this.size = Math.random() * 5 + 3.5;
      this.speedY = Math.random() * 0.45 + 0.25;
      this.speedX = (Math.random() - 0.5) * 0.45;
    } else {
      this.size = Math.random() * 5 + 3;
      this.speedY = Math.random() * 0.4 + 0.25;
      this.speedX = (Math.random() - 0.5) * 0.35;
    }

    this.rot = Math.random() * Math.PI * 2;
    this.rotSpeed = (Math.random() - 0.5) * 0.02;
    this.type = Math.floor(Math.random() * 5);
    this.opacity = isPixel ? Math.random() * 0.55 + 0.25 : (isKid ? Math.random() * 0.35 + 0.5 : Math.random() * 0.4 + 0.2);
    this.opacity = isPixel ? Math.random() * 0.35 + 0.15 : (isKid ? Math.random() * 0.35 + 0.5 : Math.random() * 0.4 + 0.2);
  }
  update() {
    this.y += this.speedY;
    this.x += this.speedX;
    this.rot += this.rotSpeed;

    if (canvas && (this.y > canvas.height + 25 || this.x < -30 || this.x > canvas.width + 30)) {
      this.reset();
    }
  }
  draw() {
    if (!ctx) return;
    const isPixel = document.body.classList.contains("theme-pixel");
    const isRain = document.body.classList.contains("theme-rainy-city");
    const isMono = document.body.classList.contains("theme-monochrome");
    const isKid = document.body.classList.contains("theme-kidcore");
    const isAurora = document.body.classList.contains("theme-aurora");

    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(isPixel || isRain ? 0 : this.rot);
    ctx.globalAlpha = this.opacity;
    const themeFx = activeThemeFx();
    if (themeFx) { drawThemeFx(themeFx, this); ctx.restore(); return; }

    if (isPixel) {
      // Soft lofi pixel stars (gentle on eyes)
      const pixelColors = ["#7dd3fc", "#c084fc", "#6ee7b7", "#38bdf8", "#e0f2fe"];
      ctx.fillStyle = pixelColors[this.type % pixelColors.length];
      const ps = Math.max(2, Math.round(this.size * 0.45));
      ctx.fillRect(-ps / 2, -ps / 2, ps, ps);
    } else if (isRain) {
      // Sleek neon rain streaks
      ctx.fillStyle = this.type % 2 === 0 ? "rgba(56, 189, 248, 0.85)" : "rgba(147, 197, 253, 0.75)";
      const rh = this.size * 2.8;
      ctx.fillRect(-0.75, -rh / 2, 1.5, rh);
    } else if (isMono) {
      // CAS monochrome film stardust & bokeh
      const monoColors = ["#ffffff", "#e5e5e5", "#a3a3a3", "#737373"];
      ctx.fillStyle = monoColors[this.type % monoColors.length];
      ctx.beginPath();
      ctx.arc(0, 0, this.size * 0.55, 0, Math.PI * 2);
      ctx.fill();
    } else if (isAurora) {
      // Glowing aurora motes
      const auroraColors = ["#5eead4", "#a78bfa", "#86efac", "#e0f2fe"];
      const c = auroraColors[this.type % auroraColors.length];
      ctx.fillStyle = c;
      ctx.shadowColor = c;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(0, 0, this.size * 0.6, 0, Math.PI * 2);
      ctx.fill();
    } else if (isKid) {
      // Playful pastel confetti & candy stars
      const kidColors = ["#ffd166", "#ff6b8b", "#06d6a0", "#4cc9f0", "#b5179e"];
      ctx.fillStyle = kidColors[this.type % kidColors.length];
      if (this.type % 2 === 0) {
        ctx.beginPath();
        ctx.arc(0, 0, this.size * 0.7, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Little star diamond
        const s = this.size * 0.8;
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.lineTo(s * 0.7, 0);
        ctx.lineTo(0, s);
        ctx.lineTo(-s * 0.7, 0);
        ctx.closePath();
        ctx.fill();
      }
    } else if (this.type === 0) {
      // Strawberry petal
      ctx.fillStyle = "#ff7597";
      ctx.beginPath();
      ctx.ellipse(0, 0, this.size * 1.25, this.size * 0.7, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (this.type === 1) {
      // Matcha leaf
      ctx.fillStyle = "#88c278";
      ctx.beginPath();
      ctx.ellipse(0, 0, this.size * 1.15, this.size * 0.55, Math.PI / 4, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Shimmering star dust
      ctx.fillStyle = "#ffadc2";
      ctx.beginPath();
      ctx.arc(0, 0, this.size * 0.45, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

for (let i = 0; i < 38; i++) {
  particles.push(new AmbientParticle());
}

/* per-theme particle styling for the theme pack */
const THEME_FX = {"liquid-glass":{"colors":["#ffffff","#e0f2fe","#c4b5fd","#7dd3fc"],"shape":"bubble"},"glassmorph":{"colors":["#f0abfc","#a78bfa","#67e8f9","#ffffff"],"shape":"bubble"},"terminal":{"colors":["#33ff66","#1fbf4a","#a3ffb8"],"shape":"glyph"},"y2k":{"colors":["#ff7ad9","#7dd3fc","#e5e7eb","#c4b5fd"],"shape":"sparkle"},"vaporwave":{"colors":["#ff71ce","#01cdfe","#b967ff","#fffb96"],"shape":"square"},"material":{"colors":["#6750a4","#7d5260","#eaddff","#ffd8e4"],"shape":"dot"},"handdrawn":{"colors":["#e4572e","#2d6cdf","#222222","#f4c430"],"shape":"scribble"},"bauhaus":{"colors":["#d62828","#f2b705","#1d3c8f","#111111"],"shape":"geo"},"manga":{"colors":["#000000","#e10600","#555555"],"shape":"speed"}};
const LIGHT_THEMES = ["kidcore", "material", "handdrawn", "bauhaus", "manga"];
function activeThemeFx() {
  for (const k in THEME_FX) if (document.body.classList.contains("theme-" + k)) return THEME_FX[k];
  return null;
}
function drawThemeFx(fx, p) {
  const c = fx.colors[p.type % fx.colors.length];
  const s = p.size;
  ctx.fillStyle = c; ctx.strokeStyle = c;
  switch (fx.shape) {
    case "bubble":
      ctx.lineWidth = 1; ctx.globalAlpha *= .8;
      ctx.beginPath(); ctx.arc(0, 0, s * .8, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(-s * .25, -s * .25, s * .18, 0, Math.PI * 2); ctx.fill();
      break;
    case "glyph":
      ctx.font = `${Math.round(s * 2.2)}px JetBrains Mono, monospace`;
      ctx.fillText("01$>_{}#"[p.type % 8], 0, 0);
      break;
    case "sparkle":
      ctx.beginPath();
      for (let i = 0; i < 8; i++) { const r = i % 2 ? s * .25 : s; const a = i * Math.PI / 4; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
      ctx.closePath(); ctx.fill();
      break;
    case "square":
      ctx.fillRect(-s / 2, -s / 2, s, s);
      break;
    case "scribble":
      ctx.lineWidth = 1.6; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(-s, 0);
      ctx.quadraticCurveTo(-s / 2, -s, 0, 0); ctx.quadraticCurveTo(s / 2, s, s, 0); ctx.stroke();
      break;
    case "geo":
      if (p.type % 3 === 0) { ctx.beginPath(); ctx.arc(0, 0, s * .7, 0, Math.PI * 2); ctx.fill(); }
      else if (p.type % 3 === 1) ctx.fillRect(-s * .6, -s * .6, s * 1.2, s * 1.2);
      else { ctx.beginPath(); ctx.moveTo(0, -s * .8); ctx.lineTo(s * .8, s * .6); ctx.lineTo(-s * .8, s * .6); ctx.closePath(); ctx.fill(); }
      break;
    case "speed":
      ctx.globalAlpha *= .55; ctx.fillRect(-s * 3, -0.6, s * 6, 1.2);
      break;
    default:
      ctx.beginPath(); ctx.arc(0, 0, s * .55, 0, Math.PI * 2); ctx.fill();
  }
}

let shootingStars = [];
let nextShootingStarAt = performance.now() + 2600;

function spawnShootingStar() {
  if (!canvas || LIGHT_THEMES.some((k) => document.body.classList.contains("theme-" + k))) return;
  const startX = Math.random() * canvas.width * 0.85 + canvas.width * 0.08;
  const startY = Math.random() * canvas.height * 0.35;
  const speed = 5.5 + Math.random() * 4.5;
  const angle = Math.PI * (0.18 + Math.random() * 0.14);
  shootingStars.push({
    x: startX,
    y: startY,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    len: 55 + Math.random() * 55,
    life: 1.0,
    decay: 0.018 + Math.random() * 0.012
  });
}

function getShootingStarColor() {
  if (document.body.classList.contains("theme-strawberry-matcha")) return "255, 173, 194";
  if (document.body.classList.contains("theme-rainy-city")) return "125, 211, 252";
  if (document.body.classList.contains("theme-pixel")) return "192, 132, 252";
  if (document.body.classList.contains("theme-aurora")) return "94, 234, 212";
  return "255, 255, 255";
}

function animateParticles(now = performance.now()) {
  if (ctx && canvas) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let p of particles) {
      p.update();
      p.draw();
    }

    if (now > nextShootingStarAt && !document.hidden) {
      spawnShootingStar();
      nextShootingStarAt = now + 4200 + Math.random() * 4800;
    }

    const rgb = getShootingStarColor();
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const s = shootingStars[i];
      s.x += s.vx;
      s.y += s.vy;
      s.life -= s.decay;
      if (s.life <= 0) {
        shootingStars.splice(i, 1);
        continue;
      }
      const mag = Math.hypot(s.vx, s.vy) || 1;
      const tailX = s.x - (s.vx / mag) * s.len;
      const tailY = s.y - (s.vy / mag) * s.len;
      const grad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
      grad.addColorStop(0, `rgba(${rgb}, ${(s.life * 0.78).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.save();
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();
      ctx.restore();
    }
  }
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ===== FAIRY DUST CURSOR TRAIL ENGINE =====
const fairyCanvas = document.getElementById("fairyCanvas");
const fairyCtx = fairyCanvas?.getContext("2d");
let fairyParticles = [];
let lastMouseX = null;
let lastMouseY = null;
let isFairyLoopRunning = false;

function resizeFairyCanvas() {
  if (!fairyCanvas) return;
  fairyCanvas.width = window.innerWidth;
  fairyCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeFairyCanvas);
resizeFairyCanvas();

function getThemeFairyColors() {
  const themeFx = activeThemeFx();
  if (themeFx) return themeFx.colors;
  if (document.body.classList.contains("theme-monochrome")) {
    return ["#ffffff", "#f5f5f5", "#e5e5e5", "#d4d4d4", "#a3a3a3"];
  }
  if (document.body.classList.contains("theme-rainy-city")) {
    return ["#38bdf8", "#818cf8", "#60a5fa", "#e0f2fe", "#ffffff"];
  }
  if (document.body.classList.contains("theme-pixel")) {
    return ["#00f5ff", "#ff00aa", "#aaff00", "#ffee00"];
    return ["#7dd3fc", "#c084fc", "#6ee7b7", "#38bdf8", "#e0f2fe"];
  }
  if (document.body.classList.contains("theme-aurora")) {
    return ["#5eead4", "#a78bfa", "#86efac", "#e0f2fe", "#ffffff"];
  }
  if (document.body.classList.contains("theme-kidcore")) {
    return ["#ffd166", "#ff4d6d", "#00c48c", "#ff8fab", "#7209b7", "#4cc9f0"];
  }
  // Default: Strawberry Matcha fairy dust
  return ["#ff7597", "#ffadc2", "#b4e2a8", "#88c278", "#fff0f3", "#ffd166"];
}

class FairySparkle {
  constructor(x, y, vx = 0, vy = 0, isBurst = false) {
    this.x = x + (Math.random() - 0.5) * (isBurst ? 14 : 6);
    this.y = y + (Math.random() - 0.5) * (isBurst ? 14 : 6);
    const speed = isBurst ? Math.random() * 2.8 + 1.2 : Math.random() * 0.9 + 0.3;
    const angle = isBurst ? Math.random() * Math.PI * 2 : Math.PI / 2 + (Math.random() - 0.5) * 1.2;
    this.vx = Math.cos(angle) * speed + vx * 0.15;
    this.vy = Math.sin(angle) * speed + vy * 0.15 + (isBurst ? 0 : 0.45);
    this.gravity = 0.04;
    this.friction = 0.985;
    this.size = Math.random() * (isBurst ? 7 : 5.5) + 3;
    this.life = 1.0;
    this.decay = Math.random() * 0.025 + 0.018;
    this.rot = Math.random() * Math.PI * 2;
    this.rotSpeed = (Math.random() - 0.5) * 0.12;
    this.type = Math.floor(Math.random() * 4); // 0: 4-pt fairy star, 1: diamond star, 2: circle glow, 3: cross
    const colors = getThemeFairyColors();
    this.color = colors[Math.floor(Math.random() * colors.length)];
    this.twinkleRate = Math.random() * 0.2 + 0.1;
    this.twinklePhase = Math.random() * Math.PI * 2;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += this.gravity;
    this.vx *= this.friction;
    this.rot += this.rotSpeed;
    this.life -= this.decay;
    this.twinklePhase += this.twinkleRate;
  }

  draw(c) {
    if (this.life <= 0) return;
    c.save();
    c.translate(this.x, this.y);
    c.rotate(this.rot);

    const twinkle = 0.75 + Math.sin(this.twinklePhase) * 0.25;
    const alpha = Math.max(0, this.life * twinkle);
    c.globalAlpha = alpha;
    c.fillStyle = this.color;
    c.shadowColor = this.color;
    c.shadowBlur = 8 * alpha;

    const isPixel = document.body.classList.contains("theme-pixel");
    if (isPixel) {
      const s = Math.round(this.size * alpha);
      c.fillRect(-s / 2, -s / 2, s, s);
      c.restore();
      return;
    }

    const curSize = this.size * alpha;

    if (this.type === 0 || this.type === 1) {
      // 4-point fairy star (iconic pinched star)
      c.beginPath();
      const rOuter = curSize * (this.type === 0 ? 1.3 : 1.0);
      const rInner = curSize * 0.22;
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        const xo = Math.cos(a) * rOuter;
        const yo = Math.sin(a) * rOuter;
        const mi = a + Math.PI / 4;
        const xi = Math.cos(mi) * rInner;
        const yi = Math.sin(mi) * rInner;
        if (i === 0) c.moveTo(xo, yo);
        else c.lineTo(xo, yo);
        c.lineTo(xi, yi);
      }
      c.closePath();
      c.fill();
    } else if (this.type === 2) {
      // Circular fairy glow dot
      c.beginPath();
      c.arc(0, 0, curSize * 0.65, 0, Math.PI * 2);
      c.fill();
    } else {
      // Delicate cross sparkle
      c.fillRect(-curSize * 0.7, -curSize * 0.15, curSize * 1.4, curSize * 0.3);
      c.fillRect(-curSize * 0.15, -curSize * 0.7, curSize * 0.3, curSize * 1.4);
    }

    c.restore();
  }
}

function addFairyDust(x, y, vx = 0, vy = 0, isBurst = false, count = 2) {
  if (!fairyCanvas) return;
  for (let i = 0; i < count; i++) {
    fairyParticles.push(new FairySparkle(x, y, vx, vy, isBurst));
  }
  if (fairyParticles.length > 120) {
    fairyParticles.splice(0, fairyParticles.length - 120);
  }
  startFairyLoop();
}

function renderFairyDust() {
  if (!fairyCtx || !fairyCanvas) return;
  fairyCtx.clearRect(0, 0, fairyCanvas.width, fairyCanvas.height);

  for (let i = fairyParticles.length - 1; i >= 0; i--) {
    const p = fairyParticles[i];
    p.update();
    p.draw(fairyCtx);
    if (p.life <= 0) {
      fairyParticles.splice(i, 1);
    }
  }

  if (fairyParticles.length > 0) {
    requestAnimationFrame(renderFairyDust);
  } else {
    isFairyLoopRunning = false;
  }
}

function startFairyLoop() {
  if (!isFairyLoopRunning) {
    isFairyLoopRunning = true;
    requestAnimationFrame(renderFairyDust);
  }
}

window.addEventListener("pointermove", (e) => {
  const x = e.clientX;
  const y = e.clientY;
  if (lastMouseX !== null && lastMouseY !== null) {
    const dx = x - lastMouseX;
    const dy = y - lastMouseY;
    const dist = Math.hypot(dx, dy);
    if (dist > 4) {
      const count = Math.min(4, Math.max(1, Math.floor(dist / 8)));
      addFairyDust(x, y, dx * 0.2, dy * 0.2, false, count);
    }
  } else {
    addFairyDust(x, y, 0, 0, false, 2);
  }
  lastMouseX = x;
  lastMouseY = y;
}, { passive: true });

window.addEventListener("pointerdown", (e) => {
  addFairyDust(e.clientX, e.clientY, 0, 0, true, 12);
}, { passive: true });

// ===== SENIOR POLISH: CURSOR SPOTLIGHT, SCROLL REVEAL & ⌘K COMMAND PALETTE =====
if (window.matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".mini, .app").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    }, { passive: true });
  });
}

// Staggered Scroll Reveal
const revealTargets = document.querySelectorAll(".mini, .sectionDivider, #music, .app, .trackItem");
if ("IntersectionObserver" in window) {
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealVisible");
        entry.target.classList.remove("revealReady");
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.06, rootMargin: "0px 0px -24px 0px" });

  revealTargets.forEach((el, idx) => {
    const rect = el.getBoundingClientRect();
    if (rect.top > window.innerHeight * 0.95) {
      el.classList.add("revealReady");
      el.style.transitionDelay = `${Math.min((idx % 4) * 55, 165)}ms`;
      revealObs.observe(el);
    } else {
      el.classList.add("revealVisible");
    }
  });
}

// ⌘K Command Palette
const cmdOverlay = document.getElementById("cmdOverlay");
const cmdTrigger = document.getElementById("cmdTrigger");
const cmdInput = document.getElementById("cmdInput");
const cmdListEl = document.getElementById("cmdList");

const cmdActions = [
  { ico: "▶", label: "Play / Pause Music", group: "audio", run: () => document.getElementById("npPlayBtn")?.click() },
  { ico: "⏭", label: "Next Track", group: "audio", run: () => document.getElementById("npNext")?.click() },
  { ico: "🎴", label: "Draw Random CAS Lyric", group: "widget", run: () => document.getElementById("drawLyricBtn")?.click() },
  { ico: "🫙", label: "Uncork Midnight Thought", group: "widget", run: () => document.getElementById("openThoughtBtn")?.click() },
  { ico: "♥", label: "Send Love", group: "action", run: () => document.getElementById("loveBtn")?.click() },
  { ico: "📋", label: "Copy Email (cyizzie@email.com)", group: "action", run: () => document.getElementById("copyBtn")?.click() },
  { ico: "📼", label: "Theme: CAS Monochrome", group: "theme", run: () => switchThemeWithRipple("monochrome", null, cmdTrigger) },
  { ico: "🍓", label: "Theme: Strawberry Matcha", group: "theme", run: () => switchThemeWithRipple("strawberry-matcha", null, cmdTrigger) },
  { ico: "🌌", label: "Theme: Aurora Peaks", group: "theme", run: () => switchThemeWithRipple("aurora", null, cmdTrigger) },
  { ico: "👾", label: "Theme: Pixel Mode", group: "theme", run: () => switchThemeWithRipple("pixel", null, cmdTrigger) },
  { ico: "🧸", label: "Theme: Kidcore", group: "theme", run: () => switchThemeWithRipple("kidcore", null, cmdTrigger) },
  { ico: "💧", label: "Theme: Liquid Glass", group: "theme", run: () => switchThemeWithRipple("liquid-glass", null, cmdTrigger) },
  { ico: "🔮", label: "Theme: Glassmorphism", group: "theme", run: () => switchThemeWithRipple("glassmorph", null, cmdTrigger) },
  { ico: "💻", label: "Theme: Terminal", group: "theme", run: () => switchThemeWithRipple("terminal", null, cmdTrigger) },
  { ico: "💿", label: "Theme: Y2K Chrome", group: "theme", run: () => switchThemeWithRipple("y2k", null, cmdTrigger) },
  { ico: "🌴", label: "Theme: Vaporwave", group: "theme", run: () => switchThemeWithRipple("vaporwave", null, cmdTrigger) },
  { ico: "🎨", label: "Theme: Material You", group: "theme", run: () => switchThemeWithRipple("material", null, cmdTrigger) },
  { ico: "✏️", label: "Theme: Hand Drawn", group: "theme", run: () => switchThemeWithRipple("handdrawn", null, cmdTrigger) },
  { ico: "🔺", label: "Theme: Bauhaus", group: "theme", run: () => switchThemeWithRipple("bauhaus", null, cmdTrigger) },
  { ico: "💥", label: "Theme: Manga", group: "theme", run: () => switchThemeWithRipple("manga", null, cmdTrigger) },
  { ico: "↑", label: "Jump to Top", group: "nav", run: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
  { ico: "✦", label: "Jump to About", group: "nav", run: () => document.getElementById("aboutCard")?.scrollIntoView({ behavior: "smooth" }) },
  { ico: "🔗", label: "Jump to Social Links", group: "nav", run: () => document.getElementById("social")?.scrollIntoView({ behavior: "smooth" }) },
  { ico: "✎", label: "Jump to Guest Note & Contact", group: "nav", run: () => document.getElementById("extras")?.scrollIntoView({ behavior: "smooth" }) },
  { ico: "♪", label: "Jump to Music Gallery", group: "nav", run: () => document.getElementById("music")?.scrollIntoView({ behavior: "smooth" }) }
];

let cmdFiltered = cmdActions;
let cmdSelected = 0;

function renderCmdList() {
  if (!cmdListEl) return;
  if (!cmdFiltered.length) {
    cmdListEl.innerHTML = '<div class="cmdEmpty">no matching commands found</div>';
    return;
  }
  cmdListEl.innerHTML = cmdFiltered.map((c, i) => `
    <button class="cmdItem ${i === cmdSelected ? "selected" : ""}" type="button" data-cmd-idx="${i}">
      <span class="cmdItemLeft"><span class="cmdItemIco">${c.ico}</span><span>${c.label}</span></span>
      <span class="cmdItemGroup">${c.group}</span>
    </button>
  `).join("");

  cmdListEl.querySelectorAll(".cmdItem").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.cmdIdx, 10);
      runCmdAction(idx);
    });
  });
}

function runCmdAction(idx) {
  const item = cmdFiltered[idx];
  if (!item) return;
  closeCmdPalette();
  item.run();
}

function openCmdPalette() {
  if (!cmdOverlay) return;
  cmdOverlay.classList.add("open");
  cmdOverlay.setAttribute("aria-hidden", "false");
  if (cmdInput) cmdInput.value = "";
  cmdFiltered = cmdActions;
  cmdSelected = 0;
  renderCmdList();
  setTimeout(() => cmdInput?.focus(), 30);
}

function closeCmdPalette() {
  if (!cmdOverlay) return;
  cmdOverlay.classList.remove("open");
  cmdOverlay.setAttribute("aria-hidden", "true");
}

cmdTrigger?.addEventListener("click", openCmdPalette);
cmdOverlay?.addEventListener("click", (e) => {
  if (e.target === cmdOverlay) closeCmdPalette();
});

cmdInput?.addEventListener("input", () => {
  const q = cmdInput.value.trim().toLowerCase();
  cmdFiltered = q ? cmdActions.filter((a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)) : cmdActions;
  cmdSelected = 0;
  renderCmdList();
});

window.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (cmdOverlay?.classList.contains("open")) closeCmdPalette();
    else openCmdPalette();
    return;
  }
  if (!cmdOverlay?.classList.contains("open")) return;
  if (e.key === "Escape") {
    closeCmdPalette();
  } else if (e.key === "ArrowDown") {
    e.preventDefault();
    if (cmdFiltered.length) {
      cmdSelected = (cmdSelected + 1) % cmdFiltered.length;
      renderCmdList();
    }
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    if (cmdFiltered.length) {
      cmdSelected = (cmdSelected - 1 + cmdFiltered.length) % cmdFiltered.length;
      renderCmdList();
    }
  } else if (e.key === "Enter") {
    e.preventDefault();
    runCmdAction(cmdSelected);
  }
});


// ===== 3D PERSPECTIVE TILT + SOFT GLARE (.pp & .trackCoverBox) =====
if (window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  function attach3DTilt(el, maxDeg = 12) {
    if (!el) return;
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = ((0.5 - py) * 2 * maxDeg).toFixed(2);
      const ry = ((px - 0.5) * 2 * maxDeg).toFixed(2);
      el.classList.add("is-tilting");
      el.style.setProperty("--rx", `${rx}deg`);
      el.style.setProperty("--ry", `${ry}deg`);
      el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
      el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
    }, { passive: true });

    el.addEventListener("pointerleave", () => {
      el.classList.remove("is-tilting");
      el.style.removeProperty("--rx");
      el.style.removeProperty("--ry");
    });
  }

  attach3DTilt(document.querySelector(".pp"), 13);
  attach3DTilt(document.querySelector(".trackCoverBox"), 14);
}


// ===== AMBIENT BACKGROUND CURSOR AURA =====
const cursorAura = document.getElementById("cursorAura");
if (cursorAura && window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("pointermove", (e) => {
    cursorAura.classList.add("active");
    cursorAura.style.setProperty("--ax", `${e.clientX}px`);
    cursorAura.style.setProperty("--ay", `${e.clientY}px`);
  }, { passive: true });
}

// ===== INTERACTIVE AUDIO SCRUBBER & LIVE TIMER =====
const npTimeEl = document.getElementById("npTime");
const npScrubber = document.getElementById("npScrubber");
const npScrubFill = document.getElementById("npScrubFill");

function fmtAudioTime(sec) {
  if (!isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function updateAudioScrubber() {
  if (!bgAudio) return;
  const cur = bgAudio.currentTime || 0;
  const dur = bgAudio.duration || 0;
  const pct = dur > 0 ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;
  if (npScrubFill) npScrubFill.style.width = `${pct.toFixed(2)}%`;
  if (npScrubber) npScrubber.setAttribute("aria-valuenow", String(Math.round(pct)));
  if (npTimeEl) npTimeEl.textContent = `${fmtAudioTime(cur)} / ${fmtAudioTime(dur)}`;
}

bgAudio?.addEventListener("timeupdate", updateAudioScrubber);
bgAudio?.addEventListener("loadedmetadata", updateAudioScrubber);
bgAudio?.addEventListener("durationchange", updateAudioScrubber);

function seekAudioFromClientX(clientX) {
  if (!bgAudio || !npScrubber || !isFinite(bgAudio.duration) || bgAudio.duration <= 0) return;
  const r = npScrubber.getBoundingClientRect();
  const ratio = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
  bgAudio.currentTime = ratio * bgAudio.duration;
  updateAudioScrubber();
}

npScrubber?.addEventListener("click", (e) => {
  e.stopPropagation();
  seekAudioFromClientX(e.clientX);
});

npScrubber?.addEventListener("keydown", (e) => {
  if (!bgAudio || !isFinite(bgAudio.duration)) return;
  if (e.key === "ArrowRight") {
    bgAudio.currentTime = Math.min(bgAudio.duration, bgAudio.currentTime + 5);
    updateAudioScrubber();
  } else if (e.key === "ArrowLeft") {
    bgAudio.currentTime = Math.max(0, bgAudio.currentTime - 5);
    updateAudioScrubber();
  }
});

// ===== WEB AUDIO API SOFT MIDNIGHT RAIN SYNTH =====
const npRainBtn = document.getElementById("npRainBtn");
const zenRainBtn = document.getElementById("zenRainBtn");
let rainActive = false;
let rainSource = null;
let rainGain = null;

function createSoftRainBuffer(ctx) {
  const sampleRate = ctx.sampleRate || 44100;
  const length = sampleRate * 3;
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.96900 * b2 + white * 0.1538520;
    b3 = 0.86650 * b3 + white * 0.3104856;
    b4 = 0.55000 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.0168980;
    data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.06;
    b6 = white * 0.115926;
  }
  return buffer;
}

function updateRainButtons() {
  [npRainBtn, zenRainBtn].forEach((btn) => {
    if (!btn) return;
    btn.classList.toggle("active", rainActive);
    btn.setAttribute("aria-pressed", String(rainActive));
  });
}

function toggleAmbientRain() {
  const ctx = getAudioCtx();
  if (!ctx) {
    showToast("audio context unavailable");
    return;
  }
  if (ctx.state === "suspended") ctx.resume();

  if (!rainActive) {
    const src = ctx.createBufferSource();
    src.buffer = createSoftRainBuffer(ctx);
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(850, ctx.currentTime);
    filter.Q.setValueAtTime(0.6, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.055, ctx.currentTime + 0.45);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(0);

    rainSource = src;
    rainGain = gain;
    rainActive = true;
    updateRainButtons();
    showToast("🌧️ soft midnight rain on");
  } else {
    rainActive = false;
    updateRainButtons();
    if (rainGain && rainSource) {
      const stopSrc = rainSource;
      try {
        rainGain.gain.cancelScheduledValues(ctx.currentTime);
        rainGain.gain.setValueAtTime(Math.max(rainGain.gain.value, 0.001), ctx.currentTime);
        rainGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
        setTimeout(() => {
          try { stopSrc.stop(); stopSrc.disconnect(); } catch (e) {}
        }, 380);
      } catch (e) {}
    }
    rainSource = null;
    rainGain = null;
    showToast("🌧️ soft rain off");
  }
}

npRainBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  toggleAmbientRain();
});

// ===== ZEN LYRIC FOCUS MODE =====
const zenOverlay = document.getElementById("zenOverlay");
const openZenBtn = document.getElementById("openZenBtn");
const zenCloseBtn = document.getElementById("zenCloseBtn");
const zenVinylWrap = document.getElementById("zenVinylWrap");
const zenCoverImg = document.getElementById("zenCoverImg");
const zenQuote = document.getElementById("zenQuote");
const zenSong = document.getElementById("zenSong");
const zenPlayBtn = document.getElementById("zenPlayBtn");
const zenNextTrackBtn = document.getElementById("zenNextTrackBtn");
const zenNextLyricBtn = document.getElementById("zenNextLyricBtn");

function syncZenState() {
  if (zenCoverImg && lyricCoverImg) zenCoverImg.src = lyricCoverImg.src;
  if (zenQuote && lyricQuote) zenQuote.innerHTML = lyricQuote.innerHTML;
  if (zenSong && lyricSong) zenSong.textContent = lyricSong.textContent;
  if (zenVinylWrap) zenVinylWrap.classList.toggle("paused", !isPlaying);
  if (zenPlayBtn) zenPlayBtn.textContent = isPlaying ? "⏸ pause" : "▶ play";
  updateRainButtons();
}

function openZenMode() {
  if (!zenOverlay) return;
  syncZenState();
  zenOverlay.classList.add("open");
  zenOverlay.setAttribute("aria-hidden", "false");
  playChime(659.25, 0.4, 0.04);
}

function closeZenMode() {
  if (!zenOverlay) return;
  zenOverlay.classList.remove("open");
  zenOverlay.setAttribute("aria-hidden", "true");
}

openZenBtn?.addEventListener("click", openZenMode);
zenCloseBtn?.addEventListener("click", closeZenMode);
zenOverlay?.addEventListener("click", (e) => {
  if (e.target === zenOverlay) closeZenMode();
});
zenPlayBtn?.addEventListener("click", () => {
  npPlayBtn?.click();
  setTimeout(syncZenState, 40);
});
zenNextTrackBtn?.addEventListener("click", () => {
  npNext?.click();
  setTimeout(syncZenState, 60);
});
zenNextLyricBtn?.addEventListener("click", () => {
  drawNextLyric();
  syncZenState();
});
zenRainBtn?.addEventListener("click", toggleAmbientRain);

bgAudio?.addEventListener("play", syncZenState);
bgAudio?.addEventListener("pause", syncZenState);

// ===== MAGNETIC HERO & CMD PILL BUTTONS =====
if (window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".hero .btn, .cmdTrigger").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const dx = Math.max(-5, Math.min(5, ((e.clientX - r.left) / r.width - 0.5) * 9));
      const dy = Math.max(-4, Math.min(4, ((e.clientY - r.top) / r.height - 0.5) * 7));
      btn.classList.add("is-magnetic");
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    }, { passive: true });

    btn.addEventListener("pointerleave", () => {
      btn.classList.remove("is-magnetic");
      btn.style.transform = "";
    });
  });
}

// ===== SECRET MIDNIGHT STARFALL EASTER EGG =====
function triggerMidnightStarfall() {
  const waves = 5;
  for (let w = 0; w < waves; w++) {
    setTimeout(() => {
      const x = window.innerWidth * (0.15 + Math.random() * 0.7);
      const y = window.innerHeight * (0.15 + Math.random() * 0.55);
      addFairyDust(x, y, 0, -0.4, true, 12);
    }, w * 130);
  }
  playChord();
  showToast("✦ secret midnight frequency unlocked — enjoy the quiet ♫");
}

let keyBuffer = "";
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && zenOverlay?.classList.contains("open")) {
    closeZenMode();
    return;
  }
  const tag = document.activeElement?.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || cmdOverlay?.classList.contains("open")) return;
  if (e.key.length === 1 && /^[a-zA-Z]$/.test(e.key)) {
    keyBuffer = (keyBuffer + e.key.toLowerCase()).slice(-10);
    if (keyBuffer.endsWith("cas") || keyBuffer.endsWith("midnight")) {
      keyBuffer = "";
      triggerMidnightStarfall();
    }
  }
});

// Register new features into ⌘K Command Palette
cmdActions.unshift(
  { ico: "🧘", label: "Open Zen Lyric Focus Mode", group: "widget", run: openZenMode },
  { ico: "🌧️", label: "Toggle Soft Midnight Rain", group: "audio", run: toggleAmbientRain },
  { ico: "✨", label: "Trigger Midnight Starfall", group: "secret", run: triggerMidnightStarfall }
);

// ===== TACTILE TAP/CLICK RIPPLE SHOCKWAVE (MOBILE + DESKTOP) =====
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!prefersReducedMotion) {
  document.addEventListener("pointerdown", (e) => {
    const target = e.target.closest(".btn, .app, .trackItem, .mBtn, .npBtn, .tag");
    if (!target) return;
    target.classList.add("rippleHost");
    const r = target.getBoundingClientRect();
    const size = Math.max(r.width, r.height) * 0.85;
    const ripple = document.createElement("span");
    ripple.className = "tapRipple";
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - r.left}px`;
    ripple.style.top = `${e.clientY - r.top}px`;
    target.appendChild(ripple);
    setTimeout(() => ripple.remove(), 620);
  }, { passive: true });
}

// ===== INTERACTIVE BRAND LOGO & HERO SPARKLE SPIN-POP =====
function bindSpinPop(el, chimeFreq) {
  if (!el) return;
  el.addEventListener("click", (e) => {
    e.stopPropagation();
    el.classList.remove("is-spinning-pop");
    void el.offsetWidth;
    el.classList.add("is-spinning-pop");
    const r = el.getBoundingClientRect();
    addFairyDust(r.left + r.width / 2, r.top + r.height / 2, 0, -0.35, true, 16);
    playChime(chimeFreq, 0.36, 0.045);
    setTimeout(() => el.classList.remove("is-spinning-pop"), 650);
  });
}
bindSpinPop(document.querySelector(".heroSparkle"), 880);
bindSpinPop(document.querySelector(".brandLogo"), 659.25);

// ===== AUDIO-REACTIVE BODY STATE & FLOATING VINYL NOTES =====
let noteTimer = null;
const noteGlyphs = ["♪", "♫", "✦", "·"];

function spawnFloatingVinylNote() {
  if (prefersReducedMotion || document.hidden || !isPlaying) return;
  const disc = document.querySelector(".nowInner .disc");
  if (!disc) return;
  const r = disc.getBoundingClientRect();
  if (r.width === 0) return;
  const el = document.createElement("span");
  el.className = "floatingNote";
  el.textContent = noteGlyphs[Math.floor(Math.random() * noteGlyphs.length)];
  el.style.left = `${r.left + r.width * (0.25 + Math.random() * 0.5)}px`;
  el.style.top = `${r.top + 4}px`;
  el.style.setProperty("--nx", `${(Math.random() - 0.5) * 34}px`);
  el.style.setProperty("--nrot", `${(Math.random() - 0.5) * 32}deg`);
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2250);
}

function syncPlayingVisuals() {
  document.body.classList.toggle("is-playing", !!isPlaying);
  if (isPlaying && !noteTimer && !prefersReducedMotion) {
    noteTimer = setInterval(spawnFloatingVinylNote, 1750);
  } else if (!isPlaying && noteTimer) {
    clearInterval(noteTimer);
    noteTimer = null;
  }
}

bgAudio?.addEventListener("play", syncPlayingVisuals);
bgAudio?.addEventListener("pause", syncPlayingVisuals);
bgAudio?.addEventListener("ended", syncPlayingVisuals);

// ===== CINEMATIC OPENING VEIL DISMISSAL =====
const cineIntro = document.getElementById("cineIntro");
function dismissCineIntro() {
  if (!cineIntro || cineIntro.classList.contains("is-leaving")) return;
  cineIntro.classList.add("is-leaving");
  setTimeout(() => cineIntro.classList.add("is-gone"), 820);
}

if (cineIntro) {
  if (prefersReducedMotion) {
    cineIntro.classList.add("is-gone");
  } else {
    cineIntro.addEventListener("click", dismissCineIntro, { once: true });
    window.addEventListener("load", () => {
      setTimeout(dismissCineIntro, 760);
    }, { once: true });
    // Safety fallback in case load already fired
    setTimeout(dismissCineIntro, 1350);
  }
}

// ===== SCROLL DEPTH PARALLAX, HEADER GLASS REFINEMENT & CHAPTER RAIL / MOBILE PILL SYNC =====
const siteHeader = document.querySelector("header");
const heroSection = document.querySelector(".hero");
const railDots = Array.from(document.querySelectorAll(".chapterRail .railDot"));
const mobileChapterPill = document.getElementById("mobileChapterPill");
const mobileChapterText = document.getElementById("mobileChapterText");
const chapterLabels = {
  top: "01 / home",
  aboutCard: "02 / about",
  social: "03 / social",
  extras: "04 / extras",
  music: "05 / music"
};
const chapterSections = ["top", "aboutCard", "social", "extras", "music"]
  .map((id) => ({ id, el: document.getElementById(id) }))
  .filter((item) => item.el);

let currentChapterId = "top";
let scrollRafPending = false;
function updateScrollChoreography() {
  scrollRafPending = false;
  const y = window.scrollY || window.pageYOffset || 0;
  const isMobileViewport = window.innerWidth <= 720;

  if (siteHeader) {
    siteHeader.classList.toggle("is-scrolled", y > 24);
  }

  if (heroSection && !prefersReducedMotion) {
    const clamped = Math.min(y, 520);
    const factor = isMobileViewport ? 0.032 : 0.06;
    const shift = (clamped * factor).toFixed(1);
    const fade = Math.max(0.76, 1 - clamped / 1700).toFixed(3);
    heroSection.style.transform = y > 2 ? `translate3d(0, ${shift}px, 0)` : "";
    heroSection.style.opacity = y > 2 ? fade : "";
  }

  if (chapterSections.length) {
    const anchor = window.innerHeight * 0.34;
    let activeId = chapterSections[0].id;
    for (const s of chapterSections) {
      const top = s.el.getBoundingClientRect().top;
      if (top <= anchor) activeId = s.id;
    }
    currentChapterId = activeId;

    railDots.forEach((dot) => {
      dot.classList.toggle("active", dot.dataset.rail === activeId);
    });

    if (mobileChapterPill) {
      mobileChapterPill.classList.toggle("is-visible", y > 180);
      if (mobileChapterText && chapterLabels[activeId]) {
        mobileChapterText.textContent = chapterLabels[activeId];
      }
    }
  }
}

mobileChapterPill?.addEventListener("click", () => {
  const idx = chapterSections.findIndex((s) => s.id === currentChapterId);
  const next = chapterSections[(idx + 1) % chapterSections.length];
  if (next?.el) {
    if (next.id === "top") window.scrollTo({ top: 0, behavior: "smooth" });
    else next.el.scrollIntoView({ behavior: "smooth" });
    playChime(659.25, 0.22, 0.03);
  }
});

window.addEventListener("scroll", () => {
  if (!scrollRafPending) {
    scrollRafPending = true;
    requestAnimationFrame(updateScrollChoreography);
  }
}, { passive: true });
updateScrollChoreography();

// Extend subtle cursor spotlight to hero & music gallery cards (desktop)
if (window.matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".hero, #music").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    }, { passive: true });
  });
}

// Mobile touch specular glow feedback on cards
if (window.matchMedia("(pointer: coarse)").matches && !prefersReducedMotion) {
  document.addEventListener("pointerdown", (e) => {
    const card = e.target.closest(".hero, .mini, .app, #music");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
    card.classList.add("is-touch-lit");
    setTimeout(() => card.classList.remove("is-touch-lit"), 420);
  }, { passive: true });
}

})();

/* ---- Social links: reveal, tilt, spotlight, ink ripple ---- */
(() => {
  const box = document.getElementById("social");
  if (!box) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const apps = [...box.querySelectorAll(".app")];
  apps.forEach((a, i) => a.style.setProperty("--i", i));

  if (!reduce && "IntersectionObserver" in window) {
    box.classList.add("socialReady");
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { box.classList.add("socialIn"); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(box);
  }

  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  apps.forEach((a) => {
    if (fine && !reduce) {
      a.addEventListener("pointermove", (e) => {
        const r = a.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        a.style.setProperty("--mx", `${x * 100}%`);
        a.style.setProperty("--my", `${y * 100}%`);
        a.style.setProperty("--ry", `${(x - 0.5) * 8}deg`);
        a.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
      });
      a.addEventListener("pointerleave", () => {
        a.style.setProperty("--rx", "0deg");
        a.style.setProperty("--ry", "0deg");
      });
    }
    if (!reduce) {
      a.addEventListener("pointerdown", (e) => {
        const r = a.getBoundingClientRect();
        const d = document.createElement("span");
        d.className = "inkDrop";
        d.style.left = `${e.clientX - r.left}px`;
        d.style.top = `${e.clientY - r.top}px`;
        a.appendChild(d);
        d.addEventListener("animationend", () => d.remove());
      });
    }
  });
})();

/* ---- Theme menu: lift to <body> so nothing can overlap or clip it ---- */
(() => {
  const picker = document.getElementById("themePicker");
  const menu = document.getElementById("themeMenu");
  if (!picker || !menu) return;

  const backdrop = document.createElement("div");
  backdrop.id = "themeBackdrop";
  backdrop.setAttribute("aria-hidden", "true");
  document.body.append(backdrop);
  document.body.append(menu);                       // out of the hero card

  const header = menu.querySelector(".themeMenuHeader");
  if (header && !header.querySelector(".themeMenuClose")) {
    const x = document.createElement("button");
    x.type = "button";
    x.className = "themeMenuClose";
    x.setAttribute("aria-label", "Close themes");
    x.textContent = "✕";
    header.append(x);
    x.addEventListener("click", (e) => { e.stopPropagation(); picker.classList.remove("open"); });
  }

  const sync = () => {
    const open = picker.classList.contains("open");
    document.body.classList.toggle("themeMenuOpen", open);
    menu.setAttribute("aria-hidden", open ? "false" : "true");
  };
  new MutationObserver(sync).observe(picker, { attributes: true, attributeFilter: ["class"] });
  sync();

  backdrop.addEventListener("click", () => picker.classList.remove("open"));
  menu.addEventListener("click", (e) => e.stopPropagation());
  // keep wheel / touch scrolling inside the menu (page smooth-scroll must not hijack it)
  ["wheel", "touchmove"].forEach((t) => menu.addEventListener(t, (e) => e.stopPropagation(), { passive: true }));
})();
