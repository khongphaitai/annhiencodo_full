/* Chặn kéo thả ảnh (drag ghost) trên mọi trình duyệt */
document.addEventListener('dragstart', e => { if (e.target.tagName === 'IMG') e.preventDefault(); });

/* Footer copyright year — always shows the current year */
document.getElementById('copyrightYear').textContent = new Date().getFullYear();

/* An Nhiên Cố Đô — interactions
   Top bar + mobile menu · hero carousel · stat counters · product popups ·
   combo detail popups · FAQ panel · scroll reveal + active nav */

/* ---------------- Top bar ---------------- */
(function () {
  const bar = document.getElementById('topbar');
  const btn = document.getElementById('menuBtn');
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    bar.classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    btn.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  }));

  /* active nav link follows the section in view */
  const links = Array.from(nav.querySelectorAll('a'));
  const map = {};
  links.forEach(a => { map[a.getAttribute('href').slice(1)] = a; });
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting && map[e.target.id]) {
        links.forEach(a => a.classList.remove('active'));
        map[e.target.id].classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  ['hero', 'bo-suu-tap', 'danh-muc', 'cau-chuyen', 'combo', 'faq'].forEach(id => {
    const el = document.getElementById(id);
    if (el) spy.observe(el);
  });
})();

/* ---------------- Hero carousel ---------------- */
(function () {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('#heroDots .dot');
  let cur = 0, timer = null;

  function show(i) {
    cur = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle('active', k === cur));
    dots.forEach((d, k) => d.classList.toggle('active', k === cur));
  }
  function auto() {
    clearInterval(timer);
    timer = setInterval(() => show(cur + 1), 6000);
  }
  document.getElementById('heroNext').addEventListener('click', () => { show(cur + 1); auto(); });
  document.getElementById('heroPrev').addEventListener('click', () => { show(cur - 1); auto(); });
  dots.forEach(d => d.addEventListener('click', () => { show(+d.dataset.slide); auto(); }));
  document.getElementById('hero').addEventListener('mouseenter', () => clearInterval(timer));
  document.getElementById('hero').addEventListener('mouseleave', auto);
  auto();

})();

/* ---------------- Sound: ambient / loop music generated live (Web Audio API, no audio file) ----------------
   Browsers block autoplay with sound, so playback only starts on a tap.
   No file is downloaded: no copyright risk, no page weight, seamless endless loop. */
(function () {
  const btn = document.getElementById('musicBtn');
  const cards = Array.from(document.querySelectorAll('[data-sound-mode]'));
  const volRange = document.getElementById('volRange');
  const volVal = document.getElementById('volVal');
  if (!btn) return;

  let ctx = null, master = null, mode = 'off', volume = 0.35;
  let liveNodes = [], timers = [], padNodes = [], chordIdx = 0;
  const CHORDS = [
    [220.00, 261.63, 329.63],  /* Am */
    [174.61, 220.00, 261.63],  /* F  */
    [196.00, 246.94, 293.66],  /* G  */
    [164.81, 196.00, 246.94]   /* Em */
  ];

  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return true;
  }
  function clearTimers() { timers.forEach(t => { clearTimeout(t); clearInterval(t); }); timers = []; }
  function stopAllNodes() {
    clearTimers();
    liveNodes.forEach(n => { try { if (n.stop) n.stop(); } catch (e) {} try { n.disconnect(); } catch (e) {} });
    liveNodes = []; padNodes = [];
  }
  function startNoise() {
    const len = 2 * ctx.sampleRate;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.4; }
    const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    const filt = ctx.createBiquadFilter(); filt.type = 'lowpass'; filt.frequency.value = 520;
    const g = ctx.createGain(); g.gain.value = 0.42;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07;
    const lfoG = ctx.createGain(); lfoG.gain.value = 0.16;
    lfo.connect(lfoG); lfoG.connect(g.gain);
    src.connect(filt); filt.connect(g); g.connect(master);
    src.start(); lfo.start();
    liveNodes.push(src, lfo, g, filt);
  }
  function playChord(freqs, vol) {
    padNodes.forEach(p => {
      try {
        p.g.gain.cancelScheduledValues(ctx.currentTime);
        p.g.gain.linearRampToValueAtTime(0, ctx.currentTime + 2.4);
        const osc = p.o, osc2 = p.o2;
        setTimeout(() => { try { osc.stop(); } catch (e) {} try { osc2.stop(); } catch (e) {} }, 2700);
      } catch (e) {}
    });
    padNodes = [];
    freqs.forEach(f => {
      const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f;
      const o2 = ctx.createOscillator(); o2.type = 'triangle'; o2.frequency.value = f * 2;
      const g2 = ctx.createGain(); g2.gain.value = 0.22;
      const g = ctx.createGain(); g.gain.value = 0;
      g.gain.linearRampToValueAtTime(vol, ctx.currentTime + 2.4);
      const flt = ctx.createBiquadFilter(); flt.type = 'lowpass'; flt.frequency.value = 900;
      o.connect(g); o2.connect(g2); g2.connect(g); g.connect(flt); flt.connect(master);
      o.start(); o2.start();
      padNodes.push({ o: o, o2: o2, g: g });
      liveNodes.push(o, o2);
    });
  }
  function startPad(vol) {
    chordIdx = 0;
    playChord(CHORDS[0], vol);
    timers.push(setInterval(() => { chordIdx = (chordIdx + 1) % CHORDS.length; playChord(CHORDS[chordIdx], vol); }, 8000));
  }
  function scheduleChime() {
    timers.push(setTimeout(() => {
      if (mode !== 'ambient' || !ctx) return;
      const notes = [523.25, 587.33, 659.25, 783.99];
      const o = ctx.createOscillator(); o.type = 'sine';
      o.frequency.value = notes[Math.floor(Math.random() * notes.length)];
      const g = ctx.createGain(); const t = ctx.currentTime;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.055, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.8);
      o.connect(g); g.connect(master);
      o.start(); o.stop(t + 3);
      liveNodes.push(o);
      scheduleChime();
    }, 9000 + Math.random() * 9000));
  }
  function startMelody() {
    const seq = [329.63, 392.00, 440.00, 392.00, 329.63, 293.66, 261.63, 293.66];
    let i = 0;
    (function pluck() {
      if (mode !== 'music' || !ctx) return;
      const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = seq[i % seq.length]; i++;
      const g = ctx.createGain(); const t = ctx.currentTime;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.06, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
      o.connect(g); g.connect(master);
      o.start(); o.stop(t + 1.6);
      liveNodes.push(o);
      timers.push(setTimeout(pluck, 950));
    })();
  }
  function updateUI() {
    const playing = mode !== 'off';
    btn.classList.toggle('playing', playing);
    btn.classList.toggle('off', !playing);
    btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    btn.setAttribute('aria-label', playing ? 'Tắt âm thanh thư giãn' : 'Bật âm thanh thư giãn');
    const labels = {
      ambient: ['● Đang phát ambient — chạm để tắt', '▶ Nghe thử ambient'],
      music: ['● Đang phát nhạc nền — chạm để tắt', '▶ Nghe thử nhạc nền'],
      off: ['● Đang chọn: yên tĩnh', '○ Chọn yên tĩnh (tắt tiếng)']
    };
    cards.forEach(c => {
      const m = c.dataset.soundMode;
      const active = m === mode;
      c.classList.toggle('selected', active);
      c.setAttribute('aria-pressed', active ? 'true' : 'false');
      const st = c.querySelector('[data-sc-state]');
      if (st && labels[m]) st.textContent = active ? labels[m][0] : labels[m][1];
    });
  }
  function startMode(next) {
    if (!ensureCtx()) return;
    stopAllNodes();
    mode = next;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.linearRampToValueAtTime(volume, ctx.currentTime + 1.2);
    if (next === 'ambient') { startNoise(); startPad(0.045); scheduleChime(); }
    if (next === 'music') { startPad(0.06); startMelody(); }
    updateUI();
  }
  function stopSound() {
    mode = 'off';
    if (ctx && master) {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
      const nodesToStop = liveNodes.slice();
      setTimeout(() => { nodesToStop.forEach(n => { try { if (n.stop) n.stop(); } catch (e) {} }); }, 800);
    }
    clearTimers(); padNodes = [];
    updateUI();
  }
  btn.addEventListener('click', () => { if (mode === 'off') startMode('ambient'); else stopSound(); });
  cards.forEach(c => c.addEventListener('click', () => {
    const m = c.dataset.soundMode;
    if (m === 'off' || m === mode) stopSound(); else startMode(m);
  }));
  if (volRange) volRange.addEventListener('input', () => {
    volume = (+volRange.value) / 100;
    if (volVal) volVal.textContent = volRange.value + '%';
    if (ctx && master && mode !== 'off') {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.15);
    }
  });
  window.__annhienStopAmbient = stopSound;
  window.__annhienAmbientPlaying = function () { return mode !== 'off'; };
  updateUI();
})();


