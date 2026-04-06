/* ─────────────────── STATE ─────────────────── */
let questions = [];
let current = 0;
let score = 0;
let wrong = 0;
let skipped = 0;
let answered = false;
let timer = null;
let timeLeft = 30;
const TIME_LIMIT = 30;

/* ─────────────────── DOM ─────────────────── */
const $ = (id) => document.getElementById(id);
const screens = { intro: $("intro"), quiz: $("quiz"), results: $("results") };

function show(name) {
    Object.values(screens).forEach((s) => s.classList.remove("active"));
    screens[name].classList.add("active");
}

/* ─────────────────── DIFFICULTY FILTER ─────────────────── */
let selectedDiff = "all";

document.querySelectorAll(".diff-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        document
            .querySelectorAll(".diff-btn")
            .forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        selectedDiff = btn.dataset.diff;
        updateTotalDisplay();
    });
});

function updateTotalDisplay() {
    const pool =
        selectedDiff === "all"
            ? ALL_QUESTIONS
            : ALL_QUESTIONS.filter((q) => q.diff === selectedDiff);
    $("total-q").textContent = pool.length;
}

/* ─────────────────── START ─────────────────── */
$("start-btn").addEventListener("click", startQuiz);

function startQuiz() {
    const pool =
        selectedDiff === "all"
            ? ALL_QUESTIONS
            : ALL_QUESTIONS.filter((q) => q.diff === selectedDiff);
    questions = shuffle([...pool]);
    current = 0;
    score = 0;
    wrong = 0;
    skipped = 0;
    $("q-total").textContent = questions.length;
    show("quiz");
    loadQuestion();
}

/* ─────────────────── QUESTION ─────────────────── */
function loadQuestion() {
    answered = false;
    clearInterval(timer);

    const q = questions[current];
    $("q-num").textContent = current + 1;
    $("live-score").textContent = score;
    $("progress-fill").style.width = `${(current / questions.length) * 100}%`;

    // diff badge
    const badge = $("diff-badge");
    badge.textContent = q.diff;
    badge.className = `diff-badge diff-${q.diff}`;

    // question text
    $("q-text").innerHTML = renderCode(q.q);

    // options
    const opts = $("options");
    opts.innerHTML = "";
    const keys = ["A", "B", "C", "D"];
    q.opts.forEach((o, i) => {
        const div = document.createElement("div");
        div.className = "opt";
        div.innerHTML = `<span class="opt-key">${keys[i]}</span><span class="opt-text">${renderCode(o)}</span>`;
        div.addEventListener("click", () => !answered && selectAnswer(i));
        opts.appendChild(div);
    });

    // feedback
    const fb = $("feedback");
    fb.className = "feedback";
    fb.textContent = "";

    $("next-btn").style.display = "none";

    // timer
    timeLeft = TIME_LIMIT;
    updateTimer();
    timer = setInterval(() => {
        timeLeft--;
        updateTimer();
        if (timeLeft <= 0) {
            clearInterval(timer);
            timeOut();
        }
    }, 1000);
}

function updateTimer() {
    $("timer-txt").textContent = `${timeLeft}s`;
    const pct = (timeLeft / TIME_LIMIT) * 100;
    const fill = $("timer-fill");
    fill.style.width = pct + "%";
    fill.className =
        "timer-fill" + (pct <= 30 ? " danger" : pct <= 55 ? " warn" : "");
}

function selectAnswer(idx) {
    answered = true;
    clearInterval(timer);

    const q = questions[current];
    const optEls = document.querySelectorAll(".opt");
    optEls.forEach((o) => o.classList.add("locked"));
    optEls[q.ans].classList.add("correct");

    const fb = $("feedback");
    if (idx === q.ans) {
        score++;
        $("live-score").textContent = score;
        $("live-score").parentElement.classList.add("pop");
        setTimeout(
            () => $("live-score").parentElement.classList.remove("pop"),
            300,
        );
        fb.className = "feedback correct";
        fb.innerHTML = "✓ Correct! " + renderCode(q.exp);
        optEls[idx].classList.add("correct");
    } else {
        wrong++;
        optEls[idx].classList.add("wrong");
        fb.className = "feedback wrong";
        fb.innerHTML = "✗ Wrong. " + renderCode(q.exp);
    }

    $("next-btn").style.display = "inline-flex";
}

function timeOut() {
    answered = true;
    skipped++;
    const q = questions[current];
    const optEls = document.querySelectorAll(".opt");
    optEls.forEach((o) => o.classList.add("locked"));
    optEls[q.ans].classList.add("correct");

    const fb = $("feedback");
    fb.className = "feedback wrong";
    fb.innerHTML = "⏱ Time's up! " + renderCode(q.exp);
    $("next-btn").style.display = "inline-flex";
}

/* ─────────────────── NEXT ─────────────────── */
$("next-btn").addEventListener("click", () => {
    current++;
    if (current >= questions.length) {
        showResults();
    } else {
        loadQuestion();
    }
});

/* ─────────────────── RESULTS ─────────────────── */
function showResults() {
    show("results");
    const total = questions.length;
    const pct = Math.round((score / total) * 100);

    $("ring-pct").textContent = pct + "%";
    $("bd-correct").textContent = score;
    $("bd-wrong").textContent = wrong;
    $("bd-skipped").textContent = skipped;

    const msgs = [
        [90, "🏆 Git master! You know your way around a repo."],
        [70, "🚀 Solid skills! A few edge cases to review."],
        [50, "💡 Not bad — keep practicing those git commands."],
        [0, "🐛 Time to dig into the docs. You've got this!"],
    ];
    const [, msg] = msgs.find(([min]) => pct >= min);
    $("result-msg").textContent = msg;

    const titles = [
        [90, "Legend"],
        [70, "Committed"],
        [50, "Branching Out"],
        [0, "Just Initialized"],
    ];
    $("result-title").textContent = titles.find(([m]) => pct >= m)[1];

    // ring animation
    const circ = 2 * Math.PI * 54;
    const offset = circ - (pct / 100) * circ;
    const ring = $("ring-fill");
    ring.style.strokeDasharray = circ;
    ring.style.strokeDashoffset = circ;
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            ring.style.strokeDashoffset = offset;
        });
    });

    const color = pct >= 70 ? "#3fb950" : pct >= 50 ? "#e3b341" : "#f85149";
    ring.style.stroke = color;
}

$("retry-btn").addEventListener("click", startQuiz);
$("home-btn").addEventListener("click", () => {
    show("intro");
    updateTotalDisplay();
});

/* ─────────────────── HELPERS ─────────────────── */
function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function renderCode(str) {
    return str
        .replace(/`([^`]+)`/g, "<code>$1</code>")
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

/* init */
updateTotalDisplay();
