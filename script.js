
// ---------- Data ----------
const RULES = [
  "Draw for 30 seconds",
  "Draw for 15 seconds",
  "Draw for 60 seconds",
  "Draw in under 10 seconds",
  "Continuous line drawing",
  "No lifting your pencil",
  "Draw with your eyes closed",
  "Draw with your wrong (non-dominant) hand",
  "Use only straight lines",
  "Use only curved lines",
  "One eye closed",
  "Fist drawing",
  "Draw upside down",
  "Use only shapes",
  "Draw using one line only",
  "Draw with straight arms",
];

const SUBJECTS = [
  { label: "Dinosaur", emoji: "🦕" },
  { label: "Coffee cup", emoji: "☕" },
  { label: "Your favourite sport", emoji: "⚽" },
  { label: "Penguin", emoji: "🐧" },
  { label: "Rocket ship", emoji: "🚀" },
  { label: "Frog wearing a hat", emoji: "🐸🎩" },
  { label: "Bicycle", emoji: "🚲" },
  { label: "Cat", emoji: "🐈" },
  { label: "Dog", emoji: "🐕" },
  { label: "Tree", emoji: "🌳" },
  { label: "House", emoji: "🏠" },
  { label: "Robot", emoji: "🤖" },
  { label: "Astronaut", emoji: "👩‍🚀" },
  { label: "Flower", emoji: "🌸" },
  { label: "Ice cream", emoji: "🍦" },
  { label: "Dragon", emoji: "🐉" },
  { label: "Birthday cake", emoji: "🎂" },
  { label: "Guitar", emoji: "🎸" },
  { label: "Books", emoji: "📚" },
  { label: "Camera", emoji: "📷" },
  { label: "Snail", emoji: "🐌" },
  { label: "Octopus", emoji: "🐙" },
  { label: "Unicorn", emoji: "🦄" },
  { label: "Car", emoji: "🚗" },
  { label: "Bus", emoji: "🚌" },
  { label: "Train", emoji: "🚆" },
  { label: "Airplane", emoji: "✈️" },
  { label: "Mountains", emoji: "⛰️" },
  { label: "Sun", emoji: "🌞" },
  { label: "Moon", emoji: "🌙" },
  { label: "Sandwich", emoji: "🥪" },
  { label: "Shoe", emoji: "👟" },
  { label: "Glasses", emoji: "👓" },
  { label: "Footballer", emoji: "🥅" },
];

// ---------- Helpers ----------
const $ = (sel) => document.querySelector(sel);
const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

// ---------- State ----------
let showList = true;
let teacherMode = false; // lists only visible if teacherMode && showList

// ---------- Elements ----------
const btnFlipRule = $("#btnFlipRule");
const btnFlipSubject = $("#btnFlipSubject");
const btnReset = $("#btnReset");
const btnToggleList = $("#btnToggleList");
const btnTeacherMode = $("#btnTeacherMode");

const ruleInner = $("#ruleInner");
const subjectInner = $("#subjectInner");
const ruleText = $("#ruleText");
const subjectEmoji = $("#subjectEmoji");
const subjectLabel = $("#subjectLabel");
const listsPanel = $("#listsPanel");
const rulesList = $("#rulesList");
const subjectsList = $("#subjectsList");

// ---------- Init lists once ----------
function renderLists() {
  rulesList.innerHTML = RULES.map((r) => `<li>${r}</li>`).join("");
  subjectsList.innerHTML = SUBJECTS.map((s) => `<li><span class="li-emoji">${s.emoji}</span> ${s.label}</li>`).join("");
}
renderLists();

// ---------- UI Sync ----------
function syncListsVisibility() {
  if (teacherMode && showList) {
    listsPanel.classList.remove("hidden");
  } else {
    listsPanel.classList.add("hidden");
  }
  btnToggleList.textContent = showList ? "Hide List" : "Show List";
  btnTeacherMode.textContent = teacherMode ? "Exit Teacher Mode" : "Teacher Mode";
}

// ---------- Actions ----------
btnFlipRule.addEventListener("click", () => {
  const rule = pickRandom(RULES);
  ruleText.textContent = rule;
  ruleInner.classList.add("is-flipped");
});

btnFlipSubject.addEventListener("click", () => {
  const sub = pickRandom(SUBJECTS);
  subjectEmoji.textContent = sub.emoji;
  subjectLabel.textContent = sub.label;
  subjectInner.classList.add("is-flipped");
});

btnReset.addEventListener("click", () => {
  ruleInner.classList.remove("is-flipped");
  subjectInner.classList.remove("is-flipped");
  ruleText.textContent = "";
  subjectEmoji.textContent = "";
  subjectLabel.textContent = "";
});

btnToggleList.addEventListener("click", () => {
  showList = !showList;
  syncListsVisibility();
});

btnTeacherMode.addEventListener("click", () => {
  teacherMode = !teacherMode;
  syncListsVisibility();
});

// Start with lists visible (as in your current app), but hidden to students (needs teacher mode)
syncListsVisibility();
