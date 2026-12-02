/* ==========================================================
   THE NOBLES TUTORIAL WEEKLY ASSESSMENT
   script.js  |  Vanilla JavaScript, no dependencies

   HOW TO EDIT THIS SITE
   1. Change contact / pass mark in CONFIG below.
   2. Add or replace examinations in the EXAMS array.
      Each question is written like this:
        Q("Question text", ["Option A", "Option B", "Option C", "Option D"], "B", "Optional explanation")
      The 3rd value is the letter of the correct option (A, B, C or D).
   3. Examination duration is set in minutes with `duration`.
      Any number of questions (50, 60, ...) works automatically.
   ========================================================== */

"use strict";

/* ==========================================================
   1. CONFIGURATION
   ========================================================== */
const CONFIG = {
  siteName: "THE NOBLES TUTORIAL WEEKLY ASSESSMENT",
  // WhatsApp number in international format, digits only (+234 908 574 0103)
  whatsappNumber: "2349085740103",
  whatsappDisplay: "+234 908 574 0103",
  whatsappMessage: "Hello, I am a student of The Nobles Tutorial and I need help with the Weekly Assessment.",
  passMark: 50,          // percentage needed to pass
  maxHistory: 15,        // how many past results are kept on this device
  storagePrefix: "nobles_cbt_"
};

/* ==========================================================
   2. QUESTION BANK
   Sample content for version 1. Replace freely.
   ========================================================== */

/** Question helper: correct = "A" | "B" | "C" | "D" */
function Q(text, options, correct, explanation) {
  return {
    text: text,
    options: options,
    answer: "ABCD".indexOf(String(correct).toUpperCase()),
    explanation: explanation || ""
  };
}

