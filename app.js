// DP-900 Exam Simulator & Free Study Trainer Engine
const ALL_QUESTIONS = [
  ...(window.DP900_BANK_CORE || []),
  ...(window.DP900_BANK_RELATIONAL || []),
  ...(window.DP900_BANK_NONRELATIONAL || []),
  ...(window.DP900_BANK_ANALYTICS || [])
];

const STORAGE_KEY = "dp900_trainer_v2";
const THEME_KEY = "dp900_theme";
let state = loadState();
let session = {
  mode: "learn",
  questions: [],
  index: 0,
  answers: {},
  examFinished: false,
  reviewingExam: false,
  timerSeconds: 45 * 60,
  timerInterval: null
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return { wrongIds: [], flaggedIds: [], answeredCorrectIds: [] };
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
}

function applySavedTheme() {
  try {
    const t = localStorage.getItem(THEME_KEY);
    if (t === "light") document.body.classList.add("light");
    const btn = document.getElementById("themeBtn");
    if (btn) btn.textContent = document.body.classList.contains("light") ? "🌙" : "☀️";
  } catch (e) {}
}

function toggleTheme() {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  try { localStorage.setItem(THEME_KEY, isLight ? "light" : "dark"); } catch (e) {}
  const btn = document.getElementById("themeBtn");
  if (btn) btn.textContent = isLight ? "🌙" : "☀️";
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function prepareQuestion(q) {
  const indexed = q.choices.map((text, idx) => ({ text, origIdx: idx }));
  return { ...q, shuffledChoices: shuffleArray(indexed) };
}

function switchTab(tab) {
  document.getElementById("quizView").classList.toggle("hidden", tab !== "quiz");
  document.getElementById("cheatView").classList.toggle("hidden", tab !== "cheat");
  document.getElementById("tabQuizBtn").classList.toggle("active", tab === "quiz");
  document.getElementById("tabCheatBtn").classList.toggle("active", tab === "cheat");
}

function buildWeightedExamPool(basePool) {
  // Official DP-900 weights: Core 25-30%, Analytics 25-30%, Relational 20-25%, Non-Relational 15-20%
  const targets = { core: 14, analytics: 14, relational: 12, nonrelational: 10 };
  const chosen = [];
  const usedIds = new Set();

  Object.entries(targets).forEach(([dom, count]) => {
    const domPool = shuffleArray(basePool.filter(q => q.domain === dom));
    domPool.slice(0, count).forEach(q => {
      chosen.push(q);
      usedIds.add(q.id);
    });
  });

  if (chosen.length < 50) {
    const remaining = shuffleArray(basePool.filter(q => !usedIds.has(q.id)));
    chosen.push(...remaining.slice(0, 50 - chosen.length));
  }
  return shuffleArray(chosen);
}

function startSession(forceShuffle = true) {
  clearInterval(session.timerInterval);
  const mode = document.getElementById("modeSelect").value;
  const filter = document.getElementById("filterSelect").value;
  const diff = document.getElementById("diffSelect").value;

  session.mode = mode;
  session.index = 0;
  session.answers = {};
  session.examFinished = false;
  session.reviewingExam = false;

  document.getElementById("summaryCard").classList.add("hidden");
  document.getElementById("questionCard").classList.remove("hidden");

  let pool = [...ALL_QUESTIONS];

  if (filter === "mslearn") pool = pool.filter(q => q.source === "Microsoft Learn");
  else if (filter === "labs") pool = pool.filter(q => q.source === "MS Learn Lab");
  else if (["core", "analytics", "relational", "nonrelational"].includes(filter)) {
    pool = pool.filter(q => q.domain === filter);
  }

  if (diff === "hard") pool = pool.filter(q => q.difficulty === "hard");
  else if (diff === "standard") pool = pool.filter(q => q.difficulty === "standard");

  if (mode === "weak") {
    const weakSet = new Set([...state.wrongIds, ...state.flaggedIds]);
    pool = pool.filter(q => weakSet.has(q.id));
    if (pool.length === 0) {
      alert("No weak spots or flagged questions found for this filter! Switching to Fast Learn mode.");
      document.getElementById("modeSelect").value = "learn";
      return startSession(forceShuffle);
    }
  }

  if (pool.length === 0) {
    alert("No questions match this filter combination. Resetting filters.");
    document.getElementById("filterSelect").value = "all";
    document.getElementById("diffSelect").value = "all";
    return startSession(true);
  }

  if (mode === "exam") {
    pool = filter === "all" ? buildWeightedExamPool(pool) : shuffleArray(pool).slice(0, Math.min(50, pool.length));
    session.timerSeconds = 45 * 60;
    document.getElementById("statTimerLbl").textContent = "Exam Timer";
    session.timerInterval = setInterval(() => {
      session.timerSeconds--;
      updateTimerDisplay();
      if (session.timerSeconds <= 0) finishExam();
    }, 1000);
    updateTimerDisplay();
  } else {
    if (forceShuffle) pool = shuffleArray(pool);
    document.getElementById("statTimer").textContent = "--:--";
    document.getElementById("statTimerLbl").textContent = "Study Mode";
  }

  session.questions = pool.map(prepareQuestion);

  const showNav = mode === "exam";
  document.getElementById("quizLayout").classList.toggle("with-nav", showNav);
  document.getElementById("navPanel").classList.toggle("hidden", !showNav);

  renderQuestion();
  renderNavGrid();
  updateStats();
}

function updateTimerDisplay() {
  const m = Math.floor(session.timerSeconds / 60);
  const s = session.timerSeconds % 60;
  document.getElementById("statTimer").textContent =
    String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

function checkMultiCorrect(q, chosenIndices) {
  const expected = [...q.correct].sort((a, b) => a - b);
  const actual = [...chosenIndices].sort((a, b) => a - b);
  return expected.length === actual.length && expected.every((v, i) => v === actual[i]);
}

function renderQuestion() {
  const q = session.questions[session.index];
  if (!q) return;

  document.getElementById("qText").textContent = `${session.index + 1}. ${q.question}`;

  const srcBadge = document.getElementById("qSourceBadge");
  srcBadge.textContent = q.source;
  srcBadge.className = q.source === "Microsoft Learn" || q.source === "MS Learn Lab" ? "badge badge-ms" : "badge";

  document.getElementById("qDomainBadge").textContent = q.domainLabel;

  const diffBadge = document.getElementById("qDiffBadge");
  diffBadge.textContent = q.difficulty === "hard" ? "🔥 Hard" : "Standard";
  diffBadge.className = q.difficulty === "hard" ? "badge badge-hard" : "badge";

  const multiBadge = document.getElementById("qMultiBadge");
  multiBadge.classList.toggle("hidden", q.type !== "multi");

  const isFlagged = state.flaggedIds.includes(q.id);
  const flagBtn = document.getElementById("flagBtn");
  flagBtn.textContent = isFlagged ? "⭐ Flagged Unsure (F)" : "☆ Mark Unsure (F)";
  flagBtn.className = isFlagged ? "btn btn-sm btn-amber" : "btn btn-sm";

  const container = document.getElementById("choicesContainer");
  container.innerHTML = "";

  const ans = session.answers[q.id];
  const isExamActive = session.mode === "exam" && !session.examFinished;
  const showFeedback = (!isExamActive && ans && ans.submitted) || session.examFinished;

  q.shuffledChoices.forEach((choice, i) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    const isSelected = ans && ans.chosenIndices.includes(choice.origIdx);

    if (showFeedback) {
      btn.disabled = true;
      const isRightChoice = q.type === "multi" ? q.correct.includes(choice.origIdx) : choice.origIdx === q.correct;
      if (isRightChoice) btn.classList.add("correct");
      else if (isSelected) btn.classList.add("wrong");
    } else if (isSelected) {
      btn.classList.add("selected");
    }

    btn.innerHTML = `<span class="choice-key">${i + 1}</span><span>${escapeHtml(choice.text)}</span>`;
    btn.onclick = () => selectChoice(choice.origIdx);
    container.appendChild(btn);
  });

  const multiSubmitRow = document.getElementById("multiSubmitRow");
  const showMultiBtn = q.type === "multi" && !showFeedback && !isExamActive && ans && ans.chosenIndices.length > 0;
  multiSubmitRow.classList.toggle("hidden", !showMultiBtn);

  const fb = document.getElementById("feedbackPanel");
  if (showFeedback) {
    fb.classList.add("show");
    const banner = document.getElementById("resultBanner");
    if (ans && ans.isCorrect) {
      banner.className = "result-banner ok";
      banner.textContent = "✅ Correct!";
    } else {
      const rightText = q.type === "multi"
        ? q.correct.map(idx => `"${q.choices[idx]}"`).join(" & ")
        : `"${q.choices[q.correct]}"`;
      banner.className = "result-banner err";
      banner.textContent = `❌ Incorrect — Correct answer: ${rightText}`;
    }
    const tip = q.memoryTip || q.eselsbruecke || "";
    document.getElementById("explBox").innerHTML = `<strong>📖 Explanation:</strong> ${escapeHtml(q.explanation)}`;
    document.getElementById("eselBox").innerHTML = `<strong>💡 Memory Tip:</strong> ${escapeHtml(tip)}`;
  } else {
    fb.classList.remove("show");
  }

  document.getElementById("prevBtn").disabled = session.index === 0;
  const isLast = session.index === session.questions.length - 1;
  document.getElementById("nextBtn").classList.toggle("hidden", isExamActive && isLast);
  document.getElementById("nextBtn").textContent = isLast ? (session.reviewingExam ? "Back to Summary" : "Finish →") : "Next →";
  document.getElementById("finishExamBtn").classList.toggle("hidden", !isExamActive);

  renderNavGrid();
  updateStats();
}

function selectChoice(origIdx) {
  if (session.examFinished) return;
  const q = session.questions[session.index];
  const isExamActive = session.mode === "exam" && !session.examFinished;

  if (q.type === "multi") {
    const prev = session.answers[q.id]?.chosenIndices || [];
    const next = prev.includes(origIdx) ? prev.filter(x => x !== origIdx) : [...prev, origIdx];
    const isCorrect = checkMultiCorrect(q, next);
    session.answers[q.id] = { chosenIndices: next, isCorrect, submitted: isExamActive };
    renderQuestion();
    return;
  }

  const isCorrect = origIdx === q.correct;
  session.answers[q.id] = { chosenIndices: [origIdx], isCorrect, submitted: true };
  recordOutcome(q.id, isCorrect);
  renderQuestion();
}

function submitMultiAnswer() {
  const q = session.questions[session.index];
  const ans = session.answers[q.id];
  if (!ans || ans.chosenIndices.length === 0) return;
  ans.submitted = true;
  ans.isCorrect = checkMultiCorrect(q, ans.chosenIndices);
  recordOutcome(q.id, ans.isCorrect);
  renderQuestion();
}

function recordOutcome(qId, isCorrect) {
  if (isCorrect) {
    if (!state.answeredCorrectIds.includes(qId)) state.answeredCorrectIds.push(qId);
    state.wrongIds = state.wrongIds.filter(id => id !== qId);
  } else {
    if (!state.wrongIds.includes(qId)) state.wrongIds.push(qId);
  }
  saveState();
}

function toggleFlag() {
  const q = session.questions[session.index];
  if (!q) return;
  if (state.flaggedIds.includes(q.id)) {
    state.flaggedIds = state.flaggedIds.filter(id => id !== q.id);
  } else {
    state.flaggedIds.push(q.id);
  }
  saveState();
  renderQuestion();
}

function prevQuestion() {
  if (session.index > 0) {
    session.index--;
    renderQuestion();
  }
}

function nextQuestion() {
  if (session.index < session.questions.length - 1) {
    session.index++;
    renderQuestion();
  } else if (session.reviewingExam) {
    document.getElementById("questionCard").classList.add("hidden");
    document.getElementById("summaryCard").classList.remove("hidden");
  } else {
    finishExam();
  }
}

function jumpToQuestion(i) {
  session.index = i;
  renderQuestion();
}

function renderNavGrid() {
  const grid = document.getElementById("navGrid");
  if (!grid || session.mode !== "exam") return;
  grid.innerHTML = "";
  session.questions.forEach((q, i) => {
    const dot = document.createElement("button");
    dot.className = "nav-dot";
    dot.textContent = i + 1;
    if (i === session.index) dot.classList.add("current");
    else if (state.flaggedIds.includes(q.id)) dot.classList.add("flagged");
    else if (session.answers[q.id]?.chosenIndices?.length > 0) dot.classList.add("answered");
    dot.onclick = () => jumpToQuestion(i);
    grid.appendChild(dot);
  });
}

function finishExam() {
  clearInterval(session.timerInterval);
  session.examFinished = true;
  document.getElementById("questionCard").classList.add("hidden");
  document.getElementById("summaryCard").classList.remove("hidden");

  const total = session.questions.length;
  let correct = 0;
  const domainStats = {};

  session.questions.forEach(q => {
    if (!domainStats[q.domainLabel]) domainStats[q.domainLabel] = { total: 0, correct: 0 };
    domainStats[q.domainLabel].total++;
    const ans = session.answers[q.id];
    if (ans && ans.isCorrect) {
      correct++;
      domainStats[q.domainLabel].correct++;
      recordOutcome(q.id, true);
    } else {
      recordOutcome(q.id, false);
    }
  });

  const scaled = total > 0 ? Math.round((correct / total) * 1000) : 0;
  const passed = scaled >= 700;
  const scoreEl = document.getElementById("summaryScore");
  scoreEl.textContent = `${scaled} / 1000`;
  scoreEl.className = "score-big " + (passed ? "pass" : "fail");
  document.getElementById("summaryTitle").textContent = passed
    ? "🎉 Passed! (DP-900 Ready)"
    : "📚 Keep Practicing (Passing Score: 700)";
  document.getElementById("summarySubtitle").textContent =
    `${correct} out of ${total} questions answered correctly (${Math.round((correct / total) * 100)}%).`;

  const bd = document.getElementById("domainBreakdown");
  bd.innerHTML = "";
  Object.entries(domainStats).forEach(([label, st]) => {
    const pct = Math.round((st.correct / st.total) * 100);
    bd.innerHTML += `
      <div class="stat-box" style="text-align:left">
        <div style="font-size:0.78rem;color:var(--muted)">${escapeHtml(label)}</div>
        <div style="font-size:1.15rem;font-weight:700;color:${pct >= 70 ? 'var(--success)' : 'var(--amber)'}">
          ${st.correct} / ${st.total} (${pct}%)
        </div>
      </div>`;
  });
  updateStats();
}

function reviewExamAnswers() {
  session.reviewingExam = true;
  session.index = 0;
  document.getElementById("summaryCard").classList.add("hidden");
  document.getElementById("questionCard").classList.remove("hidden");
  renderQuestion();
}

function reviewWeakSpots() {
  document.getElementById("modeSelect").value = "weak";
  document.getElementById("filterSelect").value = "all";
  document.getElementById("diffSelect").value = "all";
  startSession(true);
}

function updateStats() {
  const total = session.questions.length || 1;
  document.getElementById("statPos").textContent = `${session.index + 1} / ${session.questions.length}`;
  const submitted = Object.values(session.answers).filter(a => a.submitted);
  const correct = submitted.filter(a => a.isCorrect).length;
  const pct = submitted.length ? Math.round((correct / submitted.length) * 100) : 0;
  document.getElementById("statScore").textContent = `${pct}%`;
  const weakSet = new Set([...state.wrongIds, ...state.flaggedIds]);
  document.getElementById("statWeak").textContent = weakSet.size;
  document.getElementById("progressFill").style.width = `${((session.index + 1) / total) * 100}%`;
}

function resetProgress() {
  if (!confirm("Reset all saved progress and flagged questions?")) return;
  state = { wrongIds: [], flaggedIds: [], answeredCorrectIds: [] };
  saveState();
  startSession(true);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

document.addEventListener("keydown", (e) => {
  if (document.getElementById("quizView").classList.contains("hidden")) return;
  const q = session.questions[session.index];
  if (!q) return;
  if (["1", "2", "3", "4"].includes(e.key)) {
    const idx = parseInt(e.key, 10) - 1;
    if (q.shuffledChoices[idx]) selectChoice(q.shuffledChoices[idx].origIdx);
  } else if (e.key === "Enter") {
    const ans = session.answers[q.id];
    if (q.type === "multi" && ans && !ans.submitted && session.mode !== "exam") {
      submitMultiAnswer();
    } else {
      nextQuestion();
    }
  } else if (e.key === "ArrowRight") {
    nextQuestion();
  } else if (e.key === "ArrowLeft") {
    prevQuestion();
  } else if (e.key.toLowerCase() === "f") {
    toggleFlag();
  }
});

applySavedTheme();
document.getElementById("totalCountBadge").textContent = `${ALL_QUESTIONS.length} Qs`;
startSession(true);
