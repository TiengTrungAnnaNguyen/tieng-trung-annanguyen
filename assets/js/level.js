/* =========================================================
   Level detail page
   ========================================================= */
(function () {
  'use strict';
  var H = window.HSK;
  if (!H) return;

  H.renderHeader('levels');
  H.renderFooter();

  var level = parseInt(H.qs('level'), 10);
  if (!level || !H.LEVELS[level]) { location.replace('index.html'); return; }

  var L = H.LEVELS[level];
  var d = H.levelData(level);
  var minutes = { 1: 40, 2: 40, 3: 50, 4: 50, 5: 60, 6: 60, 7: 70, 8: 70, 9: 70 }[level] || 60;

  document.title = L.name + ' — Thi thử tiếng Trung | Tiếng Trung AnnaNguyen';
  document.getElementById('bc-level').textContent = L.name;

  /* ---------------- Hero ---------------- */
  var totalQ = H.countLevel(level);
  var typeCount = {};
  if (d && d.sets) {
    Object.keys(d.sets).forEach(function (k) {
      (d.sets[k].questions || []).forEach(function (q) { typeCount[q.t] = true; });
    });
  }
  var typeN = Object.keys(typeCount).length;

  document.getElementById('level-hero').innerHTML =
    '<div class="level-hero" data-zh="' + L.zh + '" style="--lc:' + L.color + '">' +
      '<div class="level-hero-badge zh">' + L.id + '</div>' +
      '<div class="lh-body">' +
        '<h1>' + L.name + ' <span class="muted" style="font-weight:600;font-size:.6em">' + L.zh + '</span></h1>' +
        '<p class="lh-desc">' + H.esc(L.desc) + '</p>' +
        '<div class="lh-meta">' +
          '<span class="badge">' + L.vocab.toLocaleString('vi-VN') + ' từ vựng</span>' +
          '<span class="badge badge-blue">' + totalQ + ' câu hỏi</span>' +
          '<span class="badge badge-green">' + typeN + ' dạng bài</span>' +
          '<span class="badge badge-gold">Đề tổng hợp ' + minutes + ' phút</span>' +
        '</div>' +
      '</div>' +
    '</div>';

  /* ---------------- Sets ---------------- */
  var order = ['full', 'listening', 'vocab', 'grammar', 'reading', 'translation', 'writing'];
  var host = document.getElementById('sets');
  var cards = '';

  order.forEach(function (key) {
    var meta = H.SETS[key];
    if (!meta) return;
    var qs = key === 'full' ? H.buildFull(level) : H.questionsFor(level, key);
    if (!qs.length) return;
    if (key === 'full' && qs.length < 3) return;

    var hasManual = qs.some(function (q) { return q.m; });
    var best = H.store.bestFor(level, key);
    var bestHtml;
    if (best) {
      bestHtml = '<div class="set-best ' + (best.pct >= 60 ? 'pass' : 'fail') + '">' +
        'Cao nhất<b>' + best.pct + '%</b></div>';
    } else {
      bestHtml = '<div class="set-best none">Chưa làm<b>—</b></div>';
    }
    var timeTxt = key === 'full' ? minutes + ' phút' : (hasManual ? 'Tự chấm' : 'Không giới hạn');

    cards +=
      '<a class="set-card' + (key === 'full' ? ' featured' : '') + '" href="exam.html?level=' + level + '&set=' + key + '">' +
        '<div class="set-ico zh">' + meta.icon + '</div>' +
        '<div class="set-body">' +
          '<h3>' + H.esc(meta.title) +
            (key === 'full' ? ' <span class="badge badge-brand">Đề đầy đủ</span>' : '') +
          '</h3>' +
          '<p>' + H.esc(meta.desc) + '</p>' +
          '<p style="margin-top:6px">' +
            '<span class="badge">' + qs.length + ' câu</span> ' +
            '<span class="badge">' + timeTxt + '</span>' +
          '</p>' +
        '</div>' +
        '<div class="set-side">' +
          bestHtml +
          '<span class="btn btn-primary btn-sm">Bắt đầu</span>' +
        '</div>' +
      '</a>';
  });

  if (!cards) {
    cards = '<div class="empty-state">Bộ đề của cấp độ này đang được cập nhật.</div>';
  }
  host.innerHTML = '<div class="set-list">' + cards + '</div>';

  /* ---------------- Progress summary ---------------- */
  var done = 0, total = 0;
  order.forEach(function (key) {
    if (key === 'full') return;
    // chỉ tính các bộ có câu trắc nghiệm tự chấm điểm (bộ viết thuần không tính)
    if (!H.questionsFor(level, key).some(function (q) { return !q.m; })) return;
    total++;
    if (H.store.bestFor(level, key)) done++;
  });
  if (total) {
    var pct = Math.round((done / total) * 100);
    host.insertAdjacentHTML('beforeend',
      '<div class="panel" style="margin-top:20px">' +
        '<div style="display:flex;justify-content:space-between;font-size:.84rem;margin-bottom:8px">' +
          '<b>Tiến độ hoàn thành các bộ đề</b><span class="muted">' + done + '/' + total + ' bộ</span>' +
        '</div>' +
        '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
      '</div>');
  }
})();
