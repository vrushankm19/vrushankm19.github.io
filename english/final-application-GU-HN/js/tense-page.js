/* TenseGuru — Shared Renderer for all 12 Dedicated Tense Chapter Pages */
(function () {
  window.initTensePage = function (tenseId) {
    const tenses = window.TG_DATA.TENSES || [];
    const t = tenses.find(x => x.id === tenseId) || tenses[0];
    const idx = tenses.findIndex(x => x.id === t.id);
    const prevT = tenses[idx - 1];
    const nextT = tenses[idx + 1];
    const r = window.TG_ROOT;
    const params = new URLSearchParams(window.location.search);
    let activeTab = params.get('tab') || 'theory';

    const mcqs = (window.TG_DATA.MCQS || []).filter(q => q.t === t.id);
    const ehItems = (window.TG_DATA.TRANS_EH || []).filter(x => x.t === t.id);
    const corrItems = (window.TG_DATA.CORRECTIONS || []).filter(x => x.t === t.id);

    const root = document.getElementById('pageContent');

    function render() {
      const done = window.tgState.completedTenses.includes(t.id);
      const best = window.tgState.tenseScores[t.id]?.best;
      let tabBody = '';

      if (activeTab === 'theory') {
        tabBody = `
          <div class="space-y-4">
            <div class="grid md:grid-cols-2 gap-4">
              <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2.5 text-sm">
                <h3 class="font-extrabold text-indigo-600 dark:text-indigo-400">1. What is this tense?</h3>
                <p class="hi-text">${t.what}</p>
                <h3 class="font-extrabold text-indigo-600 dark:text-indigo-400 pt-2">2. Hindi Meaning</h3>
                <p class="hi-text">${t.hiMeaning}</p>
                <h3 class="font-extrabold text-indigo-600 dark:text-indigo-400 pt-2">3. When should we use it?</h3>
                <p class="hi-text">${t.when}</p>
              </div>
              <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2.5 text-sm">
                <h3 class="font-extrabold text-emerald-600 dark:text-emerald-400">4. Identification Clues</h3>
                <p class="hi-text">${t.identify}</p>
                <h3 class="font-extrabold text-emerald-600 dark:text-emerald-400 pt-2">5. Main Purpose</h3>
                <p class="hi-text">${t.purpose}</p>
                <div class="mt-3 p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-xs hi-text">${t.specialRule}</div>
              </div>
            </div>

            <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-x-auto">
              <h3 class="font-extrabold mb-3 text-sm">6. Comparison: ${t.name} vs ${t.compare.other}</h3>
              <table class="w-full text-xs sm:text-sm text-left border-collapse">
                <thead><tr class="bg-slate-100 dark:bg-slate-800"><th class="p-3">${t.name}</th><th class="p-3">${t.compare.other}</th></tr></thead>
                <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
                  ${t.compare.rows.map(row => `<tr><td class="p-3 hi-text">${row[0]}</td><td class="p-3 hi-text">${row[1]}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>

            <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-rose-200 dark:border-rose-900 space-y-2.5">
              <h3 class="font-extrabold text-rose-600 dark:text-rose-400 text-sm">7. Common Beginner Mistakes (${t.mistakes.length})</h3>
              ${t.mistakes.map(m => `
                <div class="p-3.5 rounded-xl bg-rose-50/50 dark:bg-rose-950/20 text-xs sm:text-sm">
                  <div class="font-mono"><span class="text-rose-600 font-bold">❌ ${window.esc(m.wrong)}</span> → <span class="text-emerald-600 font-bold">✅ ${window.esc(m.right)}</span></div>
                  <div class="hi-text mt-1 text-slate-600 dark:text-slate-300">${m.why}</div>
                </div>`).join('')}
            </div>

            <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
              <h3 class="font-extrabold mb-3 text-sm">8. Quick Examples Preview</h3>
              <div class="grid md:grid-cols-2 gap-3">
                ${t.examples.slice(0, 4).map(e => `
                  <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                    <div class="flex items-center justify-between gap-2"><span class="font-bold text-indigo-700 dark:text-indigo-300 text-sm">${window.esc(e.en)}</span>${window.speakBtn(e.en)}</div>
                    <div class="hi-text text-sm mt-0.5">${window.esc(e.hi)}</div>
                    <div class="font-mono text-[11px] text-amber-600 dark:text-amber-400 mt-1">${window.esc(e.br)}</div>
                  </div>`).join('')}
              </div>
            </div>
          </div>`;
      } else if (activeTab === 'formulas') {
        tabBody = `
          <div class="space-y-4">
            <div class="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-sm hi-text">${t.specialRule}</div>
            <div class="grid md:grid-cols-2 gap-4">
              ${t.formulas.map(f => `
                <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
                  <div class="text-xs font-extrabold uppercase text-indigo-600 dark:text-indigo-400">${f.t}</div>
                  <div class="formula-box p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-800 dark:text-indigo-200">${window.esc(f.f)}</div>
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-bold text-emerald-700 dark:text-emerald-400 text-sm sm:text-base">${window.esc(f.ex)}</span>
                    ${window.speakBtn(f.ex.split(' / ')[0])}
                  </div>
                  <div class="hi-text text-xs sm:text-sm text-slate-600 dark:text-slate-300">${window.esc(f.hi)}</div>
                </div>`).join('')}
            </div>
            <div class="text-right">
              <a href="${r}pages/foundation.html?tab=builder" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700">Open Live Sentence Builder →</a>
            </div>
          </div>`;
      } else if (activeTab === 'examples') {
        tabBody = `
          <div class="grid md:grid-cols-2 gap-3.5">
            ${t.examples.map(e => `
              <div class="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-bold text-indigo-700 dark:text-indigo-300 text-base">${window.esc(e.en)}</span>
                  <div class="flex gap-1">${window.copyBtn(e.en)}${window.speakBtn(e.en)}</div>
                </div>
                <div class="hi-text text-sm font-medium">${window.esc(e.hi)}</div>
                <div class="font-mono text-[11px] text-amber-600 dark:text-amber-400">${window.esc(e.br)}</div>
                <div class="hi-text text-xs text-slate-500 dark:text-slate-400">${window.esc(e.exp)}</div>
              </div>`).join('')}
          </div>`;
      } else if (activeTab === 'quiz') {
        tabBody = `<div id="chapterQuizMount"></div>`;
      } else {
        tabBody = `
          <div class="space-y-5">
            <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
              <div class="flex items-center justify-between gap-2">
                <h3 class="font-bold">E → H Translation Practice (${ehItems.length})</h3>
                <a href="${r}pages/translation-eh.html" class="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline">Open Full Trainer →</a>
              </div>
              <div class="grid md:grid-cols-2 gap-3">
                ${ehItems.map(x => `
                  <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 text-xs sm:text-sm space-y-1">
                    <div class="font-bold text-indigo-700 dark:text-indigo-300 flex items-center justify-between gap-2"><span>${window.esc(x.en)}</span>${window.speakBtn(x.en)}</div>
                    <div class="hi-text text-emerald-700 dark:text-emerald-400">→ ${window.esc(x.hi[0])}${window.tgEndPunc ? window.tgEndPunc() : '।'}</div>
                    <div class="font-mono text-[11px] text-slate-500">${window.esc(x.st)}</div>
                  </div>`).join('')}
              </div>
            </div>
            <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
              <div class="flex items-center justify-between gap-2">
                <h3 class="font-bold">Sentence Corrections (${corrItems.length})</h3>
                <a href="${r}pages/correction.html" class="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline">Open Correction Game →</a>
              </div>
              <div class="space-y-2">
                ${corrItems.map(c => `
                  <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 text-xs sm:text-sm">
                    <div class="font-mono"><span class="text-rose-600 font-bold">❌ ${window.esc(c.w)}</span> → <span class="text-emerald-600 font-bold">✅ ${window.esc(c.r)}</span></div>
                    <div class="hi-text text-slate-600 dark:text-slate-300 mt-1">${c.exp}</div>
                  </div>`).join('')}
              </div>
            </div>
          </div>`;
      }

      root.innerHTML = `
        <div class="space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div>
              <div class="flex items-center gap-2 mb-1">
                <span class="text-xs font-bold uppercase text-indigo-600 dark:text-indigo-400">${t.group} Tense • Chapter ${t.num} / 12</span>
                ${best !== undefined ? `<span class="pill bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300">Best Quiz: ${best}%</span>` : ''}
              </div>
              <h1 class="text-2xl sm:text-3xl font-extrabold tracking-tight">${t.name}</h1>
              <p class="hi-text text-sm text-slate-500 dark:text-slate-400">${t.hiName}</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <a href="${r}pages/tenses.html" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700">All 12 Tenses</a>
              <button type="button" id="markDoneBtn" class="px-4 py-2 rounded-xl text-xs font-bold ${done ? 'bg-emerald-600 text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700'} transition">
                ${done ? 'Completed ✓' : 'Mark Complete'}
              </button>
            </div>
          </div>

          <div class="flex flex-wrap gap-2">
            ${[
              ['theory', 'Theory & Rules'],
              ['formulas', `Formulas (${t.formulas.length})`],
              ['examples', `Examples (${t.examples.length})`],
              ['quiz', `Chapter Quiz (${mcqs.length})`],
              ['practice', 'Practice']
            ].map(([id, lbl]) => `
              <button type="button" data-tab="${id}" class="tense-tab px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${activeTab === id ? 'bg-indigo-600 text-white shadow-sm' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400'}">${lbl}</button>
            `).join('')}
          </div>

          <div class="fade-in">${tabBody}</div>

          <div class="flex flex-wrap justify-between gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
            ${prevT ? `<a href="${r}tenses/${prevT.id}.html" class="px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold hover:border-indigo-400">← ${prevT.num}. ${prevT.name}</a>` : '<span></span>'}
            ${nextT ? `<a href="${r}tenses/${nextT.id}.html" class="px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700">${nextT.num}. ${nextT.name} →</a>` : `<a href="${r}pages/timed-test.html" class="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700">Take Mixed Timed Test →</a>`}
          </div>
        </div>`;

      document.getElementById('markDoneBtn').onclick = () => {
        if (window.tgState.completedTenses.includes(t.id)) {
          window.tgState.completedTenses = window.tgState.completedTenses.filter(x => x !== t.id);
          window.showToast('Chapter marked incomplete.', 'bg-slate-700');
        } else {
          window.tgState.completedTenses.push(t.id);
          window.showToast('Chapter marked complete!');
        }
        window.saveState();
        render();
      };

      document.querySelectorAll('.tense-tab').forEach(btn => {
        btn.onclick = () => {
          activeTab = btn.getAttribute('data-tab');
          render();
        };
      });

      if (activeTab === 'quiz') {
        window.renderTGQuiz('chapterQuizMount', 'tense:' + t.id, mcqs, null, t.id);
      }
    }
    render();
  };
})();
