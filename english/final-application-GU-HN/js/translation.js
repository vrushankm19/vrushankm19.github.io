/* TenseGuru — Translation Practice Engines (E→H & H→E) */
(function () {
  window.initTranslationEH = function (rootId) {
    const container = document.getElementById(rootId);
    const tenses = window.TG_DATA.TENSES || [];
    const all = window.TG_DATA.TRANS_EH || [];
    let filterTense = 'all';
    let filterDiff = 'all';
    let idx = 0;
    let feedback = '';

    function getList() {
      return all.filter(x =>
        (filterTense === 'all' || x.t === filterTense) &&
        (filterDiff === 'all' || x.d === filterDiff)
      );
    }

    function render() {
      const list = getList();
      if (!list.length) {
        container.innerHTML = `<div class="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-center space-y-3"><p class="text-sm text-slate-500">No items match this filter.</p><button id="ehResetFilter" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">Reset Filters</button></div>`;
        document.getElementById('ehResetFilter').onclick = () => { filterTense = 'all'; filterDiff = 'all'; idx = 0; feedback = ''; render(); };
        return;
      }
      if (idx >= list.length) idx = 0;
      const item = list[idx];
      const tObj = tenses.find(t => t.id === item.t);

      container.innerHTML = `
        <div class="space-y-4">
          <div class="flex flex-wrap gap-2">
            <select id="ehTenseSel" class="p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold">
              <option value="all">All Tenses (${all.length})</option>
              ${tenses.map(t => `<option value="${t.id}" ${filterTense === t.id ? 'selected' : ''}>${t.num}. ${t.name}</option>`).join('')}
            </select>
            <select id="ehDiffSel" class="p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold">
              <option value="all" ${filterDiff === 'all' ? 'selected' : ''}>All Levels</option>
              <option value="Beginner" ${filterDiff === 'Beginner' ? 'selected' : ''}>Beginner</option>
              <option value="Intermediate" ${filterDiff === 'Intermediate' ? 'selected' : ''}>Intermediate</option>
              <option value="Advanced" ${filterDiff === 'Advanced' ? 'selected' : ''}>Advanced</option>
            </select>
          </div>
          <div class="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500">
              <span>Question ${idx + 1} / ${list.length} • ${item.d}</span>
              <span class="pill bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300">${tObj ? tObj.name : item.t}</span>
            </div>
            <div class="text-xl sm:text-2xl font-extrabold text-indigo-700 dark:text-indigo-300 flex items-center justify-between gap-3">
              <span>${window.esc(item.en)}</span>
              ${window.speakBtn(item.en)}
            </div>
            <input id="ehInput" type="text" placeholder="Type Hindi translation here (press Enter to check)..." class="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm hi-text" />
            <div class="flex flex-wrap gap-2">
              <button type="button" id="ehSubmit" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs sm:text-sm font-bold hover:bg-indigo-700">Submit Answer</button>
              <button type="button" id="ehHint" class="px-4 py-2 rounded-xl bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 text-xs sm:text-sm font-bold">Show Hint</button>
              <button type="button" id="ehAns" class="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm font-bold">Show Answer</button>
              <div class="ml-auto flex gap-2">
                <button type="button" id="ehPrev" class="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">← Prev</button>
                <button type="button" id="ehNext" class="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-bold hover:bg-emerald-700">Next →</button>
              </div>
            </div>
            <div id="ehFeedback">${feedback}</div>
          </div>
        </div>`;

      document.getElementById('ehTenseSel').onchange = e => { filterTense = e.target.value; idx = 0; feedback = ''; render(); };
      document.getElementById('ehDiffSel').onchange = e => { filterDiff = e.target.value; idx = 0; feedback = ''; render(); };
      const check = () => {
        const isGu = window.tgGetLang && window.tgGetLang() === 'gu';
        const norm = isGu ? window.normGu : window.normHi;
        const targets = isGu && window.tgTr ? item.hi.map(h => window.tgTr(h, true)) : item.hi;
        const endP = window.tgEndPunc ? window.tgEndPunc() : '।';
        const raw = document.getElementById('ehInput').value;
        const val = norm(raw);
        if (!val) { window.showToast(isGu ? 'Please enter a Gujarati translation first.' : 'Please enter a Hindi translation first.', 'bg-amber-600'); return; }
        const ok = targets.some(h => {
          const nh = norm(h);
          return nh === val || (val.length > 4 && (nh.includes(val) || val.includes(nh)));
        });
        window.tgState.ehDone++;
        if (ok) window.tgState.totalCorrect++;
        else window.tgState.totalWrong++;
        window.saveState();
        feedback = `<div class="p-4 rounded-xl text-sm ${ok ? 'bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800' : 'bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800'}">
          <div class="font-bold">${ok ? '✅ Great job! Translation matches!' : '💡 Compare with suggested translation:'}</div>
          <div class="hi-text font-semibold mt-1">${window.esc(targets[0])}${endP}</div>
          ${targets.length > 1 ? `<div class="hi-text text-xs text-slate-500 mt-0.5">Also accepted: ${targets.slice(1).map(window.esc).join(' / ')}</div>` : ''}
          <div class="formula-box text-xs text-indigo-600 dark:text-indigo-400 mt-2">Structure: ${window.esc(item.st)}</div>
        </div>`;
        document.getElementById('ehFeedback').innerHTML = feedback;
      };
      document.getElementById('ehSubmit').onclick = check;
      document.getElementById('ehInput').onkeydown = e => { if (e.key === 'Enter') check(); };
      document.getElementById('ehHint').onclick = () => {
        feedback = `<div class="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-xs"><b>Hint:</b> <span class="hi-text">${window.esc(item.hint)}</span> | Structure: <code>${window.esc(item.st)}</code></div>`;
        document.getElementById('ehFeedback').innerHTML = feedback;
      };
      document.getElementById('ehAns').onclick = () => {
        const isGu = window.tgGetLang && window.tgGetLang() === 'gu';
        const ansText = isGu && window.tgTr ? window.tgTr(item.hi[0], true) : item.hi[0];
        const endP = window.tgEndPunc ? window.tgEndPunc() : '।';
        const lbl = isGu ? 'Suggested Gujarati:' : 'Suggested Hindi:';
        feedback = `<div class="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm"><b>${lbl}</b> <span class="hi-text font-semibold">${window.esc(ansText)}${endP}</span><div class="formula-box text-xs text-slate-500 mt-1">${window.esc(item.st)}</div></div>`;
        document.getElementById('ehFeedback').innerHTML = feedback;
      };
      document.getElementById('ehPrev').onclick = () => { idx = (idx - 1 + list.length) % list.length; feedback = ''; render(); };
      document.getElementById('ehNext').onclick = () => { idx = (idx + 1) % list.length; feedback = ''; render(); };
    }
    window.onTGLangChange = () => { feedback = ''; render(); };
    render();
  };

  window.initTranslationHE = function (rootId) {
    const container = document.getElementById(rootId);
    const tenses = window.TG_DATA.TENSES || [];
    const all = window.TG_DATA.TRANS_HE || [];
    let filterTense = 'all';
    let filterDiff = 'all';
    let idx = 0;
    let feedback = '';

    function getList() {
      return all.filter(x =>
        (filterTense === 'all' || x.t === filterTense) &&
        (filterDiff === 'all' || x.d === filterDiff)
      );
    }

    function render() {
      const list = getList();
      if (!list.length) {
        container.innerHTML = `<div class="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-center space-y-3"><p class="text-sm text-slate-500">No items match this filter.</p><button id="heResetFilter" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">Reset Filters</button></div>`;
        document.getElementById('heResetFilter').onclick = () => { filterTense = 'all'; filterDiff = 'all'; idx = 0; feedback = ''; render(); };
        return;
      }
      if (idx >= list.length) idx = 0;
      const item = list[idx];
      const tObj = tenses.find(t => t.id === item.t);

      container.innerHTML = `
        <div class="space-y-4">
          <div class="flex flex-wrap gap-2">
            <select id="heTenseSel" class="p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold">
              <option value="all">All Tenses (${all.length})</option>
              ${tenses.map(t => `<option value="${t.id}" ${filterTense === t.id ? 'selected' : ''}>${t.num}. ${t.name}</option>`).join('')}
            </select>
            <select id="heDiffSel" class="p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold">
              <option value="all" ${filterDiff === 'all' ? 'selected' : ''}>All Levels</option>
              <option value="Beginner" ${filterDiff === 'Beginner' ? 'selected' : ''}>Beginner</option>
              <option value="Intermediate" ${filterDiff === 'Intermediate' ? 'selected' : ''}>Intermediate</option>
              <option value="Advanced" ${filterDiff === 'Advanced' ? 'selected' : ''}>Advanced</option>
            </select>
          </div>
          <div class="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500">
              <span>Question ${idx + 1} / ${list.length} • ${item.d}</span>
              <span class="pill bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300">${tObj ? tObj.name : item.t}</span>
            </div>
            <div class="text-xl sm:text-2xl font-bold hi-text text-emerald-700 dark:text-emerald-400">${window.esc(item.hi)}</div>
            <input id="heInput" type="text" placeholder="Type English sentence here (press Enter to check)..." class="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-sm" />
            <div class="flex flex-wrap gap-2">
              <button type="button" id="heSubmit" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs sm:text-sm font-bold hover:bg-indigo-700">Submit Answer</button>
              <button type="button" id="heHint" class="px-4 py-2 rounded-xl bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 text-xs sm:text-sm font-bold">Show Hint</button>
              <button type="button" id="heAns" class="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm font-bold">Show Answer</button>
              <div class="ml-auto flex gap-2">
                <button type="button" id="hePrev" class="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">← Prev</button>
                <button type="button" id="heNext" class="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-bold hover:bg-emerald-700">Next →</button>
              </div>
            </div>
            <div id="heFeedback">${feedback}</div>
          </div>
        </div>`;

      document.getElementById('heTenseSel').onchange = e => { filterTense = e.target.value; idx = 0; feedback = ''; render(); };
      document.getElementById('heDiffSel').onchange = e => { filterDiff = e.target.value; idx = 0; feedback = ''; render(); };
      const check = () => {
        const raw = document.getElementById('heInput').value;
        const val = window.normEn(raw);
        if (!val) { window.showToast('Please enter an English sentence first.', 'bg-amber-600'); return; }
        const ok = val === window.normEn(item.en);
        window.tgState.heDone++;
        if (ok) window.tgState.totalCorrect++;
        else window.tgState.totalWrong++;
        window.saveState();
        feedback = `<div class="p-4 rounded-xl text-sm ${ok ? 'bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800' : 'bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800'}">
          <div class="font-bold flex items-center justify-between gap-2"><span>${ok ? '✅ Exact match! Well done!' : '❌ Correct English Sentence:'}</span>${window.speakBtn(item.en)}</div>
          <div class="font-mono font-bold mt-1 text-indigo-700 dark:text-indigo-300">${window.esc(item.en)}</div>
          <div class="hi-text text-xs text-slate-600 dark:text-slate-300 mt-1">${window.esc(item.exp)}</div>
        </div>`;
        document.getElementById('heFeedback').innerHTML = feedback;
      };
      document.getElementById('heSubmit').onclick = check;
      document.getElementById('heInput').onkeydown = e => { if (e.key === 'Enter') check(); };
      document.getElementById('heHint').onclick = () => {
        feedback = `<div class="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-xs"><b>Formula Hint:</b> <code>${window.esc(item.hint)}</code></div>`;
        document.getElementById('heFeedback').innerHTML = feedback;
      };
      document.getElementById('heAns').onclick = () => {
        feedback = `<div class="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm"><div class="flex items-center justify-between gap-2"><span><b>Correct:</b> <span class="font-mono font-bold">${window.esc(item.en)}</span></span>${window.speakBtn(item.en)}</div><div class="hi-text text-xs text-slate-500 mt-1">${window.esc(item.exp)}</div></div>`;
        document.getElementById('heFeedback').innerHTML = feedback;
      };
      document.getElementById('hePrev').onclick = () => { idx = (idx - 1 + list.length) % list.length; feedback = ''; render(); };
      document.getElementById('heNext').onclick = () => { idx = (idx + 1) % list.length; feedback = ''; render(); };
    }
    render();
  };
})();
