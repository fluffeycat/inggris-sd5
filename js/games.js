/**
 * 10 Interactive Kid-Friendly Object Mini-Games for Grade 5 SD (Fase C - Units 1-10)
 */
const ChapterGames = (() => {
  function renderGame(container, chapter, onEarnStar) {
    container.innerHTML = '';
    switch (chapter.game.type) {
      case 'taste_kitchen': return renderTasteKitchen(container, onEarnStar);
      case 'quantifier_shop': return renderQuantifierShop(container, onEarnStar);
      case 'canteen_price_menu': return renderCanteenMenu(container, onEarnStar);
      case 'clinic_doctor': return renderClinicDoctor(container, onEarnStar);
      case 'dress_up_wardrobe': return renderDressUpWardrobe(container, onEarnStar);
      case 'body_function_lab': return renderBodyFunctionLab(container, onEarnStar);
      case 'adjective_opposites': return renderAdjectiveOpposites(container, onEarnStar);
      case 'comparative_arena': return renderComparativeArena(container, onEarnStar);
      case 'superlative_podium': return renderSuperlativePodium(container, onEarnStar);
      case 'calendar_festival': return renderCalendarFestival(container, onEarnStar);
      default: container.innerHTML = '<p>Ayo bermain!</p>';
    }
  }

  // UNIT 1: Taste Tester Kitchen (Sweet, Salty, Sour, Bitter)
  function renderTasteKitchen(container, onEarnStar) {
    const tastes = [
      { id: 'sweet', label: '🍬 Sweet (Manis)' },
      { id: 'salty', label: '🧂 Salty (Asin)' },
      { id: 'sour', label: '🍋 Sour (Asam)' },
      { id: 'bitter', label: '☕ Bitter (Pahit)' }
    ];
    const foods = [
      { name: 'Honey', taste: 'sweet', icon: 'food_honey', sent: 'Honey tastes sweet!' },
      { name: 'Cake', taste: 'sweet', icon: 'food_cake', sent: 'The cake is sweet and delicious!' },
      { name: 'Bakso', taste: 'salty', icon: 'food_bakso', sent: 'What delicious bakso! It tastes salty and savory.' },
      { name: 'Salt', taste: 'salty', icon: 'food_salt', sent: 'Salt tastes salty!' },
      { name: 'Lime', taste: 'sour', icon: 'food_lime', sent: 'The lime tastes sour!' },
      { name: 'Green mango', taste: 'sour', icon: 'food_mango', sent: 'Young mango tastes sour!' },
      { name: 'Black coffee', taste: 'bitter', icon: 'food_coffee', sent: 'Black coffee tastes bitter!' },
      { name: 'Bitter melon', taste: 'bitter', icon: 'food_bitter_melon', sent: 'Bitter melon tastes bitter!' }
    ];
    let curTaste = 'sweet';
    let score = 0;

    container.innerHTML = `
      <div class="game-btn-row" style="margin-top:0;margin-bottom:12px;">
        ${tastes.map(t => `<button class="play-pill-btn ${t.id === curTaste ? 'active' : ''}" data-t="${t.id}">${t.label}</button>`).join('')}
      </div>
      <div class="object-play-grid">
        ${foods.map(f => `<button class="play-obj-card" data-n="${f.name}" data-taste="${f.taste}">${CuteSVG.get(f.icon)}<span>${f.name}</span></button>`).join('')}
      </div>
      <div class="game-status" id="g1-st">Pilih rasa di atas, lalu ketuk makanan/minuman yang cocok! (0/4)</div>
    `;
    container.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => {
      container.querySelectorAll('[data-t]').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      curTaste = b.dataset.t;
      BookAudio.playPop();
      BookAudio.speak(curTaste);
    }));
    container.querySelectorAll('.play-obj-card').forEach(c => c.addEventListener('click', () => {
      const f = foods.find(x => x.name === c.dataset.n);
      const st = container.querySelector('#g1-st');
      if (f.taste === curTaste) {
        score++;
        c.classList.remove('bounce-pop'); void c.offsetWidth; c.classList.add('bounce-pop');
        BookAudio.playCorrect();
        BookAudio.speak(f.sent);
        if (score >= 4) { st.textContent = `🎉 Hebat! "${f.sent}" (+1 Bintang!)`; onEarnStar(); }
        else st.textContent = `✅ Benar! "${f.sent}" (${score}/4)`;
      } else {
        BookAudio.playWrong();
        st.textContent = `💡 Hmm, ${f.name} bukan rasa ${curTaste}! Coba pilih rasa "${f.taste}" ya!`;
      }
    }));
  }

  // UNIT 2: Quantifying Noun Matcher
  function renderQuantifierShop(container, onEarnStar) {
    const quants = [
      { id: 'bottle', label: 'A bottle of...' },
      { id: 'hand', label: 'A hand of...' },
      { id: 'bar', label: 'A bar of...' },
      { id: 'loaf', label: 'A loaf of...' },
      { id: 'cone', label: 'An ... cone' },
      { id: 'glass', label: 'A glass of...' }
    ];
    const items = [
      { name: 'Water', q: 'bottle', icon: 'quant_water_bottle', phrase: 'I want a bottle of water.' },
      { name: 'Bananas', q: 'hand', icon: 'quant_bananas', phrase: 'I want a hand of bananas.' },
      { name: 'Chocolate', q: 'bar', icon: 'quant_chocolate_bar', phrase: 'I want a bar of chocolate.' },
      { name: 'Bread', q: 'loaf', icon: 'quant_bread_loaf', phrase: 'I want a loaf of bread.' },
      { name: 'Ice cream', q: 'cone', icon: 'quant_ice_cream_cone', phrase: 'I want an ice cream cone.' },
      { name: 'Orange juice', q: 'glass', icon: 'quant_orange_juice', phrase: 'I want a glass of orange juice.' }
    ];
    let curQ = 'bottle';
    const matched = new Set();

    container.innerHTML = `
      <div class="game-btn-row" style="margin-top:0;margin-bottom:12px;">
        ${quants.map(q => `<button class="play-pill-btn ${q.id === curQ ? 'active' : ''}" data-q="${q.id}">${q.label}</button>`).join('')}
      </div>
      <div class="object-play-grid">
        ${items.map(it => `<button class="play-obj-card" data-n="${it.name}">${CuteSVG.get(it.icon)}<span>${it.name}</span></button>`).join('')}
      </div>
      <div class="game-status" id="g2-st">Pasangkan minimal 4 satuan makanan dengan gambarnya! (0/4)</div>
    `;
    container.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => {
      container.querySelectorAll('[data-q]').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      curQ = b.dataset.q;
      BookAudio.playPop();
    }));
    container.querySelectorAll('.play-obj-card').forEach(c => c.addEventListener('click', () => {
      const it = items.find(x => x.name === c.dataset.n);
      const st = container.querySelector('#g2-st');
      if (it.q === curQ) {
        matched.add(it.name);
        c.classList.remove('bounce-pop'); void c.offsetWidth; c.classList.add('bounce-pop');
        BookAudio.playCorrect();
        BookAudio.speak(it.phrase);
        if (matched.size >= 4) { st.textContent = `🎉 "${it.phrase}" (+1 Bintang!)`; onEarnStar(); }
        else st.textContent = `✅ "${it.phrase}" (${matched.size}/4)`;
      } else {
        BookAudio.playWrong();
        st.textContent = `💡 Kurang pas! Coba cari pasangan satuan yang tepat untuk ${it.name}.`;
      }
    }));
  }

  // UNIT 3: School Canteen & Restaurant Price Calculator
  function renderCanteenMenu(container, onEarnStar) {
    const menu = [
      { id: 'bakso', name: 'A bowl of bakso', price: 5000, words: 'five thousand rupiahs', icon: 'food_bakso' },
      { id: 'gado', name: 'A plate of gado-gado', price: 6000, words: 'six thousand rupiahs', icon: 'price_gado_gado' },
      { id: 'juice', name: 'A glass of orange juice', price: 2000, words: 'two thousand rupiahs', icon: 'quant_orange_juice' },
      { id: 'sugar', name: 'A kilo of sugar', price: 11000, words: 'eleven thousand rupiahs', icon: 'price_sugar_kilo' },
      { id: 'tea', name: 'A glass of iced tea', price: 2000, words: 'two thousand rupiahs', icon: 'price_iced_tea' },
      { id: 'candy', name: 'A sweet candy', price: 700, words: 'seven hundred rupiahs', icon: 'taste_sweet' }
    ];
    let total = 0;
    let count = 0;

    function fmtRp(n) {
      return 'Rp' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    }

    container.innerHTML = `
      <div class="object-play-grid">
        ${menu.map(m => `
          <button class="play-obj-card" data-id="${m.id}">
            ${CuteSVG.get(m.icon)}
            <span>${m.name}</span>
            <small style="color:#2b8a3e;font-weight:800;">${fmtRp(m.price)}</small>
          </button>
        `).join('')}
      </div>
      <div class="count-readout" style="margin-top:14px;">
        <span class="count-big-num" id="g3-total" style="font-size:1.7rem;">Rp0</span>
        <span class="count-big-word" id="g3-sent" style="font-size:1.05rem;">Ketuk menu di atas untuk mendengar harganya!</span>
      </div>
      <div class="game-btn-row">
        <button class="play-pill-btn" id="g3-reset">🔄 Kosongkan Pesanan</button>
      </div>
      <div class="game-status" id="g3-st">Pesan minimal 3 menu untuk mendapat bintang kasir! (0/3)</div>
    `;
    container.querySelectorAll('.play-obj-card').forEach(card => card.addEventListener('click', () => {
      const m = menu.find(x => x.id === card.dataset.id);
      total += m.price;
      count++;
      const sent = `${m.name} is ${m.words}.`;
      card.classList.remove('bounce-pop'); void card.offsetWidth; card.classList.add('bounce-pop');
      container.querySelector('#g3-total').textContent = fmtRp(total);
      container.querySelector('#g3-sent').textContent = `"${sent}"`;
      BookAudio.playCorrect();
      BookAudio.speak(sent);
      const st = container.querySelector('#g3-st');
      if (count >= 3) { st.textContent = `🎉 Total pesananmu ${fmtRp(total)}! (+1 Bintang!)`; onEarnStar(); }
      else st.textContent = `🔊 ${sent} (${count}/3 pesanan)`;
    }));
    container.querySelector('#g3-reset').addEventListener('click', () => {
      total = 0;
      BookAudio.playPop();
      container.querySelector('#g3-total').textContent = 'Rp0';
      container.querySelector('#g3-sent').textContent = 'Pesanan dikosongkan. Ayo pesan lagi!';
    });
  }

  // UNIT 4: School Clinic (UKS) Health Check-Up
  function renderClinicDoctor(container, onEarnStar) {
    const cases = [
      { id: 'stomachache', label: 'Stomachache', icon: 'health_stomachache', sent: 'I have a stomachache.', tip: 'Istirahat, minum air hangat, dan jangan makan terlalu pedas ya!' },
      { id: 'sore_eyes', label: 'Sore eyes', icon: 'health_sore_eyes', sent: 'I have sore eyes.', tip: 'Kurangi menatap layar terlalu lama dan istirahatkan matamu.' },
      { id: 'headache', label: 'Headache', icon: 'health_headache', sent: 'I have a headache.', tip: 'Berbaringlah di ruang UKS dan minum air putih yang cukup.' },
      { id: 'toothache', label: 'Toothache', icon: 'health_toothache', sent: 'I have a toothache.', tip: 'Kurangi permen dan rajin gosok gigi 2 kali sehari ya!' },
      { id: 'sore_throat', label: 'Sore throat', icon: 'health_sore_throat', sent: 'I have a sore throat.', tip: 'Minum air hangat dan hindari minuman terlalu dingin.' },
      { id: 'cold', label: 'Cold', icon: 'health_cold', sent: 'I have a cold.', tip: 'Istirahat cukup, makan buah bervitamin C, dan pakai masker.' }
    ];
    const seen = new Set();

    container.innerHTML = `
      <div class="object-play-grid">
        ${cases.map(cs => `<button class="play-obj-card" data-id="${cs.id}">${CuteSVG.get(cs.icon)}<span>${cs.label}</span></button>`).join('')}
      </div>
      <div class="day-schedule-card" style="margin-top:12px;">
        <div class="sky-en" id="g4-sent" style="font-size:1.15rem;color:#2b8a3e;">"What is the matter?"</div>
        <div id="g4-tip" style="margin-top:6px;color:#495057;font-weight:700;">Ketuk gambar keluhan kesehatan untuk mendengarkan kalimat & saran dokter!</div>
      </div>
      <div class="game-status" id="g4-st">Periksa minimal 4 keluhan pasien di UKS! (0/4)</div>
    `;
    container.querySelectorAll('.play-obj-card').forEach(b => b.addEventListener('click', () => {
      const cs = cases.find(x => x.id === b.dataset.id);
      seen.add(cs.id);
      b.classList.remove('bounce-pop'); void b.offsetWidth; b.classList.add('bounce-pop');
      container.querySelector('#g4-sent').textContent = `"${cs.sent}"`;
      container.querySelector('#g4-tip').textContent = `🩺 Saran Dokter: ${cs.tip}`;
      BookAudio.playCorrect();
      BookAudio.speak(cs.sent);
      const st = container.querySelector('#g4-st');
      if (seen.size >= 4) { st.textContent = `🎉 Kamu dokter cilik hebat! (+1 Bintang!)`; onEarnStar(); }
      else st.textContent = `🔊 "${cs.sent}" (${seen.size}/4)`;
    }));
  }

  // UNIT 5: Dress-Up Wardrobe Studio
  function renderDressUpWardrobe(container, onEarnStar) {
    const kids = [
      { id: 'aisyah', name: 'Aisyah', pron: 'She' },
      { id: 'cici', name: 'Cici', pron: 'She' },
      { id: 'made', name: 'Made', pron: 'He' },
      { id: 'joshua', name: 'Joshua', pron: 'He' }
    ];
    const clothes = [
      { label: 'a nice skirt', icon: 'cloth_skirt' },
      { label: 'a blouse', icon: 'cloth_blouse' },
      { label: 'a school uniform', icon: 'cloth_uniform' },
      { label: 'a pair of trousers', icon: 'cloth_trousers' },
      { label: 'a long dress', icon: 'cloth_long_dress' },
      { label: 'a t-shirt', icon: 'cloth_tshirt' },
      { label: 'a hat and a tie', icon: 'cloth_hat' },
      { label: 'shoes and socks', icon: 'cloth_shoes' }
    ];
    let curKid = kids[0];
    let tries = 0;

    container.innerHTML = `
      <div class="game-btn-row" style="margin-top:0;margin-bottom:12px;">
        ${kids.map(k => `<button class="play-pill-btn ${k.id === curKid.id ? 'active' : ''}" data-kid="${k.id}">${k.name}</button>`).join('')}
      </div>
      <div class="object-play-grid">
        ${clothes.map(cl => `<button class="play-obj-card" data-cl="${cl.label}">${CuteSVG.get(cl.icon)}<span>${cl.label}</span></button>`).join('')}
      </div>
      <div class="game-status" id="g5-st">Pilih tokoh lalu ketuk pakaiannya untuk mendengar kalimat! (0/4)</div>
    `;
    container.querySelectorAll('[data-kid]').forEach(b => b.addEventListener('click', () => {
      container.querySelectorAll('[data-kid]').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      curKid = kids.find(x => x.id === b.dataset.kid);
      BookAudio.playPop();
    }));
    container.querySelectorAll('.play-obj-card').forEach(c => c.addEventListener('click', () => {
      tries++;
      const sent = `${curKid.name} wears ${c.dataset.cl}.`;
      c.classList.remove('bounce-pop'); void c.offsetWidth; c.classList.add('bounce-pop');
      BookAudio.playCorrect();
      BookAudio.speak(`What does ${curKid.pron.toLowerCase()} wear? ${sent}`);
      const st = container.querySelector('#g5-st');
      if (tries >= 4) { st.textContent = `🎉 "${sent}" (+1 Bintang!)`; onEarnStar(); }
      else st.textContent = `🔊 "${sent}" (${tries}/4)`;
    }));
  }

  // UNIT 6: Body Parts & Functions Lab
  function renderBodyFunctionLab(container, onEarnStar) {
    const tasks = [
      { id: 'ears', label: '🎧 Listen to the music', sent: 'Aisyah uses her ears and headset to listen to the music.' },
      { id: 'nose', label: '🌹 Smell the rose', sent: 'They use their nose to smell the rose.' },
      { id: 'eyes', label: '📖 Read a storybook', sent: 'We use our eyes to read a storybook.' },
      { id: 'mouth', label: '🍜 Eat delicious bakso', sent: 'We use our mouth to eat delicious bakso.' },
      { id: 'hands', label: '✏️ Hold a pencil', sent: 'I use my hands to hold a pencil.' },
      { id: 'feet', label: '⚽ Kick a football', sent: 'Made uses his feet to kick a football.' }
    ];
    const parts = [
      { id: 'ears', name: 'Ears', icon: 'body_ears_headset' },
      { id: 'nose', name: 'Nose', icon: 'body_nose' },
      { id: 'eyes', name: 'Eyes', icon: 'body_eyes' },
      { id: 'mouth', name: 'Mouth', icon: 'body_mouth' },
      { id: 'hands', name: 'Hands', icon: 'body_hands' },
      { id: 'feet', name: 'Feet', icon: 'body_feet' }
    ];
    let curTask = tasks[0];
    const done = new Set();

    container.innerHTML = `
      <div class="game-btn-row" style="margin-top:0;margin-bottom:12px;">
        ${tasks.map(t => `<button class="play-pill-btn ${t.id === curTask.id ? 'active' : ''}" data-t="${t.id}">${t.label}</button>`).join('')}
      </div>
      <div class="object-play-grid">
        ${parts.map(p => `<button class="play-obj-card" data-p="${p.id}">${CuteSVG.get(p.icon)}<span>${p.name}</span></button>`).join('')}
      </div>
      <div class="game-status" id="g6-st">Pilih aktivitas di atas, lalu ketuk bagian tubuh yang bekerja! (0/4)</div>
    `;
    container.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => {
      container.querySelectorAll('[data-t]').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      curTask = tasks.find(x => x.id === b.dataset.t);
      BookAudio.playPop();
    }));
    container.querySelectorAll('.play-obj-card').forEach(c => c.addEventListener('click', () => {
      const st = container.querySelector('#g6-st');
      if (c.dataset.p === curTask.id) {
        done.add(curTask.id);
        c.classList.remove('bounce-pop'); void c.offsetWidth; c.classList.add('bounce-pop');
        BookAudio.playCorrect();
        BookAudio.speak(curTask.sent);
        if (done.size >= 4) { st.textContent = `🎉 "${curTask.sent}" (+1 Bintang!)`; onEarnStar(); }
        else st.textContent = `✅ "${curTask.sent}" (${done.size}/4)`;
      } else {
        BookAudio.playWrong();
        st.textContent = `💡 Ups, bukan bagian tubuh itu untuk "${curTask.label}". Coba lagi!`;
      }
    }));
  }

  // UNIT 7: Adjective Opposite Explorer
  function renderAdjectiveOpposites(container, onEarnStar) {
    const pairs = [
      { id: 'tall', title: 'Tall ↔ Short', iconA: 'ani_giraffe', iconB: 'ani_deer', sent: 'The giraffe is tall, but the deer is short.' },
      { id: 'big', title: 'Big ↔ Small', iconA: 'ani_elephant', iconB: 'ani_mouse', sent: 'The elephant is big, but the mouse is small.' },
      { id: 'fast', title: 'Fast ↔ Slow', iconA: 'ani_cheetah', iconB: 'ani_turtle', sent: 'The cheetah is fast, but the turtle is slow.' },
      { id: 'age', title: 'Old ↔ Young', iconA: 'grandpa', iconB: 'kid_cici', sent: 'Grandpa is old, but Cici is young.' },
      { id: 'shoes', title: 'New ↔ Old', iconA: 'obj_new_shoes', iconB: 'obj_old_shoes', sent: 'These shoes are new, but those shoes are old.' },
      { id: 'price', title: 'Expensive ↔ Cheap', iconA: 'obj_expensive_bag', iconB: 'obj_cheap_pencil', sent: 'The bag is expensive, but the pencil is cheap.' }
    ];
    const seen = new Set();

    container.innerHTML = `
      <div class="game-btn-row" style="margin-top:0;margin-bottom:14px;">
        ${pairs.map(p => `<button class="play-pill-btn" data-p="${p.id}">${p.title}</button>`).join('')}
      </div>
      <div class="day-schedule-card" id="g7-stage" style="display:flex;flex-direction:column;align-items:center;gap:12px;">
        <div style="display:flex;align-items:center;gap:22px;justify-content:center;">
          <div style="width:92px;height:92px;" id="g7-a">${CuteSVG.get('ani_giraffe')}</div>
          <span style="font-size:1.6rem;font-weight:800;color:#0ca678;">VS</span>
          <div style="width:92px;height:92px;" id="g7-b">${CuteSVG.get('ani_deer')}</div>
        </div>
        <div class="sky-en" id="g7-sent" style="font-size:1.15rem;color:#087f5b;">"The giraffe is tall, but the deer is short."</div>
      </div>
      <div class="game-status" id="g7-st">Jelajahi minimal 4 pasangan lawan kata sifat! (0/4)</div>
    `;
    container.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => {
      container.querySelectorAll('[data-p]').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      const p = pairs.find(x => x.id === b.dataset.p);
      seen.add(p.id);
      container.querySelector('#g7-a').innerHTML = CuteSVG.get(p.iconA);
      container.querySelector('#g7-b').innerHTML = CuteSVG.get(p.iconB);
      container.querySelector('#g7-sent').textContent = `"${p.sent}"`;
      BookAudio.playCorrect();
      BookAudio.speak(p.sent);
      const st = container.querySelector('#g7-st');
      if (seen.size >= 4) { st.textContent = `🎉 Keren! Kamu menguasai kata sifat! (+1 Bintang!)`; onEarnStar(); }
      else st.textContent = `🔊 "${p.sent}" (${seen.size}/4)`;
    }));
  }

  // UNIT 8: Comparative Arena (-er than)
  function renderComparativeArena(container, onEarnStar) {
    const duels = [
      { id: 'd1', label: '🦒 Giraffe vs 🦌 Deer', a: 'ani_giraffe', b: 'ani_deer', q: 'Which animal is taller?', ans: 'The giraffe is taller than the deer.' },
      { id: 'd2', label: '🐐 Goat vs 🐰 Rabbit', a: 'ani_goat', b: 'ani_rabbit', q: 'Is the rabbit smaller than the goat?', ans: 'Yes, it is! The goat is bigger than the rabbit.' },
      { id: 'd3', label: '🐆 Cheetah vs 🐢 Turtle', a: 'ani_cheetah', b: 'ani_turtle', q: 'Which animal is faster?', ans: 'The cheetah is faster than the turtle.' },
      { id: 'd4', label: '🐘 Elephant vs 🐱 Cat', a: 'ani_elephant', b: 'ani_cat', q: 'Which animal is bigger?', ans: 'The elephant is bigger than the cat.' },
      { id: 'd5', label: '🐢 Turtle vs 🐎 Horse', a: 'ani_turtle', b: 'ani_horse', q: 'Which animal is slower?', ans: 'The turtle is slower than the horse.' }
    ];
    const seen = new Set();

    container.innerHTML = `
      <div class="game-btn-row" style="margin-top:0;margin-bottom:14px;">
        ${duels.map(d => `<button class="play-pill-btn" data-d="${d.id}">${d.label}</button>`).join('')}
      </div>
      <div class="day-schedule-card" style="display:flex;flex-direction:column;align-items:center;gap:10px;">
        <div style="display:flex;align-items:center;gap:20px;">
          <div style="width:90px;height:90px;" id="g8-a">${CuteSVG.get('ani_giraffe')}</div>
          <span style="font-size:1.5rem;font-weight:800;color:#1864ab;">&gt;</span>
          <div style="width:90px;height:90px;" id="g8-b">${CuteSVG.get('ani_deer')}</div>
        </div>
        <div id="g8-q" style="font-weight:800;color:#495057;">❓ Which animal is taller?</div>
        <div class="sky-en" id="g8-ans" style="font-size:1.15rem;color:#1864ab;">"The giraffe is taller than the deer."</div>
      </div>
      <div class="game-status" id="g8-st">Bandingkan minimal 4 pasangan hewan untuk mendapat bintang! (0/4)</div>
    `;
    container.querySelectorAll('[data-d]').forEach(b => b.addEventListener('click', () => {
      container.querySelectorAll('[data-d]').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      const d = duels.find(x => x.id === b.dataset.d);
      seen.add(d.id);
      container.querySelector('#g8-a').innerHTML = CuteSVG.get(d.a);
      container.querySelector('#g8-b').innerHTML = CuteSVG.get(d.b);
      container.querySelector('#g8-q').textContent = `❓ ${d.q}`;
      container.querySelector('#g8-ans').textContent = `"${d.ans}"`;
      BookAudio.playCorrect();
      BookAudio.speak(`${d.q} ${d.ans}`);
      const st = container.querySelector('#g8-st');
      if (seen.size >= 4) { st.textContent = `🎉 Hebat! Kamu jago Comparative! (+1 Bintang!)`; onEarnStar(); }
      else st.textContent = `🔊 ${d.ans} (${seen.size}/4)`;
    }));
  }

  // UNIT 9: Superlative Champion Podium
  function renderSuperlativePodium(container, onEarnStar) {
    const categories = [
      { id: 'biggest', label: '🏆 The Biggest', winner: 'elephant', sent: 'The elephant is the biggest!' },
      { id: 'tallest', label: '📏 The Tallest', winner: 'giraffe', sent: 'The giraffe is the tallest!' },
      { id: 'fastest', label: '⚡ The Fastest', winner: 'cheetah', sent: 'The cheetah is the fastest!' },
      { id: 'smallest', label: '🔎 The Smallest', winner: 'mouse', sent: 'The mouse is the smallest!' },
      { id: 'slowest', label: '🐌 The Slowest', winner: 'turtle', sent: 'The turtle is the slowest!' }
    ];
    const animals = [
      { id: 'elephant', name: 'Elephant', icon: 'ani_elephant' },
      { id: 'giraffe', name: 'Giraffe', icon: 'ani_giraffe' },
      { id: 'cheetah', name: 'Cheetah', icon: 'ani_cheetah' },
      { id: 'mouse', name: 'Mouse', icon: 'ani_mouse' },
      { id: 'turtle', name: 'Turtle', icon: 'ani_turtle' }
    ];
    let curCat = categories[0];
    const won = new Set();

    container.innerHTML = `
      <div class="game-btn-row" style="margin-top:0;margin-bottom:12px;">
        ${categories.map(c => `<button class="play-pill-btn ${c.id === curCat.id ? 'active' : ''}" data-c="${c.id}">${c.label}</button>`).join('')}
      </div>
      <div class="object-play-grid">
        ${animals.map(a => `<button class="play-obj-card" data-a="${a.id}">${CuteSVG.get(a.icon)}<span>${a.name}</span></button>`).join('')}
      </div>
      <div class="game-status" id="g9-st">Pilih kategori juara, lalu ketuk hewan pemenangnya! (0/4)</div>
    `;
    container.querySelectorAll('[data-c]').forEach(b => b.addEventListener('click', () => {
      container.querySelectorAll('[data-c]').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      curCat = categories.find(x => x.id === b.dataset.c);
      BookAudio.playPop();
      BookAudio.speak(`Which animal is the ${curCat.id}?`);
    }));
    container.querySelectorAll('.play-obj-card').forEach(card => card.addEventListener('click', () => {
      const st = container.querySelector('#g9-st');
      if (card.dataset.a === curCat.winner) {
        won.add(curCat.id);
        card.classList.remove('bounce-pop'); void card.offsetWidth; card.classList.add('bounce-pop');
        BookAudio.playCorrect();
        BookAudio.speak(curCat.sent);
        if (won.size >= 4) { st.textContent = `🎉 Juara Superlative! "${curCat.sent}" (+1 Bintang!)`; onEarnStar(); }
        else st.textContent = `🏆 Benar! "${curCat.sent}" (${won.size}/4)`;
      } else {
        BookAudio.playWrong();
        st.textContent = `💡 Belum tepat! Hewan mana yang ${curCat.label}? Coba lagi ya!`;
      }
    }));
  }

  // UNIT 10: 12-Month Calendar & Indonesian National Days Explorer
  function renderCalendarFestival(container, onEarnStar) {
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    const events = [
      { id: 'indep', title: 'Independence Day', date: 'August 17th', speak: 'Independence Day is on August seventeenth. I like playing balap karung!', icon: 'game_balap_karung' },
      { id: 'kartini', title: 'Kartini Day', date: 'April 21st', speak: 'Kartini Day is on April twenty-first.', icon: 'cal_flag' },
      { id: 'edu', title: 'National Education Day', date: 'May 2nd', speak: 'National Education Day is on May second.', icon: 'cal_month' },
      { id: 'heroes', title: "Heroes' Day", date: 'November 10th', speak: "Heroes' Day is on November tenth.", icon: 'cal_august17' }
    ];
    const explored = new Set();

    container.innerHTML = `
      <div style="font-weight:800;color:#c92a2a;margin-bottom:8px;">📅 12 Months of the Year (Ketuk untuk mendengar!):</div>
      <div class="game-btn-row" style="margin-top:0;margin-bottom:14px;">
        ${months.map((m, idx) => `<button class="play-pill-btn" data-m="${m}">${idx + 1}. ${m}</button>`).join('')}
      </div>
      <div style="font-weight:800;color:#1864ab;margin-bottom:8px;">🇮🇩 Hari Besar Nasional (When is...?):</div>
      <div class="object-play-grid">
        ${events.map(ev => `<button class="play-obj-card" data-ev="${ev.id}">${CuteSVG.get(ev.icon)}<span>${ev.title}<br><small style="color:#e03131;">${ev.date}</small></span></button>`).join('')}
      </div>
      <div class="game-status" id="g10-st">Ketuk minimal 5 bulan atau hari besar Indonesia untuk mendapat bintang! (0/5)</div>
    `;
    container.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => {
      container.querySelectorAll('[data-m]').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      const m = b.dataset.m;
      explored.add(m);
      const sent = `What month is this? It's ${m}!`;
      BookAudio.playPop();
      BookAudio.speak(sent);
      const st = container.querySelector('#g10-st');
      if (explored.size >= 5) { st.textContent = `🎉 "${sent}" (+1 Bintang!)`; onEarnStar(); }
      else st.textContent = `🔊 "${sent}" (${explored.size}/5)`;
    }));
    container.querySelectorAll('[data-ev]').forEach(c => c.addEventListener('click', () => {
      const ev = events.find(x => x.id === c.dataset.ev);
      explored.add(ev.id);
      c.classList.remove('bounce-pop'); void c.offsetWidth; c.classList.add('bounce-pop');
      BookAudio.playCorrect();
      BookAudio.speak(ev.speak);
      const st = container.querySelector('#g10-st');
      if (explored.size >= 5) { st.textContent = `🎉 "${ev.speak}" (+1 Bintang!)`; onEarnStar(); }
      else st.textContent = `🔊 "${ev.speak}" (${explored.size}/5)`;
    }));
  }

  return { renderGame };
})();