/* ---------------- Combo cards (tu sinh tu data.js) ---------------- */
(function () {
  const grid = document.getElementById('comboGrid');
  if (!grid || typeof COMBOS === 'undefined') return;
  Object.keys(COMBOS).forEach(key => {
    const c = COMBOS[key];
    const art = document.createElement('article');
    art.className = 'combo-card';
    art.innerHTML = '<img src="' + c.photo + '" alt="' + c.alt + '">' +
      '<div class="combo-card-body"><h3>' + c.cardTitle + '</h3><p>' + c.cardText + '</p>' +
      (c.price ? '<p class="combo-price">' + c.price +
        (c.oldPrice ? ' <s>' + c.oldPrice + '</s>' : '') +
        (c.saleOff ? ' <span class="sale-badge">' + c.saleOff + '</span>' : '') + '</p>' : '') +
      '<button class="btn btn-navy" data-open-modal="' + key + '">Xem chi tiết combo <span class="arr" aria-hidden="true">→</span></button></div>';
    grid.appendChild(art);
  });
})();

/* ---------------- Modal helpers ---------------- */
const productModal = document.getElementById('productModal');
const comboModal = document.getElementById('comboModal');
let lastFocus = null;

function openOverlay(overlay) {
  lastFocus = document.activeElement;
  overlay.hidden = false;
  document.body.classList.add('no-scroll');
  const closeBtn = overlay.querySelector('.modal-close');
  if (closeBtn) closeBtn.focus();
}
function closeOverlay(overlay) {
  overlay.hidden = true;
  document.body.classList.remove('no-scroll');
  if (lastFocus) lastFocus.focus();
}
[productModal, comboModal].forEach(overlay => {
  overlay.addEventListener('click', e => { if (e.target === overlay) closeOverlay(overlay); });
  overlay.querySelector('[data-close]').addEventListener('click', () => closeOverlay(overlay));
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (!productModal.hidden) closeOverlay(productModal);
    if (!comboModal.hidden) closeOverlay(comboModal);
  }
});

/* ---------------- Product popup ---------------- */
const pmPhoto = document.getElementById('pmPhoto');
const pmTitle = document.getElementById('pmTitle');
const pmSub = document.getElementById('pmSub');
const pmPrice = document.getElementById('pmPrice');
const pmPills = document.getElementById('pmPills');
const pmPillsLabel = document.getElementById('pmPillsLabel');
const pmSpecs = document.getElementById('pmSpecs');
const pmSpecsLabel = document.getElementById('pmSpecsLabel');
const pmThumbs = document.getElementById('pmThumbs');
const pmThumbsLabel = document.getElementById('pmThumbsLabel');
const pmThumbsStrip = document.getElementById('pmThumbsStrip');
const pmThumbsPrev = document.getElementById('pmThumbsPrev');
const pmThumbsNext = document.getElementById('pmThumbsNext');

