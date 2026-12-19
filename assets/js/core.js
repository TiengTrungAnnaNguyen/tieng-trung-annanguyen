/* =========================================================
   Tiếng Trung AnnaNguyen — core utilities
   Shared: storage, theme, header, TTS, level metadata, helpers.
   No dependencies. Exposes window.HSK.
   ========================================================= */
(function () {
  'use strict';

  /* ---------------- Level metadata ---------------- */
  const LEVELS = {
    1: { id: 1, name: 'HSK 1', zh: '一级', vocab: 150, color: '#c0392b',
         desc: 'Nhập môn: chào hỏi, số đếm, gia đình, thời gian. Câu đơn giản.' },
    2: { id: 2, name: 'HSK 2', zh: '二级', vocab: 300, color: '#d35400',
         desc: 'Giao tiếp hằng ngày: thời tiết, mua sắm, đi lại, sở thích.' },
    3: { id: 3, name: 'HSK 3', zh: '三级', vocab: 600, color: '#b8860b',
         desc: 'Sinh hoạt – học tập – công việc. Bắt đầu dùng câu ghép, bổ ngữ.' },
    4: { id: 4, name: 'HSK 4', zh: '四级', vocab: 1200, color: '#1f7a4d',
         desc: 'Thảo luận xã hội, bày tỏ quan điểm. Ngữ pháp phức tạp hơn.' },
    5: { id: 5, name: 'HSK 5', zh: '五级', vocab: 2500, color: '#16697a',
         desc: 'Đọc tin tức, văn bản dài. Thành ngữ và sắc thái từ vựng.' },
    6: { id: 6, name: 'HSK 6', zh: '六级', vocab: 5000, color: '#3b4d8f',
         desc: 'Ngôn ngữ trang trọng, văn viết, lập luận và tổng hợp ý.' },
    7: { id: 7, name: 'HSK 7', zh: '七级', vocab: 7000, color: '#6b3fa0',
         desc: 'Cấp cao: đọc hiểu chuyên sâu, dịch thuật, viết luận.' },
    8: { id: 8, name: 'HSK 8', zh: '八级', vocab: 9000, color: '#8e3b8e',
         desc: 'Ngữ liệu học thuật, thành ngữ ít gặp, phân biệt từ gần nghĩa.' },
    9: { id: 9, name: 'HSK 9', zh: '九级', vocab: 11000, color: '#a3203c',
         desc: 'Trình độ bản ngữ: văn bản phức tạp, tu từ, dịch và viết chuyên nghiệp.' }
  };

  /* ---------------- Exercise-set metadata ---------------- */
  const SETS = {
    listening: { key: 'listening', zh: '听力', icon: '听', title: '听力理解', desc: 'Nghe và chọn đáp án đúng. Audio đọc bằng giọng tiếng Trung.' },
    vocab:     { key: 'vocab', zh: '词汇', icon: '词', title: 'Từ vựng & Pinyin', desc: 'Pinyin, chữ Hán, chọn từ điền vào chỗ trống.' },
    grammar:   { key: 'grammar', zh: '语法', icon: '法', title: 'Ngữ pháp & Trật tự câu', desc: 'Chọn câu đúng, sắp xếp trật tự từ, ngữ pháp trọng tâm.' },
    reading:   { key: 'reading', zh: '阅读', icon: '读', title: 'Đọc hiểu', desc: 'Đọc đoạn văn và trả lời câu hỏi.' },
    translation:{ key: 'translation', zh: '翻译', icon: '译', title: 'Dịch thuật', desc: 'Chọn bản dịch Việt – Trung chính xác nhất.' },
    writing:   { key: 'writing', zh: '写作', icon: '写', title: 'Viết', desc: 'Viết đoạn văn theo yêu cầu, đối chiếu bài mẫu (tự chấm).' },
    full:      { key: 'full', zh: '模拟', icon: '考', title: 'Thi thử tổng hợp', desc: 'Đề mô phỏng đầy đủ các phần, có tính giờ như thi thật.' }
  };

  /* ---------------- Type labels ---------------- */
  const TYPES = {
    listen:      '听力 · Nghe hiểu',
    pinyin:      '拼音 · Phiên âm',
    hanzi:       '汉字 · Chữ Hán',
    vocab:       '词汇 · Từ vựng',
    grammar:     '语法 · Ngữ pháp',
    reading:     '阅读 · Đọc hiểu',
    cloze:       '完形 · Điền khuyết',
    idiom:       '成语 · Thành ngữ',
    synonym:     '近义词 · Gần nghĩa',
    translation: '翻译 · Dịch thuật',
    error:       '病句 · Sửa lỗi',
    writing:     '写作 · Viết'
  };

  /* ---------------- Storage ---------------- */
  const K = { best: 'hsk.best.v1', history: 'hsk.history.v1', prefs: 'hsk.prefs.v1' };

  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* quota / private mode */ }
  }

  const store = {
    best: () => read(K.best, {}),
    bestFor(level, set) { return (read(K.best, {})[level + ':' + set]) || null; },
    setBest(level, set, record) {
      const all = read(K.best, {});
      const key = level + ':' + set;
      const prev = all[key];
      if (!prev || record.pct > prev.pct) { all[key] = record; write(K.best, all); }
      return all[key];
    },
    history: () => read(K.history, []),
    addHistory(entry) {
      const list = read(K.history, []);
      list.unshift(entry);
      write(K.history, list.slice(0, 40));
    },
    clearAll() { try { localStorage.removeItem(K.best); localStorage.removeItem(K.history); } catch (e) {} },
    prefs: () => Object.assign({ pinyin: true, theme: 'light', rate: 1, autoplay: true }, read(K.prefs, {})),
    setPrefs(p) { write(K.prefs, p); }
  };

  /* ---------------- Theme ---------------- */
  const prefs = store.prefs();

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light');
    const btn = document.querySelector('[data-theme-toggle]');
    if (btn) {
      btn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
      btn.setAttribute('aria-label', theme === 'dark' ? 'Chuyển giao diện sáng' : 'Chuyển giao diện tối');
    }
  }
  function toggleTheme() {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    prefs.theme = next; store.setPrefs(prefs); applyTheme(next);
  }
  function applyPinyin(on) {
    document.documentElement.classList.toggle('no-pinyin', !on);
    const btn = document.querySelector('[data-pinyin-toggle]');
    if (btn) {
      btn.classList.toggle('on', !!on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.setAttribute('title', on ? 'Đang hiện phiên âm — bấm để ẩn' : 'Đang ẩn phiên âm — bấm để hiện');
    }
  }
  function togglePinyin() {
    prefs.pinyin = !prefs.pinyin; store.setPrefs(prefs); applyPinyin(prefs.pinyin);
  }

  // Apply immediately to avoid flash
  applyTheme(prefs.theme);
  applyPinyin(prefs.pinyin);

  /* ---------------- Header ---------------- */
  function renderHeader(active) {
    const host = document.getElementById('site-header');
    if (!host) return;
    host.className = 'site-header';
    host.innerHTML =
      '<div class="container">' +
        '<a class="brand" href="index.html" aria-label="Trang chủ Tiếng Trung AnnaNguyen">' +
          '<span class="brand-mark zh">汉</span>' +
          '<span class="brand-text">Tiếng Trung AnnaNguyen<small>Luyện thi HSK 1 – 9</small></span>' +
        '</a>' +
        '<nav class="header-nav" aria-label="Điều hướng chính">' +
          '<a class="nav-link" href="index.html"' + (active === 'home' ? ' aria-current="page"' : '') + '>Trang chủ</a>' +
          '<a class="nav-link" href="index.html#levels"' + (active === 'levels' ? ' aria-current="page"' : '') + '>Cấp độ</a>' +
          '<a class="nav-link" href="index.html#progress">Tiến độ</a>' +
          '<button class="icon-btn" data-pinyin-toggle aria-pressed="true" title="Hiện/ẩn phiên âm">' +
            '<span class="lbl">拼音</span></button>' +
          '<button class="icon-btn" data-theme-toggle aria-label="Đổi giao diện"></button>' +
        '</nav>' +
      '</div>';

    applyTheme(document.documentElement.getAttribute('data-theme') || prefs.theme);
    applyPinyin(!document.documentElement.classList.contains('no-pinyin'));
    host.querySelector('[data-theme-toggle]').addEventListener('click', toggleTheme);
    host.querySelector('[data-pinyin-toggle]').addEventListener('click', togglePinyin);
  }

  function renderFooter() {
    const host = document.getElementById('site-footer');
    if (!host) return;
    host.className = 'site-footer';
    host.innerHTML =
      '<div class="container footer-inner">' +
        '<div>© ' + new Date().getFullYear() + ' Tiếng Trung AnnaNguyen · Dự án học tập mã nguồn mở</div>' +
        '<div class="footer-links">' +
          '<a href="index.html#levels">Cấp độ</a>' +
          '<a href="index.html#types">Dạng bài</a>' +
          '<a href="index.html#progress">Tiến độ</a>' +
          '<a href="https://github.com" target="_blank" rel="noopener">GitHub</a>' +
        '</div>' +
      '</div>';
  }

  /* ---------------- Text-to-speech ---------------- */
  const TTS = (function () {
    const supported = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
    let voice = null;
    let voicesReady = false;

    function pickVoice() {
      if (!supported) return;
      const voices = window.speechSynthesis.getVoices() || [];
      if (!voices.length) return;
      voicesReady = true;
      const zh = voices.filter(function (v) { return /^zh/i.test(v.lang || ''); });
      voice = zh.find(function (v) { return /CN|Hans|Chinese|Xiaoxiao|Huihui|Yaoyao|Kangkang/i.test(v.lang + ' ' + v.name); }) || zh[0] || null;
    }
    if (supported) {
      pickVoice();
      window.speechSynthesis.addEventListener('voiceschanged', pickVoice);
    }

    let current = null;
    function speak(text, rate, onState) {
      if (!supported || !text) return false;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'zh-CN';
      u.rate = rate || 1;
      if (voice) u.voice = voice;
      u.onstart = function () { if (onState) onState(true); };
      u.onend = function () { if (onState) onState(false); };
      u.onerror = function () { if (onState) onState(false); };
      current = u;
      window.speechSynthesis.speak(u);
      return true;
    }
    function stop() {
      if (!supported) return;
      window.speechSynthesis.cancel();
    }
    return {
      supported: supported,
      hasChineseVoice: function () { return !!voice; },
      speak: speak,
      stop: stop
    };
  })();

  /* ---------------- Helpers ---------------- */
  const $ = function (sel, root) { return (root || document).querySelector(sel); };
  const $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function formatTime(sec) {
    sec = Math.max(0, Math.round(sec));
    const m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  function qs(name) {
    const m = new RegExp('[?&]' + name + '=([^&]*)').exec(location.search);
    return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : null;
  }
  function pad(n, len) { return String(n).padStart(len || 2, '0'); }
  function levelColor(n) { return (LEVELS[n] && LEVELS[n].color) || '#b4232a'; }
  function typeLabel(t) { return TYPES[t] || t; }
  function setLabel(k) { return (SETS[k] && SETS[k].title) || k; }

  function toast(msg, ms) {
    let el = document.querySelector('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove('show'); }, ms || 2200);
  }

  function confirmDialog(title, message, okText) {
    return new Promise(function (resolve) {
      const back = document.createElement('div');
      back.className = 'dialog-backdrop';
      back.innerHTML =
        '<div class="dialog" role="dialog" aria-modal="true">' +
          '<h3>' + esc(title) + '</h3><p>' + esc(message) + '</p>' +
          '<div class="dialog-actions">' +
            '<button class="btn btn-ghost btn-sm" data-no>Hủy</button>' +
            '<button class="btn btn-primary btn-sm" data-yes>' + esc(okText || 'Đồng ý') + '</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(back);
      back.addEventListener('click', function (e) {
        if (e.target === back || e.target.hasAttribute('data-no')) { back.remove(); resolve(false); }
        if (e.target.hasAttribute('data-yes')) { back.remove(); resolve(true); }
      });
      const yes = back.querySelector('[data-yes]');
      if (yes) yes.focus();
    });
  }

  /* ---------------- Data access ---------------- */
  function data() { return window.HSK_DATA || {}; }
  function levelData(level) { return data()[String(level)] || null; }
  function questionsFor(level, setKey) {
    const d = levelData(level);
    if (!d || !d.sets || !d.sets[setKey]) return [];
    return d.sets[setKey].questions || [];
  }
  function allAutoQuestions(level) {
    const d = levelData(level);
    if (!d || !d.sets) return [];
    let out = [];
    Object.keys(d.sets).forEach(function (k) {
      (d.sets[k].questions || []).forEach(function (q) { if (!q.m) out.push(q); });
    });
    return out;
  }
  function countLevel(level) {
    const d = levelData(level);
    if (!d || !d.sets) return 0;
    let n = 0;
    Object.keys(d.sets).forEach(function (k) { n += (d.sets[k].questions || []).length; });
    return n;
  }
  function totalQuestions() {
    let n = 0;
    Object.keys(LEVELS).forEach(function (id) { n += countLevel(id); });
    return n;
  }

  /* ---------------- Full mock builder ---------------- */
  function buildFull(level) {
    const d = levelData(level);
    if (!d || !d.sets) return [];
    const order = ['listening', 'vocab', 'grammar', 'reading', 'translation', 'writing'];
    const picked = [];
    order.forEach(function (k) {
      if (d.sets[k]) {
        (d.sets[k].questions || []).forEach(function (q) {
          if (q.m) return; // writing is manual, handled separately
          picked.push(q);
        });
      }
    });
    return picked;
  }

  window.HSK = {
    LEVELS: LEVELS, SETS: SETS, TYPES: TYPES,
    store: store, prefs: prefs,
    TTS: TTS,
    renderHeader: renderHeader, renderFooter: renderFooter,
    applyTheme: applyTheme, toggleTheme: toggleTheme,
    applyPinyin: applyPinyin, togglePinyin: togglePinyin,
    $: $, $$: $$, esc: esc, shuffle: shuffle, formatTime: formatTime, qs: qs, pad: pad,
    levelColor: levelColor, typeLabel: typeLabel, setLabel: setLabel,
    toast: toast, confirmDialog: confirmDialog,
    levelData: levelData, questionsFor: questionsFor, allAutoQuestions: allAutoQuestions,
    countLevel: countLevel, totalQuestions: totalQuestions, buildFull: buildFull
  };
})();
