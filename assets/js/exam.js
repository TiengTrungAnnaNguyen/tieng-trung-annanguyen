/* =========================================================
   Exam engine: intro → quiz → result → review
   ========================================================= */
(function () {
  'use strict';

  var H = window.HSK;
  if (!H) return;

  H.renderHeader('');
  H.renderFooter();

  /* ---------------- Params & guards ---------------- */
  var level = parseInt(H.qs('level'), 10);
  var setKey = H.qs('set') || 'listening';

  if (!level || !H.LEVELS[level]) { location.replace('index.html'); return; }
  if (!H.SETS[setKey]) { location.replace('level.html?level=' + level); return; }

  var L = H.LEVELS[level];
  var meta = H.SETS[setKey];
  var isFull = setKey === 'full';
  var FULL_MINUTES = { 1: 40, 2: 40, 3: 50, 4: 50, 5: 60, 6: 60, 7: 70, 8: 70, 9: 70 };
  var minutes = FULL_MINUTES[level] || 60;

  var root = document.getElementById('exam-root');
  document.title = L.name + ' · ' + meta.title + ' — Tiếng Trung AnnaNguyen';

  var state = {
    phase: 'intro',
    list: [],
    idx: 0,
    answers: [],
    startedAt: 0,
    timeLimit: 0,
    remaining: 0,
    timerId: null,
    elapsed: 0,
    submitted: false,
    saved: false,
    retry: false,
    filter: 'all',
    res: null
  };

  /* ---------------- Data helpers ---------------- */
  function rawList() {
    if (!isFull) return H.questionsFor(level, setKey).slice();
    var auto = H.buildFull(level);
    var writing = H.questionsFor(level, 'writing').filter(function (q) { return q.m; });
    return auto.concat(writing);
  }

  function prepare(list) {
    return list.map(function (q) {
      if (q.m || !q.o || !q.o.length) return q;
      var opts = q.o.map(function (text, i) { return { text: text, ok: i === q.k }; });
      for (var i = opts.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = opts[i]; opts[i] = opts[j]; opts[j] = tmp;
      }
      var copy = {};
      for (var key in q) { if (Object.prototype.hasOwnProperty.call(q, key)) copy[key] = q[key]; }
      copy.k = 0;
      copy.o = opts.map(function (x, i) { if (x.ok) copy.k = i; return x.text; });
      return copy;
    });
  }

  function passageOf(q) {
    if (!q.p) return null;
    if (q.p.charAt(0) === '@') {
      var d = H.levelData(level);
      var ref = d && d.passages && d.passages[q.p.slice(1)];
      return ref || null;
    }
    return { zh: q.p, py: q.pp || '' };
  }

  function stripTags(s) {
    return String(s || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  /* ---------------- Audio ---------------- */
  function playAudio(q) {
    if (!H.TTS.supported) return;
    var btn = document.getElementById('btn-play');
    H.TTS.speak(q.a, 0.9, function (on) {
      if (btn && btn.isConnected) btn.classList.toggle('playing', on);
    });
  }

  /* ---------------- Intro ---------------- */
  function renderIntro() {
    var list = rawList();
    var autoN = list.filter(function (q) { return !q.m; }).length;
    var manualN = list.filter(function (q) { return q.m; }).length;
    var best = H.store.bestFor(level, setKey);

    var title = isFull ? 'Thi thử tổng hợp ' + L.name : L.name + ' · ' + meta.title;

    var timeValue = isFull ? minutes + ' phút' : 'Không giới hạn';
    var timeNote = isFull ? 'Đếm ngược, hết giờ tự nộp' : 'Làm thoải mái, chấm khi nộp';

    var html = '';
    html += '<div class="exam-intro">';
    html += '<span class="badge badge-brand">' + H.esc(L.name) + ' · ' + H.esc(meta.zh) + '</span>';
    html += '<h1 style="margin-top:14px">' + H.esc(title) + '</h1>';
    html += '<p class="ei-sub">' + H.esc(meta.desc) + '</p>';

    html += '<div class="intro-grid">';
    if (autoN) html += '<div class="intro-item"><span>Câu trắc nghiệm</span><b>' + autoN + ' câu</b></div>';
    if (manualN) html += '<div class="intro-item"><span>Bài viết (tự chấm)</span><b>' + manualN + ' bài</b></div>';
    html += '<div class="intro-item"><span>Thời gian</span><b>' + timeValue + '</b></div>';
    if (autoN) html += '<div class="intro-item"><span>Điểm đạt</span><b>≥ 60%</b></div>';
    if (best && autoN) html += '<div class="intro-item"><span>Cao nhất của bạn</span><b style="color:var(--green)">' + best.pct + '%</b></div>';
    html += '</div>';

    html += '<div class="intro-note"><span aria-hidden="true">💡</span><div>' +
      '<strong>' + timeNote + '.</strong> ' +
      (isFull ? 'Đề mô phỏng gồm nhiều phần, điểm tính trên toàn bộ câu trắc nghiệm.' :
        (autoN ? 'Đáp án và giải thích hiện ra ngay sau khi nộp bài.' : 'Sau khi nộp, bài mẫu sẽ hiện ra để bạn đối chiếu.')) +
      (manualN && autoN ? ' Phần viết có bài mẫu để bạn tự đối chiếu, không tính vào điểm trắc nghiệm.' : '') +
      '</div></div>';

    if (!H.TTS.supported) {
      html += '<div class="intro-note" style="background:var(--blue-soft);border-color:color-mix(in srgb,var(--blue) 28%,transparent)">' +
        '<span aria-hidden="true">🔈</span><div>Trình duyệt này không hỗ trợ đọc tiếng Trung. ' +
        'Các câu nghe sẽ hiển thị chữ Hán để bạn đọc thay vì phát audio.</div></div>';
    }

    html += '<div class="intro-actions">' +
      '<button class="btn btn-primary btn-lg" id="btn-start">Bắt đầu làm bài <span aria-hidden="true">→</span></button>' +
      '<a class="btn btn-ghost" href="level.html?level=' + level + '">← Chọn bộ đề khác</a>' +
      '</div>';
    html += '</div>';

    root.innerHTML = html;
    document.getElementById('btn-start').addEventListener('click', function () {
      startQuiz(rawList(), { timeLimit: isFull ? minutes * 60 : 0 });
    });
  }

  /* ---------------- Quiz ---------------- */
  function startQuiz(list, opts) {
    opts = opts || {};
    if (!list.length) { H.toast('Bộ đề này chưa có câu hỏi'); return; }
    stopTimer();
    state.list = prepare(list);
    state.answers = state.list.map(function () { return null; });
    state.idx = 0;
    state.startedAt = Date.now();
    state.timeLimit = opts.timeLimit || 0;
    state.remaining = state.timeLimit;
    state.elapsed = 0;
    state.submitted = false;
    state.saved = false;
    state.retry = !!opts.retry;
    state.phase = 'quiz';
    startTimer();
    renderQuiz();
    window.scrollTo(0, 0);
  }

  function startTimer() {
    stopTimer();
    if (state.timeLimit <= 0) return;
    state.timerId = setInterval(function () {
      state.remaining -= 1;
      updateTimerUI();
      if (state.remaining <= 0) {
        stopTimer();
        H.toast('Hết giờ — bài đã được nộp tự động', 3200);
        submit(true);
      }
    }, 1000);
  }
  function stopTimer() {
    if (state.timerId) { clearInterval(state.timerId); state.timerId = null; }
  }
  function updateTimerUI() {
    var el = document.getElementById('exam-timer');
    if (!el) return;
    el.textContent = '⏱ ' + H.formatTime(state.remaining);
    el.classList.toggle('low', state.remaining <= 60);
  }

  function listenBlock(q) {
    var noTts = !H.TTS.supported;
    var html = '<div class="q-audio">';
    if (!noTts) {
      html += '<button type="button" class="play-btn" id="btn-play" aria-label="Phát audio câu hỏi" title="Nghe (phím P)">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button>';
    }
    html += '<div style="flex:1;min-width:180px">' +
      '<div class="qa-hint">' + (noTts ? 'Đọc câu tiếng Trung dưới đây:' : 'Nghe audio rồi chọn đáp án. Có thể nghe lại nhiều lần.') + '</div>' +
      '<div id="listen-text" class="zh' + (noTts ? '' : ' hidden') + '" style="font-size:1.12rem;margin-top:4px">' + H.esc(q.a) + '</div>' +
      '</div>';
    if (!noTts) {
      html += '<button type="button" class="btn btn-ghost btn-sm" id="btn-show-text">Hiện chữ Hán</button>';
    }
    html += '</div>';
    return html;
  }

  function passageBlock(p) {
    return '<div class="passage">' +
      '<div class="p-label">Bài đọc</div>' +
      '<div class="p-zh">' + p.zh + '</div>' +
      (p.py ? '<div class="p-py">' + H.esc(p.py) + '</div>' : '') +
      '</div>';
  }

  function renderQuiz() {
    var q = state.list[state.idx];
    var n = state.list.length;
    var i = state.idx;
    var ans = state.answers[i];
    var parts = [];

    /* top bar */
    parts.push('<div class="quiz-top"><div class="quiz-top-inner">');
    parts.push('<div class="qt-left">' +
      '<span class="badge badge-brand">' + H.esc(L.name) + '</span>' +
      '<span class="badge">' + H.esc(isFull ? 'Đề tổng hợp' : meta.title) + '</span>' +
      '<span>Câu ' + (i + 1) + ' / ' + n + '</span>' +
      '</div>');
    parts.push('<div class="qt-right">');
    if (state.timeLimit > 0) parts.push('<span class="timer' + (state.remaining <= 60 ? ' low' : '') + '" id="exam-timer">⏱ ' + H.formatTime(state.remaining) + '</span>');
    parts.push('<button type="button" class="btn btn-soft btn-sm" id="btn-submit-top">Nộp bài</button>');
    parts.push('</div></div>');
    parts.push('<div class="progress"><i style="width:' + Math.round(((i + 1) / n) * 100) + '%"></i></div>');
    parts.push('</div>');

    /* card */
    parts.push('<div class="q-card">');
    parts.push('<div class="q-badges"><span class="badge badge-gold">' + H.esc(H.typeLabel(q.t)) + '</span>');
    if (q.m) parts.push('<span class="badge badge-blue">Tự chấm</span>');
    parts.push('</div>');

    if (q.t === 'listen') parts.push(listenBlock(q));

    var p = passageOf(q);
    if (p) parts.push(passageBlock(p));

    if (q.q) {
      parts.push('<div class="q-prompt">' + q.q +
        (q.py ? '<span class="py-hint">' + H.esc(q.py) + '</span>' : '') + '</div>');
    }

    if (q.m) {
      parts.push('<textarea class="q-textarea" id="q-textarea" spellcheck="false" placeholder="' +
        H.esc(q.ph || 'Viết câu trả lời của bạn bằng tiếng Trung…') + '">' + H.esc(ans || '') + '</textarea>');
      if (q.min) parts.push('<p class="muted" style="font-size:.8rem;margin:8px 0 0">Yêu cầu: ' + H.esc(q.min) + '</p>');
    } else {
      parts.push('<div class="options" id="options" role="group" aria-label="Các đáp án">');
      q.o.forEach(function (opt, oi) {
        var sel = ans === oi;
        parts.push('<button type="button" class="option' + (sel ? ' selected' : '') + '" data-opt="' + oi + '" aria-pressed="' + (sel ? 'true' : 'false') + '">' +
          '<span class="key">' + String.fromCharCode(65 + oi) + '</span>' +
          '<span class="opt-text">' + opt + '</span>' +
          '</button>');
      });
      parts.push('</div>');
    }

    /* nav */
    parts.push('<div class="q-nav">');
    parts.push('<button type="button" class="btn btn-ghost" id="btn-prev"' + (i === 0 ? ' disabled' : '') + '>← <span class="long">Câu trước</span></button>');
    parts.push('<span class="spacer"></span>');
    if (i < n - 1) {
      parts.push('<button type="button" class="btn btn-primary" id="btn-next"><span class="long">Câu tiếp</span> →</button>');
    } else {
      parts.push('<button type="button" class="btn btn-primary" id="btn-submit">Nộp bài ✓</button>');
    }
    parts.push('</div>');

    var maxKey = q.m ? 0 : Math.min(9, (q.o || []).length);
    parts.push('<div class="q-hintbar">' +
      (maxKey ? 'Phím <kbd>1</kbd>–<kbd>' + maxKey + '</kbd> chọn đáp án · ' : '') +
      '<kbd>←</kbd> <kbd>→</kbd> chuyển câu' +
      (q.t === 'listen' ? ' · <kbd>P</kbd> nghe lại' : '') +
      '</div>');

    parts.push('</div>');
    root.innerHTML = parts.join('');

    bindQuiz(q);
    if (q.t === 'listen' && H.prefs.autoplay !== false) {
      setTimeout(function () { if (state.phase === 'quiz' && state.idx === i) playAudio(q); }, 260);
    }
  }

  function bindQuiz(q) {
    var prev = document.getElementById('btn-prev');
    var next = document.getElementById('btn-next');
    var sub = document.getElementById('btn-submit');
    var subTop = document.getElementById('btn-submit-top');
    var ta = document.getElementById('q-textarea');

    if (prev) prev.addEventListener('click', function () { goTo(state.idx - 1); });
    if (next) next.addEventListener('click', function () { goTo(state.idx + 1); });
    if (sub) sub.addEventListener('click', trySubmit);
    if (subTop) subTop.addEventListener('click', trySubmit);

    if (ta) {
      ta.addEventListener('input', function () { state.answers[state.idx] = ta.value; });
    }

    if (q.t === 'listen') {
      var play = document.getElementById('btn-play');
      if (play) play.addEventListener('click', function () { playAudio(q); });
      var show = document.getElementById('btn-show-text');
      var txt = document.getElementById('listen-text');
      if (show && txt) {
        show.addEventListener('click', function () {
          var hidden = txt.classList.toggle('hidden');
          show.textContent = hidden ? 'Hiện chữ Hán' : 'Ẩn chữ Hán';
        });
      }
    }

    var opts = H.$$('#options .option', root);
    opts.forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectOption(parseInt(btn.getAttribute('data-opt'), 10));
      });
    });
  }

  function selectOption(oi) {
    var q = state.list[state.idx];
    if (!q || q.m) return;
    state.answers[state.idx] = oi;
    H.$$('#options .option', root).forEach(function (b) {
      var on = parseInt(b.getAttribute('data-opt'), 10) === oi;
      b.classList.toggle('selected', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function goTo(idx) {
    if (idx < 0 || idx >= state.list.length) return;
    var ta = document.getElementById('q-textarea');
    if (ta) state.answers[state.idx] = ta.value;
    H.TTS.stop();
    state.idx = idx;
    renderQuiz();
    window.scrollTo(0, 0);
  }

  /* ---------------- Submit ---------------- */
  function trySubmit() {
    if (state.submitted) return;
    var unanswered = 0;
    state.list.forEach(function (q, i) {
      if (!q.m && state.answers[i] == null) unanswered++;
    });
    if (unanswered > 0) {
      H.confirmDialog('Còn ' + unanswered + ' câu chưa trả lời',
        'Các câu bỏ trống sẽ được tính là sai. Bạn vẫn muốn nộp bài?',
        'Nộp bài').then(function (ok) { if (ok) submit(false); });
    } else {
      submit(false);
    }
  }

  function submit(auto) {
    if (state.submitted) return;
    var ta = document.getElementById('q-textarea');
    if (ta) state.answers[state.idx] = ta.value;

    state.submitted = true;
    stopTimer();
    H.TTS.stop();

    if (state.timeLimit > 0) {
      state.elapsed = auto ? state.timeLimit : Math.round(state.timeLimit - Math.max(0, state.remaining));
    } else {
      state.elapsed = Math.round((Date.now() - state.startedAt) / 1000);
    }

    state.phase = 'result';
    state.filter = 'all';
    renderResult();
    window.scrollTo(0, 0);
  }

  /* ---------------- Result ---------------- */
  function computeResult() {
    var byType = {};
    var order = [];
    var correct = 0, wrong = 0, skipped = 0, autoTotal = 0;
    var manual = [];

    state.list.forEach(function (q, i) {
      if (q.m) { manual.push(i); return; }
      autoTotal++;
      var a = state.answers[i];
      var ok = a === q.k;
      if (ok) correct++;
      else if (a == null) skipped++;
      else wrong++;

      if (!byType[q.t]) { byType[q.t] = { t: q.t, label: H.typeLabel(q.t), correct: 0, total: 0 }; order.push(q.t); }
      byType[q.t].total++;
      if (ok) byType[q.t].correct++;
    });

    var pct = autoTotal ? Math.round((correct / autoTotal) * 100) : 0;
    return {
      pct: pct, correct: correct, wrong: wrong, skipped: skipped,
      total: autoTotal, manual: manual,
      byType: order.map(function (t) { return byType[t]; })
    };
  }

  function renderResult() {
    var res = computeResult();
    state.res = res;
    var pass = res.pct >= 60;
    var title = isFull ? 'Kết quả thi thử ' + L.name : L.name + ' · ' + meta.title;

    /* save (only when there are auto-graded questions) */
    if (!state.saved && !state.retry && res.total > 0) {
      state.saved = true;
      var rec = { pct: res.pct, correct: res.correct, total: res.total, date: new Date().toISOString() };
      H.store.setBest(level, setKey, rec);
      H.store.addHistory({
        level: level, set: setKey, pct: res.pct, correct: res.correct,
        total: res.total, date: rec.date, seconds: state.elapsed
      });
    }

    var html = '';
    html += '<div class="result-head">';
    if (res.total > 0) {
      html += '<div class="score-ring" style="--p:' + res.pct + ';--c:' + (pass ? 'var(--green)' : 'var(--red)') + '">' +
        '<div class="sr-in"><div class="sr-num">' + res.pct + '%</div>' +
        '<div class="sr-pct">' + res.correct + '/' + res.total + ' câu</div></div></div>';
    } else {
      html += '<div class="score-ring" style="--p:100;--c:var(--gold)">' +
        '<div class="sr-in"><div class="sr-num zh" style="font-size:2rem">写</div>' +
        '<div class="sr-pct">Tự chấm</div></div></div>';
    }
    html += '<h1>' + H.esc(title) + '</h1>';
    html += '<p class="rh-sub">Thời gian: ' + H.formatTime(state.elapsed) +
      (isFull ? ' · Giới hạn ' + minutes + ' phút' : '') + '</p>';
    if (res.total > 0) {
      html += '<span class="result-verdict ' + (pass ? 'pass' : 'fail') + '">' +
        (pass ? '✓ Đạt — từ 60% trở lên' : '✗ Chưa đạt — cần từ 60%') + '</span>';
    } else {
      html += '<span class="result-verdict" style="background:var(--gold-soft);color:var(--gold)">Bài viết — đối chiếu bài mẫu và tự chấm</span>';
    }
    html += '</div>';

    /* breakdown + counts (only when there are auto-graded questions) */
    if (res.total > 0) {
      html += '<div class="result-grid">';
      html += '<div class="panel"><h3>Kết quả theo dạng bài</h3>';
      res.byType.forEach(function (b) {
        var p = Math.round((b.correct / b.total) * 100);
        html += '<div class="bar-row">' +
          '<div class="br-top"><b>' + H.esc(b.label) + '</b><span>' + b.correct + '/' + b.total + '</span></div>' +
          '<div class="bar"><i style="width:' + p + '%;background:' + (p >= 60 ? 'var(--green)' : 'var(--brand)') + '"></i></div>' +
          '</div>';
      });
      html += '</div>';

      html += '<div class="panel"><h3>Tổng quan</h3>';
      html += '<div class="bar-row"><div class="br-top"><b>Đúng</b><span>' + res.correct + ' câu</span></div>' +
        '<div class="bar"><i style="width:' + (res.correct / res.total) * 100 + '%;background:var(--green)"></i></div></div>';
      html += '<div class="bar-row"><div class="br-top"><b>Sai</b><span>' + res.wrong + ' câu</span></div>' +
        '<div class="bar"><i style="width:' + (res.wrong / res.total) * 100 + '%;background:var(--red)"></i></div></div>';
      html += '<div class="bar-row"><div class="br-top"><b>Bỏ trống</b><span>' + res.skipped + ' câu</span></div>' +
        '<div class="bar"><i style="width:' + (res.skipped / res.total) * 100 + '%;background:var(--line-strong)"></i></div></div>';
      if (res.manual.length) {
        html += '<p style="font-size:.82rem;margin:14px 0 0" class="muted">Có <b>' + res.manual.length + '</b> bài viết tự chấm bên dưới, không tính vào điểm trên.</p>';
      }
      html += '</div></div>';
    }

    /* manual answers */
    if (res.manual.length) {
      html += '<div class="panel" style="margin-bottom:20px"><h3>Phần tự luận — đối chiếu bài mẫu</h3>';
      res.manual.forEach(function (i) {
        var q = state.list[i];
        var mine = (state.answers[i] || '').trim();
        html += '<div style="border-top:1px dashed var(--line);padding-top:14px;margin-top:14px">';
        html += '<div class="q-prompt" style="font-size:.95rem;margin-bottom:8px">' + (q.q || '') + '</div>';
        html += '<div class="rb-line"><span class="lbl">Bài của bạn</span><span class="val zh" style="white-space:pre-wrap">' +
          (mine ? H.esc(mine) : '<span class="muted">(Bỏ trống)</span>') + '</span></div>';
        html += '<div class="rb-line"><span class="lbl">Bài mẫu</span><span class="val zh" style="white-space:pre-wrap">' + H.esc(q.sample || '') + '</span></div>';
        if (q.samplePy) html += '<div class="rb-line"><span class="lbl">Phiên âm</span><span class="val muted" style="font-style:italic;font-size:.85rem">' + H.esc(q.samplePy) + '</span></div>';
        html += '<p class="muted" style="font-size:.78rem;margin:8px 0 0">Hãy tự so sánh và chấm: nội dung, ngữ pháp, từ vựng.</p>';
        html += '</div>';
      });
      html += '</div>';
    }

    /* review */
    html += '<div class="review-head"><h2>Xem lại đáp án</h2>' +
      '<div class="review-filter" id="review-filter">' +
        '<button type="button" class="chip-btn active" data-filter="all">Tất cả</button>' +
        '<button type="button" class="chip-btn" data-filter="wrong">Câu sai</button>' +
        '<button type="button" class="chip-btn" data-filter="correct">Câu đúng</button>' +
      '</div></div>';
    html += '<div class="review-list" id="review-list"></div>';

    /* actions */
    html += '<div class="result-actions">';
    html += '<button type="button" class="btn btn-primary" id="btn-retry">Làm lại đề này</button>';
    if (res.wrong + res.skipped > 0) {
      html += '<button type="button" class="btn btn-ghost" id="btn-retry-wrong">Luyện lại ' + (res.wrong + res.skipped) + ' câu sai</button>';
    }
    html += '<a class="btn btn-ghost" href="level.html?level=' + level + '">Chọn bộ đề khác</a>';
    html += '<a class="btn btn-ghost" href="index.html">Trang chủ</a>';
    html += '</div>';

    root.innerHTML = html;

    renderReview();

    /* bind actions */
    var filterHost = document.getElementById('review-filter');
    filterHost.addEventListener('click', function (e) {
      var b = e.target.closest('[data-filter]');
      if (!b) return;
      state.filter = b.getAttribute('data-filter');
      H.$$('#review-filter .chip-btn').forEach(function (x) { x.classList.toggle('active', x === b); });
      renderReview();
    });

    document.getElementById('btn-retry').addEventListener('click', function () {
      startQuiz(rawList(), { timeLimit: isFull ? minutes * 60 : 0 });
    });

    var rw = document.getElementById('btn-retry-wrong');
    if (rw) {
      rw.addEventListener('click', function () {
        var wrongList = [];
        state.list.forEach(function (q, i) {
          if (!q.m && state.answers[i] !== q.k) wrongList.push(q);
        });
        if (!wrongList.length) { H.toast('Không có câu sai để luyện lại'); return; }
        startQuiz(wrongList, { retry: true });
      });
    }
  }

  function renderReview() {
    var host = document.getElementById('review-list');
    if (!host) return;
    var html = '';
    var shown = 0;

    state.list.forEach(function (q, i) {
      var isManual = !!q.m;
      var a = state.answers[i];
      var ok = !isManual && a === q.k;
      var skipped = !isManual && a == null;

      if (state.filter === 'wrong' && (ok || isManual)) return;
      if (state.filter === 'correct' && !ok) return;

      shown++;
      var stateCls = isManual ? 'skip' : (ok ? 'ok' : (skipped ? 'skip' : 'no'));
      var stateTxt = isManual ? 'Tự luận' : (ok ? 'Đúng' : (skipped ? 'Bỏ trống' : 'Sai'));

      html += '<details class="review-item"' + (!ok && !isManual ? ' open' : '') + '>';
      html += '<summary>' +
        '<span class="ri-idx">' + (i + 1) + '</span>' +
        '<span class="ri-q">' + H.esc(stripTags(q.q).slice(0, 72)) + '</span>' +
        '<span class="ri-state ' + stateCls + '">' + stateTxt + '</span>' +
        '</summary>';
      html += '<div class="review-body">';

      if (q.t === 'listen' && q.a) {
        html += '<div class="rb-line"><span class="lbl">Audio</span><span class="val zh">' + H.esc(q.a) + '</span></div>';
      }
      var p = passageOf(q);
      if (p) {
        html += '<div class="passage" style="margin:0 0 10px"><div class="p-zh">' + p.zh + '</div>' +
          (p.py ? '<div class="p-py">' + H.esc(p.py) + '</div>' : '') + '</div>';
      }
      if (q.q) html += '<div class="rb-line"><span class="lbl">Câu hỏi</span><span class="val">' + q.q + '</span></div>';

      if (isManual) {
        html += '<div class="rb-line"><span class="lbl">Bài của bạn</span><span class="val zh" style="white-space:pre-wrap">' +
          (a ? H.esc(a) : '<span class="muted">(Bỏ trống)</span>') + '</span></div>';
        html += '<div class="rb-line"><span class="lbl">Bài mẫu</span><span class="val zh" style="white-space:pre-wrap">' + H.esc(q.sample || '') + '</span></div>';
      } else {
        html += '<div style="display:grid;gap:6px;margin:10px 0">';
        (q.o || []).forEach(function (opt, oi) {
          var isKey = oi === q.k;
          var picked = a === oi;
          var tag = '';
          if (isKey) tag = '<span class="badge badge-green" style="margin-left:8px">Đáp án</span>';
          else if (picked) tag = '<span class="badge" style="margin-left:8px;background:var(--red-soft);color:var(--red);border-color:transparent">Bạn chọn</span>';
          html += '<div class="option' + (isKey ? ' correct' : (picked ? ' wrong' : '')) + '" style="cursor:default;padding:9px 12px">' +
            '<span class="key">' + String.fromCharCode(65 + oi) + '</span>' +
            '<span class="opt-text">' + opt + tag + '</span></div>';
        });
        html += '</div>';
        if (!ok) {
          html += '<div class="rb-line"><span class="lbl">Bạn chọn</span><span class="val">' +
            (a == null ? '<span class="muted">(Bỏ trống)</span>' : String.fromCharCode(65 + a) + '. ' + q.o[a]) + '</span></div>';
        }
      }

      if (q.e) html += '<div class="explain"><b>Giải thích:</b> ' + q.e + '</div>';
      html += '</div></details>';
    });

    if (!shown) {
      html = '<div class="empty-state">Không có câu nào trong mục này.</div>';
    }
    host.innerHTML = html;
  }

  /* ---------------- Keyboard ---------------- */
  document.addEventListener('keydown', function (e) {
    if (state.phase !== 'quiz') return;
    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'TEXTAREA' || tag === 'INPUT') return;

    var q = state.list[state.idx];
    if (!q) return;

    if (e.key >= '1' && e.key <= '9' && !q.m) {
      var oi = parseInt(e.key, 10) - 1;
      if (q.o && oi < q.o.length) { e.preventDefault(); selectOption(oi); }
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (state.idx < state.list.length - 1) goTo(state.idx + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (state.idx > 0) goTo(state.idx - 1);
    } else if (e.key === 'Enter') {
      if (tag === 'BUTTON' || tag === 'A') return;
      e.preventDefault();
      if (state.idx < state.list.length - 1) goTo(state.idx + 1);
      else trySubmit();
    } else if (e.key === 'p' || e.key === 'P') {
      if (q.t === 'listen') playAudio(q);
    }
  });

  /* ---------------- Boot ---------------- */
  var initial = rawList();
  if (!initial.length) {
    root.innerHTML = '<div class="empty-state">Bộ đề này đang được cập nhật. ' +
      '<a href="level.html?level=' + level + '">← Quay lại</a></div>';
  } else {
    renderIntro();
  }
})();