/* Overflow strip for the scent/cup selector: arrows scroll two thumbs at a
   time; shift+scroll, scrollbar drag and swipe work natively. Arrows hide
   when everything fits (e.g. essential oil) and fade out at each end. */
function updateThumbsNav() {
  if (!pmThumbsStrip) return;
  const max = pmThumbs.scrollWidth - pmThumbs.clientWidth;
  pmThumbsStrip.classList.toggle('no-overflow', max <= 4);
  pmThumbsPrev.disabled = pmThumbs.scrollLeft <= 4;
  pmThumbsNext.disabled = pmThumbs.scrollLeft >= max - 4;
}
function scrollThumbs(dir) {
  const thumb = pmThumbs.querySelector('.pm-thumb');
  const step = thumb ? (thumb.offsetWidth + 14) * 2 : 260;
  pmThumbs.scrollBy({ left: dir * step, behavior: 'smooth' });
}
if (pmThumbsStrip) {
  pmThumbsPrev.addEventListener('click', () => scrollThumbs(-1));
  pmThumbsNext.addEventListener('click', () => scrollThumbs(1));
  pmThumbs.addEventListener('scroll', updateThumbsNav, { passive: true });
  window.addEventListener('resize', updateThumbsNav);
}

function openProduct(key) {
  const p = PRODUCTS[key];
  if (!p) return;
  const PLACEHOLDER = 'assets/images/anh-dang-cap-nhat.jpg';
  let curThumb = 0, curPill = 0;
  function applyPhoto() {
    const t = p.thumbs[curThumb];
    let src;
    if (t && t.photos) src = t.photos[curPill] || PLACEHOLDER;
    else if (p.pillPhotos) src = p.pillPhotos[curPill] || PLACEHOLDER;
    else src = (t && t.photo) || p.photo;
    pmPhoto.src = src;
  }
  /* Ảnh preview nhỏ theo đúng dung tích đang chọn (thumb-photo-per-pill):
     mỗi mùi có ảnh riêng cho từng dung tích trong t.photos. */
  function thumbSrc(t) {
    if (t.photos) return t.photos[curPill] || PLACEHOLDER;
    return t.photo;
  }
  function refreshThumbs() {
    pmThumbs.querySelectorAll('.pm-thumb').forEach((img, i) => {
      if (p.thumbs[i]) img.src = thumbSrc(p.thumbs[i]);
    });
  }
  function applyPrice() {
    const price = p.prices ? p.prices[curPill] : p.price;
    const note = p.pillNotes ? p.pillNotes[curPill] : '';
    pmPrice.innerHTML = '';
    if (!price) { pmPrice.style.display = 'none'; return; }
    pmPrice.style.display = '';
    pmPrice.appendChild(document.createTextNode(price));
    if (note) {
      const n = document.createElement('span');
      n.className = 'pm-price-note';
      n.textContent = note;
      pmPrice.appendChild(n);
    }
  }
  pmPhoto.alt = p.title;
  pmPhoto.classList.toggle('pm-photo--caotram', key === 'caotram');
  function applySpecs() {
    const specs = p.pillSpecs ? p.pillSpecs[curPill] : p.specs;
    pmSpecs.innerHTML = '';
    if (!specs || !specs.length) { pmSpecs.hidden = true; pmSpecsLabel.hidden = true; return; }
    pmSpecs.hidden = false; pmSpecsLabel.hidden = false;
    specs.forEach(label => {
      const chip = document.createElement('span');
      chip.className = 'pm-spec';
      chip.textContent = label;
      pmSpecs.appendChild(chip);
    });
  }
  pmTitle.textContent = p.title;
  pmSub.textContent = p.sub;
  applyPhoto();
  applyPrice();
  applySpecs();

  pmPills.innerHTML = '';
  pmPillsLabel.textContent = p.pillsLabel || 'Dung tích';
  pmPillsLabel.style.display = (p.pills && p.pills.length) ? '' : 'none';
  pmPills.style.display = (p.pills && p.pills.length) ? '' : 'none';
  (p.pills || []).forEach((label, i) => {
    const b = document.createElement('button');
    b.className = 'pm-pill' + (i === 0 ? ' active' : '');
    b.textContent = label;
    b.addEventListener('click', () => {
      pmPills.querySelectorAll('.pm-pill').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      curPill = i;
      applyPhoto();
      applyPrice();
      applySpecs();
      refreshThumbs();
    });
    pmPills.appendChild(b);
  });

  pmThumbs.innerHTML = '';
  pmThumbsLabel.style.display = p.thumbs.length ? '' : 'none';
  pmThumbsLabel.textContent = p.thumbsLabel || 'Các mùi hương khác';
  p.thumbs.forEach((t, i) => {
    const img = document.createElement('img');
    img.className = 'pm-thumb' + (i === 0 ? ' active' : '');
    img.src = thumbSrc(t);
    img.alt = t.title;
    img.addEventListener('click', () => {
      curThumb = i;
      pmPhoto.alt = t.title;
      pmTitle.textContent = t.title;
      pmSub.textContent = t.sub;
      applyPhoto();
      pmThumbs.querySelectorAll('.pm-thumb').forEach(x => x.classList.remove('active'));
      img.classList.add('active');
    });
    pmThumbs.appendChild(img);
  });
  if (pmThumbsStrip) pmThumbsStrip.style.display = p.thumbs.length ? '' : 'none';

  openOverlay(productModal);
  /* Reset after opening: setting scrollLeft while the popup is hidden
     does not stick, so the strip would reopen mid-scroll. */
  requestAnimationFrame(() => { pmThumbs.scrollLeft = 0; updateThumbsNav(); });
}

/* ---------------- Combo popup ---------------- */
const cmPhoto = document.getElementById('cmPhoto');
const cmAccordions = document.getElementById('cmAccordions');

