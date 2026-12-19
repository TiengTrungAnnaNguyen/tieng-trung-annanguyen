/* =========================================================
   Home page: level grid, exercise types, progress history
   ========================================================= */
(function () {
  'use strict';
  var H = window.HSK;
  if (!H) return;

  H.renderHeader('home');
  H.renderFooter();

  /* ---------------- Stats ---------------- */
  var total = H.totalQuestions();
  var statEl = document.getElementById('stat-questions');
  if (statEl) statEl.textContent = total ? total + '+' : '0';

  /* ---------------- Level grid ---------------- */
  function typesOfLevel(id) {
    var d = H.levelData(id);
    var seen = {};
    if (d && d.sets) {
      Object.keys(d.sets).forEach(function (k) {
        (d.sets[k].questions || []).forEach(function (q) { seen[q.t] = true; });
      });
    }
    return Object.keys(seen);
  }

  function bestForLevel(id) {
    var best = null;
    var map = H.store.best();
    Object.keys(map).forEach(function (key) {
      if (key.indexOf(id + ':') === 0) {
        var rec = map[key];
        if (!best || rec.pct > best.pct) best = rec;
      }
    });
    return best;
  }

  function renderLevels() {
    var grid = document.getElementById('level-grid');
    if (!grid) return;
    var html = '';
    Object.keys(H.LEVELS).forEach(function (id) {
      var L = H.LEVELS[id];
      var n = H.countLevel(id);
      var types = typesOfLevel(id).length;
      var best = bestForLevel(id);
      var bestHtml = best
        ? '<span class="best-score">★ Cao nhất ' + best.pct + '%</span>'
        : '<span class="best-score none">Chưa làm bài</span>';
      html +=
        '<a class="level-card" href="level.html?level=' + id + '" style="--lc:' + L.color + '">' +
          '<div class="level-card-top">' +
            '<div class="level-num zh">' + L.zh + '</div>' +
            '<span class="badge">' + L.vocab.toLocaleString('vi-VN') + ' từ</span>' +
          '</div>' +
          '<h3>' + L.name + '</h3>' +
          '<p class="lvl-desc">' + H.esc(L.desc) + '</p>' +
          '<div class="level-meta">' +
            '<span class="badge badge-blue">' + n + ' câu</span>' +
            '<span class="badge">' + types + ' dạng bài</span>' +
          '</div>' +
          '<div class="level-foot">' + bestHtml +
            '<span class="level-cta">Vào thi <span aria-hidden="true">→</span></span>' +
          '</div>' +
        '</a>';
    });
    grid.innerHTML = html;
  }

  /* ---------------- Type grid ---------------- */
  var TYPE_CARDS = [
    { zh: '听', title: '听力理解', desc: 'Nghe audio tiếng Trung (TTS) rồi chọn nghĩa hoặc đáp án đúng.', t: 'listen' },
    { zh: '拼', title: 'Phiên âm Pinyin', desc: 'Chọn pinyin chính xác cho từ, kể cả thanh điệu và biến âm.', t: 'pinyin' },
    { zh: '字', title: 'Nhận diện chữ Hán', desc: 'Chọn chữ Hán đúng nghĩa, phân biệt các chữ dễ nhầm.', t: 'hanzi' },
    { zh: '词', title: 'Từ vựng & điền khuyết', desc: 'Chọn từ phù hợp để hoàn thành câu, nắm sắc thái từ.', t: 'vocab' },
    { zh: '法', title: 'Ngữ pháp & trật tự câu', desc: 'Sắp xếp trật tự từ, chọn câu đúng, các cấu trúc trọng tâm.', t: 'grammar' },
    { zh: '读', title: 'Đọc hiểu', desc: 'Đọc đoạn văn ngắn đến dài và trả lời câu hỏi chi tiết.', t: 'reading' },
    { zh: '成', title: 'Thành ngữ 成语', desc: 'Hiểu và vận dụng thành ngữ bốn chữ trong ngữ cảnh.', t: 'idiom' },
    { zh: '近', title: 'Phân biệt gần nghĩa', desc: 'Chọn từ đúng giữa các từ gần nghĩa nhưng khác sắc thái.', t: 'synonym' },
    { zh: '病', title: 'Sửa lỗi câu 病句', desc: 'Phát hiện lỗi ngữ pháp, trật tự hoặc dùng từ sai.', t: 'error' },
    { zh: '译', title: 'Dịch thuật', desc: 'Chọn bản dịch Việt – Trung sát nghĩa và tự nhiên nhất.', t: 'translation' },
    { zh: '写', title: 'Viết luận', desc: 'Viết đoạn văn theo chủ đề, đối chiếu bài mẫu để tự chấm.', t: 'writing' }
  ];

  function countType(t) {
    var n = 0;
    Object.keys(H.LEVELS).forEach(function (id) {
      var d = H.levelData(id);
      if (!d || !d.sets) return;
      Object.keys(d.sets).forEach(function (k) {
        (d.sets[k].questions || []).forEach(function (q) { if (q.t === t) n++; });
      });
    });
    return n;
  }

  function renderTypes() {
    var grid = document.getElementById('type-grid');
    if (!grid) return;
    var present = 0;
    grid.innerHTML = TYPE_CARDS.map(function (c) {
      var n = countType(c.t);
      if (n) present++;
      return '<div class="type-card">' +
        '<div class="type-ico zh">' + c.zh + '</div>' +
        '<h4>' + H.esc(c.title) + '</h4>' +
        '<p>' + H.esc(c.desc) + '</p>' +
        (n ? '<p style="margin-top:8px"><span class="badge badge-blue">' + n + ' câu</span></p>' : '') +
      '</div>';
    }).join('');
    var statTypes = document.getElementById('stat-types');
    if (statTypes) statTypes.textContent = present || '—';
  }

  /* ---------------- History ---------------- */
  function fmtDate(iso) {
    try {
      var d = new Date(iso);
      return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }) +
        ' · ' + d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    } catch (e) { return ''; }
  }

  function renderHistory() {
    var host = document.getElementById('history');
    if (!host) return;
    var list = H.store.history();
    if (!list.length) {
      host.innerHTML =
        '<div class="empty-state">' +
          'Bạn chưa làm bài nào. Hãy chọn một cấp độ ở trên để bắt đầu — kết quả sẽ được lưu tại đây.' +
        '</div>';
      return;
    }
    var html = '<div class="history-list">';
    list.slice(0, 10).forEach(function (h) {
      var cls = h.pct >= 60 ? 'pass' : 'fail';
      html +=
        '<a class="history-item" href="exam.html?level=' + h.level + '&set=' + encodeURIComponent(h.set) + '">' +
          '<div class="hi-main">' +
            '<div class="hi-title">' + H.esc('HSK ' + h.level + ' · ' + H.setLabel(h.set)) + '</div>' +
            '<div class="hi-sub">' + fmtDate(h.date) + ' · ' + h.correct + '/' + h.total + ' câu đúng' +
              (h.seconds ? ' · ' + H.formatTime(h.seconds) : '') + '</div>' +
          '</div>' +
          '<div class="history-score ' + cls + '">' + h.pct + '%</div>' +
        '</a>';
    });
    html += '</div>';
    host.innerHTML = html;
  }

  /* ---------------- Clear data ---------------- */
  var clearBtn = document.getElementById('clear-history');
  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      H.confirmDialog('Xóa toàn bộ dữ liệu?',
        'Điểm cao nhất và lịch sử làm bài sẽ bị xóa khỏi trình duyệt này. Không thể hoàn tác.',
        'Xóa dữ liệu').then(function (ok) {
        if (!ok) return;
        H.store.clearAll();
        H.toast('Đã xóa dữ liệu học tập');
        renderLevels();
        renderHistory();
      });
    });
  }

  renderLevels();
  renderTypes();
  renderHistory();
})();
