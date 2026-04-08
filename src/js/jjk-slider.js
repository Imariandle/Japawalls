const SLIDES = [
    { src: '/assets/images/JJK/wall1.png',  label: '' },
    { src: '/assets/images/JJK/wall2.png',  label: '' },
    { src: '/assets/images/JJK/wall3.jpg',  label: '' },
    { src: '/assets/images/JJK/wall4.jpeg', label: '' },
    { src: '/assets/images/JJK/wall5.jpeg', label: '' },
  ];
  
  const fallbackBg = ['#2d0a4e','#0a1a3e','#3e0a1a','#0a2e1a','#1a0a3e'];
  
  /* ── STATE ── */
  let current     = 0;
  const total     = SLIDES.length;
  let isAnimating = false;
  let autoTimer   = null;
  
  /* ── BUILD DOM ── */
  const track   = document.getElementById('track');
  const dotsEl  = document.getElementById('dots');
  const dlFlash = document.getElementById('dlFlash');
  
  const slideEls = SLIDES.map((data, i) => {
    const div = document.createElement('div');
    div.className = 'slide';
    div.innerHTML = `
      <img src="${data.src}" alt="${data.label}"
           onerror="this.style.display='none';this.parentNode.style.background='${fallbackBg[i % fallbackBg.length]}'">
      <div class="download-badge">ALT+S TO SAVE</div>
    `;
    track.appendChild(div);
    return div;
  });
  
  SLIDES.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goTo(i));
    dotsEl.appendChild(dot);
  });
  
  const dotEls = dotsEl.querySelectorAll('.dot');
  
  /* ── LAYOUT ── */
  function layout() {
    const W       = track.offsetWidth;
    const H       = track.offsetHeight;
    const activeW = Math.min(560, W * 0.52);
    const activeH = H * 0.90;
    const sideW   = activeW * 0.58;
    const sideH   = activeH * 0.78;
    const sideOff = activeW * 0.60;
    return { W, H, activeW, activeH, sideW, sideH, sideOff };
  }
  
  /* ── POSITION ── */
  function positionSlides() {
    const { W, H, activeW, activeH, sideW, sideH, sideOff } = layout();
    const cx = W / 2;   // true horizontal center
    const cy = H / 2;   // true vertical center
  
    slideEls.forEach((el, i) => {
      const rel = ((i - current) % total + total) % total;
      const pos = rel <= Math.floor(total / 2) ? rel : rel - total;
  
      // Remove class but do NOT wipe style — let transition run
      el.className = 'slide';
  
      if (pos === 0) {
        // ── ACTIVE CENTER ──
        el.classList.add('active');
        el.style.width     = activeW + 'px';
        el.style.height    = activeH + 'px';
        el.style.left      = cx + 'px';
        el.style.top       = cy + 'px';
        el.style.transform = 'translate(-50%, -50%)';
        el.style.opacity   = '1';
        el.style.filter    = 'brightness(1.05)';
  
      } else if (Math.abs(pos) === 1) {
        // ── IMMEDIATE SIDES ──
        el.classList.add('side');
        const dir = pos > 0 ? 1 : -1;
        el.style.width     = sideW + 'px';
        el.style.height    = sideH + 'px';
        el.style.left      = (cx + dir * sideOff) + 'px';
        el.style.top       = cy + 'px';
        el.style.transform = 'translate(-50%, -50%)';
        el.style.opacity   = '1';
        el.style.filter    = 'brightness(0.7) saturate(0.6)';
  
      } else if (Math.abs(pos) === 2) {
        // ── FAR SIDES ──
        el.classList.add('side');
        const dir = pos > 0 ? 1 : -1;
        el.style.width     = sideW * 0.65 + 'px';
        el.style.height    = sideH * 0.65 + 'px';
        el.style.left      = (cx + dir * (sideOff + sideW * 0.62)) + 'px';
        el.style.top       = cy + 'px';
        el.style.transform = 'translate(-50%, -50%)';
        el.style.opacity   = '0.3';
        el.style.filter    = 'brightness(0.4) saturate(0.3)';
  
      } else {
        // ── HIDDEN ──
        el.classList.add('hidden');
        el.style.opacity = '0';
      }
    });
  
    dotEls.forEach((d, i) => d.classList.toggle('active', i === current));
  }
  
  /* ── NAVIGATE ── */
  function goTo(idx) {
    if (isAnimating) return;
    isAnimating = true;
    current = ((idx % total) + total) % total;
    positionSlides();
    setTimeout(() => { isAnimating = false; }, 520);
    resetAuto();
  }
  
  const prev = () => goTo(current - 1);
  const next = () => goTo(current + 1);
  
  /* ── AUTO PLAY ── */
  const startAuto = () => { autoTimer = setInterval(next, 3500); };
  const resetAuto = () => { clearInterval(autoTimer); startAuto(); };
  
  /* ── MOUSE DRAG (no text-select, no image-drag) ── */
  let dragStartX = null;
  let dragDelta  = 0;
  let didDrag    = false;
  
  track.addEventListener('mousedown', e => {
    e.preventDefault();           // ← kills text selection & image ghost
    dragStartX = e.clientX;
    dragDelta  = 0;
    didDrag    = false;
    track.classList.add('dragging');
    clearInterval(autoTimer);
  });
  
  window.addEventListener('mousemove', e => {
    if (dragStartX === null) return;
    dragDelta = e.clientX - dragStartX;
    if (Math.abs(dragDelta) > 6) didDrag = true;
  });
  
  window.addEventListener('mouseup', () => {
    if (dragStartX === null) return;
    if (Math.abs(dragDelta) > 55) {
      dragDelta < 0 ? next() : prev();
    } else {
      resetAuto();
    }
    dragStartX = null;
    dragDelta  = 0;
    didDrag    = false;
    track.classList.remove('dragging');
  });
  
  /* ── TOUCH DRAG ── */
  let touchStartX = null;
  
  track.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].clientX;
    clearInterval(autoTimer);
  }, { passive: true });
  
  track.addEventListener('touchend', e => {
    if (touchStartX === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 50) delta < 0 ? next() : prev();
    else resetAuto();
    touchStartX = null;
  }, { passive: true });
  
  /* ── KEYBOARD — Alt+S only ── */
  document.addEventListener('keydown', e => {
    if (e.altKey && (e.key === 's' || e.key === 'S')) {
      e.preventDefault();
      downloadActive();
    }
  });
  
  /* ── NAV BUTTONS ── */
  document.getElementById('prevBtn').addEventListener('click', prev);
  document.getElementById('nextBtn').addEventListener('click', next);
  
  /* ── DOWNLOAD ── */
  function downloadActive() {
    const data = SLIDES[current];
    showFlash('⬇ DOWNLOADING...');
  
    const canvas  = document.createElement('canvas');
    const tempImg = new Image();
    tempImg.crossOrigin = 'anonymous';
  
    tempImg.onload = () => {
      canvas.width  = tempImg.naturalWidth;
      canvas.height = tempImg.naturalHeight;
      canvas.getContext('2d').drawImage(tempImg, 0, 0);
      canvas.toBlob(blob => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          const a   = document.createElement('a');
          a.href     = url;
          a.download = `japawalls-jjk-${current + 1}.jpg`;
          a.click();
          URL.revokeObjectURL(url);
          showFlash('✓ SAVED!');
        } else {
          fallbackOpen(data.src);
        }
      }, 'image/jpeg', 0.95);
    };
  
    tempImg.onerror = () => fallbackOpen(data.src);
    tempImg.src = data.src;
  }
  
  function fallbackOpen(src) {
    const a   = document.createElement('a');
    a.href    = src;
    a.download = `japawalls-jjk-${current + 1}.jpg`;
    a.target  = '_blank';
    a.click();
    showFlash('✓ OPENED');
  }
  
  let flashTimer = null;
  function showFlash(msg) {
    dlFlash.textContent = msg;
    dlFlash.classList.add('show');
    clearTimeout(flashTimer);
    flashTimer = setTimeout(() => dlFlash.classList.remove('show'), 2000);
  }
  
  /* ── INIT ── */
  positionSlides();
  startAuto();
  window.addEventListener('resize', positionSlides);