function openCombo(key) {
  const c = COMBOS[key];
  if (!c) return;
  /* Popup dựng mới mỗi lần mở nên phải tự dịch rows khi đang bật EN */
  const tr = t => (document.documentElement.lang === 'en' && typeof I18N_EN !== 'undefined' && I18N_EN[t]) ? I18N_EN[t] : t;
  cmPhoto.src = c.photo;
  cmPhoto.alt = tr(c.alt);
  const buyWrap = document.getElementById('cmBuyWrap');
  const priceEl = document.getElementById('cmPrice');
  if (buyWrap && priceEl) {
    if (c.price) {
      priceEl.innerHTML = c.price +
        (c.oldPrice ? ' <s>' + c.oldPrice + '</s>' : '') +
        (c.saleOff ? ' <span class="sale-badge">' + c.saleOff + '</span>' : '');
      buyWrap.hidden = false;
    } else {
      buyWrap.hidden = true;
    }
  }
  cmAccordions.innerHTML = '';
  c.rows.forEach((row, idx) => {
    const wrap = document.createElement('div');
    wrap.className = 'accordion' + (idx === 0 ? ' open' : '');
    const head = document.createElement('button');
    head.className = 'accordion-head';
    head.innerHTML = '<span></span><span class="chev" aria-hidden="true"></span>';
    head.querySelector('span').textContent = tr(row.head);
    const body = document.createElement('div');
    body.className = 'accordion-body';
    body.innerHTML = '<p></p>';
    body.querySelector('p').textContent = tr(row.body);
    if (idx === 0) requestAnimationFrame(() => { body.style.maxHeight = body.scrollHeight + 'px'; });
    head.addEventListener('click', () => {
      const isOpen = wrap.classList.toggle('open');
      body.style.maxHeight = isOpen ? body.scrollHeight + 'px' : '0px';
    });
    wrap.appendChild(head);
    wrap.appendChild(body);
    cmAccordions.appendChild(wrap);
  });
  openOverlay(comboModal);
}

/* ---------------- Triggers ---------------- */
document.querySelectorAll('[data-open-modal]').forEach(el => {
  el.addEventListener('click', () => {
    const key = el.dataset.openModal;
    if (typeof COMBOS !== 'undefined' && COMBOS[key]) openCombo(key);
    else openProduct(key);
  });
  if (el.getAttribute('role') === 'button') {
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
    });
  }
});
document.querySelectorAll('[data-scroll-to]').forEach(el => {
  el.addEventListener('click', () => {
    const target = document.querySelector(el.dataset.scrollTo);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
  el.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
  });
});

/* ---------------- FAQ ---------------- */
const FAQ_ANSWERS = [
  { title: 'Làm sao để chọn mùi hương phù hợp', body: 'Hãy bắt đầu từ không gian và cảm xúc bạn muốn tạo ra: Sen và Nhài nhẹ nhàng cho phòng ngủ, Sứ và Tràm giúp thư giãn sau ngày dài, Quế và Đinh Hương ấm cúng cho phòng khách, còn Bưởi và Chanh Sả tươi mát cho góc làm việc. Nếu phân vân, bạn có thể bắt đầu với các mùi được yêu thích nhất là Sứ, Sen và Tràm — hoặc chọn combo để trải nghiệm nhiều mùi hương cùng lúc.' },
  { title: 'Nến thơm có thời gian đốt bao lâu?', body: 'Thời gian đốt tùy thuộc vào dung tích cốc nến và cách sử dụng. Với cốc thủy tinh 170g và 240g, bạn nên đốt mỗi lần khoảng 1–2 giờ (2-3 giờ cho cốc gốm 275g) để mặt sáp tan đều, tránh tạo “hố” giữa nến. Bảo quản đúng cách và cắt bấc trước mỗi lần đốt sẽ giúp nến cháy lâu và thơm đều hơn.' },
  { title: 'Sử dụng và bảo quản nến thơm như thế nào?', body: 'Trước mỗi lần đốt, hãy cắt bấc còn khoảng 0,5cm và đặt nến trên bề mặt phẳng, tránh gió lùa. Đốt đến khi lớp sáp trên mặt tan đều rồi tắt nến bằng cách đậy nắp hoặc dùng dụng cụ dập lửa. Khi không sử dụng, đậy nắp và để nến nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp để giữ trọn mùi hương.' },
  { title: 'Tinh dầu được sử dụng như thế nào?', body: 'Nhỏ 3–5 giọt tinh dầu vào máy xông hoặc đèn khuếch tán có sẵn nước, hương thơm sẽ lan tỏa khắp không gian. Bạn cũng có thể nhỏ vài giọt lên đá khuếch tán, gỗ thơm hoặc vào nước lau nhà. Tránh bôi trực tiếp lên da khi chưa pha loãng và để xa tầm tay trẻ em.' },
  { title: 'Tôi có thể chọn sản phẩm để làm quà tặng không?', body: 'Hoàn toàn có thể. Bạn có thể tự chọn nến thơm, tinh dầu hoặc cao tràm để kết hợp thành hộp quà, hoặc chọn sẵn các combo quà tặng của An Nhiên Cố Đô — gồm cốc nến, hộp diêm thủ công, thiệp cảm ơn và hộp trang trí, phù hợp tặng người thân, thầy cô và bạn bè trong các dịp đặc biệt.' },
  { title: 'Máy xông là sản phẩm đi kèm hay phải mua ngoài?', body: 'Máy xông không đi kèm mặc định trong các combo nến thơm và tinh dầu, bạn có thể mua riêng để sử dụng cùng tinh dầu. Nếu chưa có máy xông, bạn vẫn có thể khuếch tán tinh dầu bằng đá thơm, gỗ khuếch tán hoặc đèn đốt nến.' },
  { title: 'Nếu sản phẩm bị hư hỏng khi nhận hàng, tôi cần làm gì?', body: 'Bạn hãy quay video hoặc chụp ảnh lại tình trạng sản phẩm ngay khi mở hộp và liên hệ An Nhiên Cố Đô qua điện thoại 0374.113.186 hoặc email annhiencodo@gmail.com. Sản phẩm hư hỏng do vận chuyển sẽ được hỗ trợ đổi mới.' },
  { title: 'Làm sao để hút sáp nến dư?', body: 'Câu hỏi này dành cho đèn sưởi nến — sản phẩm sắp ra mắt của An Nhiên Cố Đô. Đèn sưởi làm sáp tan chảy từ trên xuống mà không cần đốt lửa; sau nhiều lần dùng, lớp sáp lỏng trên bề mặt sẽ nhạt hương dần. Khi sáp còn đang lỏng và ấm, bạn dùng ống xi-lanh loại 50–60ml hút phần sáp dư ra, rồi bơm vào thùng rác hoặc vào cốc chịu nhiệt để sáp nguội, đông lại rồi mới bỏ rác. Tuyệt đối không đổ sáp vào bồn rửa hay bồn cầu, vì sáp đông lại sẽ gây tắc đường ống. Hút bớt lớp sáp mặt cũng giúp hương thơm của lớp sáp mới bên dưới tỏa ra rõ hơn.' }
];
const faqTitle = document.getElementById('faqAnswerTitle');
const faqBody = document.getElementById('faqAnswerBody');
let curFaq = 0;
function showFaq(i) {
  curFaq = i;
  const A = (document.documentElement.lang === 'en' && typeof FAQ_ANSWERS_EN !== 'undefined') ? FAQ_ANSWERS_EN : FAQ_ANSWERS;
  const a = A[i];
  if (!a) return;
  faqBody.classList.add('fading');
  setTimeout(() => {
    faqTitle.textContent = a.title;
    faqBody.textContent = a.body;
    faqBody.classList.remove('fading');
  }, 180);
  document.querySelectorAll('.faq-q').forEach((q, k) => q.classList.toggle('active', k === i));
}
document.querySelectorAll('.faq-q').forEach(q => q.addEventListener('click', () => showFaq(+q.dataset.faq)));
faqBody.textContent = FAQ_ANSWERS[0].body;

