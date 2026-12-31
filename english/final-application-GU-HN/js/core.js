/* TenseGuru — Shared Core (State, Migration, Theme, Shell, Utilities) */
(function () {
  window.TG_ROOT = window.TG_ROOT || './';
  window.TG_DATA = window.TG_DATA || {};

  const STORAGE_KEY = 'tenseguru_complete_v3';
  const OLD_KEYS = ['tenseguru_hub_v2', 'tenseguru_hindi_v1'];

  const DEFAULT_STATE = {
    theme: 'light',
    lang: 'hi',
    freeMode: true,
    completedTenses: [],
    completedRoadmap: [],
    tenseScores: {},
    totalCorrect: 0,
    totalWrong: 0,
    ehDone: 0,
    heDone: 0,
    fbScore: 0,
    corrScore: 0,
    idScore: 0,
    modalScore: 0,
    apScore: 0,
    voiceScore: 0,
    linkScore: 0,
    verbQuizScore: 0,
    masteredVerbs: [],
    savedPhrases: [],
    streak: 1,
    lastVisit: new Date().toISOString().slice(0, 10)
  };

  function uniq(arr) {
    return Array.from(new Set(Array.isArray(arr) ? arr : []));
  }

  function mergeLegacyProgress() {
    let base = { ...DEFAULT_STATE };
    let migrated = false;

    for (const key of [...OLD_KEYS].reverse()) {
      try {
        const raw = localStorage.getItem(key);
        if (!raw) continue;
        const p = JSON.parse(raw);
        if (!p || typeof p !== 'object') continue;
        migrated = true;
        base.theme = p.theme || base.theme;
        if (p.lang === 'hi' || p.lang === 'gu') base.lang = p.lang;
        if (typeof p.freeMode === 'boolean') base.freeMode = p.freeMode;
        base.completedTenses = uniq([...base.completedTenses, ...(p.completedTenses || [])]);
        base.completedRoadmap = uniq([...base.completedRoadmap, ...(p.completedRoadmap || [])]);
        base.masteredVerbs = uniq([...base.masteredVerbs, ...(p.masteredVerbs || [])]);
        base.savedPhrases = uniq([...base.savedPhrases, ...(p.savedPhrases || [])]);
        base.totalCorrect = Math.max(base.totalCorrect, Number(p.totalCorrect || 0));
        base.totalWrong = Math.max(base.totalWrong, Number(p.totalWrong || 0));
        base.ehDone = Math.max(base.ehDone, Number(p.ehDone || 0));
        base.heDone = Math.max(base.heDone, Number(p.heDone || 0));
        base.fbScore = Math.max(base.fbScore, Number(p.fbScore || 0));
        base.corrScore = Math.max(base.corrScore, Number(p.corrScore || 0));
        base.idScore = Math.max(base.idScore, Number(p.idScore || 0));
        base.modalScore = Math.max(base.modalScore, Number(p.modalScore || 0));
        base.apScore = Math.max(base.apScore, Number(p.apScore || 0));
        base.voiceScore = Math.max(base.voiceScore, Number(p.voiceScore || 0));
        base.linkScore = Math.max(base.linkScore, Number(p.linkScore || 0));
        base.verbQuizScore = Math.max(base.verbQuizScore, Number(p.verbQuizScore || 0));
        base.streak = Math.max(base.streak, Number(p.streak || 1));
        if (p.lastVisit) base.lastVisit = p.lastVisit;
        if (p.tenseScores && typeof p.tenseScores === 'object') {
          Object.entries(p.tenseScores).forEach(([tid, val]) => {
            const best = typeof val === 'object' ? Number(val.best || 0) : Number(val || 0);
            if (!base.tenseScores[tid] || best > Number(base.tenseScores[tid].best || 0)) {
              base.tenseScores[tid] = { best };
            }
          });
        }
      } catch (e) {}
    }

    if (migrated) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(base)); } catch (e) {}
    }
    return base;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return mergeLegacyProgress();
      return { ...DEFAULT_STATE, ...JSON.parse(raw) };
    } catch (e) {
      return { ...DEFAULT_STATE };
    }
  }

  window.tgState = loadState();
  window.TG_STORAGE_KEY = STORAGE_KEY;
  window.TG_DEFAULT_STATE = DEFAULT_STATE;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(window.tgState));
    } catch (e) {}
    updateSidebarProgress();
  }
  window.saveState = saveState;

  // Daily streak check
  (function checkStreak() {
    const today = new Date().toISOString().slice(0, 10);
    if (window.tgState.lastVisit !== today) {
      const diff = Math.round((new Date(today) - new Date(window.tgState.lastVisit)) / 86400000);
      window.tgState.streak = diff === 1 ? (window.tgState.streak + 1) : 1;
      window.tgState.lastVisit = today;
      saveState();
    }
  })();

  // Helpers
  window.esc = function (str) {
    return String(str ?? '').replace(/[&<>"']/g, s => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]
    ));
  };

  window.escAttr = function (str) {
    return String(str ?? '')
      .replace(/\\/g, '\\\\')
      .replace(/'/g, "\\'")
      .replace(/"/g, '&quot;');
  };

  window.cap = function (s) {
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
  };

  window.normEn = function (s) {
    return String(s || '')
      .toLowerCase()
      .replace(/\bdon'?t\b/g, 'do not')
      .replace(/\bdoesn'?t\b/g, 'does not')
      .replace(/\bdidn'?t\b/g, 'did not')
      .replace(/\bwon'?t\b/g, 'will not')
      .replace(/\bcan'?t\b/g, 'cannot')
      .replace(/\bisn'?t\b/g, 'is not')
      .replace(/\baren'?t\b/g, 'are not')
      .replace(/\bwasn'?t\b/g, 'was not')
      .replace(/\bweren'?t\b/g, 'were not')
      .replace(/\bhasn'?t\b/g, 'has not')
      .replace(/\bhaven'?t\b/g, 'have not')
      .replace(/\bhadn'?t\b/g, 'had not')
      .replace(/\bi'?m\b/g, 'i am')
      .replace(/\bwe'?re\b/g, 'we are')
      .replace(/\bthey'?re\b/g, 'they are')
      .replace(/\byou'?re\b/g, 'you are')
      .replace(/\bhe'?s\b/g, 'he is')
      .replace(/\bshe'?s\b/g, 'she is')
      .replace(/\bit'?s\b/g, 'it is')
      .replace(/[.!?,'"`]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  };

  window.normHi = function (s) {
    return String(s || '')
      .replace(/[।.,!?'"`]/g, '')
      .replace(/हुँ/g, 'हूँ')
      .replace(/हू/g, 'हूँ')
      .replace(/रोज़/g, 'रोज')
      .replace(/बाज़ार/g, 'बाजार')
      .replace(/अंग्रेज़ी/g, 'अंग्रेजी')
      .replace(/पहुँच/g, 'पहुंच')
      .replace(/कहाँ/g, 'कहां')
      .replace(/वहाँ/g, 'वहां')
      .replace(/यहाँ/g, 'यहां')
      .replace(/ऊँ/g, 'ऊं')
      .replace(/\s+/g, ' ')
      .trim();
  };

  window.showToast = function (msg, color = 'bg-emerald-600') {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.className = `fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl shadow-lg text-sm font-semibold text-white ${color} fade-in`;
    clearTimeout(window.__tgToastTimer);
    window.__tgToastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
  };

  // Icons
  window.TG_ICONS = {
    home: '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M3 10.5L12 3l9 7.5V21a1 1 0 01-1 1h-5v-7H9v7H4a1 1 0 01-1-1v-10.5z"/></svg>',
    map: '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 18l-6 3V6l6-3 6 3 6-3v15l-6 3-6-3zM9 3v15M15 6v15"/></svg>',
    layers: '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>',
    cog: '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 11-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 110-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 114 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 110 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>',
    bolt: '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
    compass: '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    swap: '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"/></svg>',
    clock: '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    link: '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>',
    chat: '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>',
    book: '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>',
    globe: '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>',
    edit: '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
    check: '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>',
    target: '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
    chart: '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>',
    copy: '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>',
    speaker: '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 010 7.07"/></svg>',
  };

  // Speech & Copy
  const CAN_SPEAK = typeof window !== 'undefined' && 'speechSynthesis' in window;
  window.speakText = function (text) {
    if (!CAN_SPEAK) { window.showToast('Speech not supported in this browser.', 'bg-amber-600'); return; }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = 0.94;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  };
  window.speakBtn = function (text) {
    if (!CAN_SPEAK) return '';
    return `<button type="button" onclick="event.stopPropagation();speakText('${window.escAttr(text)}')" class="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-slate-600 dark:text-slate-300 transition shrink-0" title="Listen">${window.TG_ICONS.speaker}</button>`;
  };
  window.copyText = function (text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => window.showToast('Copied to clipboard'));
        return;
      }
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      window.showToast('Copied to clipboard');
    } catch (e) {
      window.showToast('Copy failed', 'bg-rose-600');
    }
  };
  window.copyBtn = function (text) {
    return `<button type="button" onclick="event.stopPropagation();copyText('${window.escAttr(text)}')" class="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-slate-600 dark:text-slate-300 transition shrink-0" title="Copy">${window.TG_ICONS.copy}</button>`;
  };

  // Theme
  window.applyTheme = function () {
    const dark = window.tgState.theme === 'dark';
    document.documentElement.classList.toggle('dark', dark);
    document.querySelectorAll('.theme-icon').forEach(el => { el.textContent = dark ? '☀️' : '🌙'; });
  };
  window.toggleTheme = function () {
    window.tgState.theme = window.tgState.theme === 'dark' ? 'light' : 'dark';
    saveState();
    window.applyTheme();
    if (typeof window.onTGThemeChange === 'function') window.onTGThemeChange();
  };

  // Progress Calculations
  window.getOverallProgress = function () {
    const tTotal = 12;
    const vTotal = (window.TG_DATA.VERBS && window.TG_DATA.VERBS.length) || 120;
    const pTotal = 20;
    const tPart = (Math.min(window.tgState.completedTenses.length, tTotal) / tTotal) * 45;
    const vPart = (Math.min(window.tgState.masteredVerbs.length, vTotal) / vTotal) * 20;
    const pPart = (Math.min(window.tgState.savedPhrases.length, pTotal) / pTotal) * 15;
    const qPart = (Math.min(window.tgState.totalCorrect, 60) / 60) * 20;
    return Math.round(tPart + vPart + pPart + qPart);
  };

  window.getUserLevel = function () {
    const p = window.getOverallProgress();
    if (p >= 75) return 'Advanced';
    if (p >= 50) return 'Intermediate';
    if (p >= 25) return 'Elementary';
    return 'Beginner';
  };

  window.updateSidebarProgress = function () {
    const p = window.getOverallProgress();
    const bar = document.getElementById('sidebarProgressBar');
    const txt = document.getElementById('sidebarProgressText');
    if (bar) bar.style.width = `${p}%`;
    if (txt) txt.textContent = `${p}%`;
  };

  // Reset Modal
  window.openResetModal = function () {
    const m = document.getElementById('resetModal');
    if (m) { m.classList.remove('hidden'); m.classList.add('flex'); }
  };
  window.closeResetModal = function () {
    const m = document.getElementById('resetModal');
    if (m) { m.classList.add('hidden'); m.classList.remove('flex'); }
  };
  window.confirmResetProgress = function () {
    const theme = window.tgState.theme;
    const lang = window.tgState.lang || 'hi';
    window.tgState = { ...DEFAULT_STATE, theme, lang, lastVisit: new Date().toISOString().slice(0, 10) };
    saveState();
    window.closeResetModal();
    window.showToast('All progress has been reset.', 'bg-rose-600');
    setTimeout(() => window.location.reload(), 450);
  };

  // Mobile Sidebar
  window.openSidebar = function () {
    const sb = document.getElementById('sidebar');
    const ov = document.getElementById('sidebarOverlay');
    if (sb) sb.classList.remove('-translate-x-full');
    if (ov) ov.classList.remove('hidden');
  };
  window.closeSidebar = function () {
    const sb = document.getElementById('sidebar');
    const ov = document.getElementById('sidebarOverlay');
    if (sb) sb.classList.add('-translate-x-full');
    if (ov) ov.classList.add('hidden');
  };

  // Shared Tense List for Sidebar (always available even without data-tenses.js)
  const SIDEBAR_TENSES = [
    ['simple-present', 1, 'Simple Present'],
    ['present-continuous', 2, 'Present Continuous'],
    ['present-perfect', 3, 'Present Perfect'],
    ['present-perfect-continuous', 4, 'Present Perfect Cont.'],
    ['simple-past', 5, 'Simple Past'],
    ['past-continuous', 6, 'Past Continuous'],
    ['past-perfect', 7, 'Past Perfect'],
    ['past-perfect-continuous', 8, 'Past Perfect Cont.'],
    ['simple-future', 9, 'Simple Future'],
    ['future-continuous', 10, 'Future Continuous'],
    ['future-perfect', 11, 'Future Perfect'],
    ['future-perfect-continuous', 12, 'Future Perfect Cont.'],
  ];

  // Build Shared Layout Shell around #pageContent
  window.initTGShell = function (activePage) {
    const r = window.TG_ROOT;
    const I = window.TG_ICONS;
    const pageContent = document.getElementById('pageContent');
    if (!pageContent) return;

    const navLink = (id, href, label, icon, badge = '') => {
      const act = activePage === id ? 'is-active' : '';
      return `<a href="${r}${href}" class="nav-btn ${act} w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left font-medium text-[13px] transition hover:bg-slate-100 dark:hover:bg-slate-800">
        <span class="flex items-center gap-2.5 truncate">${icon}<span class="truncate">${label}</span></span>${badge}
      </a>`;
    };
    const hdr = (t) => `<div class="px-3 pt-3.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">${t}</div>`;
    const newBadge = '<span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300 shrink-0">NEW</span>';

    let navHtml = '';
    navHtml += hdr('Learn');
    navHtml += navLink('dashboard', 'index.html', 'Dashboard', I.home);
    navHtml += navLink('roadmap', 'pages/roadmap.html', 'Learning Roadmap', I.map);
    navHtml += navLink('foundation', 'pages/foundation.html', 'Foundation Lab', I.layers);
    navHtml += navLink('helping-verbs', 'pages/helping-verbs.html', 'Helping Verbs (19)', I.cog);
    navHtml += navLink('modals', 'pages/modals.html', 'Modal Verbs', I.bolt, newBadge);
    navHtml += navLink('articles-prep', 'pages/articles-prepositions.html', 'Articles & Prepositions', I.compass, newBadge);
    navHtml += navLink('voice', 'pages/voice.html', 'Active & Passive Voice', I.swap, newBadge);
    navHtml += navLink('tenses', 'pages/tenses.html', 'All 12 Tenses', I.clock);

    navHtml += hdr('Fluency');
    navHtml += navLink('linking', 'pages/linking-words.html', 'Linking Words', I.link, newBadge);
    navHtml += navLink('phrases', 'pages/phrases.html', 'Daily & Meeting Phrases', I.chat, newBadge);
    navHtml += navLink('verbs', 'pages/verbs.html', '120 Verbs & Vocab', I.book);

    navHtml += hdr('Practice');
    navHtml += navLink('trans-eh', 'pages/translation-eh.html', 'E → H Translation', I.globe);
    navHtml += navLink('trans-he', 'pages/translation-he.html', 'H → E Translation', I.globe);
    navHtml += navLink('fill-blanks', 'pages/fill-blanks.html', 'Fill in the Blanks', I.edit);
    navHtml += navLink('correction', 'pages/correction.html', 'Sentence Correction', I.check);
    navHtml += navLink('identify', 'pages/identify.html', 'Tense Identification', I.target);
    navHtml += navLink('timed-test', 'pages/timed-test.html', 'Mixed Timed Test', I.clock);

    navHtml += hdr('Insights');
    navHtml += navLink('report', 'pages/report.html', 'Progress Report', I.chart);

    navHtml += hdr('12 Tenses Quick Jump');
    SIDEBAR_TENSES.forEach(([tid, num, label]) => {
      const done = window.tgState.completedTenses.includes(tid);
      const act = activePage === `tense:${tid}` ? 'is-active' : '';
      navHtml += `<a href="${r}tenses/${tid}.html" class="nav-btn ${act} w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg text-left text-xs font-medium transition hover:bg-slate-100 dark:hover:bg-slate-800">
        <span class="truncate">${num}. ${label}</span>
        ${done ? '<span class="text-emerald-500 font-bold">✓</span>' : ''}
      </a>`;
    });

    // Mobile header
    const mobileHeader = document.createElement('header');
    mobileHeader.className = 'lg:hidden sticky top-0 z-40 flex items-center justify-between px-4 py-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800';
    mobileHeader.innerHTML = `
      <button type="button" onclick="openSidebar()" class="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Open Navigation">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
      </button>
      <a href="${r}index.html" class="font-extrabold text-indigo-600 dark:text-indigo-400 text-lg tracking-tight">Tense<span class="text-emerald-600 dark:text-emerald-400">Guru</span></a>
      <div class="flex items-center gap-1.5">
        <div class="tg-lang-switch border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-[11px] font-bold shrink-0" role="group" aria-label="Explanation Language">
        <button type="button" onclick="tgSetLang('hi')" class="tg-lang-hi px-2 py-1 transition" title="Show Hindi explanations">HI</button>
        <button type="button" onclick="tgSetLang('gu')" class="tg-lang-gu px-2 py-1 transition" title="Show Gujarati explanations">ગુજરાતી</button>
      </div>
        <button type="button" onclick="toggleTheme()" class="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Toggle Theme">
          <span class="theme-icon text-base">🌙</span>
        </button>
      </div>`;

    const overlay = document.createElement('div');
    overlay.id = 'sidebarOverlay';
    overlay.className = 'fixed inset-0 bg-slate-900/50 z-40 hidden lg:hidden';
    overlay.onclick = window.closeSidebar;

    const wrapper = document.createElement('div');
    wrapper.className = 'flex min-h-screen';

    const aside = document.createElement('aside');
    aside.id = 'sidebar';
    aside.className = 'fixed lg:sticky top-0 left-0 z-50 h-screen w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col transform -translate-x-full lg:translate-x-0 transition-transform duration-200 shrink-0';
    aside.innerHTML = `
      <div class="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <a href="${r}index.html" class="block">
          <div class="font-extrabold text-xl text-indigo-600 dark:text-indigo-400 tracking-tight">Tense<span class="text-emerald-600 dark:text-emerald-400">Guru</span></div>
          <p class="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Complete Grammar & Fluency Hub</p>
        </a>
        <button type="button" onclick="toggleTheme()" class="hidden lg:flex p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition" title="Toggle Light/Dark Mode">
          <span class="theme-icon text-sm">🌙</span>
        </button>
        <button type="button" onclick="closeSidebar()" class="lg:hidden p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Close">✕</button>
      </div>
      <nav class="flex-1 overflow-y-auto p-3 space-y-0.5 text-sm">${navHtml}</nav>
      <div class="p-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
        <div class="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1">
          <span>Overall Mastery</span>
          <span id="sidebarProgressText" class="font-bold text-indigo-600 dark:text-indigo-400">0%</span>
        </div>
        <div class="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
          <div id="sidebarProgressBar" class="h-full bg-indigo-600 dark:bg-indigo-500 transition-all duration-300" style="width:0%"></div>
        </div>
        <button type="button" onclick="openResetModal()" class="w-full mt-1 py-2 px-3 rounded-lg text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 hover:bg-rose-100 dark:hover:bg-rose-900/50 transition">
          Reset Progress
        </button>
      </div>`;

    const main = document.createElement('main');
    main.className = 'flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto w-full fade-in';
    pageContent.parentNode.insertBefore(mobileHeader, pageContent);
    pageContent.parentNode.insertBefore(overlay, pageContent);
    wrapper.appendChild(aside);
    pageContent.parentNode.insertBefore(wrapper, pageContent);
    const topLangBar = document.createElement('div');
    topLangBar.innerHTML = `<div class="hidden lg:flex items-center justify-end gap-2.5 mb-5 pb-3 border-b border-slate-200/80 dark:border-slate-800/80 no-print">
        <span class="text-xs font-semibold text-slate-500 dark:text-slate-400">Explanation Language:</span>
        <div class="tg-lang-switch border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm text-xs font-bold" role="group" aria-label="Explanation Language">
          <button type="button" onclick="tgSetLang('hi')" class="tg-lang-hi px-3 py-1.5 transition" title="Show Hindi explanations">HI</button>
          <button type="button" onclick="tgSetLang('gu')" class="tg-lang-gu px-3 py-1.5 transition" title="Show Gujarati explanations">ગુજરાતી</button>
        </div>
      </div>`;
    main.appendChild(topLangBar.firstElementChild);
    main.appendChild(pageContent);
    wrapper.appendChild(main);

    // Reset modal
    const modal = document.createElement('div');
    modal.id = 'resetModal';
    modal.className = 'fixed inset-0 z-50 hidden items-center justify-center bg-slate-900/60 p-4';
    modal.innerHTML = `
      <div class="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800">
        <h3 class="text-lg font-bold text-rose-600 dark:text-rose-400 mb-2">Reset All Progress?</h3>
        <p class="text-sm text-slate-600 dark:text-slate-300 mb-5">This clears completed lessons, quiz scores, streak, learned verbs, and saved phrases from browser storage. This action cannot be undone.</p>
        <div class="flex justify-end gap-3">
          <button type="button" onclick="closeResetModal()" class="px-4 py-2 rounded-xl text-sm font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700">Cancel</button>
          <button type="button" onclick="confirmResetProgress()" class="px-4 py-2 rounded-xl text-sm font-semibold bg-rose-600 text-white hover:bg-rose-700">Yes, Reset Everything</button>
        </div>
      </div>`;
    document.body.appendChild(modal);

    const toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'fixed bottom-5 right-5 z-50 hidden px-4 py-2.5 rounded-xl shadow-lg text-sm font-semibold text-white bg-slate-900 dark:bg-indigo-600';
    document.body.appendChild(toast);

    window.applyTheme();
    window.updateSidebarProgress();
    if (typeof window.tgApplyLangToDOM === 'function' && window.tgGetLang && window.tgGetLang() === 'gu') {
      window.tgApplyLangToDOM(document.body);
    } else {
      document.querySelectorAll('.tg-lang-hi').forEach(b => b.classList.add('bg-indigo-600', 'text-white', 'shadow-sm'));
    }
  };

  // Helper: Draw Tense Group Bar Chart with pure HTML fallback
  window.drawGroupChart = function (canvasId, fallbackId, tensesList) {
    const list = tensesList || window.TG_DATA.TENSES || [];
    const groups = ['Present', 'Past', 'Future'];
    const counts = groups.map(g =>
      list.filter(t => t.group === g && window.tgState.completedTenses.includes(t.id)).length
    );
    const canvas = document.getElementById(canvasId);
    const fb = document.getElementById(fallbackId);

    const showFallback = () => {
      if (canvas) canvas.classList.add('hidden');
      if (fb) {
        fb.classList.remove('hidden');
        const colors = ['bg-indigo-600', 'bg-emerald-600', 'bg-amber-500'];
        fb.innerHTML = groups.map((g, i) => `
          <div>
            <div class="flex justify-between mb-1 font-semibold"><span>${g} Tense</span><b>${counts[i]} / 4</b></div>
            <div class="w-full h-3 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
              <div class="h-full ${colors[i]} rounded-full transition-all" style="width:${(counts[i] / 4) * 100}%"></div>
            </div>
          </div>`).join('');
      }
    };

    if (typeof Chart === 'undefined' || !canvas) {
      showFallback();
      return;
    }

    try {
      if (window['__chart_' + canvasId]) {
        window['__chart_' + canvasId].destroy();
      }
      const dark = window.tgState.theme === 'dark';
      window['__chart_' + canvasId] = new Chart(canvas, {
        type: 'bar',
        data: {
          labels: ['Present (4)', 'Past (4)', 'Future (4)'],
          datasets: [{
            label: 'Completed Chapters',
            data: counts,
            backgroundColor: ['#4f46e5', '#059669', '#d97706'],
            borderRadius: 8
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, max: 4, ticks: { stepSize: 1, color: dark ? '#cbd5e1' : '#475569' } },
            x: { ticks: { color: dark ? '#cbd5e1' : '#475569' } }
          }
        }
      });
    } catch (e) {
      showFallback();
    }
  };
})();