const EXAMS = [
  {
    id: "bio-week1",
    subject: "Biology",
    title: "Weekly Assessment 1: Cell Biology & Life Processes",
    description: "Cells, enzymes, nutrition and genetics basics.",
    duration: 10,              // minutes for the WHOLE examination
    color: "#12a15b",
    shuffleQuestions: false,   // set true to randomise question order
    questions: [
      Q("Which organelle is known as the powerhouse of the cell?", ["Nucleus", "Mitochondrion", "Ribosome", "Golgi apparatus"], "B", "Mitochondria produce most of the cell's ATP through aerobic respiration."),
      Q("Which green pigment traps light energy for photosynthesis?", ["Haemoglobin", "Chlorophyll", "Melanin", "Carotene"], "B", "Chlorophyll absorbs mainly red and blue light and drives photosynthesis."),
      Q("Which blood cells are mainly responsible for fighting infections?", ["Red blood cells", "White blood cells", "Platelets", "Plasma"], "B", "White blood cells (leucocytes) engulf pathogens and produce antibodies."),
      Q("What is the basic unit of heredity?", ["Cell", "Tissue", "Gene", "Organ"], "C", "A gene is a section of DNA that carries the instruction for a trait."),
      Q("The loss of water vapour from leaves through the stomata is called:", ["Osmosis", "Transpiration", "Diffusion", "Respiration"], "B", "Transpiration pulls water up the xylem and helps cool the plant."),
      Q("Which enzyme in saliva begins the digestion of starch?", ["Pepsin", "Lipase", "Amylase", "Trypsin"], "C", "Salivary amylase breaks starch down into maltose."),
      Q("Which organelle is the site of protein synthesis?", ["Lysosome", "Ribosome", "Vacuole", "Centriole"], "B", "Ribosomes read mRNA and join amino acids into proteins."),
      Q("A deficiency of which vitamin causes scurvy?", ["Vitamin A", "Vitamin B1", "Vitamin C", "Vitamin D"], "C", "Vitamin C is needed to make collagen; without it gums bleed and wounds heal slowly."),
      Q("Gas exchange in the human lungs takes place in the:", ["Bronchus", "Trachea", "Alveoli", "Diaphragm"], "C", "Alveoli have thin walls and a rich blood supply, ideal for diffusion of gases."),
      Q("In DNA, adenine pairs with which base?", ["Guanine", "Cytosine", "Thymine", "Uracil"], "C", "In DNA, A pairs with T and G pairs with C. Uracil replaces thymine in RNA.")
    ]
  },
  {
    id: "chem-week1",
    subject: "Chemistry",
    title: "Weekly Assessment 1: Atoms, Bonds & Reactions",
    description: "Atomic structure, bonding, acids and mole concept.",
    duration: 12,
    color: "#7b4de0",
    shuffleQuestions: false,
    questions: [
      Q("What is the atomic number of carbon?", ["4", "6", "8", "12"], "B", "Carbon has 6 protons, so its atomic number is 6."),
      Q("What is the chemical symbol for sodium?", ["So", "Sn", "Na", "S"], "C", "Na comes from the Latin word 'natrium'."),
      Q("What is the pH of a neutral solution at 25 °C?", ["0", "7", "10", "14"], "B", "pH 7 means [H+] equals [OH-]."),
      Q("Which gas makes up most of the Earth's atmosphere?", ["Oxygen", "Nitrogen", "Carbon dioxide", "Argon"], "B", "Nitrogen makes up about 78% of dry air."),
      Q("What type of bond holds sodium chloride (NaCl) together?", ["Covalent", "Ionic", "Metallic", "Hydrogen"], "B", "Sodium transfers an electron to chlorine, forming Na+ and Cl- ions."),
      Q("Which of these is a noble gas?", ["Chlorine", "Neon", "Nitrogen", "Hydrogen"], "B", "Neon is in Group 18 with a full outer shell."),
      Q("How many moles are in 36 g of water? (H2O = 18 g/mol)", ["1", "2", "3", "4"], "B", "Moles = mass / molar mass = 36 / 18 = 2."),
      Q("Acids turn blue litmus paper to which colour?", ["Red", "Green", "Yellow", "Colourless"], "A", "Acids turn blue litmus red; bases turn red litmus blue."),
      Q("Which element is the most electronegative?", ["Oxygen", "Chlorine", "Fluorine", "Nitrogen"], "C", "Fluorine has the highest electronegativity on the Pauling scale."),
      Q("Rusting of iron requires:", ["Oxygen only", "Water only", "Oxygen and water", "Nitrogen and water"], "C", "Iron rusts when exposed to both oxygen and moisture.")
    ]
  },
  {
    id: "math-week1",
    subject: "Mathematics",
    title: "Weekly Assessment 1: Number & Algebra",
    description: "Arithmetic, equations, ratios and basic geometry.",
    duration: 12,
    color: "#e0561f",
    shuffleQuestions: false,
    questions: [
      Q("Calculate 12 × 8.", ["86", "96", "104", "108"], "B", "12 × 8 = 96."),
      Q("Solve for x: 2x + 6 = 20", ["5", "6", "7", "8"], "C", "2x = 14, so x = 7."),
      Q("What is the square root of 144?", ["11", "12", "14", "16"], "B", "12 × 12 = 144."),
      Q("Find the area of a triangle with base 10 cm and height 6 cm.", ["16 cm²", "30 cm²", "60 cm²", "36 cm²"], "B", "Area = ½ × base × height = ½ × 10 × 6 = 30."),
      Q("What is 25% of 240?", ["40", "50", "60", "80"], "C", "25% = ¼, and 240 ÷ 4 = 60."),
      Q("The sum of the interior angles of a triangle is:", ["90°", "180°", "270°", "360°"], "B", "The three angles of any triangle add up to 180°."),
      Q("Simplify: 3/4 + 1/4", ["1/2", "3/4", "1", "4/8"], "C", "3/4 + 1/4 = 4/4 = 1."),
      Q("What is the value of 2⁵?", ["10", "16", "25", "32"], "D", "2 × 2 × 2 × 2 × 2 = 32."),
      Q("What is the gradient of the line y = 3x + 2?", ["2", "3", "5", "1/3"], "B", "In y = mx + c, the gradient is m = 3."),
      Q("If a : b = 2 : 3 and b = 12, find a.", ["6", "8", "9", "18"], "B", "a / 12 = 2 / 3, so a = 8.")
    ]
  },
  {
    id: "eng-week1",
    subject: "English Language",
    title: "Weekly Assessment 1: Grammar & Vocabulary",
    description: "Grammar, word meaning, spelling and figures of speech.",
    duration: 10,
    color: "#1c6fe0",
    shuffleQuestions: false,
    questions: [
      Q("What is the plural of 'child'?", ["Childs", "Childrens", "Children", "Childes"], "C", "'Children' is an irregular plural."),
      Q("Choose the word closest in meaning to 'happy'.", ["Sad", "Joyful", "Angry", "Tired"], "B", "'Joyful' is a synonym of 'happy'."),
      Q("Choose the word opposite in meaning to 'ancient'.", ["Old", "Modern", "Historic", "Aged"], "B", "'Modern' is the antonym of 'ancient'."),
      Q("Choose the correct option: 'She ___ to school every day.'", ["go", "goes", "going", "gone"], "B", "A singular subject in the simple present takes 'goes'."),
      Q("What part of speech is the word 'quickly' in: 'He ran quickly'?", ["Adjective", "Noun", "Adverb", "Verb"], "C", "'Quickly' describes how he ran, so it is an adverb."),
      Q("Which sentence is correctly written?", ["Their going home.", "They're going home.", "There going home.", "Thier going home."], "B", "'They're' is short for 'they are'."),
      Q("'The wind whispered through the trees' is an example of:", ["Simile", "Metaphor", "Personification", "Hyperbole"], "C", "Giving human actions (whispering) to the wind is personification."),
      Q("Choose the correct spelling.", ["Accomodation", "Accommodation", "Acommodation", "Accomodasion"], "B", "Accommodation has double c and double m."),
      Q("Choose the correct word: 'He is taller ___ his brother.'", ["then", "than", "as", "that"], "B", "Use 'than' to compare two things."),
      Q("What is the simple past tense of 'write'?", ["Writed", "Written", "Wrote", "Writen"], "C", "Write → wrote (past) → written (past participle).")
    ]
  }
];