/* ---------------- Scroll reveal ---------------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ================================================================
   FAQ — ENGLISH ANSWERS (used when the visitor switches to EN)
   ================================================================ */
const FAQ_ANSWERS_EN = [
  { title: 'How do I choose the right scent?', body: 'Start from the space and the feeling you want to create: Lotus and Jasmine are gentle for the bedroom, Porcelain Flower and Cajeput help you unwind after a long day, Cinnamon and Clove feel warm and cosy in the living room, while Pomelo and Lemongrass are fresh for a work corner. If you are unsure, begin with the most loved scents — Porcelain Flower, Lotus and Cajeput — or pick a combo to try several scents at once.' },
  { title: 'How long does a scented candle burn?', body: 'Burn time depends on the size of the candle and how you use it. For the 170 g and 240 g glass candles, burn about 1–2 hours at a time (2–3 hours for the 275 g ceramic candle) so the wax melts evenly and does not tunnel. Storing the candle properly and trimming the wick before each burn also helps it last longer and smell better.' },
  { title: 'How do I use and store a scented candle?', body: 'Before each burn, trim the wick to about 0.5 cm and place the candle on a flat surface away from drafts. Burn until the top layer of wax has melted evenly, then snuff it out with the lid or a candle snuffer. When not in use, keep the lid on and store the candle somewhere cool and dry, away from direct sunlight, to protect the scent.' },
  { title: 'How do I use the essential oils?', body: 'Add 3–5 drops to a diffuser or aroma lamp filled with water and the scent will spread through the room. You can also add a few drops to a diffuser stone, scented wood, or your floor-cleaning water. Avoid applying undiluted oil directly to the skin, and keep it out of children\u2019s reach.' },
  { title: 'Can I choose products to make a gift?', body: 'Absolutely. You can mix scented candles, essential oils and cajeput balm into your own gift box, or choose one of An Nhiên Cố Đô\u2019s ready-made gift combos — with a candle, a handcrafted matchbox, a thank-you card and decorated packaging, perfect for family, teachers and friends on special occasions.' },
  { title: 'Is the diffuser included, or do I buy it separately?', body: 'The diffuser is not included by default with the candle and essential oil combos; you can buy one separately to use with the oils. If you do not have a diffuser yet, you can still spread the scent with an aroma stone, diffuser wood, or a candle warmer lamp.' },
  { title: 'What if my order arrives damaged?', body: 'Please take a photo or video of the product as soon as you open the box and contact An Nhiên Cố Đô by phone at 0374.113.186 or by email at annhiencodo@gmail.com. Items damaged in transit will be replaced.' },
  { title: 'How do I remove excess candle wax?', body: 'This is for the candle warmer lamp — a product An Nhiên Cố Đô is about to launch. The lamp melts the wax from the top down, with no flame; after many uses, the liquid wax on the surface gradually loses its scent. While the wax is still warm and liquid, use a 50–60 ml syringe to draw the excess wax out, then empty it into the trash, or into a heat-proof cup so the wax can cool and harden before going into the trash. Never pour wax into a sink or toilet — hardened wax will clog the pipes. Removing the top layer also lets the fresh wax underneath release its scent more clearly.' }
];

/* ================================================================
   LANGUAGE VI / EN
   - The toggle in the navbar (desktop) and inside the mobile menu
     both call setLang(). The choice is remembered on this device.
   - Static text is translated by matching the exact Vietnamese
     text on the page; anything not in the dictionary below simply
     stays in Vietnamese, so editing Vietnamese copy never breaks
     the page.
   ================================================================ */
