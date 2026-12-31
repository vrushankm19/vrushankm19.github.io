/* TenseGuru — Full 12-Tense Interactive Sentence Builder */
(function () {
  const VERB_MAP = {
    play: ['plays', 'played', 'played', 'playing', 'cricket', 'खेलना'],
    go: ['goes', 'went', 'gone', 'going', 'to school', 'जाना'],
    eat: ['eats', 'ate', 'eaten', 'eating', 'food', 'खाना'],
    read: ['reads', 'read', 'read', 'reading', 'a book', 'पढ़ना'],
    write: ['writes', 'wrote', 'written', 'writing', 'a letter', 'लिखना'],
    work: ['works', 'worked', 'worked', 'working', 'hard', 'काम करना'],
    learn: ['learns', 'learned', 'learned', 'learning', 'English', 'सीखना'],
    cook: ['cooks', 'cooked', 'cooked', 'cooking', 'dinner', 'बनाना'],
    study: ['studies', 'studied', 'studied', 'studying', 'daily', 'पढ़ना'],
    watch: ['watches', 'watched', 'watched', 'watching', 'TV', 'देखना']
  };

  window.TG_BUILD_SENTENCE = function (s, tid, type, v) {
    const isSg = ['He', 'She', 'It'].includes(s);
    const sLow = s === 'I' ? 'I' : s.toLowerCase();
    const [vs, v2, v3, ving, obj] = VERB_MAP[v] || VERB_MAP.play;
    const cap = window.cap;

    if (tid === 'simple-present') {
      const hv = isSg ? 'does' : 'do';
      return type === 'pos' ? `${s} ${isSg ? vs : v} ${obj}.`
        : type === 'neg' ? `${s} ${hv} not ${v} ${obj}.`
        : type === 'q' ? `${cap(hv)} ${sLow} ${v} ${obj}?`
        : `Why ${hv} ${sLow} ${v} ${obj}?`;
    }
    if (tid === 'present-continuous') {
      const hv = s === 'I' ? 'am' : isSg ? 'is' : 'are';
      return type === 'pos' ? `${s} ${hv} ${ving} ${obj}.`
        : type === 'neg' ? `${s} ${hv} not ${ving} ${obj}.`
        : type === 'q' ? `${cap(hv)} ${sLow} ${ving} ${obj}?`
        : `Why ${hv} ${sLow} ${ving} ${obj}?`;
    }
    if (tid === 'present-perfect') {
      const hv = isSg ? 'has' : 'have';
      return type === 'pos' ? `${s} ${hv} ${v3} ${obj}.`
        : type === 'neg' ? `${s} ${hv} not ${v3} ${obj}.`
        : type === 'q' ? `${cap(hv)} ${sLow} ${v3} ${obj}?`
        : `Why ${hv} ${sLow} ${v3} ${obj}?`;
    }
    if (tid === 'present-perfect-continuous') {
      const hv = isSg ? 'has' : 'have';
      return type === 'pos' ? `${s} ${hv} been ${ving} ${obj} since morning.`
        : type === 'neg' ? `${s} ${hv} not been ${ving} ${obj} since morning.`
        : type === 'q' ? `${cap(hv)} ${sLow} been ${ving} ${obj} since morning?`
        : `How long ${hv} ${sLow} been ${ving} ${obj}?`;
    }
    if (tid === 'simple-past') {
      return type === 'pos' ? `${s} ${v2} ${obj} yesterday.`
        : type === 'neg' ? `${s} did not ${v} ${obj} yesterday.`
        : type === 'q' ? `Did ${sLow} ${v} ${obj} yesterday?`
        : `When did ${sLow} ${v} ${obj}?`;
    }
    if (tid === 'past-continuous') {
      const hv = (s === 'I' || isSg) ? 'was' : 'were';
      return type === 'pos' ? `${s} ${hv} ${ving} ${obj}.`
        : type === 'neg' ? `${s} ${hv} not ${ving} ${obj}.`
        : type === 'q' ? `${cap(hv)} ${sLow} ${ving} ${obj}?`
        : `Why ${hv} ${sLow} ${ving} ${obj}?`;
    }
    if (tid === 'past-perfect') {
      return type === 'pos' ? `${s} had ${v3} ${obj} before evening.`
        : type === 'neg' ? `${s} had not ${v3} ${obj}.`
        : type === 'q' ? `Had ${sLow} ${v3} ${obj}?`
        : `When had ${sLow} ${v3} ${obj}?`;
    }
    if (tid === 'past-perfect-continuous') {
      return type === 'pos' ? `${s} had been ${ving} ${obj} for 2 hours.`
        : type === 'neg' ? `${s} had not been ${ving} ${obj} for 2 hours.`
        : type === 'q' ? `Had ${sLow} been ${ving} ${obj} for 2 hours?`
        : `How long had ${sLow} been ${ving} ${obj}?`;
    }
    if (tid === 'simple-future') {
      return type === 'pos' ? `${s} will ${v} ${obj} tomorrow.`
        : type === 'neg' ? `${s} will not ${v} ${obj} tomorrow.`
        : type === 'q' ? `Will ${sLow} ${v} ${obj} tomorrow?`
        : `When will ${sLow} ${v} ${obj}?`;
    }
    if (tid === 'future-continuous') {
      return type === 'pos' ? `${s} will be ${ving} ${obj} at 8 PM.`
        : type === 'neg' ? `${s} will not be ${ving} ${obj} at 8 PM.`
        : type === 'q' ? `Will ${sLow} be ${ving} ${obj}?`
        : `What will ${sLow} be ${ving}?`;
    }
    if (tid === 'future-perfect') {
      return type === 'pos' ? `${s} will have ${v3} ${obj} by 5 PM.`
        : type === 'neg' ? `${s} will not have ${v3} ${obj} by 5 PM.`
        : type === 'q' ? `Will ${sLow} have ${v3} ${obj} by 5 PM?`
        : `When will ${sLow} have ${v3} ${obj}?`;
    }
    return type === 'pos' ? `${s} will have been ${ving} ${obj} for 2 hours.`
      : type === 'neg' ? `${s} will not have been ${ving} ${obj} for 2 hours.`
      : type === 'q' ? `Will ${sLow} have been ${ving} ${obj} for 2 hours?`
      : `How long will ${sLow} have been ${ving} ${obj}?`;
  };

  window.renderSentenceBuilder = function (containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const tenses = window.TG_DATA.TENSES || [];
    el.innerHTML = `
      <div class="space-y-5">
        <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <h3 class="font-bold text-sm mb-3">Formula Decoder (Color-Coded Parts)</h3>
          <div class="flex flex-wrap gap-2">
            <span class="formula-pill bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-200">S = Subject (कर्ता)</span>
            <span class="formula-pill bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200">HV = Helping Verb (सहायक क्रिया)</span>
            <span class="formula-pill bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200">V1/V2/V3 = Main Verb (मुख्य क्रिया)</span>
            <span class="formula-pill bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-200">O = Object (कर्म)</span>
            <span class="formula-pill bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-200">WH = Question Word</span>
          </div>
        </div>

        <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
          <h3 class="font-bold text-lg">Interactive 12-Tense Sentence Builder</h3>
          <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
            <div>
              <label class="text-xs font-bold block mb-1">Subject</label>
              <select id="bSubj" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">
                ${['I', 'We', 'You', 'They', 'He', 'She', 'It'].map(s => `<option>${s}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="text-xs font-bold block mb-1">Tense (All 12)</label>
              <select id="bTense" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">
                ${tenses.map(t => `<option value="${t.id}">${t.num}. ${t.name}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="text-xs font-bold block mb-1">Sentence Type</label>
              <select id="bType" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">
                <option value="pos">Positive (+)</option>
                <option value="neg">Negative (-)</option>
                <option value="q">Interrogative (?)</option>
                <option value="wh">WH-Question (WH?)</option>
              </select>
            </div>
            <div>
              <label class="text-xs font-bold block mb-1">Verb</label>
              <select id="bVerb" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">
                ${Object.entries(VERB_MAP).map(([k, v]) => `<option value="${k}">${k} (${v[5]})</option>`).join('')}
              </select>
            </div>
          </div>
          <div id="builderOut" class="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2"></div>
        </div>
      </div>`;

    const update = () => {
      const s = document.getElementById('bSubj').value;
      const tid = document.getElementById('bTense').value;
      const type = document.getElementById('bType').value;
      const v = document.getElementById('bVerb').value;
      const t = tenses.find(x => x.id === tid);
      const fIdx = type === 'pos' ? 0 : type === 'neg' ? 1 : type === 'q' ? 2 : 4;
      const f = t && t.formulas[fIdx] ? t.formulas[fIdx].f : '';
      const en = window.TG_BUILD_SENTENCE(s, tid, type, v);
      document.getElementById('builderOut').innerHTML = `
        <div class="text-xs font-bold text-slate-500">Formula:</div>
        <div class="formula-box text-indigo-600 dark:text-indigo-400">${window.esc(f)}</div>
        <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
          <span class="text-xl sm:text-2xl font-extrabold text-emerald-700 dark:text-emerald-400">${window.esc(en)}</span>
          <div class="flex gap-1.5">${window.copyBtn(en)}${window.speakBtn(en)}</div>
        </div>
        <div class="hi-text text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-200 dark:border-slate-700">${t ? t.specialRule : ''}</div>`;
    };

    ['bSubj', 'bTense', 'bType', 'bVerb'].forEach(id => {
      document.getElementById(id).onchange = update;
    });
    update();
  };
})();