/* ==========================================================
   3. SMALL HELPERS
   ========================================================== */
const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
const LETTERS = ["A", "B", "C", "D"];

/** Create an element safely (text is never parsed as HTML). */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function icon(id, cls) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "ico" + (cls ? " " + cls : ""));
  const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
  use.setAttribute("href", "#" + id);
  svg.appendChild(use);
  return svg;
}

const store = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(CONFIG.storagePrefix + key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(CONFIG.storagePrefix + key, JSON.stringify(value)); } catch (e) { /* storage full or blocked */ }
  },
  del(key) {
    try { localStorage.removeItem(CONFIG.storagePrefix + key); } catch (e) { /* ignore */ }
  }
};

function getExam(id) { return EXAMS.find(e => e.id === id) || null; }

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatTime(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const p = n => String(n).padStart(2, "0");
  return h > 0 ? h + ":" + p(m) + ":" + p(s) : p(m) + ":" + p(s);
}

function formatDuration(mins) {
  if (mins < 60) return mins + " min";
  const h = Math.floor(mins / 60), m = mins % 60;
  return h + " hr" + (m ? " " + m + " min" : "");
}

function formatDate(ts) {
  try {
    return new Date(ts).toLocaleString(undefined, { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  } catch (e) { return ""; }
}

function whatsappLink() {
  return "https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent(CONFIG.whatsappMessage);
}

/** Checks the question bank and warns in the console if something is wrong. */
function validateExams() {
  const ids = new Set();
  EXAMS.forEach(exam => {
    if (ids.has(exam.id)) console.warn("Duplicate exam id:", exam.id);
    ids.add(exam.id);
    if (!(exam.duration > 0)) console.warn("Exam has invalid duration:", exam.id);
    exam.questions.forEach((q, i) => {
      if (!q.text || q.options.length !== 4 || q.answer < 0 || q.answer > 3) {
        console.warn("Check question " + (i + 1) + " in exam '" + exam.id + "': needs text, 4 options and a correct letter A-D.");
      }
    });
  });
}

/* ==========================================================
   4. APPLICATION STATE
   ========================================================== */
let session = null;      // the exam currently in progress (also saved in localStorage)
let timerId = null;
let currentResult = null;
let reviewFilter = "all";
let modalDismiss = null;

/* ==========================================================
   5. VIEWS & NAVIGATION
   ========================================================== */
function showView(name) {
  ["home", "exam", "results", "review"].forEach(v => {
    const node = $("#view-" + v);
    if (node) node.hidden = (v !== name);
  });
  document.body.dataset.view = name;
  $$(".nav-link").forEach(btn => {
    const target = btn.dataset.nav;
    btn.classList.toggle("active", (target === "home" && name === "home") || (target === "results" && (name === "results" || name === "review")));
  });
  window.scrollTo(0, 0);
}

function navigate(target) {
  if (target === "home") {
    showView("home");
  } else if (target === "exams") {
    showView("home");
    const section = $("#exams");
    if (section) setTimeout(() => section.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  } else if (target === "results") {
    renderResults(currentResult || (store.get("history", [])[0] || null));
    showView("results");
  }
}

/* ==========================================================
   6. HOMEPAGE
   ========================================================== */
function renderHome() {
  // Hero statistics (calculated from the question bank)
  const totalQuestions = EXAMS.reduce((n, e) => n + e.questions.length, 0);
  const stats = $("#heroStats");
  stats.innerHTML = "";
  [[EXAMS.length, "Examinations"], [totalQuestions, "Questions"], ["Instant", "Results"]].forEach(pair => {
    const li = el("li");
    li.appendChild(el("b", "", pair[0]));
    li.appendChild(el("span", "", pair[1]));
    stats.appendChild(li);
  });

  renderExamCards();
  renderResumeBanner();
}

function renderExamCards() {
  const grid = $("#examGrid");
  grid.innerHTML = "";
  const history = store.get("history", []);

  EXAMS.forEach(exam => {
    const card = el("article", "exam-card");
    card.style.setProperty("--accent", exam.color || "#1c3a7a");

    const top = el("div", "exam-card-top");
    top.appendChild(el("div", "subject-badge", exam.subject.charAt(0)));
    top.appendChild(el("div", "exam-subject", exam.subject));
    card.appendChild(top);

    card.appendChild(el("h3", "", exam.title));
    if (exam.description) card.appendChild(el("p", "exam-desc", exam.description));

    const chips = el("div", "chips");
    const c1 = el("span", "chip"); c1.appendChild(icon("i-list")); c1.appendChild(document.createTextNode(exam.questions.length + " Questions"));
    const c2 = el("span", "chip"); c2.appendChild(icon("i-clock")); c2.appendChild(document.createTextNode(formatDuration(exam.duration)));
    chips.appendChild(c1); chips.appendChild(c2);
    card.appendChild(chips);

    const last = history.find(h => h.examId === exam.id);
    if (last) {
      const p = el("p", "last-score");
      p.appendChild(document.createTextNode("Last attempt: "));
      p.appendChild(el("b", "", last.score + "/" + last.total + " (" + last.pct + "%)"));
      card.appendChild(p);
    }

    const btn = el("button", "btn btn-primary", "Start Examination");
    btn.type = "button";
    btn.addEventListener("click", () => openInstructions(exam.id));
    card.appendChild(btn);

    grid.appendChild(card);
  });
}

function renderResumeBanner() {
  const banner = $("#resumeBanner");
  if (!session) { banner.hidden = true; banner.innerHTML = ""; return; }
  const exam = getExam(session.examId);
  const left = session.endTime - Date.now();
  banner.innerHTML = "";
  const info = el("div");
  info.appendChild(el("h3", "", "You have an examination in progress"));
  info.appendChild(el("p", "", exam.subject + " · " + formatTime(left) + " remaining. The timer keeps running until you submit."));
  const btn = el("button", "btn btn-gold", "Resume Examination");
  btn.type = "button";
  btn.addEventListener("click", resumeExam);
  banner.appendChild(info);
  banner.appendChild(btn);
  banner.hidden = false;
}

/* ==========================================================
   7. MODAL
   ========================================================== */
function openModal(opts) {
  const modal = $("#modal");
  $("#modalTitle").textContent = opts.title || "";
  const body = $("#modalBody");
  body.innerHTML = "";
  if (opts.body) body.appendChild(opts.body);
  const actions = $("#modalActions");
  actions.innerHTML = "";
  (opts.actions || []).forEach(a => {
    const b = el("button", "btn " + (a.cls || "btn-soft"), a.label);
    b.type = "button";
    b.addEventListener("click", () => {
      closeModal();
      if (a.onClick) a.onClick();
    });
    actions.appendChild(b);
  });
  modalDismiss = opts.dismissible === false ? null : (opts.onDismiss || function () {});
  modal.hidden = false;
  const first = actions.querySelector(".btn-primary, .btn-gold, .btn-danger") || actions.querySelector(".btn");
  if (first) first.focus();
}

function closeModal() {
  $("#modal").hidden = true;
  modalDismiss = null;
}

function isModalOpen() { return !$("#modal").hidden; }

/* ==========================================================
   8. EXAM: START / RESUME
   ========================================================== */
function openInstructions(examId) {
  const exam = getExam(examId);
  if (!exam) return;

  // Only one exam can run at a time
  if (session) {
    const body = el("p", "", "Please finish or submit your current examination before starting another one.");
    openModal({
      title: "Examination in progress",
      body: body,
      actions: [
        { label: "Resume Examination", cls: "btn-primary", onClick: resumeExam },
        { label: "Cancel", cls: "btn-soft" }
      ]
    });
    return;
  }

  const body = el("div");
  const facts = el("div", "modal-facts");
  [[exam.questions.length, "Questions"], [formatDuration(exam.duration), "Time"]].forEach(f => {
    const d = el("div");
    d.appendChild(el("b", "", f[0]));
    d.appendChild(el("span", "", f[1]));
    facts.appendChild(d);
  });
  body.appendChild(el("p", "", exam.subject + ": " + exam.title));
  body.appendChild(facts);
  const ul = el("ul");
  [
    "The countdown starts as soon as you click Start Examination.",
    "One timer runs for the whole paper. It never resets when you move between questions.",
    "You can go back and change any answer before you submit.",
    "The exam submits automatically when the time reaches zero.",
    "After submission you cannot change your answers."
  ].forEach(t => ul.appendChild(el("li", "", t)));
  body.appendChild(ul);

  openModal({
    title: "Before you begin",
    body: body,
    actions: [
      { label: "Start Examination", cls: "btn-primary", onClick: () => startExam(examId) },
      { label: "Cancel", cls: "btn-soft" }
    ]
  });
}

function startExam(examId) {
  const exam = getExam(examId);
  if (!exam) return;
  const n = exam.questions.length;
  const order = Array.from({ length: n }, (_, i) => i);
  if (exam.shuffleQuestions) shuffle(order);
  const now = Date.now();
  session = {
    examId: examId,
    order: order,                    // position -> index in exam.questions
    answers: new Array(n).fill(null), // by position; null = unanswered
    current: 0,
    startedAt: now,
    endTime: now + exam.duration * 60 * 1000,   // the single, continuous deadline
    submitted: false
  };
  saveSession();
  enterExam();
}

function resumeExam() {
  if (!session) return;
  if (session.endTime - Date.now() <= 0) { submitExam(true); return; }
  enterExam();
}

function saveSession() {
  if (session) store.set("session", session);
}

function loadSession() {
  const s = store.get("session", null);
  if (!s || !getExam(s.examId)) { store.del("session"); return null; }
  const exam = getExam(s.examId);
  // Discard sessions that no longer match the question bank
  if (!Array.isArray(s.order) || s.order.length !== exam.questions.length || !Array.isArray(s.answers) || s.answers.length !== s.order.length || s.submitted) {
    store.del("session");
    return null;
  }
  return s;
}

/* ==========================================================
   9. EXAM: INTERFACE
   ========================================================== */
function enterExam() {
  const exam = getExam(session.examId);
  $("#examSubject").textContent = exam.subject;
  $("#examName").textContent = exam.title;
  $("#view-exam").classList.remove("exam-locked");
  buildPalette();
  showView("exam");
  renderQuestion();
  tick();
  clearInterval(timerId);
  timerId = setInterval(tick, 250);
}

/** Runs 4 times a second. Time is measured against a fixed deadline, so it is always accurate. */
function tick() {
  if (!session || session.submitted) return;
  const remaining = session.endTime - Date.now();
  const timer = $("#timer");
  $("#timerText").textContent = formatTime(remaining);
  timer.classList.toggle("warn", remaining <= 5 * 60 * 1000 && remaining > 60 * 1000);
  timer.classList.toggle("danger", remaining <= 60 * 1000);
  if (remaining <= 0) submitExam(true);
}

function answeredCount() {
  return session.answers.filter(a => a !== null).length;
}

function buildPalette() {
  const grid = $("#paletteGrid");
  grid.innerHTML = "";
  session.order.forEach((_, pos) => {
    const b = el("button", "pq", String(pos + 1));
    b.type = "button";
    b.setAttribute("aria-label", "Go to question " + (pos + 1));
    b.addEventListener("click", () => {
      goTo(pos);
      closePalette();
    });
    grid.appendChild(b);
  });
}

function updatePalette() {
  $$(".pq", $("#paletteGrid")).forEach((b, pos) => {
    b.classList.toggle("answered", session.answers[pos] !== null);
    b.classList.toggle("current", pos === session.current);
    if (pos === session.current) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
  });
  const total = session.order.length;
  const done = answeredCount();
  $("#paletteSummary").textContent = done + " answered, " + (total - done) + " unanswered";
  $("#paletteBadge").textContent = done + "/" + total;
  $("#qAnswered").textContent = done + " answered";
  $("#progressBar").style.width = (done / total * 100) + "%";
}

function renderQuestion(direction) {
  const exam = getExam(session.examId);
  const total = session.order.length;
  const pos = session.current;
  const q = exam.questions[session.order[pos]];

  $("#qCounter").textContent = "Question " + (pos + 1) + " of " + total;
  $("#qText").textContent = q.text;

  const card = $("#qCard");
  card.classList.remove("back");
  if (direction === "back") card.classList.add("back");
  // restart the entrance animation
  card.style.animation = "none"; void card.offsetWidth; card.style.animation = "";

  const box = $("#options");
  box.innerHTML = "";
  q.options.forEach((text, i) => {
    const b = el("button", "option");
    b.type = "button";
    b.setAttribute("role", "radio");
    b.dataset.index = String(i);
    b.appendChild(el("span", "letter", LETTERS[i]));
    b.appendChild(el("span", "txt", text));
    b.addEventListener("click", () => selectAnswer(i));
    box.appendChild(b);
  });
  refreshOptions();

  $("#prevBtn").disabled = pos === 0;
  const next = $("#nextBtn");
  if (pos === total - 1) { next.textContent = "Finish"; } else { next.innerHTML = "Next &rarr;"; }
  updatePalette();
}

function refreshOptions() {
  const chosen = session.answers[session.current];
  $$(".option", $("#options")).forEach((b, i) => {
    const on = chosen === i;
    b.classList.toggle("selected", on);
    b.setAttribute("aria-checked", on ? "true" : "false");
  });
  $("#clearBtn").hidden = chosen === null;
}

function selectAnswer(i) {
  if (!session || session.submitted) return;           // no changes after submission
  session.answers[session.current] = i;
  saveSession();
  refreshOptions();
  updatePalette();
}

function clearAnswer() {
  if (!session || session.submitted) return;
  session.answers[session.current] = null;
  saveSession();
  refreshOptions();
  updatePalette();
}

function goTo(pos) {
  if (!session || session.submitted) return;
  const total = session.order.length;
  if (pos < 0 || pos >= total || pos === session.current) return;
  const direction = pos < session.current ? "back" : "forward";
  session.current = pos;
  saveSession();
  renderQuestion(direction);
  window.scrollTo(0, 0);
}

function nextQuestion() {
  if (session.current >= session.order.length - 1) { confirmSubmit(); return; }
  goTo(session.current + 1);
}

function prevQuestion() { goTo(session.current - 1); }

function openPalette() {
  $("#palette").classList.add("open");
  $("#paletteBackdrop").classList.add("show");
}
function closePalette() {
  $("#palette").classList.remove("open");
  $("#paletteBackdrop").classList.remove("show");
}

function confirmSubmit() {
  if (!session || session.submitted) return;
  closePalette();
  const total = session.order.length;
  const done = answeredCount();
  const left = total - done;
  const body = el("div");
  body.appendChild(el("p", "", "Are you sure you want to submit your examination? You will not be able to change your answers afterwards."));
  const facts = el("div", "modal-facts");
  [[done, "Answered"], [left, "Unanswered"], [formatTime(session.endTime - Date.now()), "Time left"]].forEach(f => {
    const d = el("div");
    d.appendChild(el("b", "", f[0]));
    d.appendChild(el("span", "", f[1]));
    facts.appendChild(d);
  });
  body.appendChild(facts);
  if (left > 0) body.appendChild(el("div", "warn-box", "You still have " + left + " unanswered question" + (left === 1 ? "" : "s") + "."));
  openModal({
    title: "Submit examination?",
    body: body,
    actions: [
      { label: "Yes, Submit", cls: "btn-primary", onClick: () => submitExam(false) },
      { label: "Go Back", cls: "btn-soft" }
    ]
  });
}

function confirmLeave() {
  openModal({
    title: "Leave the examination?",
    body: el("p", "", "Your answers are saved, but the timer will NOT stop. You can resume from the homepage before the time runs out."),
    actions: [
      { label: "Stay in Exam", cls: "btn-primary" },
      { label: "Leave for Now", cls: "btn-soft", onClick: leaveExam }
    ]
  });
}

function leaveExam() {
  clearInterval(timerId);
  closePalette();
  renderHome();
  showView("home");
}

/* ==========================================================
   10. SUBMISSION & SCORING
   ========================================================== */

/** Pure scoring function. */
function gradeAttempt(exam, sess) {
  const items = sess.order.map((qi, pos) => {
    const q = exam.questions[qi];
    return { text: q.text, options: q.options, answer: q.answer, explanation: q.explanation, selected: sess.answers[pos] };
  });
  let correct = 0, wrong = 0, unanswered = 0;
  items.forEach(it => {
    if (it.selected === null || it.selected === undefined) unanswered++;
    else if (it.selected === it.answer) correct++;
    else wrong++;
  });
  const total = items.length;
  const pct = total ? Math.round((correct / total) * 1000) / 10 : 0;
  return { items: items, total: total, correct: correct, wrong: wrong, unanswered: unanswered, score: correct, pct: pct };
}

function submitExam(auto) {
  if (!session || session.submitted) return;       // can only ever submit once
  session.submitted = true;
  clearInterval(timerId);
  timerId = null;
  $("#view-exam").classList.add("exam-locked");
  closePalette();
  if (isModalOpen()) closeModal();

  const exam = getExam(session.examId);
  const graded = gradeAttempt(exam, session);
  const finishedAt = Math.min(Date.now(), session.endTime);
  const result = Object.assign({
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    examId: exam.id,
    subject: exam.subject,
    title: exam.title,
    date: Date.now(),
    duration: exam.duration,
    timeUsed: Math.max(0, finishedAt - session.startedAt),
    auto: !!auto
  }, graded);

  const history = [result].concat(store.get("history", [])).slice(0, CONFIG.maxHistory);
  store.set("history", history);
  store.del("session");
  session = null;

  currentResult = result;
  renderResults(result);
  showView("results");
  if (auto) {
    openModal({
      title: "Time is up",
      body: el("p", "", "Your examination was submitted automatically when the countdown reached zero. Here are your results."),
      actions: [{ label: "View Results", cls: "btn-primary" }]
    });
  }
}

/* ==========================================================
   11. RESULTS PAGE
   ========================================================== */
function performance(pct) {
  if (pct >= 80) return { grade: "Excellent", text: "Outstanding work! You have a strong grasp of this topic. Keep up the consistency and try the next weekly assessment with the same energy." };
  if (pct >= 65) return { grade: "Very Good", text: "Great performance. You know most of the material. Review the questions you missed to close the remaining gaps." };
  if (pct >= CONFIG.passMark) return { grade: "Good (Pass)", text: "You passed, but there is room to grow. Go through the review, read the explanations and revise the weak areas before the next test." };
  if (pct >= 40) return { grade: "Fair", text: "You are close. Spend more time revising the topics you missed, then retake the examination to track your improvement." };
  return { grade: "Needs Improvement", text: "Do not be discouraged. Study the correct answers and explanations carefully, ask your tutor for help, and try again." };
}

function renderResults(result) {
  const root = $("#resultsRoot");
  root.innerHTML = "";

  if (!result) {
    const empty = el("div", "empty");
    empty.appendChild(el("h2", "", "No results yet"));
    empty.appendChild(el("p", "", "Complete an examination and your results will appear here."));
    const b = el("button", "btn btn-primary", "Go to Examinations");
    b.type = "button";
    b.addEventListener("click", () => navigate("exams"));
    empty.appendChild(b);
    root.appendChild(empty);
    return;
  }

  currentResult = result;
  const perf = performance(result.pct);
  const passed = result.pct >= CONFIG.passMark;

  const card = el("div", "result-card");
  const hero = el("div", "result-hero " + (passed ? "pass" : "fail"));
  hero.appendChild(el("div", "result-sub", result.subject + (result.auto ? " · auto-submitted" : "")));
  hero.appendChild(el("h2", "result-title", result.title));

  // Score ring
  const R = 70, C = 2 * Math.PI * R;
  const ring = el("div", "ring");
  ring.innerHTML = '<svg viewBox="0 0 170 170" aria-hidden="true"><circle class="track" cx="85" cy="85" r="' + R + '"/><circle class="bar" cx="85" cy="85" r="' + R + '" stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '"/></svg>';
  const rt = el("div", "ring-text");
  rt.appendChild(el("b", "", result.pct + "%"));
  rt.appendChild(el("span", "", "Score"));
  ring.appendChild(rt);
  hero.appendChild(ring);
  hero.appendChild(el("div", "grade-pill", perf.grade));
  card.appendChild(hero);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const bar = $(".ring .bar", root);
    if (bar) bar.style.strokeDashoffset = String(C * (1 - result.pct / 100));
  }));

  const body = el("div", "result-body");
  const stats = el("div", "stats");
  [
    [result.score + " / " + result.total, "Total score", ""],
    [result.total, "Total questions", ""],
    [result.correct, "Correct answers", "good"],
    [result.wrong, "Incorrect answers", "bad"],
    [result.unanswered, "Unanswered", ""],
    [result.pct + "%", "Percentage", ""]
  ].forEach(s => {
    const d = el("div", "stat " + s[2]);
    d.appendChild(el("b", "", s[0]));
    d.appendChild(el("span", "", s[1]));
    stats.appendChild(d);
  });
  body.appendChild(stats);

  const summary = el("div", "summary");
  summary.appendChild(el("h3", "", "Performance summary"));
  summary.appendChild(el("p", "", perf.text + " Time used: " + formatTime(result.timeUsed) + " of " + formatDuration(result.duration) + "."));
  body.appendChild(summary);

  const actions = el("div", "result-actions");
  const review = el("button", "btn btn-primary", "Review Answers"); review.type = "button";
  review.addEventListener("click", () => { reviewFilter = "all"; renderReview(result); showView("review"); });
  const retake = el("button", "btn btn-gold", "Retake Examination"); retake.type = "button";
  retake.addEventListener("click", () => { showView("home"); openInstructions(result.examId); });
  const home = el("button", "btn btn-soft", "Return to Homepage"); home.type = "button";
  home.addEventListener("click", () => navigate("home"));
  actions.appendChild(review); actions.appendChild(retake); actions.appendChild(home);
  body.appendChild(actions);
  card.appendChild(body);
  root.appendChild(card);

  // Previous attempts
  const history = store.get("history", []);
  if (history.length > 1) {
    const sec = el("section", "history");
    sec.appendChild(el("h2", "", "Previous attempts"));
    history.forEach(h => {
      const row = el("div", "hist-item");
      const left = el("div");
      left.appendChild(el("strong", "", h.subject + ": " + h.title.replace(/^.*?:\s*/, "")));
      left.appendChild(el("small", "", formatDate(h.date)));
      const right = el("div");
      right.style.cssText = "display:flex;align-items:center;gap:10px;flex:none";
      right.appendChild(el("span", "hist-score " + (h.pct >= CONFIG.passMark ? "pass" : "fail"), h.score + "/" + h.total + " · " + h.pct + "%"));
      const view = el("button", "btn btn-soft btn-sm", "View"); view.type = "button";
      view.addEventListener("click", () => { renderResults(h); window.scrollTo(0, 0); });
      right.appendChild(view);
      row.appendChild(left); row.appendChild(right);
      sec.appendChild(row);
    });
    root.appendChild(sec);
  }
}

