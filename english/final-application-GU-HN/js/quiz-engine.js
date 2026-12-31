/* TenseGuru — Reusable Interactive MCQ Quiz Engine */
(function () {
  window.TG_QUIZZES = window.TG_QUIZZES || {};

  window.renderTGQuiz = function (containerId, key, questions, scoreField, tenseId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    if (!questions || !questions.length) {
      el.innerHTML = '<div class="p-6 text-center text-sm text-slate-500">No questions available.</div>';
      return;
    }

    if (!window.TG_QUIZZES[key]) {
      window.TG_QUIZZES[key] = { idx: 0, ans: {}, score: 0, list: questions, containerId, scoreField, tenseId };
    } else {
      window.TG_QUIZZES[key].list = questions;
      window.TG_QUIZZES[key].containerId = containerId;
    }

    const qs = window.TG_QUIZZES[key];
    if (qs.idx >= qs.list.length) qs.idx = 0;
    const q = qs.list[qs.idx];
    const chosen = qs.ans[qs.idx];
    const answeredCount = Object.keys(qs.ans).length;

    const showResult = qs.finished;
    if (showResult) {
      const pct = Math.round((qs.score / qs.list.length) * 100);
      el.innerHTML = `
        <div class="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 text-center space-y-4">
          <div class="text-4xl">${pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '📘'}</div>
          <h3 class="text-2xl font-extrabold">Quiz Completed!</h3>
          <div class="text-3xl font-extrabold ${pct >= 80 ? 'text-emerald-600' : pct >= 50 ? 'text-amber-600' : 'text-indigo-600'}">
            ${qs.score} / ${qs.list.length} (${pct}%)
          </div>
          <p class="hi-text text-sm text-slate-600 dark:text-slate-300">
            ${pct >= 80 ? 'शानदार! आपकी पकड़ बहुत मजबूत हो गई है।' : pct >= 50 ? 'अच्छा प्रयास! गलत जवाबों के नियम दोबारा पढ़ें।' : 'कोई बात नहीं — Theory और Examples दोबारा देखकर फिर कोशिश करें।'}
          </p>
          <div class="flex justify-center gap-3 pt-2">
            <button type="button" onclick="tgQuizReview('${key}')" class="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 font-bold text-sm hover:bg-slate-200 dark:hover:bg-slate-700">Review Questions</button>
            <button type="button" onclick="tgQuizRestart('${key}')" class="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-sm hover:bg-indigo-700">Restart Quiz</button>
          </div>
        </div>`;
      return;
    }

    el.innerHTML = `
      <div class="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500 dark:text-slate-400">
          <span>Question ${qs.idx + 1} of ${qs.list.length} (${answeredCount} answered)</span>
          <span class="text-emerald-600 dark:text-emerald-400">Score: ${qs.score} / ${qs.list.length}</span>
        </div>
        <div class="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
          <div class="h-full bg-indigo-600 transition-all duration-300" style="width:${((qs.idx + 1) / qs.list.length) * 100}%"></div>
        </div>
        ${q.d ? `<span class="pill bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">${q.d}</span>` : ''}
        <h3 class="text-base sm:text-lg font-bold">${q.q || q.s}</h3>
        <div class="grid sm:grid-cols-2 gap-2.5">
          ${q.o.map((opt, i) => {
            let cls = 'border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500';
            if (chosen !== undefined) {
              if (i === q.a) cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200';
              else if (i === chosen) cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200';
            }
            return `<button type="button" ${chosen !== undefined ? 'disabled' : ''} onclick="tgQuizAnswer('${key}', ${i})" class="p-3.5 rounded-xl border-2 text-left text-sm font-semibold transition ${cls}">${['A', 'B', 'C', 'D'][i]}. ${window.esc(opt)}</button>`;
          }).join('')}
        </div>
        ${chosen !== undefined ? `
          <div class="p-4 rounded-xl text-sm ${chosen === q.a ? 'bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800' : 'bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800'}">
            <div class="font-bold">${chosen === q.a ? '✅ Correct!' : '❌ Incorrect — Correct Answer: ' + window.esc(q.o[q.a])}</div>
            <div class="hi-text text-xs sm:text-sm mt-1 text-slate-700 dark:text-slate-300">${q.exp}</div>
          </div>` : ''}
        <div class="flex flex-wrap items-center justify-between gap-2 pt-2">
          <button type="button" onclick="tgQuizStep('${key}', -1)" class="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700">← Previous</button>
          <div class="flex gap-2">
            <button type="button" onclick="tgQuizRestart('${key}')" class="px-4 py-2 rounded-xl text-xs font-bold bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200">Restart</button>
            ${answeredCount === qs.list.length
              ? `<button type="button" onclick="tgQuizFinish('${key}')" class="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700">View Results</button>`
              : `<button type="button" onclick="tgQuizStep('${key}', 1)" class="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700">Next Question →</button>`}
          </div>
        </div>
      </div>`;
  };

  window.tgQuizAnswer = function (key, chosen) {
    const qs = window.TG_QUIZZES[key];
    if (!qs || qs.ans[qs.idx] !== undefined) return;
    const q = qs.list[qs.idx];
    qs.ans[qs.idx] = chosen;
    if (chosen === q.a) {
      qs.score++;
      window.tgState.totalCorrect++;
      if (qs.scoreField && typeof window.tgState[qs.scoreField] === 'number') {
        window.tgState[qs.scoreField]++;
      }
    } else {
      window.tgState.totalWrong++;
    }
    if (qs.tenseId) {
      const pct = Math.round((qs.score / qs.list.length) * 100);
      if (!window.tgState.tenseScores[qs.tenseId] || pct > Number(window.tgState.tenseScores[qs.tenseId].best || 0)) {
        window.tgState.tenseScores[qs.tenseId] = { best: pct };
      }
    }
    window.saveState();
    window.renderTGQuiz(qs.containerId, key, qs.list, qs.scoreField, qs.tenseId);
  };

  window.tgQuizStep = function (key, dir) {
    const qs = window.TG_QUIZZES[key];
    if (!qs) return;
    qs.idx = (qs.idx + dir + qs.list.length) % qs.list.length;
    window.renderTGQuiz(qs.containerId, key, qs.list, qs.scoreField, qs.tenseId);
  };

  window.tgQuizFinish = function (key) {
    const qs = window.TG_QUIZZES[key];
    if (!qs) return;
    qs.finished = true;
    window.renderTGQuiz(qs.containerId, key, qs.list, qs.scoreField, qs.tenseId);
  };

  window.tgQuizReview = function (key) {
    const qs = window.TG_QUIZZES[key];
    if (!qs) return;
    qs.finished = false;
    qs.idx = 0;
    window.renderTGQuiz(qs.containerId, key, qs.list, qs.scoreField, qs.tenseId);
  };

  window.tgQuizRestart = function (key) {
    const qs = window.TG_QUIZZES[key];
    if (!qs) return;
    qs.idx = 0;
    qs.ans = {};
    qs.score = 0;
    qs.finished = false;
    window.renderTGQuiz(qs.containerId, key, qs.list, qs.scoreField, qs.tenseId);
  };
})();
