(() => {
  const POINTS = 100;
  const ROUND_SIZE = 10;
  const KEYS = ["1", "2", "3", "4"];

  const screens = {
    title: document.getElementById("screen-title"),
    subjects: document.getElementById("screen-subjects"),
    game: document.getElementById("screen-game"),
    results: document.getElementById("screen-results"),
  };

  const els = {
    subjectGrid: document.getElementById("subject-grid"),
    hudSubject: document.getElementById("hud-subject"),
    hudProgress: document.getElementById("hud-progress"),
    hudScore: document.getElementById("hud-score"),
    progressFill: document.getElementById("progress-fill"),
    precedent: document.getElementById("precedent-text"),
    options: document.getElementById("options"),
    feedback: document.getElementById("feedback"),
    feedbackKicker: document.getElementById("feedback-kicker"),
    feedbackTitle: document.getElementById("feedback-title"),
    feedbackCase: document.getElementById("feedback-case"),
    feedbackFact: document.getElementById("feedback-fact"),
    resultsSubject: document.getElementById("results-subject"),
    resultsScore: document.getElementById("results-score"),
    resultsAccuracy: document.getElementById("results-accuracy"),
    resultsHigh: document.getElementById("results-high"),
    resultsBlurb: document.getElementById("results-blurb"),
  };

  const state = {
    subject: null,
    deck: [],
    index: 0,
    score: 0,
    correct: 0,
    locked: false,
  };

  function shuffle(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function show(name) {
    Object.entries(screens).forEach(([key, node]) => {
      const active = key === name;
      node.hidden = !active;
      node.classList.toggle("is-active", active);
      node.setAttribute("aria-hidden", active ? "false" : "true");
      if (active) node.removeAttribute("inert");
      else node.setAttribute("inert", "");
    });
  }

  function countFor(subjectId) {
    return CASES.filter((item) => item.subject === subjectId).length;
  }

  function highScoreKey(subjectId) {
    return `case-closed-v2-high:${subjectId}`;
  }

  function readHigh(subjectId) {
    const raw = localStorage.getItem(highScoreKey(subjectId));
    return raw ? Number(raw) : 0;
  }

  function writeHigh(subjectId, score) {
    const current = readHigh(subjectId);
    if (score > current) {
      localStorage.setItem(highScoreKey(subjectId), String(score));
      return score;
    }
    return current;
  }

  function blurbFor(accuracy) {
    if (accuracy === 100) return "A first-class judgment. The authorities are at your fingertips.";
    if (accuracy >= 80) return "A strong opinion. A little more reading and the ratio will sing.";
    if (accuracy >= 60) return "A respectable showing. Return to the library and try the next authority.";
    if (accuracy >= 40) return "The facts are forming. Walk the shelves again before the viva.";
    return "Every lawyer began with a blank page. Open the volume once more.";
  }

  function renderSubjects() {
    els.subjectGrid.innerHTML = SUBJECTS.map((subject) => {
      const n = countFor(subject.id);
      const high = readHigh(subject.id);
      const highLine = high ? `<span class="count">High ${high}</span>` : `<span class="count">${n} cases</span>`;
      return `
        <button class="subject-card" type="button" data-subject="${subject.id}">
          <img src="${subject.icon}" class="pixel" alt="" width="96" height="96" />
          <h2>${subject.id}</h2>
          <p>${subject.blurb}</p>
          ${highLine}
        </button>
      `;
    }).join("");
  }

  function startSubject(subjectId) {
    state.subject = subjectId;
    const pool = CASES.filter((item) => item.subject === subjectId);
    state.deck = shuffle(pool).slice(0, Math.min(ROUND_SIZE, pool.length));
    state.index = 0;
    state.score = 0;
    state.correct = 0;
    state.locked = false;
    els.hudSubject.textContent = subjectId;
    show("game");
    renderQuestion();
  }

  function renderQuestion() {
    const current = state.deck[state.index];
    const total = state.deck.length;
    els.precedent.textContent = current.precedent;
    els.hudProgress.textContent = `Question ${state.index + 1} of ${total}`;
    els.hudScore.textContent = String(state.score);
    els.progressFill.style.width = `${(state.index / total) * 100}%`;
    els.options.innerHTML = shuffle(current.options)
      .map(
        (option, i) => `
        <button class="option" type="button" data-answer="${encodeURIComponent(option)}">
          <span class="option-key">${KEYS[i]}</span>
          <span class="option-label">${option}</span>
        </button>
      `
      )
      .join("");
    state.locked = false;
  }

  function openFeedback(isCorrect, current) {
    els.feedback.hidden = false;
    els.feedback.classList.toggle("is-wrong", !isCorrect);
    els.feedbackKicker.textContent = isCorrect ? "Held" : "Distinguished";
    els.feedbackTitle.textContent = isCorrect ? "Correct" : "Incorrect";
    els.feedbackCase.textContent = current.correct;
    els.feedbackFact.textContent = current.fun_fact;
    document.getElementById("btn-next").focus();
  }

  function closeFeedback() {
    els.feedback.hidden = true;
    state.index += 1;
    if (state.index >= state.deck.length) {
      finishRound();
    } else {
      renderQuestion();
    }
  }

  function finishRound() {
    const total = state.deck.length;
    const accuracy = Math.round((state.correct / total) * 100);
    const high = writeHigh(state.subject, state.score);
    els.resultsSubject.textContent = state.subject;
    els.resultsScore.textContent = String(state.score);
    els.resultsAccuracy.textContent = `Accuracy ${accuracy}% · ${state.correct} of ${total} correct`;
    els.resultsHigh.textContent = `High score: ${high}`;
    els.resultsBlurb.textContent = blurbFor(accuracy);
    els.progressFill.style.width = "100%";
    show("results");
  }

  function choose(answer, button) {
    if (state.locked) return;
    state.locked = true;
    const current = state.deck[state.index];
    const isCorrect = answer === current.correct;
    if (isCorrect) {
      state.score += POINTS;
      state.correct += 1;
      els.hudScore.textContent = String(state.score);
      tone(523.25, 0.12);
      setTimeout(() => tone(659.25, 0.16), 90);
    } else {
      tone(196, 0.22);
    }

    [...els.options.querySelectorAll(".option")].forEach((node) => {
      node.disabled = true;
      const value = decodeURIComponent(node.dataset.answer);
      if (value === current.correct) node.classList.add("is-correct");
      if (node === button && !isCorrect) node.classList.add("is-wrong");
    });

    setTimeout(() => openFeedback(isCorrect, current), 420);
  }

  let audioCtx;
  function tone(freq, duration) {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (_) {
      /* audio optional */
    }
  }

  document.getElementById("btn-play").addEventListener("click", () => {
    show("subjects");
  });
  document.getElementById("btn-back-title").addEventListener("click", () => {
    show("title");
  });
  document.getElementById("btn-again").addEventListener("click", () => {
    startSubject(state.subject);
  });
  document.getElementById("btn-change").addEventListener("click", () => {
    renderSubjects();
    show("subjects");
  });
  document.getElementById("btn-quit-game").addEventListener("click", () => {
    renderSubjects();
    show("subjects");
  });
  document.getElementById("btn-next").addEventListener("click", closeFeedback);

  els.subjectGrid.addEventListener("click", (event) => {
    const card = event.target.closest("[data-subject]");
    if (card) startSubject(card.dataset.subject);
  });

  els.options.addEventListener("click", (event) => {
    const button = event.target.closest(".option");
    if (!button) return;
    choose(decodeURIComponent(button.dataset.answer), button);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !els.feedback.hidden) {
      closeFeedback();
      return;
    }
    if (screens.game.hidden || state.locked || !els.feedback.hidden) return;
    const idx = KEYS.indexOf(event.key);
    if (idx === -1) return;
    const buttons = [...els.options.querySelectorAll(".option")];
    if (buttons[idx]) choose(decodeURIComponent(buttons[idx].dataset.answer), buttons[idx]);
  });

  renderSubjects();
})();