/* ==========================================================
   12. REVIEW ANSWERS
   ========================================================== */
function renderReview(result) {
  const root = $("#reviewRoot");
  root.innerHTML = "";

  const head = el("div", "review-head");
  head.appendChild(el("h2", "", "Review Answers"));
  head.appendChild(el("p", "", result.subject + " · " + result.score + "/" + result.total + " correct (" + result.pct + "%)"));
  root.appendChild(head);

  const status = it => (it.selected === null || it.selected === undefined) ? "skipped" : (it.selected === it.answer ? "correct" : "wrong");
  const counts = { all: result.items.length, wrong: 0, skipped: 0, correct: 0 };
  result.items.forEach(it => counts[status(it)]++);

  const filters = el("div", "filters");
  [["all", "All"], ["wrong", "Incorrect"], ["skipped", "Unanswered"], ["correct", "Correct"]].forEach(f => {
    const b = el("button", "filter" + (reviewFilter === f[0] ? " active" : ""), f[1] + " (" + counts[f[0]] + ")");
    b.type = "button";
    b.addEventListener("click", () => { reviewFilter = f[0]; renderReview(result); });
    filters.appendChild(b);
  });
  root.appendChild(filters);

  const list = el("div");
  let shown = 0;
  result.items.forEach((it, idx) => {
    const st = status(it);
    if (reviewFilter !== "all" && reviewFilter !== st) return;
    shown++;
    const card = el("article", "rq " + st);
    const top = el("div", "rq-top");
    top.appendChild(el("span", "rq-n", "Question " + (idx + 1)));
    top.appendChild(el("span", "tag " + st, st === "correct" ? "Correct" : st === "wrong" ? "Incorrect" : "Not answered"));
    card.appendChild(top);
    card.appendChild(el("p", "rq-text", it.text));

    it.options.forEach((opt, i) => {
      const isCorrect = i === it.answer;
      const isChosen = i === it.selected;
      const row = el("div", "ropt" + (isCorrect ? " is-correct" : "") + (isChosen && !isCorrect ? " is-wrong" : ""));
      row.appendChild(el("span", "letter", LETTERS[i]));
      row.appendChild(el("span", "txt", opt));
      const notes = [];
      if (isChosen) notes.push("Your answer");
      if (isCorrect) notes.push("Correct answer");
      if (notes.length) row.appendChild(el("span", "note", notes.join(" · ")));
      card.appendChild(row);
    });

    if (it.explanation) {
      const ex = el("div", "explain");
      ex.appendChild(el("b", "", "Explanation"));
      ex.appendChild(document.createTextNode(it.explanation));
      card.appendChild(ex);
    }
    list.appendChild(card);
  });
  if (!shown) list.appendChild(el("div", "empty", "Nothing to show in this filter."));
  root.appendChild(list);

  const actions = el("div", "result-actions");
  const back = el("button", "btn btn-primary", "Back to Results"); back.type = "button";
  back.addEventListener("click", () => { renderResults(result); showView("results"); });
  const retake = el("button", "btn btn-gold", "Retake Examination"); retake.type = "button";
  retake.addEventListener("click", () => { showView("home"); openInstructions(result.examId); });
  const home = el("button", "btn btn-soft", "Return to Homepage"); home.type = "button";
  home.addEventListener("click", () => navigate("home"));
  actions.appendChild(back); actions.appendChild(retake); actions.appendChild(home);
  root.appendChild(actions);

  if (document.body.dataset.view === "review") window.scrollTo(0, 0);
}

