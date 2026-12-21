/**
 * Main Application Controller for "My Fun English Adventure" (Fase C - Kelas 5 SD - Kurikulum Merdeka)
 */
const BookApp = (() => {
  const STORAGE_KEY = 'fun_english_sd5_fasec_progress_v1';
  let state = {
    view: 'cover',
    chapterId: 1,
    stars: 0,
    completedGames: {},
    quizScores: {}
  };

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && typeof saved === 'object') {
        state.stars = saved.stars || 0;
        state.completedGames = saved.completedGames || {};
        state.quizScores = saved.quizScores || {};
      }
    } catch (e) {}
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        stars: state.stars,
        completedGames: state.completedGames,
        quizScores: state.quizScores
      }));
    } catch (e) {}
  }

  function renderVocabIcon(v) {
    if (v.price !== undefined) return CuteSVG.get('priceBadge', v.price, v.bg);
    if (v.date !== undefined) return CuteSVG.get('dateBadge', v.date[0], v.date[1], v.bg);
    if (v.num !== undefined) return CuteSVG.get('numberBadge', v.num, v.bg);
    return CuteSVG.get(v.icon);
  }

  function renderOptionVisual(opt) {
    if (opt.price !== undefined) return CuteSVG.get('priceBadge', opt.price, opt.bg);
    if (opt.date !== undefined) return CuteSVG.get('dateBadge', opt.date[0], opt.date[1], opt.bg);
    if (opt.num !== undefined) return CuteSVG.get('numberBadge', opt.num, opt.bg);
    return CuteSVG.get(opt.icon);
  }

  function renderSceneSvg(ch) {
    const iconsByChapter = {
      1: ['food_bakso', 'taste_sweet', 'taste_sour', 'taste_bitter'],
      2: ['quant_ice_cream_cone', 'quant_water_bottle', 'quant_bananas', 'quant_chocolate_bar'],
      3: ['price_sugar_kilo', 'price_gado_gado', 'food_bakso', 'price_rupiah'],
      4: ['health_stomachache', 'health_toothache', 'health_headache', 'health_cold'],
      5: ['cloth_skirt', 'cloth_blouse', 'cloth_uniform', 'cloth_trousers'],
      6: ['body_ears_headset', 'body_nose', 'body_eyes', 'sense_rose'],
      7: ['ani_giraffe', 'ani_deer', 'adj_fast_slow', 'obj_expensive_bag'],
      8: ['ani_giraffe', 'ani_goat', 'ani_rabbit', 'ani_cheetah'],
      9: ['ani_elephant', 'ani_giraffe', 'sup_crown', 'sup_podium'],
      10: ['cal_august17', 'game_balap_karung', 'cal_month', 'cal_flag']
    };
    const list = iconsByChapter[ch.id] || ['kid_aisyah', 'kid_cici', 'kid_made', 'kid_joshua'];
    return `
      <div style="background:linear-gradient(135deg, ${ch.bgSoft} 0%, #ffffff 100%); padding:22px; display:flex; justify-content:center; align-items:center; gap:18px; flex-wrap:wrap; min-height:200px;">
        ${list.map(k => `<div style="width:105px;height:105px;filter:drop-shadow(0 6px 12px rgba(0,0,0,0.08));">${CuteSVG.get(k)}</div>`).join('')}
      </div>
    `;
  }

  function renderBanner(ch) {
    if (ch.image) {
      return `<img src="${ch.image}" alt="Ilustrasi Unit ${ch.id} ${ch.titleEn}" class="chapter-banner-img"/>`;
    }
    return renderSceneSvg(ch);
  }

  function updateTopBar() {
    document.getElementById('star-count').textContent = state.stars;
    document.getElementById('btn-toggle-sound').textContent = BookAudio.isEnabled() ? '🔊 Suara: ON' : '🔇 Suara: OFF';
    document.getElementById('btn-toggle-slow').textContent = BookAudio.isSlow() ? '🐢 Lambat' : '🐇 Normal';
  }

  function showToast(msg) {
    const toast = document.getElementById('fun-toast');
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
  }

  function earnGameStar(chapterId) {
    if (!state.completedGames[chapterId]) {
      state.completedGames[chapterId] = true;
      state.stars += 1;
      saveProgress();
      updateTopBar();
      showToast('⭐ Yeay! Kamu dapat +1 Bintang Bermain!');
    }
  }

  function renderView() {
    const root = document.getElementById('book-root');
    updateTopBar();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (state.view === 'cover') renderCover(root);
    else if (state.view === 'map') renderMap(root);
    else if (state.view === 'chapter') {
      const ch = CHAPTERS_DATA.find(c => c.id === state.chapterId) || CHAPTERS_DATA[0];
      renderChapter(root, ch);
    } else if (state.view === 'stickers') renderStickers(root);
  }

  function renderCover(root) {
    const total = CHAPTERS_DATA.length;
    const totalQuestions = CHAPTERS_DATA.reduce((sum, ch) => sum + ch.quiz.length, 0);
    root.innerHTML = `
      <section class="cover-page fade-in">
        <div class="cover-badge-top">📘 Buku Interaktif Bahasa Inggris • Fase C (Kelas 5 SD) • Kurikulum Merdeka</div>
        <div class="cover-hero-frame">
          ${CuteSVG.getCover()}
        </div>
        <h1 class="cover-title">My Fun English Adventure!</h1>
        <p class="cover-subtitle">Modul Interaktif Level <strong>Fase C</strong> (My Next Words Grade 5) — Belajar Bahasa Inggris Penuh Gambar Lucu, Suara Pengucapan, ${total} Game Objek &amp; ${totalQuestions} Soal Bergambar (Semester 1 &amp; 2)</p>
        <div class="cover-cta-row">
          <button class="big-action-btn hero-btn" id="btn-start-book">🚀 Mulai Petualangan (${total} Bab)</button>
          <button class="big-action-btn secondary" id="btn-open-stickers">⭐ Papan Bintangku (${state.stars})</button>
          <button class="big-action-btn warn" id="btn-print-all">🖨️ Cetak Buku / Lembar Kerja</button>
        </div>
        <div class="cover-features">
          <div class="feat-pill">🎯 Level Fase C (Kelas 5 SD)</div>
          <div class="feat-pill">🔊 Klik Gambar = Suara Inggris</div>
          <div class="feat-pill">🎮 ${total} Game Bermain Objek</div>
          <div class="feat-pill">📝 ${totalQuestions} Latihan Soal Bergambar</div>
        </div>
      </section>
    `;

    document.getElementById('btn-start-book').addEventListener('click', () => {
      BookAudio.playPop();
      BookAudio.speak('Welcome to My Fun English Adventure Phase C Grade Five!');
      state.view = 'map';
      renderView();
    });
    document.getElementById('btn-open-stickers').addEventListener('click', () => {
      BookAudio.playPop();
      state.view = 'stickers';
      renderView();
    });
    document.getElementById('btn-print-all').addEventListener('click', openPrintAllChapters);
  }

  function renderMap(root) {
    root.innerHTML = `
      <section class="map-page fade-in">
        <div class="page-head">
          <h2>🗺️ Peta Petualangan ${CHAPTERS_DATA.length} Bab — Fase C (Kelas 5 SD)</h2>
          <p>Pilih unit mana yang ingin kamu pelajari dan mainkan hari ini! (Unit 1–5 Semester 1 &bull; Unit 6–10 Semester 2)</p>
        </div>
        <div class="chapter-grid">
          ${CHAPTERS_DATA.map(ch => {
            const quizBest = state.quizScores[ch.id] || 0;
            const gameDone = !!state.completedGames[ch.id];
            const semLabel = ch.id <= 5 ? 'Sem 1' : 'Sem 2';
            return `
              <button class="chapter-card" data-cid="${ch.id}" style="--ch-color:${ch.color}; --ch-soft:${ch.bgSoft}">
                <div class="ch-card-top">
                  <span class="ch-num-pill">Unit ${ch.id} • ${semLabel}</span>
                  <span class="ch-badge-emoji">${ch.badge}</span>
                </div>
                <div class="ch-card-thumb">
                  ${ch.image ? `<img src="${ch.image}" alt="${ch.titleEn}"/>` : renderSceneSvg(ch)}
                </div>
                <div class="ch-card-info">
                  <h3>${ch.titleEn}</h3>
                  <p>${ch.titleId}</p>
                  <div class="ch-progress-row">
                    <span>${gameDone ? '🎮 Game ✓' : '🎮 Mainkan'}</span>
                    <span>📝 Kuis: ${quizBest}/${ch.quiz.length}</span>
                  </div>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </section>
    `;

    root.querySelectorAll('.chapter-card').forEach(card => {
      card.addEventListener('click', () => {
        BookAudio.playPop();
        state.chapterId = Number(card.dataset.cid);
        state.view = 'chapter';
        const ch = CHAPTERS_DATA.find(c => c.id === state.chapterId);
        if (ch) BookAudio.speak(`Unit ${ch.id}. ${ch.titleEn}`);
        renderView();
      });
    });
  }

  function renderChapter(root, ch) {
    const prevCh = CHAPTERS_DATA.find(c => c.id === ch.id - 1);
    const nextCh = CHAPTERS_DATA.find(c => c.id === ch.id + 1);
    const total = CHAPTERS_DATA.length;

    root.innerHTML = `
      <article class="chapter-page fade-in" style="--ch-color:${ch.color}; --ch-soft:${ch.bgSoft}">
        <div class="chapter-top-nav no-print">
          <button class="nav-chip-btn" id="btn-back-map">🗺️ Peta ${total} Bab</button>
          <div class="chapter-pager">
            ${prevCh ? `<button class="nav-chip-btn" id="btn-prev-ch">⬅️ Unit ${prevCh.id}</button>` : ''}
            <span class="current-ch-pill">Unit ${ch.id} dari ${total}</span>
            ${nextCh ? `<button class="nav-chip-btn" id="btn-next-ch">Unit ${nextCh.id} ➡️</button>` : ''}
          </div>
          <button class="nav-chip-btn print-btn" id="btn-print-chapter">🖨️ Cetak Bab Ini</button>
        </div>

        <header class="chapter-header">
          <div class="ch-header-badge">${ch.badge} UNIT ${ch.id} • KURIKULUM MERDEKA FASE C (KELAS 5 SD)</div>
          <h1>${ch.titleEn} <span class="title-id">(${ch.titleId})</span></h1>
          <p class="ch-goal">🎯 <strong>Tujuan Belajar (Fase C):</strong> ${ch.goal}</p>
        </header>

        <section class="book-section">
          <h2 class="sec-title">1. 👀 Ayo Amati &amp; Dengarkan!</h2>
          <div class="banner-frame">${renderBanner(ch)}</div>
          <div class="dialogue-list">
            ${ch.dialogue.map(d => `
              <button class="dialogue-bubble" data-speak="${d.en.replace(/"/g, '&quot;')}">
                <div class="dlg-avatar">${CuteSVG.get(d.avatar)}</div>
                <div class="dlg-content">
                  <div class="dlg-speaker">${d.speaker} <span class="speak-tag">🔊 Ketuk untuk dengar</span></div>
                  <div class="dlg-en">"${d.en}"</div>
                  <div class="dlg-id">${d.id}</div>
                </div>
              </button>
            `).join('')}
          </div>
        </section>

        <section class="book-section">
          <h2 class="sec-title">2. 🗣️ Ayo Ketuk Gambar &amp; Ucapkan!</h2>
          <p class="sec-hint no-print">Ketuk setiap kartu bergambar lucu di bawah untuk mendengarkan cara pengucapannya dalam Bahasa Inggris!</p>
          <div class="vocab-grid">
            ${ch.vocab.map(v => `
              <button class="vocab-card" data-speak="${v.en.replace(/"/g, '&quot;')}">
                <div class="vocab-art">${renderVocabIcon(v)}</div>
                <div class="vocab-en">${v.en}</div>
                <div class="vocab-read">/${v.read}/</div>
                <div class="vocab-id">${v.id}</div>
                <div class="vocab-sound-badge no-print">🔊</div>
              </button>
            `).join('')}
          </div>
        </section>

        <section class="book-section game-section no-print">
          <h2 class="sec-title">3. 🎮 Ayo Bermain Objek: ${ch.game.title}</h2>
          <p class="sec-hint">${ch.game.instruction}</p>
          <div class="game-arena" id="game-arena"></div>
        </section>

        <section class="book-section quiz-section">
          <h2 class="sec-title">4. 📝 Ayo Berlatih! (Soal Bergambar)</h2>
          <p class="sec-hint no-print">Pilih jawaban bergambar yang paling tepat! Setiap jawaban benar akan menambah bintangmu ⭐</p>
          <p class="print-only-hint">Lingkari atau beri tanda centang (✓) pada gambar jawaban yang benar!</p>
          <div class="quiz-list" id="quiz-list"></div>
          <div class="quiz-summary-bar no-print" id="quiz-summary">Skor Latihan Unit ${ch.id}: 0 / ${ch.quiz.length}</div>
        </section>

        <footer class="chapter-footer no-print">
          ${prevCh ? `<button class="big-action-btn secondary" id="foot-prev">⬅️ Kembali ke Unit ${prevCh.id}</button>` : '<div></div>'}
          ${nextCh
            ? `<button class="big-action-btn" id="foot-next">Lanjut ke Unit ${nextCh.id}: ${nextCh.titleEn} ➡️</button>`
            : `<button class="big-action-btn" id="foot-stickers">🏆 Lihat Papan Bintangku!</button>`}
        </footer>
      </article>
    `;

    document.getElementById('btn-back-map').addEventListener('click', () => { BookAudio.playPop(); state.view = 'map'; renderView(); });
    document.getElementById('btn-print-chapter').addEventListener('click', () => window.print());
    if (prevCh) {
      document.getElementById('btn-prev-ch').addEventListener('click', () => { state.chapterId = prevCh.id; renderView(); });
      document.getElementById('foot-prev').addEventListener('click', () => { state.chapterId = prevCh.id; renderView(); });
    }
    if (nextCh) {
      document.getElementById('btn-next-ch').addEventListener('click', () => { state.chapterId = nextCh.id; renderView(); });
      document.getElementById('foot-next').addEventListener('click', () => { state.chapterId = nextCh.id; renderView(); });
    } else {
      document.getElementById('foot-stickers').addEventListener('click', () => { state.view = 'stickers'; renderView(); });
    }

    root.querySelectorAll('.dialogue-bubble, .vocab-card').forEach(el => {
      el.addEventListener('click', () => {
        el.classList.remove('bounce-pop');
        void el.offsetWidth;
        el.classList.add('bounce-pop');
        BookAudio.playPop();
        BookAudio.speak(el.dataset.speak);
      });
    });

    ChapterGames.renderGame(document.getElementById('game-arena'), ch, () => earnGameStar(ch.id));
    renderQuiz(document.getElementById('quiz-list'), ch);
  }

  function renderQuiz(container, ch) {
    let answeredCorrect = new Set();

    container.innerHTML = ch.quiz.map((item, qIdx) => {
      let promptVisual = '';
      if (item.promptIcon) {
        promptVisual = `<div class="quiz-prompt-art">${CuteSVG.get(item.promptIcon)}</div>`;
      } else if (item.promptSpeak) {
        promptVisual = `<button class="mini-speak-btn quiz-listen-btn no-print" data-speak="${item.promptSpeak.replace(/"/g, '&quot;')}">🔊 Dengarkan Kalimat: "${item.promptSpeak}"</button>`;
      }

      return `
        <div class="quiz-card" data-qidx="${qIdx}">
          <div class="quiz-q-header">
            <span class="quiz-num">${qIdx + 1}</span>
            <span class="quiz-q-text">${item.q}</span>
          </div>
          ${promptVisual}
          <div class="quiz-options">
            ${item.options.map((opt, oIdx) => `
              <button class="quiz-opt-btn" data-qidx="${qIdx}" data-oidx="${oIdx}" data-correct="${opt.correct}">
                <div class="quiz-opt-art">${renderOptionVisual(opt)}</div>
                <div class="quiz-opt-label">${opt.label}</div>
              </button>
            `).join('')}
          </div>
          <div class="quiz-feedback no-print" id="qfb-${qIdx}"></div>
        </div>
      `;
    }).join('');

    container.querySelectorAll('.quiz-listen-btn').forEach(btn => {
      btn.addEventListener('click', () => { BookAudio.playPop(); BookAudio.speak(btn.dataset.speak); });
    });

    container.querySelectorAll('.quiz-opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const qIdx = Number(btn.dataset.qidx);
        const isCorrect = btn.dataset.correct === 'true';
        const card = container.querySelector(`.quiz-card[data-qidx="${qIdx}"]`);
        const fb = container.querySelector(`#qfb-${qIdx}`);

        if (isCorrect) {
          card.querySelectorAll('.quiz-opt-btn').forEach(b => b.classList.remove('opt-wrong'));
          btn.classList.add('opt-correct', 'bounce-pop');
          fb.textContent = '🎉 Benar sekali! Hebat!';
          fb.className = 'quiz-feedback fb-ok no-print';
          BookAudio.playCorrect();
          BookAudio.speak('Good job!');

          if (!answeredCorrect.has(qIdx)) {
            answeredCorrect.add(qIdx);
            const prevBest = state.quizScores[ch.id] || 0;
            if (answeredCorrect.size > prevBest) {
              state.stars += (answeredCorrect.size - prevBest);
              state.quizScores[ch.id] = answeredCorrect.size;
              saveProgress();
              updateTopBar();
            }
          }
          const sumEl = document.getElementById('quiz-summary');
          sumEl.textContent = `Skor Latihan Unit ${ch.id}: ${answeredCorrect.size} / ${ch.quiz.length} ⭐`;
          if (answeredCorrect.size === ch.quiz.length) {
            sumEl.textContent = `🏆 Sempurna! Kamu menjawab semua ${ch.quiz.length} soal dengan benar!`;
            BookAudio.playFanfare();
          }
        } else {
          btn.classList.add('opt-wrong', 'shake-wrong');
          fb.textContent = '💡 Ups, coba lihat gambarnya sekali lagi ya!';
          fb.className = 'quiz-feedback fb-try no-print';
          BookAudio.playWrong();
          setTimeout(() => btn.classList.remove('shake-wrong'), 450);
        }
      });
    });
  }

  function renderStickers(root) {
    const totalQuiz = Object.values(state.quizScores).reduce((a, b) => a + b, 0);
    const totalGames = Object.keys(state.completedGames).length;
    const totalChapters = CHAPTERS_DATA.length;
    const totalQuestions = CHAPTERS_DATA.reduce((sum, ch) => sum + ch.quiz.length, 0);

    root.innerHTML = `
      <section class="stickers-page fade-in">
        <div class="page-head">
          <h2>🏆 Papan Bintang &amp; Stiker Prestasiku — Fase C (Kelas 5 SD)</h2>
          <p>Kumpulkan semua stiker dengan bermain game dan menjawab latihan soal di setiap unit!</p>
        </div>
        <div class="stats-banner">
          <div class="stat-box"><span>⭐ Total Bintang</span><strong>${state.stars}</strong></div>
          <div class="stat-box"><span>🎮 Game Selesai</span><strong>${totalGames} / ${totalChapters}</strong></div>
          <div class="stat-box"><span>📝 Soal Benar</span><strong>${totalQuiz} / ${totalQuestions}</strong></div>
        </div>
        <div class="sticker-grid">
          ${CHAPTERS_DATA.map(ch => {
            const unlocked = (state.quizScores[ch.id] || 0) >= 3 || !!state.completedGames[ch.id];
            return `
              <div class="sticker-slot ${unlocked ? 'unlocked' : 'locked'}">
                <div class="sticker-emoji">${ch.badge}</div>
                <div class="sticker-name">Unit ${ch.id}: ${ch.titleEn}</div>
                <div class="sticker-state">${unlocked ? '✨ Stiker Terbuka!' : '🔒 Belum Terbuka'}</div>
              </div>
            `;
          }).join('')}
        </div>
        <div class="cover-cta-row">
          <button class="big-action-btn" id="btn-st-map">🗺️ Kembali ke Peta ${totalChapters} Bab</button>
          <button class="big-action-btn secondary" id="btn-reset-progress">🔄 Mulai Ulang Skor</button>
        </div>
      </section>
    `;

    document.getElementById('btn-st-map').addEventListener('click', () => { state.view = 'map'; renderView(); });
    document.getElementById('btn-reset-progress').addEventListener('click', () => {
      if (confirm('Yakin ingin mengulang semua bintang dan skor kuis dari awal?')) {
        state.stars = 0; state.completedGames = {}; state.quizScores = {}; saveProgress(); renderView();
      }
    });
  }

  function openPrintAllChapters() {
    const printArea = document.getElementById('print-all-container');
    printArea.innerHTML = `
      <div class="print-cover-sheet">
        <h1>My Fun English Adventure!</h1>
        <p>Buku Bahasa Inggris Interaktif &amp; Lembar Kerja Bergambar — Fase C (Kelas 5 SD • Kurikulum Merdeka)</p>
        <div class="print-student-meta">Nama: ________________________ &nbsp;&nbsp; Kelas: 5 ___ (Fase C) &nbsp;&nbsp; Sekolah: ________________________</div>
      </div>
      ${CHAPTERS_DATA.map(ch => `
        <div class="print-chapter-sheet">
          <h2>Unit ${ch.id}: ${ch.titleEn} (${ch.titleId})</h2>
          <p class="print-goal">Tujuan (Fase C): ${ch.goal}</p>
          <div class="print-vocab-grid">
            ${ch.vocab.map(v => `
              <div class="print-vocab-item">
                <div class="print-art">${renderVocabIcon(v)}</div>
                <strong>${v.en}</strong>
                <span>${v.id}</span>
              </div>
            `).join('')}
          </div>
          <h3>Latihan Soal Bergambar Unit ${ch.id} (Lingkari jawaban yang benar!):</h3>
          <div class="print-quiz-grid">
            ${ch.quiz.map((q, idx) => `
              <div class="print-quiz-item">
                <div class="pq-title">${idx + 1}. ${q.q}</div>
                <div class="pq-opts">
                  ${q.options.map(o => `
                    <div class="pq-opt">
                      <div class="pq-opt-art">${renderOptionVisual(o)}</div>
                      <span>[ ] ${o.label}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('')}
    `;
    document.body.classList.add('printing-full-book');
    setTimeout(() => { window.print(); document.body.classList.remove('printing-full-book'); }, 250);
  }

  function init() {
    loadProgress();
    document.getElementById('nav-brand').addEventListener('click', () => { BookAudio.playPop(); state.view = 'cover'; renderView(); });
    document.getElementById('btn-nav-map').addEventListener('click', () => { BookAudio.playPop(); state.view = 'map'; renderView(); });
    document.getElementById('btn-nav-stickers').addEventListener('click', () => { BookAudio.playPop(); state.view = 'stickers'; renderView(); });
    document.getElementById('btn-toggle-sound').addEventListener('click', () => { BookAudio.toggleSound(); updateTopBar(); });
    document.getElementById('btn-toggle-slow').addEventListener('click', () => {
      BookAudio.toggleSlowMode(); updateTopBar(); BookAudio.speak(BookAudio.isSlow() ? 'Slow voice mode' : 'Normal voice mode');
    });
    renderView();
  }

  return { init };
})();

window.addEventListener('DOMContentLoaded', BookApp.init);
