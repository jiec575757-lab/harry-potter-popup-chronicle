/* ==========================================================================
   HARRY POTTER — 9-SCENE PAPERCRAFT POP-UP CHRONICLE (v6 · Mobile Landscape Edition)
   Auto Mobile Landscape · Snappy Scene I Cinema Video · Curved Native-Blend Ribbons
   No Cover Page · Zero CYF · Zero Sticker Overlays · Auto-Detects MP4 Videos
   ========================================================================== */

(() => {
  'use strict';

  const ASSET_DIR = './assets/hp-v6-fast';

  const PAGES = [
    {
      index: 0,
      roman: 'I',
      fileStem: 'page-01',
      movie: "PHILOSOPHER'S STONE · SCENE I",
      title: 'Platform 9¾ · The Hogwarts Express',
      sub: "Scarlet steam locomotive 5972 departs King's Cross beneath Victorian iron arches.",
      fxMode: 'steam',
      hotspots: [
        { x: 62, y: 55, size: 165, palette: 'gold', toast: '🚂 Whoo-Whoo! Hogwarts Express 5972 Departs Platform 9¾!' },
        { x: 39, y: 43, size: 115, palette: 'gold', toast: '🧱 Run Straight Through the Brick Barrier at Platform 9¾!' },
        { x: 26, y: 58, size: 115, palette: 'gold', toast: '🦉 Hedwig & Vintage Trunks Ready for Term at Hogwarts!' },
        { x: 51, y: 61, size: 115, palette: 'gold', toast: '⚡ Harry, Hermione & Ron Begin Their Journey to Hogwarts!' },
        { x: 59, y: 31, size: 130, palette: 'gold', toast: '☁️ Cotton-Paper Steam Plumes Rise Beneath the Iron Canopy!' }
      ]
    },
    {
      index: 1,
      roman: 'II',
      fileStem: 'page-02',
      movie: "PHILOSOPHER'S STONE · SCENE II",
      title: 'The Great Hall · Sorting Ceremony',
      sub: 'Beneath floating candles and four house banners, the Sorting Hat calls each destiny.',
      fxMode: 'candles',
      hotspots: [
        { x: 50, y: 54, size: 135, palette: 'gold', toast: '🎩 Sorting Hat: Plenty of Courage... Better Be GRYFFINDOR!' },
        { x: 50, y: 26, size: 165, palette: 'gold', toast: '🕯️ Enchanted Floating Candles Beneath the Bewitched Starry Ceiling!' },
        { x: 29, y: 46, size: 110, palette: 'gold', toast: '🦁 Gryffindor & 🐍 Slytherin House Banners!' },
        { x: 72, y: 48, size: 110, palette: 'gold', toast: '🦅 Ravenclaw & 🦡 Hufflepuff House Banners!' }
      ]
    },
    {
      index: 2,
      roman: 'III',
      fileStem: 'page-03',
      movie: 'CHAMBER OF SECRETS · SCENE I',
      title: 'The Whomping Willow & Ford Anglia',
      sub: 'Under a harvest moon, the flying turquoise car tumbles into the thrashing willow boughs.',
      fxMode: 'leaves',
      hotspots: [
        { x: 66, y: 42, size: 170, palette: 'gold', toast: '🌳 Watch Out! The Whomping Willow Swings Its Heavy Boughs!' },
        { x: 54, y: 49, size: 125, palette: 'gold', toast: '🚗 Arthur Weasley\'s Flying Ford Anglia — Headlights Blazing!' },
        { x: 32, y: 55, size: 125, palette: 'gold', toast: '🎃 Hagrid\'s Stone Hut & Autumn Pumpkin Patch!' },
        { x: 41, y: 28, size: 120, palette: 'patronus', toast: '🌙 Crescent Moon Over Moonlit Hogwarts Spires!' }
      ]
    },
    {
      index: 3,
      roman: 'IV',
      fileStem: 'page-04',
      movie: 'CHAMBER OF SECRETS · SCENE II',
      title: 'The Chamber of Secrets · Basilisk & Fawkes',
      sub: 'Deep beneath Hogwarts, Fawkes brings the Sword of Gryffindor as the Basilisk emerges.',
      fxMode: 'chamber',
      hotspots: [
        { x: 50, y: 31, size: 150, palette: 'emerald', toast: '🐍 Speak to Me, Slytherin, Greatest of the Hogwarts Four...' },
        { x: 53, y: 55, size: 145, palette: 'emerald', toast: '🐍 The King of Serpents — Do Not Look Directly Into Its Eyes!' },
        { x: 62, y: 20, size: 125, palette: 'fire', toast: '🔥 Fawkes the Phoenix Brings Loyalty, Healing Tears & the Sorting Hat!' },
        { x: 42, y: 63, size: 115, palette: 'gold', toast: '⚔️ Only a True Gryffindor Can Pull Godric Gryffindor\'s Sword from the Hat!' }
      ]
    },
    {
      index: 4,
      roman: 'V',
      fileStem: 'page-05',
      movie: 'PRISONER OF AZKABAN',
      title: 'Expecto Patronum · The Black Lake',
      sub: 'A luminous silver stag rises across the midnight lake to drive back the Dementors.',
      fxMode: 'patronus',
      hotspots: [
        { x: 51, y: 42, size: 165, palette: 'patronus', toast: '🦌 EXPECTO PATRONUM! The Silver Stag Banishes the Darkness!' },
        { x: 38, y: 59, size: 120, palette: 'patronus', toast: '⚡ Harry Casts a Full Corporeal Patronus Across the Black Lake!' },
        { x: 35, y: 27, size: 125, palette: 'patronus', toast: '👻 Dementors of Azkaban Retreat Before the Silver Light!' },
        { x: 64, y: 26, size: 125, palette: 'patronus', toast: '✨ Concentric Silver Ripples Light Up the Forbidden Lake!' }
      ]
    },
    {
      index: 5,
      roman: 'VI',
      fileStem: 'page-06',
      movie: 'GOBLET OF FIRE',
      title: 'The First Task · Hungarian Horntail',
      sub: 'A fierce spiked dragon guards the Golden Egg amidst the rocky Triwizard Arena.',
      fxMode: 'fire',
      hotspots: [
        { x: 60, y: 33, size: 170, palette: 'fire', toast: '🐉 ROAR! The Hungarian Horntail Unleashes Dragon Fire!' },
        { x: 43, y: 46, size: 140, palette: 'fire', toast: '🔥 Layered Paper-Cut Dragon Flames Roar Across the Arena!' },
        { x: 50, y: 63, size: 115, palette: 'gold', toast: '🥚 You Captured the Triwizard Golden Egg!' },
        { x: 39, y: 24, size: 125, palette: 'gold', toast: '🧹 Accio Firebolt! Harry Dives Past the Dragon!' }
      ]
    },
    {
      index: 6,
      roman: 'VII',
      fileStem: 'page-07',
      movie: 'ORDER OF THE PHOENIX',
      title: 'The Hall of Prophecies · Row 97',
      sub: "Towering wrought-iron shelves of glowing orbs surround Dumbledore's Army.",
      fxMode: 'prophecy',
      hotspots: [
        { x: 50, y: 37, size: 155, palette: 'patronus', toast: '🔮 Row 97 — Crimson & Emerald Spells Clash Beneath the Arch!' },
        { x: 50, y: 60, size: 135, palette: 'gold', toast: '⚡ Stupefy! Protego! Dumbledore\'s Army Holds the Line!' },
        { x: 26, y: 46, size: 135, palette: 'patronus', toast: '✨ Towering Wrought-Iron Shelves of Glowing Prophecy Orbs!' },
        { x: 74, y: 46, size: 135, palette: 'patronus', toast: '🔮 Department of Mysteries — Neither Can Live While the Other Survives...' }
      ]
    },
    {
      index: 7,
      roman: 'VIII',
      fileStem: 'page-08',
      movie: 'HALF-BLOOD PRINCE',
      title: 'Winter in Hogsmeade Village',
      sub: 'Warm lantern light glows from Honeydukes and The Three Broomsticks beneath fresh snow.',
      fxMode: 'snow',
      hotspots: [
        { x: 31, y: 47, size: 155, palette: 'gold', toast: '🍬 Honeydukes Sweetshop — Chocolate Frogs, Acid Pops & Fizzing Whizzbees!' },
        { x: 70, y: 45, size: 165, palette: 'gold', toast: '🍺 The Three Broomsticks — Warm Frothy Butterbeer by the Hearth!' },
        { x: 59, y: 63, size: 120, palette: 'patronus', toast: '❄️ Harry, Hermione & Ron Strolling Through Snowy Hogsmeade!' },
        { x: 58, y: 17, size: 135, palette: 'gold', toast: '🚂 The Hogwarts Express Steams Across the Highland Viaduct in the Snow!' }
      ]
    },
    {
      index: 8,
      roman: 'IX',
      fileStem: 'page-09',
      movie: 'DEATHLY HALLOWS · FINALE',
      title: 'Battle of Hogwarts · Always',
      sub: 'Golden dawn breaks over Hogwarts Castle and its grand viaduct — Mischief Managed.',
      fxMode: 'finale',
      isFinale: true,
      hotspots: [
        { x: 48, y: 38, size: 175, palette: 'gold', toast: '🏰 Hogwarts Will Always Be There to Welcome You Home.' },
        { x: 65, y: 62, size: 165, palette: 'fire', toast: '⚡ Expelliarmus! Harry & Voldemort\'s Priori Incantatem Final Clash!' },
        { x: 33, y: 22, size: 130, palette: 'gold', toast: '🐉 Escape from Gringotts — The Ukrainian Ironbelly Soars Free!' },
        { x: 51, y: 14, size: 130, palette: 'gold', toast: '◬ The Deathly Hallows & Golden Snitch — After All This Time? Always.' },
        { x: 27, y: 67, size: 135, palette: 'gold', toast: '🌉 The Five-Arch Stone Viaduct Leading Into Dawn.' }
      ]
    }
  ];

  /* ---------- DOM References ---------- */
  const parallaxRig = document.getElementById('parallax-rig');
  const dioramaPlate = document.getElementById('diorama-plate');
  const mediaFrame = document.getElementById('media-frame');
  const sceneImage = document.getElementById('scene-image');
  const sceneVideo = document.getElementById('scene-video');
  const hotspotLayer = document.getElementById('hotspot-layer');
  const pageTurnFx = document.getElementById('page-turn-fx');

  const folioRoman = document.getElementById('folio-roman');
  const folioMovie = document.getElementById('folio-movie');
  const folioTitle = document.getElementById('folio-title');
  const folioSub = document.getElementById('folio-sub');
  const folioFinaleActions = document.getElementById('folio-finale-actions');

  const dropBanner = document.getElementById('drop-banner');
  const dropBannerTitle = document.getElementById('drop-banner-title');
  const dotStepper = document.getElementById('dot-stepper');
  const drawerEl = document.getElementById('chapter-drawer');
  const drawerList = document.getElementById('drawer-list');
  const loadedPill = document.getElementById('loaded-pill');
  const bottomTitle = document.getElementById('bottom-title');
  const bottomCounter = document.getElementById('bottom-counter');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnReplayVideo = document.getElementById('btn-replay-video');
  const btnTour = document.getElementById('btn-tour');
  const tourIcon = document.getElementById('tour-icon');
  const tourLabel = document.getElementById('tour-label');
  const btnChapters = document.getElementById('btn-chapters');
  const btnHotspots = document.getElementById('btn-hotspots');
  const btnSound = document.getElementById('btn-sound');
  const soundIcon = document.getElementById('sound-icon');
  const spellToast = document.getElementById('spell-toast');

  const fxCanvas = document.getElementById('fx-canvas');
  const ctx = fxCanvas.getContext('2d');

  /* ---------- Engine State ---------- */
  const resolvedSrc = {};
  const resolvedVideo = {};
  let currentPage = 0;
  let isTransitioning = false;
  let soundEnabled = true;
  let tourTimer = null;
  let toastTimer = null;
  let userHasInteracted = false;

  function unlockAudioOnce() {
    if (userHasInteracted) return;
    userHasInteracted = true;
    if (soundEnabled && !sceneVideo.hidden && sceneVideo.muted) {
      sceneVideo.muted = false;
    }
  }
  window.addEventListener('pointerdown', unlockAudioOnce, { once: true });
  window.addEventListener('keydown', unlockAudioOnce, { once: true });

  /* ---------- Automatic Mobile Landscape Mode & Coordinate Mapping ---------- */
  function syncViewportOrientation() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isPortraitPhone = vw < vh && vw <= 920;
    const isMobileLandscape = Math.min(vw, vh) <= 560;
    document.body.classList.toggle('is-portrait-landscape', isPortraitPhone);
    document.body.classList.toggle('is-mobile-landscape', isMobileLandscape);
  }

  function isPortraitRotated() {
    return document.body.classList.contains('is-portrait-landscape');
  }

  function getStageSize() {
    if (isPortraitRotated()) {
      return { w: window.innerHeight, h: window.innerWidth };
    }
    return { w: window.innerWidth, h: window.innerHeight };
  }

  function toStagePoint(clientX, clientY) {
    if (isPortraitRotated()) {
      return { x: clientY, y: window.innerWidth - clientX };
    }
    return { x: clientX, y: clientY };
  }

  /* ---------- Exact Aspect-Locked Media Frame ---------- */
  function syncMediaFrameSize() {
    syncViewportOrientation();
    const stage = getStageSize();
    const pw = dioramaPlate.clientWidth || stage.w;
    const ph = dioramaPlate.clientHeight || stage.h;
    const aspect = (!sceneVideo.hidden && sceneVideo.videoWidth && sceneVideo.videoHeight)
      ? (sceneVideo.videoWidth / sceneVideo.videoHeight)
      : (16 / 9);
    const isMobile = document.body.classList.contains('is-mobile-landscape');

    let fw, fh;
    if (isMobile && (pw / ph) > aspect) {
      // Ultra-wide mobile screens (e.g. 19.5:9 / 20:9): preserve 100% vertical height so top arch & bottom HARRY POTTER ribbon are NEVER cropped!
      fh = ph;
      fw = ph * aspect;
    } else {
      fw = pw;
      fh = pw / aspect;
      if (fh < ph) {
        fh = ph;
        fw = ph * aspect;
      }
    }
    mediaFrame.style.width = `${Math.ceil(fw)}px`;
    mediaFrame.style.height = `${Math.ceil(fh)}px`;
  }

  /* ---------- Asset Discovery (Zero-404 on GitHub Pages + Auto-Discovery on Localhost) ---------- */
  async function scanAssetFolder() {
    const foundMap = {};
    const foundVideoMap = {};
    const isLocalServer = location.hostname === '127.0.0.1' || location.hostname === 'localhost';
    const bust = Date.now();

    if (isLocalServer && location.protocol.startsWith('http')) {
      try {
        const res = await fetch(`${ASSET_DIR}/?t=${bust}`, { cache: 'no-store' });
        if (res.ok) {
          const html = await res.text();
          const rxImg = /href=["']([^"']*?(page-0[1-9])\.(jpg|jpeg|png|webp))["']/gi;
          let m;
          while ((m = rxImg.exec(html)) !== null) {
            const filename = m[1].split('/').pop();
            foundMap[m[2].toLowerCase()] = `${ASSET_DIR}/${filename}?t=${bust}`;
          }
          const rxVid = /href=["']([^"']*?(page-0[1-9])\.(mp4|webm))["']/gi;
          while ((m = rxVid.exec(html)) !== null) {
            const filename = m[1].split('/').pop();
            foundVideoMap[m[2].toLowerCase()] = `${ASSET_DIR}/${filename}?t=${bust}`;
          }
        }
      } catch (_) {}
    }

    if (!Object.keys(foundMap).length) {
      PAGES.forEach(pg => {
        foundMap[pg.fileStem] = `${ASSET_DIR}/${pg.fileStem}.webp`;
      });
    }
    if (!foundVideoMap['page-01']) {
      foundVideoMap['page-01'] = `${ASSET_DIR}/page-01.mp4`;
    }

    PAGES.forEach(pg => {
      if (foundMap[pg.fileStem]) {
        resolvedSrc[pg.index] = foundMap[pg.fileStem];
      }
      if (foundVideoMap[pg.fileStem]) {
        resolvedVideo[pg.index] = foundVideoMap[pg.fileStem];
      }
    });

    updateNavigationStatuses();
    updateHUD(currentPage);
    renderScene(currentPage);
  }

  /* ---------- Smart On-Demand Adjacent Preloading (Never Competes With Scene I Startup!) ---------- */
  const preloadedSet = new Set();
  let preloadTimer = null;
  function scheduleAdjacentPreload(idx) {
    clearTimeout(preloadTimer);
    const delayMs = idx === 0 ? 2200 : 350;
    preloadTimer = setTimeout(() => {
      [idx + 1, idx - 1].forEach(n => {
        if (n >= 0 && n < PAGES.length && resolvedSrc[n] && !preloadedSet.has(n)) {
          preloadedSet.add(n);
          const pre = new Image();
          pre.decoding = 'async';
          pre.src = resolvedSrc[n];
        }
      });
    }, delayMs);
  }

  /* ---------- Web Audio Cardstock & Spell Synthesizer ---------- */
  let audioCtx = null;
  function getAudio() {
    if (!soundEnabled) return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function playPageTurnSound() {
    const ac = getAudio();
    if (!ac) return;
    const now = ac.currentTime;
    const len = Math.floor(ac.sampleRate * 0.34);
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      ch[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI) * 0.14;
    }
    const src = ac.createBufferSource();
    src.buffer = buf;
    const bp = ac.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(900, now);
    bp.frequency.exponentialRampToValueAtTime(2100, now + 0.17);
    bp.frequency.exponentialRampToValueAtTime(640, now + 0.33);
    const g = ac.createGain();
    g.gain.value = 0.42;
    src.connect(bp).connect(g).connect(ac.destination);
    src.start(now);
  }

  function playMagicChime() {
    const ac = getAudio();
    if (!ac) return;
    const now = ac.currentTime;
    [659.25, 783.99, 987.77, 1318.51].forEach((f, i) => {
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = 'sine';
      osc.frequency.value = f;
      const t = now + i * 0.045;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.05, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);
      osc.connect(g).connect(ac.destination);
      osc.start(t);
      osc.stop(t + 0.7);
    });
  }

  /* ---------- Toast ---------- */
  function showToast(msg) {
    if (!msg) return;
    spellToast.textContent = msg;
    spellToast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => spellToast.classList.remove('is-visible'), 3400);
  }

  /* ---------- Navigation Stepper & Drawer ---------- */
  function buildNavigation() {
    dotStepper.innerHTML = '';
    drawerList.innerHTML = '';
    PAGES.forEach((pg, idx) => {
      const dot = document.createElement('button');
      dot.className = 'step-dot';
      dot.type = 'button';
      dot.textContent = pg.roman;
      dot.title = `Scene ${idx + 1}: ${pg.title}`;
      dot.addEventListener('click', () => { stopTour(); goToPage(idx); });
      dotStepper.appendChild(dot);

      const item = document.createElement('button');
      item.className = 'drawer-item';
      item.type = 'button';
      item.innerHTML = `
        <div class="drawer-item-main">
          <strong>SCENE ${String(idx + 1).padStart(2, '0')} · ${pg.roman}</strong>
          <span>${pg.title}</span>
        </div>
        <em class="drawer-status is-ready">✓ Ready</em>`;
      item.addEventListener('click', () => {
        stopTour();
        closeDrawer();
        goToPage(idx);
      });
      drawerList.appendChild(item);
    });
  }

  function updateNavigationStatuses() {
    let readyCount = 0;
    PAGES.forEach((pg, idx) => {
      const hasVideo = Boolean(resolvedVideo[idx]);
      const isReady = Boolean(resolvedSrc[idx] || hasVideo);
      if (isReady) readyCount++;
      const dot = dotStepper.children[idx];
      if (dot) dot.classList.toggle('has-scene', isReady);
      const item = drawerList.children[idx];
      if (item) {
        const badge = item.querySelector('.drawer-status');
        if (badge) {
          badge.className = 'drawer-status ' + (hasVideo ? 'is-video' : 'is-ready');
          badge.textContent = hasVideo ? '▶ Video' : '✓ Ready';
        }
      }
    });
    loadedPill.textContent = `${readyCount} / ${PAGES.length}`;
  }

  const POPUP_START_OFFSET = 0.22; // Skip initial static dead-air frames so unfolding begins immediately
  const POPUP_FAST_RATE = 1.75;    // Snappy, crisp cardstock unfolding speed (0.22s -> 5.8s in ~3.2s)
  const POPUP_FINALE_RATE = 1.08;  // Graceful ease-out for floating clouds & golden sparkles finale
  const POPUP_FINALE_MARK = 5.8;

  function applyPopupSpeedCurve() {
    if (sceneVideo.hidden) return;
    const target = sceneVideo.currentTime < POPUP_FINALE_MARK ? POPUP_FAST_RATE : POPUP_FINALE_RATE;
    if (Math.abs(sceneVideo.playbackRate - target) > 0.02) {
      sceneVideo.playbackRate = target;
    }
  }
  sceneVideo.addEventListener('timeupdate', applyPopupSpeedCurve);

  function stopSceneVideo() {
    sceneVideo.pause();
    sceneVideo.classList.remove('is-ready');
    sceneVideo.hidden = true;
    sceneVideo.removeAttribute('src');
    sceneVideo.load();
  }

  function playSceneVideo(videoUrl) {
    sceneVideo.hidden = false;
    sceneVideo.classList.remove('is-ready');
    sceneVideo.muted = !soundEnabled || !userHasInteracted;
    if ('preservesPitch' in sceneVideo) sceneVideo.preservesPitch = true;
    if ('webkitPreservesPitch' in sceneVideo) sceneVideo.webkitPreservesPitch = true;
    sceneVideo.defaultPlaybackRate = POPUP_FAST_RATE;
    sceneVideo.playbackRate = POPUP_FAST_RATE;

    const startPlayback = () => {
      syncMediaFrameSize();
      sceneVideo.playbackRate = POPUP_FAST_RATE;
      sceneVideo.classList.add('is-ready');
      const p = sceneVideo.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          sceneVideo.muted = true;
          sceneVideo.playbackRate = POPUP_FAST_RATE;
          sceneVideo.play().catch(() => {});
        });
      }
    };

    sceneVideo.src = videoUrl;
    sceneVideo.onloadedmetadata = () => {
      syncMediaFrameSize();
      if (sceneVideo.duration > 1.2) {
        sceneVideo.currentTime = POPUP_START_OFFSET;
      }
      sceneVideo.playbackRate = POPUP_FAST_RATE;
    };
    sceneVideo.onloadeddata = startPlayback;
    sceneVideo.oncanplay = () => {
      if (!sceneVideo.classList.contains('is-ready')) startPlayback();
    };
    const p = sceneVideo.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        sceneVideo.muted = true;
        sceneVideo.playbackRate = POPUP_FAST_RATE;
        sceneVideo.play().catch(() => {});
      });
    }
  }

  function updateHUD(idx) {
    const pg = PAGES[idx];
    bottomTitle.textContent = `Scene ${pg.roman} · ${pg.title}`;
    bottomCounter.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(PAGES.length).padStart(2, '0')}`;
    btnPrev.disabled = idx === 0;
    btnNext.disabled = idx === PAGES.length - 1;
    btnReplayVideo.hidden = !resolvedVideo[idx];

    Array.from(dotStepper.children).forEach((el, i) => el.classList.toggle('is-active', i === idx));
    Array.from(drawerList.children).forEach((el, i) => el.classList.toggle('is-active', i === idx));

    folioRoman.textContent = pg.roman;
    folioMovie.textContent = pg.movie;
    folioTitle.textContent = pg.title;
    folioSub.textContent = pg.sub;
    folioFinaleActions.hidden = !pg.isFinale;
  }

  /* ---------- Render Current Scene ---------- */
  function renderScene(idx) {
    const pg = PAGES[idx];
    if (!pg) return;

    const src = resolvedSrc[idx];
    const videoSrc = resolvedVideo[idx];
    hotspotLayer.innerHTML = '';
    stopSceneVideo();
    btnReplayVideo.hidden = !videoSrc;

    if (src) {
      sceneImage.classList.remove('is-loaded');
      sceneImage.onload = () => {
        syncMediaFrameSize();
        sceneImage.classList.add('is-loaded');
      };
      sceneImage.src = src;
      sceneImage.alt = `${pg.title} — Harry Potter Papercraft Pop-Up Scene`;
    }

    if (videoSrc) {
      sceneVideo.poster = src || '';
      playSceneVideo(videoSrc);
    }

    preloadedSet.add(idx);
    scheduleAdjacentPreload(idx);

    (pg.hotspots || []).forEach(hs => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'magic-spot';
      btn.style.left = `${hs.x}%`;
      btn.style.top = `${hs.y}%`;
      btn.style.width = `${hs.size}px`;
      btn.style.height = `${hs.size}px`;
      btn.setAttribute('aria-label', hs.toast);
      btn.addEventListener('click', (e) => {
        playMagicChime();
        const pt = toStagePoint(e.clientX, e.clientY);
        spawnBurst(pt.x, pt.y, hs.palette || 'gold', 30);
        showToast(hs.toast);
      });
      hotspotLayer.appendChild(btn);
    });
  }

  /* ---------- Page Turn Transition ---------- */
  function goToPage(targetIdx) {
    if (targetIdx < 0 || targetIdx >= PAGES.length) return;
    if (targetIdx === currentPage && !isTransitioning) return;
    if (isTransitioning) return;

    const prevIdx = currentPage;
    const nextPg = PAGES[targetIdx];
    const forward = targetIdx > prevIdx;

    isTransitioning = true;
    currentPage = targetIdx;

    if (!resolvedVideo[targetIdx]) playPageTurnSound();
    updateHUD(targetIdx);
    setFxMode(nextPg.fxMode || 'dust');

    pageTurnFx.classList.remove('is-next', 'is-prev');
    void pageTurnFx.offsetWidth;
    pageTurnFx.classList.add(forward ? 'is-next' : 'is-prev');

    setTimeout(() => renderScene(targetIdx), 280);
    setTimeout(() => {
      pageTurnFx.classList.remove('is-next', 'is-prev');
      isTransitioning = false;
    }, 640);
  }

  /* ---------- Drag & Drop Video / Image Instant Preview ---------- */
  let dragDepth = 0;
  window.addEventListener('dragenter', (e) => {
    e.preventDefault();
    dragDepth++;
    const pg = PAGES[currentPage];
    dropBannerTitle.textContent = `Drop Video or Image to Preview on Scene ${pg.roman} (${pg.title})`;
    dropBanner.hidden = false;
  });
  window.addEventListener('dragover', (e) => e.preventDefault());
  window.addEventListener('dragleave', () => {
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) dropBanner.hidden = true;
  });
  window.addEventListener('drop', (e) => {
    e.preventDefault();
    dragDepth = 0;
    dropBanner.hidden = true;
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (!file) return;
    const isVid = file.type.startsWith('video/');
    const isImg = file.type.startsWith('image/');
    if (!isVid && !isImg) return;
    const pg = PAGES[currentPage];
    const url = URL.createObjectURL(file);
    if (isVid) resolvedVideo[currentPage] = url;
    else resolvedSrc[currentPage] = url;
    updateNavigationStatuses();
    renderScene(currentPage);
    showToast(`✨ Previewing on Scene ${pg.roman}! Save as assets/hp-v6/${pg.fileStem}.${isVid ? 'mp4' : 'jpg'}`);
  });

  /* ---------- Touch Swipe Navigation (Landscape-Axis Aware) ---------- */
  let touchStartPt = null;
  window.addEventListener('touchstart', (e) => {
    if (!e.touches || e.touches.length !== 1) return;
    if (e.target && e.target.closest && e.target.closest('button, aside')) return;
    touchStartPt = toStagePoint(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  window.addEventListener('touchend', (e) => {
    if (!touchStartPt || !e.changedTouches || !e.changedTouches.length) return;
    const endPt = toStagePoint(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
    const dx = endPt.x - touchStartPt.x;
    const dy = endPt.y - touchStartPt.y;
    touchStartPt = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      stopTour();
      if (dx < 0) goToPage(currentPage + 1);
      else goToPage(currentPage - 1);
    }
  }, { passive: true });

  /* ---------- 2.5D Parallax & Living Per-Scene Particle VFX ---------- */
  let tMX = 0, tMY = 0, cMX = 0, cMY = 0;
  window.addEventListener('pointermove', (e) => {
    const st = getStageSize();
    const pt = toStagePoint(e.clientX, e.clientY);
    tMX = (pt.x / Math.max(1, st.w) - 0.5) * 2;
    tMY = (pt.y / Math.max(1, st.h) - 0.5) * 2;
  });

  function resizeCanvas() {
    syncViewportOrientation();
    const st = getStageSize();
    fxCanvas.width = st.w;
    fxCanvas.height = st.h;
    syncMediaFrameSize();
  }
  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('orientationchange', () => setTimeout(resizeCanvas, 120));
  resizeCanvas();

  let fxMode = 'steam';
  let particles = [];
  let bursts = [];

  function setFxMode(mode) {
    fxMode = mode;
    particles = [];
    const count = mode === 'snow' ? 70 : mode === 'steam' ? 30 : 42;
    for (let i = 0; i < count; i++) particles.push(makeParticle(mode, true));
  }

  function makeParticle(mode, randomY) {
    const w = fxCanvas.width || 1440;
    const h = fxCanvas.height || 900;
    const p = {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : (mode === 'snow' || mode === 'leaves' ? -15 : h + 15),
      vx: (Math.random() - 0.5) * 0.55,
      vy: -0.35 - Math.random() * 0.75,
      r: 1.8 + Math.random() * 3.2,
      alpha: 0.3 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2
    };
    if (mode === 'steam') {
      p.r = 14 + Math.random() * 24;
      p.alpha = 0.08 + Math.random() * 0.12;
      p.vy = -0.55 - Math.random() * 0.8;
      p.vx = 0.25 + Math.random() * 0.45;
    } else if (mode === 'snow') {
      p.vy = 0.75 + Math.random() * 1.3;
    } else if (mode === 'leaves') {
      p.vy = 0.8 + Math.random() * 1.0;
      p.vx = -0.85 - Math.random() * 0.7;
      p.r = 4 + Math.random() * 4;
    } else if (mode === 'fire') {
      p.vy = -1.2 - Math.random() * 1.6;
    }
    return p;
  }

  function spawnBurst(x, y, palette = 'gold', count = 28) {
    const cols = palette === 'patronus'
      ? ['#ffffff', '#b8f0ff', '#63c5ff']
      : palette === 'fire'
        ? ['#fff4b8', '#ff9b30', '#ff4726']
        : palette === 'emerald'
          ? ['#d6ffea', '#63e8b0', '#2bc47e']
          : ['#fff5c4', '#f2c864', '#ff7b52', '#70e8a8'];
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
      const s = 2.2 + Math.random() * 4.8;
      bursts.push({
        x, y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - 1.1,
        r: 2 + Math.random() * 3,
        life: 1,
        decay: 0.017 + Math.random() * 0.014,
        col: cols[i % cols.length]
      });
    }
  }

  function loop() {
    cMX += (tMX - cMX) * 0.08;
    cMY += (tMY - cMY) * 0.08;
    parallaxRig.style.transform = `translate3d(${(-cMX * 14).toFixed(1)}px, ${(-cMY * 9).toFixed(1)}px, 0) rotateX(${(-cMY * 2.2).toFixed(2)}deg) rotateY(${(cMX * 2.8).toFixed(2)}deg)`;

    const w = fxCanvas.width;
    const h = fxCanvas.height;
    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.phase += 0.03;
      p.x += p.vx + Math.sin(p.phase) * 0.32;
      p.y += p.vy;
      p.rot += 0.03;
      if (p.y < -40 || p.y > h + 40 || p.x < -60 || p.x > w + 60) {
        particles[i] = makeParticle(fxMode, false);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = p.alpha;
      if (fxMode === 'steam') {
        const g = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.r);
        g.addColorStop(0, 'rgba(255, 250, 238, 0.75)');
        g.addColorStop(1, 'rgba(255, 250, 238, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      } else if (fxMode === 'leaves') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = i % 2 === 0 ? '#d97324' : '#a8421b';
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 1.35, p.r * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (fxMode === 'snow') {
        ctx.fillStyle = '#f2f8ff';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      } else if (fxMode === 'fire') {
        ctx.fillStyle = i % 3 === 0 ? '#fff2b0' : '#ff7b24';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      } else if (fxMode === 'patronus' || fxMode === 'prophecy') {
        ctx.fillStyle = i % 2 === 0 ? '#d6f6ff' : '#85d4ff';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      } else if (fxMode === 'chamber') {
        ctx.fillStyle = i % 4 === 0 ? '#ffd875' : '#63e8b0';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = i % 2 === 0 ? '#ffe9a6' : '#f2c464';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vy += 0.08;
      b.life -= b.decay;
      if (b.life <= 0) { bursts.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = b.life;
      ctx.fillStyle = b.col;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r * b.life, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    requestAnimationFrame(loop);
  }

  /* ---------- Controls Wiring ---------- */
  btnPrev.addEventListener('click', () => { stopTour(); goToPage(currentPage - 1); });
  btnNext.addEventListener('click', () => { stopTour(); goToPage(currentPage + 1); });
  btnReplayVideo.addEventListener('click', () => {
    userHasInteracted = true;
    if (resolvedVideo[currentPage]) {
      playSceneVideo(resolvedVideo[currentPage]);
      showToast('↻ Replaying Pop-Up Cinema Video!');
    }
  });

  document.getElementById('btn-finale-cast').addEventListener('click', () => {
    playMagicChime();
    showToast('🪄 Mischief Managed! After All This Time? Always. ✦');
    [0.25, 0.5, 0.75].forEach((rx, idx) => {
      setTimeout(() => spawnBurst(fxCanvas.width * rx, fxCanvas.height * (0.28 + (idx % 2) * 0.1), 'gold', 42), idx * 180);
    });
  });

  document.getElementById('btn-restart-book').addEventListener('click', () => {
    stopTour();
    goToPage(0);
  });

  function openDrawer() { drawerEl.hidden = false; btnChapters.setAttribute('aria-expanded', 'true'); }
  function closeDrawer() { drawerEl.hidden = true; btnChapters.setAttribute('aria-expanded', 'false'); }
  btnChapters.addEventListener('click', () => (drawerEl.hidden ? openDrawer() : closeDrawer()));
  document.getElementById('btn-close-drawer').addEventListener('click', closeDrawer);

  btnHotspots.addEventListener('click', () => {
    const on = document.body.classList.toggle('show-hotspots');
    btnHotspots.classList.toggle('is-on', on);
    showToast(on ? '✦ Magic Hotspots Highlighted' : '✦ Magic Hotspots Hidden');
  });

  btnSound.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    btnSound.classList.toggle('is-on', soundEnabled);
    soundIcon.textContent = soundEnabled ? '♪' : '✕';
    sceneVideo.muted = !soundEnabled;
  });

  function scheduleTourNext() {
    if (!tourTimer) return;
    const waitMs = resolvedVideo[currentPage] ? 7200 : 5200;
    tourTimer = setTimeout(() => {
      if (currentPage < PAGES.length - 1) {
        goToPage(currentPage + 1);
        scheduleTourNext();
      } else {
        stopTour();
      }
    }, waitMs);
  }
  function startTour() {
    btnTour.classList.add('is-on');
    tourIcon.textContent = '⏸';
    tourLabel.textContent = 'Pause Tour';
    tourTimer = 1;
    scheduleTourNext();
  }
  function stopTour() {
    if (!tourTimer) return;
    clearTimeout(tourTimer);
    tourTimer = null;
    btnTour.classList.remove('is-on');
    tourIcon.textContent = '▶';
    tourLabel.textContent = 'Story Tour';
  }
  btnTour.addEventListener('click', () => (tourTimer ? stopTour() : startTour()));

  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { stopTour(); goToPage(currentPage + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { stopTour(); goToPage(currentPage - 1); }
    else if ((e.key === 'r' || e.key === 'R') && resolvedVideo[currentPage]) {
      playSceneVideo(resolvedVideo[currentPage]);
    }
    else if (e.key === 'Escape') closeDrawer();
  });

  /* ---------- Init ---------- */
  buildNavigation();
  updateHUD(0);
  setFxMode(PAGES[0].fxMode);
  scanAssetFolder();
  requestAnimationFrame(loop);
})();