/* ==========================================================
   13. EVENTS & STARTUP
   ========================================================== */
function bindEvents() {
  // Navigation (header + brand)
  $$("[data-nav]").forEach(node => {
    node.addEventListener("click", e => { e.preventDefault(); navigate(node.dataset.nav); });
  });

  // Exam controls
  $("#prevBtn").addEventListener("click", prevQuestion);
  $("#nextBtn").addEventListener("click", nextQuestion);
  $("#clearBtn").addEventListener("click", clearAnswer);
  $("#submitTopBtn").addEventListener("click", confirmSubmit);
  $("#submitPaletteBtn").addEventListener("click", confirmSubmit);
  $("#leaveBtn").addEventListener("click", confirmLeave);
  $("#paletteToggle").addEventListener("click", openPalette);
  $("#paletteClose").addEventListener("click", closePalette);
  $("#paletteBackdrop").addEventListener("click", closePalette);

  // Modal backdrop click
  $("#modal").addEventListener("click", e => {
    if (e.target.id === "modal" && modalDismiss) { const fn = modalDismiss; closeModal(); fn(); }
  });

  // Keyboard shortcuts during an exam
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (isModalOpen() && modalDismiss) { const fn = modalDismiss; closeModal(); fn(); }
      else closePalette();
      return;
    }
    if (!session || session.submitted || isModalOpen() || document.body.dataset.view !== "exam") return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === "arrowright") { e.preventDefault(); if (session.current < session.order.length - 1) goTo(session.current + 1); }
    else if (k === "arrowleft") { e.preventDefault(); prevQuestion(); }
    else if (["a", "b", "c", "d"].indexOf(k) !== -1) selectAnswer("abcd".indexOf(k));
    else if (["1", "2", "3", "4"].indexOf(k) !== -1) selectAnswer(Number(k) - 1);
  });

  // Warn before closing the tab in the middle of an exam
  window.addEventListener("beforeunload", e => {
    if (session && !session.submitted && document.body.dataset.view === "exam") {
      e.preventDefault();
      e.returnValue = "";
    }
  });

  // When the phone wakes up / tab regains focus, refresh the clock immediately
  document.addEventListener("visibilitychange", () => { if (!document.hidden) tick(); });
}

function init() {
  validateExams();

  // WhatsApp links (all of them are set from CONFIG)
  const wa = whatsappLink();
  $$(".wa-link").forEach(a => { a.href = wa; });
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  bindEvents();

  // Restore an exam that was running (e.g. page refreshed)
  session = loadSession();
  renderHome();
  showView("home");

  if (session) {
    if (session.endTime - Date.now() <= 0) {
      submitExam(true);          // time ran out while the student was away
    } else {
      resumeExam();              // continue exactly where they stopped
    }
  }
}

document.addEventListener("DOMContentLoaded", init);