const I18N_EN = {
  'Trang chủ': 'Home',
  'Bộ sưu tập': 'Collection',
  'Danh mục': 'Categories',
  'Câu chuyện': 'Our Story',
  'Combo & quà tặng': 'Combos & Gifts',
  'Hỏi đáp': 'FAQ',
  'Ngôn ngữ': 'Language',
  'Hương Xưa Đất Huế': 'Scents of Old Hue',
  'Hương thơm thủ công — Độc bản từ Cố Đô': 'Handcrafted scents — Unique to the Old Capital',
  'An Nhiên Cố Đô xin chào,': 'Hello from An Nhiên Cố Đô,',
  'Cảm ơn bạn đã tin chọn chúng mình giữa vô vàn thương hiệu ngoài kia. Chúc bạn cùng gia đình và người thương có thật nhiều phút giây thư giãn bên các sản phẩm hương thơm tự nhiên từ An Nhiên nhé!': 'Thank you for choosing us among so many brands out there. We wish you, your family and your loved ones many relaxing moments with An Nhiên\u2019s natural scented products!',
  'Khám phá bộ sưu tập': 'Explore the collection',
  'Câu chuyện thương hiệu': 'Our brand story',
  'Bộ sưu tập nổi bật': 'Featured collection',
  'Nến thơm': 'Scented candles',
  'Nến gốm thủ công với các mùi hương Sứ, Sen, Nhài, Quế và Đinh Hương — thắp lên là thấy Cố Đô.': 'Handcrafted ceramic candles in Porcelain Flower, Lotus, Jasmine, Cinnamon and Clove — light one and the Old Capital is with you.',
  'Máy phun sương tinh dầu ô tô': 'Car essential-oil diffuser',
  'Máy phun sương nhỏ gọn đặt vừa khay cốc trên xe — hương tinh dầu lan nhẹ khắp khoang lái, cho mỗi chuyến đi thêm thư thái.': 'A compact diffuser that fits your car cup holder — gentle essential-oil mist through the cabin, for a calmer drive.',
  'Tinh dầu': 'Essential oils',
  'Tinh dầu thiên nhiên cho máy xông và không gian sống — thanh mát, ấm áp theo từng nốt hương.': 'Natural essential oils for diffusers and living spaces — fresh or warm, note by note.',
  'Xem thêm': 'View more',
  'Danh mục sản phẩm': 'Product categories',
  'Sáu dòng sản phẩm thủ công — chọn một mùi hương, mang cả Cố Đô về nhà.': 'Six handcrafted product lines — choose a scent and bring the whole Old Capital home.',
  'Gốm 275 gr, Thủy Tinh 240gr & Thủy Tinh 170gr, năm mùi hương để lựa chọn': 'Ceramic 275 g, Glass 240 g & Glass 170 g, in a range of scents to choose from',
  '8 mùi: Đinh Hương, Tràm, Tùng, Quế, Sả Chanh, Bưởi, Cam, Bạc Hà — chai 50ml | 20ml': '8 scents: clove, cajuput, pine, cinnamon, lemongrass, pomelo, orange, mint — 50 ml | 20 ml bottles',
  'Cao tràm': 'Cajeput balm',
  'Nấu cô đặc từ thảo dược, hũ 30g & 10g tiện mang theo': 'Concentrated from natural herbs — handy 30 g & 10 g jars to carry with you',
  'Máy phun sương ô tô': 'Car diffuser',
  'Đen, Vân gỗ sáng & Nâu đậm vân gỗ — dung tích 100ml, sạc USB Type-C': 'Black, Light wood grain & Dark brown wood grain — 100 ml tank, USB-C charging',
  'từ 258.000đ': 'from 258,000 VND',
  'từ 176.000đ': 'from 176,000 VND',
  'từ 45.000đ': 'from 45,000 VND',
  '286.000đ': '286,000 VND',
  'Mua trên Shopee': 'Buy on Shopee',
  'Máy xông tinh dầu': 'Essential-oil diffuser',
  'Trụ trắng 300ml & Tulip 550ml — đèn 7 màu, điều khiển từ xa': 'White cylinder 300 ml & Tulip 550 ml — 7-colour light, remote control',
  'từ 186.000đ': 'from 186,000 VND',
  'Bộ dụng cụ cắt bấc': 'Candle wick care set',
  'Móc tim nến & kéo cắt bấc — ngọn lửa ổn định, ít khói đen': 'Wick dipper & trimmer — a steady flame with less black smoke',
  '210.000đ': '210,000 VND',
  'Xem chi tiết': 'View details',
  'Khám phá cách An Nhiên Cố Đô ra đời': 'Discover how An Nhiên Cố Đô began',
  'Câu chuyện An Nhiên': 'The An Nhiên story',
  'Một chút Cố Đô, một khoảng an nhiên': 'A touch of the Old Capital, a moment of calm',
  'Khởi nguồn': 'Our beginnings',
  'Rời Huế lập nghiệp, nỗi nhớ quê nhà ùa về qua từng mùi hương: tràm cổ kính, sứ thanh tao, quế - đinh hương trầm ấm. Chắt lọc niềm thương ấy, An Nhiên Cố Đô đã ra đời.': 'Leaving Hue to build a life elsewhere, homesickness returned with every scent: ancient cajeput, graceful porcelain flower, deep and warm cinnamon and clove. Distilled from that longing, An Nhiên Cố Đô was born.',
  'Dấu ấn Cố Đô': 'The mark of the Old Capital',
  'Từng hũ nến thơm, lọ tinh dầu hay cao tràm của An Nhiên Cố Đô đều gom góp chút bình yên xứ Huế, mang dáng hình Cổng Ngọ Môn cùng 8 mùi hương bản địa: Sen, Nhài, Sứ, Bưởi, Chanh Sả, Quế, Tràm, Đinh Hương. Mộc mạc, rất Huế mà cũng rất Việt Nam — tất cả được gói ghém thành món quà gửi những người con xa xứ và bạn bè quốc tế.': 'Every candle, oil bottle and balm jar from An Nhiên Cố Đô gathers a little of Hue\u2019s peace, carrying the shape of the Ngọ Môn Gate and 8 native scents: Lotus, Jasmine, Porcelain Flower, Pomelo, Lemongrass, Cinnamon, Cajeput and Clove. Rustic, unmistakably Hue and unmistakably Vietnamese — wrapped as a gift for those far from home and for friends around the world.',
  'Điều gửi gắm': 'Our message to you',
  'Mong rằng chút hương dịu lành từ An Nhiên Cố Đô sẽ sưởi ấm không gian sống, mang lại sự an yên cho tâm hồn bạn và trở thành món quà ý nghĩa gửi trao người thương.': 'We hope An Nhiên Cố Đô\u2019s gentle scents will warm your living space, bring calm to your soul, and become a meaningful gift for the people you love.',
  'Khám phá các combo': 'Explore the combos',
  'Quà tặng': 'Gifts',
  'Combo và quà tặng': 'Combos & gifts',
  'Quà tặng tinh tế, gửi trọn tâm tình': 'Thoughtful gifts, sent with heartfelt care',
  'Trao hương thơm, gửi lời quan tâm': 'Give a scent, send your love',
  'Những bộ quà kết hợp nến thơm và tinh dầu từ An Nhiên Cố Đô thay bạn gửi lời yêu thương đến người thân, lời tri ân đến thầy cô và những người bạn trân quý.': 'Gift sets combining An Nhiên Cố Đô candles and essential oils send your love to family, your gratitude to teachers, and your appreciation to dear friends.',
  'Các combo được giới thiệu quanh năm, cùng ưu đãi vào những dịp đặc biệt như 20/10, 20/11 và 2/9. Khám phá bộ quà phù hợp để mỗi món quà đều mang dấu ấn của sự quan tâm.': 'Our combos are available all year round, with special offers on occasions such as 20/10, 20/11 and 2/9. Find the right gift set, so every present carries your personal touch of care.',
  'Dù là quà tặng người thân, lời cảm ơn thầy cô hay món quà cho một dịp đặc biệt, bạn luôn có thể tìm thấy lựa chọn phù hợp trong các combo được giới thiệu quanh năm.': 'Whether it is a gift for family, a thank-you for a teacher, or something for a special occasion, you will always find a fitting choice among our year-round combos.',
  'Hiện có': 'Available now',
  'Các combo hiện có': 'Current combos',
  'Combo 1 — Hộp quà sang trọng': 'Combo 1 — Luxury gift box',
  'Cốc nến thơm kèm hộp diêm thủ công, thiệp cảm ơn viết tay và hộp quà trang trí chỉn chu — sẵn sàng để trao tặng.': 'A scented candle with a handcrafted matchbox, a hand-written thank-you card and a beautifully decorated gift box — ready to give.',
  'Xem chi tiết combo': 'View combo details',
  /* Combo 1 — nội dung popup */
  'Cốc nến & hộp diêm thủ công': 'Scented candle & handcrafted matchbox',
  'Một cốc nến thơm cao cấp của An Nhiên Cố Đô (mùi hương tùy chọn) kèm hộp diêm thủ công, tiện dụng mỗi khi thắp nến.': 'A premium An Nhiên Cố Đô scented candle (your choice of fragrance) with a handcrafted matchbox, handy every time you light the candle.',
  'Thiệp cảm ơn & hướng dẫn sử dụng': 'Thank-you card & care guide',
  'Thiệp cảm ơn viết tay cùng tờ hướng dẫn sử dụng và bảo quản sản phẩm, giúp món quà thêm trọn vẹn và tinh tế.': 'A hand-written thank-you card with a guide to using and caring for the products, making the gift complete and refined.',
  'Hộp & đồ trang trí': 'Gift box & decoration',
  'Hộp quà sang trọng, trang trí chỉn chu với hoa khô và phụ kiện mang dấu ấn Cố Đô — sẵn sàng để trao tặng ngay.': 'An elegant gift box, carefully decorated with dried flowers and touches of the ancient capital — ready to give.',
  /* Combo 2 — thẻ + nội dung popup */
  'Combo 2 — Nến gốm Bát Tràng': 'Combo 2 — Bat Trang ceramic candles',
  'Set nến gốm Bát Tràng bao gồm 2 nến đi kèm, cùng các quà tặng nhỏ — sẵn sàng để trao tặng.': 'A Bat Trang ceramic candle set with two candles and small accompanying gifts — ready to give.',
  'Nên tặng vào dịp nào?': 'When should you give it?',
  'Set nến gốm Bát Tràng được kể trên phù hợp với tất cả mọi người, không kể giới tính, tuổi tác thế nên combo này hoàn hảo trong mọi dịp lễ, sự kiện. Người tặng thể hiện sự yêu quý của mình và chú trọng đến sức khỏe của người nhận!': 'The Bat Trang ceramic candle set above suits everyone, regardless of gender or age, making this combo perfect for every holiday and occasion. It shows how much you care for the recipient and their well-being!',
  'Combo được đóng gói bằng túi xách tay. Bên trong bao gồm 2 mùi nến 275g khách tự kết hợp (mặc định là Sả Chanh và Sứ), 1 máy xông tinh dầu trong nhà, và 1 cốc nến 24g mùi Sả Chanh cùng lọ tinh dầu khuếch tán. Ngoài ra còn thiệp cảm ơn và bản hướng dẫn sử dụng.': 'The combo comes in a carry bag. Inside are two 275 g candle scents of your own pairing (Lemongrass and Plumeria by default), one home essential-oil diffuser, a 24 g Lemongrass candle cup and a reed diffuser bottle. A thank-you card and care guide are included.',
  'Mua ở đâu?': 'Where to buy?',
  'Bạn có thể qua địa chỉ Số 6, Ngách 2/20, Phường Hoàng Liệt, Thành phố Hà Nội, Việt Nam để lựa chọn trực tiếp. Hoặc đặt hàng qua Shopee và Zalo nơi chúng tôi tiếp nhận giải đáp ngay lập tức!': 'Visit us at No. 6, Alley 2/20, Hoang Liet Ward, Hanoi, Vietnam to choose in person. Or order via Shopee and Zalo, where we reply right away!',
  'Cảm nhận': 'Testimonials',
  'Khách hàng nói gì về An Nhiên': 'What our customers say',
  'Những chia sẻ thật từ khách hàng trong buổi phỏng vấn thực địa của An Nhiên Cố Đô.': 'Real stories from customers at An Nhiên Cố Đô\u2019s on-site interviews.',
  '(Đang dùng video mẫu để căn giao diện — sẽ thay bằng video phỏng vấn thật sau.)': '(Sample videos are being used to set up the layout — the real interview videos will replace them.)',
  'Các video phỏng vấn khác': 'More interview videos',
  'Âm lượng': 'Volume',
  'Bạn muốn tìm hiểu điều gì?': 'What would you like to know?',
  'Làm sao để chọn mùi hương phù hợp?': 'How do I choose the right scent?',
  'Nến thơm có thời gian đốt bao lâu?': 'How long does a scented candle burn?',
  'Sử dụng và bảo quản nến thơm như thế nào?': 'How do I use and store a scented candle?',
  'Tinh dầu được sử dụng như thế nào?': 'How do I use the essential oils?',
  'Tôi có thể chọn sản phẩm để làm quà tặng không?': 'Can I choose products to make a gift?',
  'Máy xông là sản phẩm đi kèm hay phải mua ngoài?': 'Is the diffuser included, or do I buy it separately?',
  'Nếu sản phẩm bị hư hỏng khi nhận hàng, tôi cần làm gì?': 'What if my order arrives damaged?',
  'Làm sao để hút sáp nến dư?': 'How do I remove excess candle wax?',
  'Giải đáp': 'Answers',
  'Làm sao để chọn mùi hương phù hợp': 'How to choose the right scent',
  'Vẫn còn thắc mắc? Gọi': 'Still have questions? Call',
  'hoặc gửi email tới': 'or email us at',
  '— An Nhiên luôn sẵn lòng tư vấn.': '— An Nhiên is always happy to help.',
  'Liên hệ với An Nhiên': 'Contact An Nhiên',
  'Để chúng tôi tư vấn mùi hương': 'Let us find the scent',
  'dành riêng cho bạn': 'made just for you',
  'Kể cho An Nhiên nghe về không gian và người bạn muốn tặng — chúng tôi sẽ gợi ý mùi hương và combo phù hợp nhất.': 'Tell An Nhiên about your space and the person you are gifting — we will suggest the scent and combo that fit best.',
  'Gọi 0374.113.186': 'Call 0374.113.186',
  'Gửi email tư vấn': 'Email us for advice',
  'Giới thiệu': 'About us',
  'An Nhiên Cố Đô là nơi lưu giữ và tôn vinh những giá trị văn hóa truyền thống. Qua từng sản phẩm, chúng tôi mong muốn trao gửi đến bạn một không gian tĩnh lặng, mang lại sự thư thái giữa nhịp sống hiện đại.': 'An Nhiên Cố Đô preserves and honours traditional cultural values. Through every product, we hope to bring you a quiet space of calm amid the pace of modern life.',
  'Thông tin liên hệ': 'Contact information',
  'Địa chỉ: Số 6, Ngách 2/20, Phường Hoàng Liệt, Thành phố Hà Nội, Việt Nam': 'Address: No. 6, Alley 2/20, Hoang Liet Ward, Hanoi, Vietnam',
  'Điện thoại:': 'Phone:',
  'Mã số thuế: 031192004628': 'Tax code: 031192004628',
  'Về An Nhiên': 'About An Nhiên',
  'Tầm nhìn và sứ mệnh': 'Vision & mission',
  'Câu chuyện khởi nguồn': 'How we began',
  'Phiếu chứng nhận thử nghiệm': 'Test certificates',
  'Liên kết nhanh': 'Quick links',
  'Sản phẩm của chúng tôi': 'Our products',
  'Bản quyền thuộc về': 'Copyright belongs to',
  '. Mọi quyền được bảo lưu.': '. All rights reserved.',
  'Sản phẩm thủ công': 'Handcrafted product',
  'Dung tích': 'Size',
  'Các mùi hương khác': 'Other scents',
  'Chi tiết combo': 'Combo details'
};
const PAGE_TITLES = {
  vi: 'An Nhiên Cố Đô — Hương thơm tự nhiên từ Cố Đô Huế',
  en: 'An Nhiên Cố Đô — Natural scents from the Old Capital of Hue'
};
(function () {
  const SKIP = '.lang-toggle, #testiSubs, #testiList, script, style';
  let savedNodes = null;
  function collectNodes() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (node.parentElement && node.parentElement.closest(SKIP)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const out = [];
    let n;
    while ((n = walker.nextNode())) out.push({ node: n, vi: n.nodeValue });
    return out;
  }
  function applyLang(lang) {
    if (!savedNodes) savedNodes = collectNodes();
    document.documentElement.lang = lang;
    document.title = PAGE_TITLES[lang] || PAGE_TITLES.vi;
    savedNodes.forEach(({ node, vi }) => {
      if (lang === 'vi') { if (node.nodeValue !== vi) node.nodeValue = vi; return; }
      const core = vi.trim();
      const en = I18N_EN[core];
      if (en) node.nodeValue = vi.replace(core, en);
    });
    document.querySelectorAll('.lang-opt').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
    try { localStorage.setItem('annhien-lang', lang); } catch (e) {}
    if (typeof showFaq === 'function' && typeof curFaq !== 'undefined') showFaq(curFaq);
    if (typeof window.__testiRenderLang === 'function') window.__testiRenderLang();
  }
  window.__setLang = applyLang;
  document.querySelectorAll('.lang-opt').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));
  let initial = 'vi';
  try { initial = localStorage.getItem('annhien-lang') || 'vi'; } catch (e) {}
  if (initial === 'en') applyLang('en');
  else document.querySelectorAll('.lang-opt').forEach(b => b.classList.toggle('active', b.dataset.lang === 'vi'));
})();

/* ---------------- Dock: slide down while the hero is on screen ---------------- */
(function () {
  const dock = document.querySelector('.dock');
  const hero = document.getElementById('hero');
  if (!dock || !hero || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => dock.classList.toggle('dock-shift', e.isIntersecting));
  }, { threshold: 0 });
  io.observe(hero);
})();
