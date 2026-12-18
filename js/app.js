import { PORTFOLIO_DATA } from './portfolio-data.js?v=31';

const state = {
  charmGroup: 'all',
  activeCharmId: PORTFOLIO_DATA.charms[0].id,
  hrFilter: 'all',
  industryFilter: 'all',
  activeClientId: PORTFOLIO_DATA.clients[0].id,
  formatFilter: 'all',
  modal: {
    open: false,
    clientId: null,
    itemId: null,
    slideIndex: 0,
    tab: 'copy'
  }
};

/* ============================================================
   1. ENCHANTED MAGIC CANVAS — FIREFLIES & FLOATING LOTUS PETALS
      Reacts dynamically to Scroll Velocity + Mouse Movement!
   ============================================================ */
function initMagicCanvas() {
  const canvas = document.getElementById('magicCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const palette = ['#F7F4D5', '#D3968C', '#839958', '#F7F4D5'];
  const particles = Array.from({ length: 46 }, (_, i) => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: i % 3 === 0 ? 4.2 + Math.random() * 4.5 : 1.6 + Math.random() * 2.6,
    type: i % 3 === 0 ? 'petal' : 'firefly',
    color: palette[i % palette.length],
    vx: (Math.random() - 0.5) * 0.45,
    vy: -0.25 - Math.random() * 0.45,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.025,
    phase: Math.random() * Math.PI * 2
  }));

  let lastScrollY = window.scrollY;
  let scrollBoost = 0;
  let mouseX = -999;
  let mouseY = -999;

  window.addEventListener(
    'scroll',
    () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      scrollBoost = Math.max(-12, Math.min(12, scrollBoost + dy * 0.08));
    },
    { passive: true }
  );

  const cursorAura = document.getElementById('cursorAura');
  if (window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (cursorAura) {
        cursorAura.classList.add('active');
        cursorAura.style.left = `${mouseX}px`;
        cursorAura.style.top = `${mouseY}px`;
      }
    });
  }

  function tick(time) {
    ctx.clearRect(0, 0, w, h);
    scrollBoost *= 0.91;

    for (const p of particles) {
      p.phase += 0.024;
      p.angle += p.spin + scrollBoost * 0.008;
      p.x += p.vx + Math.sin(p.phase) * 0.35 + scrollBoost * 0.14;
      p.y += p.vy - scrollBoost * 0.48;

      // Subtle breeze repulsion from mouse
      const dx = p.x - mouseX;
      const dy = p.y - mouseY;
      const dist = Math.hypot(dx, dy);
      if (dist < 130 && dist > 1) {
        const force = (130 - dist) / 130;
        p.x += (dx / dist) * force * 1.6;
        p.y += (dy / dist) * force * 1.6;
      }

      if (p.y < -30) p.y = h + 25;
      if (p.y > h + 35) p.y = -25;
      if (p.x < -30) p.x = w + 25;
      if (p.x > w + 35) p.x = -25;

      const glowAlpha = 0.42 + 0.45 * Math.sin(p.phase * 1.4);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);

      if (p.type === 'petal') {
        ctx.globalAlpha = Math.min(0.75, glowAlpha + 0.15);
        ctx.fillStyle = p.color === '#839958' ? '#839958' : '#D3968C';
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 1.4, p.r * 0.68, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.globalAlpha = glowAlpha;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(0, 0, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* Click Magic Sparkle Burst */
function spawnSparkles(x, y, count = 12) {
  const colors = ['#F7F4D5', '#D3968C', '#839958', '#FFFFFF'];
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('span');
    dot.className = 'click-sparkle';
    const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const dist = 28 + Math.random() * 44;
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    dot.style.background = colors[i % colors.length];
    dot.style.boxShadow = `0 0 10px ${colors[i % colors.length]}`;
    dot.style.setProperty('--dx', `${Math.cos(ang) * dist}px`);
    dot.style.setProperty('--dy', `${Math.sin(ang) * dist}px`);
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 760);
  }
}

/* ============================================================
   2. HERO PAINTED-OBJECT INTERACTIONS & SUBTLE DEPTH PARALLAX
   ============================================================ */
function initHeroInteractions() {
  document.querySelectorAll('.painted-hotspot, .dock-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      spawnSparkles(e.clientX, e.clientY, 14);
      const target = document.querySelector(btn.dataset.target);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    });
  });
}

/* ============================================================
   2B. TINKER-BELL / WINX FAIRY GUIDE COMPANION
   - Swirls on Hero arrival, disappears after landing, and re-swirls
     whenever the visitor returns to #hero.
   - Shrinks into a miniature perched guide inside each MAIN chapter
     (#about, #medallion, #sneak-peek, #high-reach, #work, #contact),
     twirling with pixie dust ONLY when changing MAIN chapters
     (never on sub-tabs/filters!).
   ============================================================ */
function initFairyGuide() {
  const fairy = document.getElementById('fairyGuide');
  const badge = document.getElementById('fairyBadge');
  const contactSlot = document.getElementById('contactFairySlot');
  if (!fairy) return;

  const mainSections = [
    { id: 'about',      label: 'About Me ↓' },
    { id: 'medallion',  label: 'Sneak a Peek ↓' },
    { id: 'sneak-peek', label: 'Highlights ↓' },
    { id: 'high-reach', label: 'High Reach ↓' },
    { id: 'work',       label: 'Clients & Work ↓' },
    { id: 'contact',    label: 'Back to Top ↑' },
  ];

  let currentSection = 'hero';
  let hasPlayedEntrance = false;
  let trailInterval = null;

  function emitPixieSparkle() {
    const r = fairy.getBoundingClientRect();
    if (r.width > 0) {
      spawnSparkles(r.left + r.width / 2, r.top + r.height / 2, 4);
    }
  }

  function playOnceAndPark() {
    if (hasPlayedEntrance) {
      fairy.classList.add('is-perched');
      return;
    }
    hasPlayedEntrance = true;
    fairy.classList.remove('is-perched', 'is-settled', 'is-hero-orbit');
    void fairy.offsetWidth;
    fairy.classList.add('is-hero-orbit');

    // Emit glowing Tinker-Bell pixie dust trail along the curved flight!
    clearInterval(trailInterval);
    trailInterval = setInterval(emitPixieSparkle, 220);

    setTimeout(() => {
      clearInterval(trailInterval);
      fairy.classList.remove('is-hero-orbit');
      if (currentSection === 'contact') {
        fairy.classList.add('is-settled');
      } else {
        fairy.classList.add('is-perched');
      }
    }, 3820);
  }

  function enterMainSection(secId) {
    if (secId === currentSection) return;
    currentSection = secId;

    if (secId === 'contact') {
      clearInterval(trailInterval);
      fairy.classList.remove('is-hero-orbit', 'is-perched');
      if (contactSlot && fairy.parentElement !== contactSlot) {
        contactSlot.appendChild(fairy);
      }
      fairy.classList.add('is-settled');
      if (badge) badge.textContent = 'Top ↑';
      return;
    }

    if (fairy.parentElement !== document.body) {
      document.body.appendChild(fairy);
    }
    fairy.classList.remove('is-settled');
    if (hasPlayedEntrance) {
      fairy.classList.add('is-perched');
    }
    if (secId === 'hero') {
      if (badge) badge.textContent = 'Explore ↓';
      return;
    }

    const idx = mainSections.findIndex((s) => s.id === secId);
    const nextSec = mainSections[(idx + 1) % mainSections.length];
    if (badge) {
      badge.textContent = `${nextSec.label}`;
    }
  }

  // Click miniature Rana -> smoothly scroll to next MAIN section
  fairy.addEventListener('click', (e) => {
    e.stopPropagation();
    spawnSparkles(e.clientX, e.clientY, 12);
    const idx = mainSections.findIndex((s) => s.id === currentSection);
    const targetId = idx === -1 ? 'about' : idx === mainSections.length - 1 ? 'hero' : mainSections[idx + 1].id;
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Track ONLY main sections
  const observedEls = ['hero', ...mainSections.map((s) => s.id)]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const sectionObs = new IntersectionObserver(
    (entries) => {
      let best = null;
      entries.forEach((en) => {
        if (en.isIntersecting) {
          if (!best || en.intersectionRatio > best.intersectionRatio) best = en;
        }
      });
      if (best && best.target?.id) {
        enterMainSection(best.target.id);
      }
    },
    { threshold: [0.22, 0.45] }
  );

  observedEls.forEach((el) => sectionObs.observe(el));

  // Play entrance glide ONCE on load, then stay neatly parked in the side corner
  if (badge) badge.textContent = 'Explore ↓';
  setTimeout(playOnceAndPark, 260);
}

/* ============================================================
   3. SCROLL CHOREOGRAPHY: FLY-INS, PARALLAX VINES & COUNT-UPS
   ============================================================ */
function initScrollChoreography() {
  const progressBar = document.getElementById('scrollProgressBar');
  const ornaments = Array.from(document.querySelectorAll('.fly-ornament'));

  function onScroll() {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? (window.scrollY / docH) * 100 : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;

    const vh = window.innerHeight;
    ornaments.forEach((el) => {
      const rect = el.parentElement.getBoundingClientRect();
      const progress = (vh - rect.top) / (vh + rect.height);
      const clamped = Math.max(-0.2, Math.min(1.2, progress));
      const maxX = Number(el.dataset.parallaxX || 50);
      const maxRot = Number(el.dataset.parallaxRot || 12);
      const tx = (clamped - 0.5) * maxX;
      const ty = (clamped - 0.5) * -48;
      const rot = (clamped - 0.5) * maxRot;
      el.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg)`;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Staggered Fly-In Observer
  const animObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');
          animObs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('[data-anim]').forEach((el) => animObs.observe(el));

  // Animated Number Count-Ups (2+, 100+, 63+, 11)
  const statEls = document.querySelectorAll('.stat-num[data-count]');
  const statObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = parseFloat(el.dataset.count);
        const decimals = Number(el.dataset.decimals || 0);
        const suffix = el.dataset.suffix || '';
        const duration = 1100;
        const start = performance.now();
        function step(now) {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          const val = (target * eased).toFixed(decimals);
          el.textContent = `${val}${suffix}`;
          if (t < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        statObs.unobserve(el);
      });
    },
    { threshold: 0.45 }
  );
  statEls.forEach((el) => statObs.observe(el));

  // Active Navigation Section Spy
  const sections = ['about', 'medallion', 'sneak-peek', 'work', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const spyObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          document.querySelectorAll('.nav-link').forEach((a) => {
            a.classList.toggle('active', a.dataset.section === e.target.id);
          });
        }
      });
    },
    { rootMargin: '-35% 0px -50% 0px' }
  );
  sections.forEach((s) => spyObs.observe(s));
}

/* ============================================================
   4. HEART CARABINER CHARM KEYCHAIN ("a sneak peek at my mind")
      ONE Rosy Heart Carabiner -> 2 Interlocking Split Rings ->
      Chunky Gold Link Chains -> 11 Tightly Clustered Varied Charms!
   ============================================================ */
function getCharmSvg(shape, color) {
  const icons = {
    heart: `<svg viewBox="0 0 64 64"><path d="M32 54 C32 54 10 40 10 23 C10 14.5 16.5 9 23.5 9 C28 9 30.8 11.4 32 14.2 C33.2 11.4 36 9 40.5 9 C47.5 9 54 14.5 54 23 C54 40 32 54 32 54 Z" fill="${color}" stroke="#061E14" stroke-width="3"/><path d="M18 20 C18 16 21 14 24 14" stroke="#FFF" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.72"/></svg>`,
    bear: `<svg viewBox="0 0 64 64"><circle cx="18" cy="18" r="9" fill="${color}" stroke="#3E2410" stroke-width="2.6"/><circle cx="46" cy="18" r="9" fill="${color}" stroke="#3E2410" stroke-width="2.6"/><circle cx="18" cy="18" r="4.5" fill="#F2D2B6"/><circle cx="46" cy="18" r="4.5" fill="#F2D2B6"/><circle cx="32" cy="34" r="20" fill="${color}" stroke="#3E2410" stroke-width="2.6"/><ellipse cx="32" cy="39" rx="9" ry="7" fill="#F7E3CE"/><circle cx="24.5" cy="30" r="2.7" fill="#221208"/><circle cx="39.5" cy="30" r="2.7" fill="#221208"/><ellipse cx="32" cy="36.5" rx="3.4" ry="2.4" fill="#4A2B16"/><path d="M28.5 41 Q32 44 35.5 41" stroke="#4A2B16" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="21" cy="36" r="2.5" fill="#D3968C" opacity="0.75"/><circle cx="43" cy="36" r="2.5" fill="#D3968C" opacity="0.75"/></svg>`,
    compass: `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="23" fill="#F7F4D5" stroke="${color}" stroke-width="4"/><polygon points="32,14 38,32 32,36 26,32" fill="#D3968C"/><polygon points="32,50 38,32 32,28 26,32" fill="#0A3323"/><circle cx="32" cy="32" r="3.5" fill="#E8C77B"/></svg>`,
    pin: `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="#D3968C" stroke="#061E14" stroke-width="2.5"/><path d="M32 16 C23 16 17 22 17 30 C17 35.5 20.4 40 25 41.8 L23 50 L29.5 43.2 C30.3 43.4 31.1 43.5 32 43.5 C40.8 43.5 47 37.5 47 30 C47 22 40.8 16 32 16 Z" fill="#061E14"/><circle cx="32" cy="29" r="5" fill="#F7F4D5"/></svg>`,
    clapper: `<svg viewBox="0 0 64 64"><rect x="10" y="24" width="44" height="30" rx="5" fill="${color}" stroke="#061E14" stroke-width="2.5"/><path d="M10 24 L54 24 L52 13 L8 17 Z" fill="#105666" stroke="#061E14" stroke-width="2.5"/><line x1="20" y1="16" x2="26" y2="24" stroke="#F7F4D5" stroke-width="3.5"/><line x1="34" y1="15" x2="40" y2="24" stroke="#F7F4D5" stroke-width="3.5"/><polygon points="28,33 28,46 40,39.5" fill="#F7F4D5"/></svg>`,
    sparkle: `<svg viewBox="0 0 64 64"><path d="M36 4 L14 35 L29 35 L23 60 L50 26 L34 26 Z" fill="#A982F7" stroke="#061E14" stroke-width="3.2" stroke-linejoin="round"/><path d="M34 11 L21 31" stroke="#FFF" stroke-width="2.5" stroke-linecap="round" opacity="0.65"/></svg>`,
    bulb: `<svg viewBox="0 0 64 64"><path d="M32 10 C21 10 14 18 14 27 C14 34 18 39 22 43 L22 48 L42 48 L42 43 C46 39 50 34 50 27 C50 18 43 10 32 10 Z" fill="${color}" stroke="#061E14" stroke-width="2.8"/><rect x="24" y="48" width="16" height="6" rx="2.5" fill="#C7C2B8" stroke="#061E14" stroke-width="2.2"/><path d="M25 26 C25 20 29 17 34 17" stroke="#FFF" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.75"/></svg>`,
    sheet: `<svg viewBox="0 0 64 64"><rect x="13" y="10" width="38" height="44" rx="7" fill="#839958" stroke="#061E14" stroke-width="2.6"/><rect x="19" y="22" width="26" height="24" rx="3" fill="#F7F4D5"/><line x1="19" y1="30" x2="45" y2="30" stroke="#0A3323" stroke-width="2.2"/><line x1="19" y1="38" x2="45" y2="38" stroke="#0A3323" stroke-width="2.2"/><line x1="31" y1="22" x2="31" y2="46" stroke="#0A3323" stroke-width="2.2"/></svg>`,
    palette: `<svg viewBox="0 0 64 64"><path d="M18 46 C10 46 6 40 8 33 C9 28 13 25 17 25 C19 17 26 13 34 14 C41 15 46 19 47 25 C53 26 57 31 56 37 C55 43 50 46 44 46 Z" fill="#F7F4D5" stroke="#061E14" stroke-width="3" stroke-linejoin="round"/><circle cx="25" cy="33" r="2.7" fill="#061E14"/><circle cx="38" cy="33" r="2.7" fill="#061E14"/><circle cx="20" cy="37" r="3" fill="#D3968C" opacity="0.75"/><circle cx="43" cy="37" r="3" fill="#D3968C" opacity="0.75"/></svg>`,
    film: `<svg viewBox="0 0 64 64"><rect x="10" y="14" width="44" height="36" rx="8" fill="#105666" stroke="#061E14" stroke-width="2.6"/><polygon points="27,24 27,40 41,32" fill="#F7F4D5"/></svg>`,
    pen: `<svg viewBox="0 0 64 64"><path d="M32 9 L48 36 L39 53 L25 53 L16 36 Z" fill="#D3968C" stroke="#061E14" stroke-width="2.8" stroke-linejoin="round"/><line x1="32" y1="9" x2="32" y2="33" stroke="#F7F4D5" stroke-width="2.6"/><circle cx="32" cy="35" r="4" fill="#F7F4D5"/></svg>`
  };
  return icons[shape] || icons.heart;
}

/* Helper: Draw Authentic Linked Gold Chain Along Any Curved Segment */
function buildGoldLinkChain(x1, y1, x2, y2, cx, cy, isActive, isDimmed) {
  const dist = Math.hypot(x2 - x1, y2 - y1);
  const steps = Math.max(4, Math.floor(dist / 13));
  let links = '';
  for (let s = 1; s < steps; s++) {
    const t = s / steps;
    const inv = 1 - t;
    const px = inv * inv * x1 + 2 * inv * t * cx + t * t * x2;
    const py = inv * inv * y1 + 2 * inv * t * cy + t * t * y2;
    const tx = 2 * inv * (cx - x1) + 2 * t * (x2 - cx);
    const ty = 2 * inv * (cy - y1) + 2 * t * (y2 - cy);
    const deg = (Math.atan2(ty, tx) * 180) / Math.PI;
    const rx = s % 2 === 0 ? 6.2 : 4.6;
    const ry = s % 2 === 0 ? 3.5 : 2.8;
    links += `<ellipse cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" rx="${rx}" ry="${ry}" transform="rotate(${deg.toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)})" fill="none" stroke="${isActive ? '#F7F4D5' : '#E5BC63'}" stroke-width="2.4" />`;
    links += `<ellipse cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" rx="${rx}" ry="${ry}" transform="rotate(${deg.toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)})" fill="none" stroke="#061E14" stroke-width="0.9" opacity="0.65" />`;
  }
  return `<g class="chain-group ${isActive ? 'active' : ''} ${isDimmed ? 'dimmed' : ''}">${links}</g>`;
}

/* Exact Clustered Keychain Layout Hanging From ONE Rosy Heart Carabiner (matching reference!) */
const KEYCHAIN_CHARMS_CONFIG = {
  // Left split-ring anchor: (242, 224) | Right split-ring anchor: (294, 212)
  copywriting:    { kind: 'pill',   label: 'Copywriting',   bg: '#D3968C', x: 144, y: 248, ring: 'L', tilt: -18 },
  strategy:       { kind: 'pill',   label: 'Strategy',      bg: '#839958', x: 422, y: 214, ring: 'R', tilt: -2  },
  'video-scripts':{ kind: 'pill',   label: 'AI Scripts',    bg: '#3B9BB0', x: 434, y: 280, ring: 'R', tilt: 14  },
  ideation:       { kind: 'pill',   label: 'Storytelling',  bg: '#E8BC66', x: 472, y: 356, ring: 'R', tilt: 15  },
  'art-direction':{ kind: 'pillV',  label: 'Art Direction', bg: '#F7F4D5', x: 226, y: 360, ring: 'L', tilt: 7   },
  'medical-edge': { kind: 'badge',  bg: '#D3968C',          x: 230, y: 304, ring: 'L', tilt: -6  },
  'ai-tools':     { kind: 'cutout',                         x: 294, y: 374, ring: 'L', tilt: 6   },
  organization:   { kind: 'tile',   abbr: 'Sheets', color: '#839958', x: 152, y: 322, ring: 'L', tilt: 12 },
  drawing:        { kind: 'cutout',                         x: 158, y: 382, ring: 'L', tilt: -8  },
  'canva-capcut': { kind: 'tile',   abbr: 'Canva',  color: '#4CC3D9', x: 344, y: 314, ring: 'R', tilt: -14 },
  'design-basics':{ kind: 'tile',   abbr: 'Ai',     color: '#D3968C', x: 380, y: 368, ring: 'R', tilt: -8  }
};

function renderCharms() {
  const svg = document.getElementById('medallionChainsSvg');
  const rack = document.getElementById('charmsRack');
  if (!svg || !rack) return;

  const visibleCharms = PORTFOLIO_DATA.charms.filter(
    (c) => state.charmGroup === 'all' || c.group === state.charmGroup
  );
  if (!visibleCharms.some((c) => c.id === state.activeCharmId) && visibleCharms.length) {
    state.activeCharmId = visibleCharms[0].id;
  }

  const leftRing = { x: 242, y: 222 };
  const rightRing = { x: 292, y: 210 };

  const chainsMarkup = PORTFOLIO_DATA.charms
    .map((c) => {
      const cfg = KEYCHAIN_CHARMS_CONFIG[c.id];
      if (!cfg) return '';
      const anchor = cfg.ring === 'L' ? leftRing : rightRing;
      const cx = (anchor.x + cfg.x) / 2 + (cfg.x < anchor.x ? -12 : 12);
      const cy = (anchor.y + cfg.y) / 2 + 12;
      const isDimmed = state.charmGroup !== 'all' && c.group !== state.charmGroup;
      const isActive = c.id === state.activeCharmId;
      return buildGoldLinkChain(anchor.x, anchor.y, cfg.x, cfg.y, cx, cy, isActive, isDimmed);
    })
    .join('');

  svg.innerHTML = `
    <defs>
      <linearGradient id="heartCarabinerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#E7ACA2" />
        <stop offset="48%" stop-color="#C86A5B" />
        <stop offset="100%" stop-color="#8A372B" />
      </linearGradient>
      <linearGradient id="silverMetal" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FFFFFF" />
        <stop offset="50%" stop-color="#C6D2CE" />
        <stop offset="100%" stop-color="#768781" />
      </linearGradient>
      <linearGradient id="goldSplitRing" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F7F4D5" />
        <stop offset="55%" stop-color="#E4BD69" />
        <stop offset="100%" stop-color="#9A6D22" />
      </linearGradient>
    </defs>

    <!-- All 11 Chunky Linked Gold Chains Hanging Tightly From the Two Bottom Rings -->
    ${chainsMarkup}

    <!-- HEART-SHAPED CARABINER CLIP (Rosy Crimson Glossy Enamel + Silver Gate) -->
    <g transform="translate(268, 138) rotate(-10)">
      <!-- Drop shadow -->
      <path d="M 0 74 C -58 46 -86 -8 -58 -42 C -36 -66 -6 -50 0 -24 C 6 -50 36 -66 58 -42 C 86 -8 58 46 0 74 Z"
            fill="none" stroke="rgba(2,10,7,0.55)" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" transform="translate(3,7)" />
      <!-- Dark comic/enamel outline -->
      <path d="M 0 74 C -58 46 -86 -8 -58 -42 C -36 -66 -6 -50 0 -24 C 6 -50 36 -66 58 -42 C 86 -8 58 46 0 74 Z"
            fill="none" stroke="#061E14" stroke-width="21" stroke-linecap="round" stroke-linejoin="round" />
      <!-- Rosy carabiner body -->
      <path d="M 0 74 C -58 46 -86 -8 -58 -42 C -36 -66 -6 -50 0 -24 C 6 -50 36 -66 58 -42 C 86 -8 58 46 0 74 Z"
            fill="none" stroke="url(#heartCarabinerGrad)" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" />
      <!-- Glossy highlight reflection on left curve -->
      <path d="M -52 -32 C -68 -10 -56 26 -16 54"
            fill="none" stroke="rgba(255,255,255,0.58)" stroke-width="3.6" stroke-linecap="round" />
      <!-- Metallic silver spring-gate latch on right arm of the heart carabiner -->
      <line x1="58" y1="-22" x2="22" y2="54" stroke="#061E14" stroke-width="14" stroke-linecap="round" />
      <line x1="58" y1="-22" x2="22" y2="54" stroke="url(#silverMetal)" stroke-width="9" stroke-linecap="round" />
      <circle cx="58" cy="-22" r="4.5" fill="#F7F4D5" stroke="#061E14" stroke-width="1.6" />
    </g>

    <!-- TWO INTERLOCKING SPLIT RINGS AT THE BOTTOM TIP OF THE HEART -->
    <circle cx="${leftRing.x}" cy="${leftRing.y}" r="22" fill="none" stroke="#061E14" stroke-width="10" />
    <circle cx="${leftRing.x}" cy="${leftRing.y}" r="22" fill="none" stroke="url(#silverMetal)" stroke-width="6.5" />

    <circle cx="${rightRing.x}" cy="${rightRing.y}" r="18" fill="none" stroke="#061E14" stroke-width="9" />
    <circle cx="${rightRing.x}" cy="${rightRing.y}" r="18" fill="none" stroke="url(#goldSplitRing)" stroke-width="5.5" />
  `;

  // Render the 11 clustered varied-shape enamel charms right at each chain tip
  rack.innerHTML = PORTFOLIO_DATA.charms
    .map((c) => {
      const cfg = KEYCHAIN_CHARMS_CONFIG[c.id];
      if (!cfg) return '';
      const leftPct = (cfg.x / 600) * 100;
      const topPct = (cfg.y / 540) * 100;
      const isDimmed = state.charmGroup !== 'all' && c.group !== state.charmGroup;
      const isActive = c.id === state.activeCharmId;

      let inner = '';
      if (cfg.kind === 'pill') {
        inner = `<span class="kc-pill" style="background:${cfg.bg};"><span class="kc-eyelet"></span>${cfg.label}</span>`;
      } else if (cfg.kind === 'pillV') {
        inner = `<span class="kc-pill vertical" style="background:${cfg.bg};"><span class="kc-eyelet"></span>${cfg.label}</span>`;
      } else if (cfg.kind === 'tile') {
        inner = `
          <span class="kc-tile">
            <span class="kc-eyelet"></span>
            ${cfg.abbr === 'Sheets' || cfg.abbr === 'Canva' ? getCharmSvg(c.shape, cfg.color) : `<span class="kc-tile-abbr" style="color:${cfg.color};">${cfg.abbr}</span>`}
          </span>
        `;
      } else if (cfg.kind === 'badge') {
        inner = `<span class="kc-badge" style="background:${cfg.bg};"><span class="kc-eyelet"></span>${getCharmSvg(c.shape, c.color)}</span>`;
      } else {
        inner = `<span class="kc-cutout"><span class="kc-eyelet"></span>${getCharmSvg(c.shape, c.color)}</span>`;
      }

      return `
        <button
          type="button"
          class="kc-charm ${isActive ? 'active' : ''} ${isDimmed ? 'dimmed' : ''}"
          style="left:${leftPct.toFixed(2)}%; top:${topPct.toFixed(2)}%; --tilt:${cfg.tilt}deg;"
          data-charm-id="${c.id}"
          aria-label="${c.nameEn}"
          aria-pressed="${isActive}"
        >
          ${inner}
        </button>
      `;
    })
    .join('');

  rack.querySelectorAll('.kc-charm').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      spawnSparkles(e.clientX, e.clientY, 12);
      impulseKeychain(e.clientX);
      state.activeCharmId = btn.dataset.charmId;
      renderCharms();
    });
  });

  renderCharmInspector(visibleCharms);
}

/* Whole-Keychain Controlled Spring Physics (Graceful Entrance Swing + Steady Aim on Hover + Gentle Click Jingle!) */
let kcAngle = 0;
let kcVel = 0;
let kcDropY = 0;
let kcDropVel = 0;
let kcHoveringCharm = false;

function impulseKeychain(clientX = null, strength = 1) {
  const stage = document.getElementById('medallionStage');
  let dir = Math.random() > 0.5 ? 1 : -1;
  if (stage && clientX !== null) {
    const r = stage.getBoundingClientRect();
    dir = clientX < r.left + r.width / 2 ? 1 : -1;
  }
  // Controlled, classy micro-jingle — never dodges the cursor
  kcVel += dir * 0.95 * strength;
  kcDropVel += 0.7 * strength;
}

function initKeychainPhysics() {
  const stage = document.getElementById('medallionStage');
  const rig = document.getElementById('keychainRig');
  if (!stage || !rig) return;

  // 1. Graceful entrance drop & swing once scrolled into view
  let triggered = false;
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          kcAngle = triggered ? 4.5 : 8.5;
          kcVel = -0.8;
          kcDropY = triggered ? -6 : -14;
          kcDropVel = 1.4;
          triggered = true;
        }
      });
    },
    { threshold: 0.25 }
  );
  obs.observe(stage);

  // 2. Steadying Aim UX: When hovering over any charm button, calm motion so clicking is effortless!
  stage.addEventListener('pointerover', (e) => {
    if (e.target.closest('.kc-charm')) {
      kcHoveringCharm = true;
    }
  });
  stage.addEventListener('pointerout', (e) => {
    if (e.target.closest('.kc-charm')) {
      kcHoveringCharm = false;
    }
  });

  // Tap empty keychain background / heart carabiner for a gentle tactile swing
  stage.addEventListener('pointerdown', (e) => {
    if (!e.target.closest('.kc-charm')) {
      impulseKeychain(e.clientX, 1.15);
      spawnSparkles(e.clientX, e.clientY, 10);
    }
  });

  // 3. Smooth 60fps spring-pendulum loop (controlled & calm!)
  let t = 0;
  function animateKeychain() {
    t += 0.022;
    // Whisper-soft ambient float when idle; settles steady when aiming at a charm
    const breeze = kcHoveringCharm ? 0 : Math.sin(t) * 1.15 + Math.cos(t * 0.6) * 0.4;

    const stiffness = kcHoveringCharm ? 0.11 : 0.055;
    const damping = kcHoveringCharm ? 0.78 : 0.88;
    kcVel += -kcAngle * stiffness;
    kcVel *= damping;
    kcAngle += kcVel;

    kcDropVel += -kcDropY * 0.12;
    kcDropVel *= 0.82;
    kcDropY += kcDropVel;

    const totalRot = Math.max(-10, Math.min(10, kcAngle + breeze));
    rig.style.transform = `translate3d(0, ${kcDropY.toFixed(2)}px, 0) rotate(${totalRot.toFixed(2)}deg)`;

    const charms = rig.querySelectorAll('.kc-charm');
    charms.forEach((el, idx) => {
      const phase = idx * 0.65;
      const charmSway = kcHoveringCharm
        ? -kcVel * 0.6
        : -kcVel * (1.2 + (idx % 3) * 0.35) + Math.sin(t * 1.2 + phase) * 1.3;
      el.style.setProperty('--sway', `${charmSway.toFixed(2)}deg`);
    });

    requestAnimationFrame(animateKeychain);
  }
  requestAnimationFrame(animateKeychain);
}

function renderCharmInspector(visibleCharms) {
  const panel = document.getElementById('charmInspector');
  if (!panel) return;
  const idx = visibleCharms.findIndex((c) => c.id === state.activeCharmId);
  const charm = visibleCharms[idx] || PORTFOLIO_DATA.charms[0];

  panel.innerHTML = `
    <div class="inspector-top">
      <div class="inspector-icon-badge" style="background: radial-gradient(circle at 30% 25%, #FFFFFF, ${charm.accent});">
        ${getCharmSvg(charm.shape, charm.color)}
      </div>
      <div>
        <span class="inspector-level">✦ ${charm.levelEn}</span>
        <h3 class="inspector-title">${charm.nameEn}</h3>
      </div>
    </div>
    <p class="inspector-desc">${charm.descEn}</p>
    <div class="inspector-tools">
      ${charm.tools.map((tool) => `<span class="tool-tag">${tool}</span>`).join('')}
    </div>
    <div class="inspector-nav">
      <button type="button" class="insp-nav-btn" id="charmPrev">← Prev Charm</button>
      <span class="insp-counter">${idx + 1} / ${visibleCharms.length}</span>
      <button type="button" class="insp-nav-btn" id="charmNext">Next Charm →</button>
    </div>
  `;

  document.getElementById('charmPrev')?.addEventListener('click', () => {
    const prevIdx = (idx - 1 + visibleCharms.length) % visibleCharms.length;
    state.activeCharmId = visibleCharms[prevIdx].id;
    renderCharms();
  });
  document.getElementById('charmNext')?.addEventListener('click', () => {
    const nextIdx = (idx + 1) % visibleCharms.length;
    state.activeCharmId = visibleCharms[nextIdx].id;
    renderCharms();
  });
}

/* ============================================================
   5. SNEAK PEEK HIGHLIGHTS STRIP
   ============================================================ */
function renderSneakPeek() {
  const grid = document.getElementById('sneakGrid');
  if (!grid) return;

  grid.innerHTML = PORTFOLIO_DATA.sneakPeek
    .map(
      (sp, idx) => `
      <button
        type="button"
        class="sneak-card"
        data-client="${sp.clientId}"
        data-item="${sp.itemId}"
        data-anim="fly-up"
        style="transition-delay:${idx * 70}ms;"
      >
        <img src="${sp.thumb}" alt="${sp.labelEn}" loading="lazy" referrerpolicy="no-referrer" />
        <div class="sneak-overlay">
          <span class="sneak-badge">${sp.badge}</span>
          <span class="sneak-title">${sp.labelEn}</span>
        </div>
      </button>
    `
    )
    .join('');

  grid.querySelectorAll('.sneak-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      spawnSparkles(e.clientX, e.clientY, 10);
      openModal(card.dataset.client, card.dataset.item);
    });
  });
}

/* ============================================================
   5B. VIRAL & HIGH-REACH LIVE FACEBOOK HIGHLIGHTS
   ============================================================ */
function renderHighReach() {
  const grid = document.getElementById('highReachGrid');
  if (!grid || !PORTFOLIO_DATA.highReach?.length) return;

  const items = PORTFOLIO_DATA.highReach.filter((hr) =>
    state.hrFilter === 'all' ? true : hr.kind === state.hrFilter
  );

  grid.innerHTML = items
    .map((hr) => {
      const isReel = hr.kind === 'reel';
      const badgeLabel = isReel ? '🎬 High-Reach Reel' : '📝 High-Reach Post';
      return `
        <article class="hr-card">
          <a
            href="${hr.url}"
            target="_blank"
            rel="noopener noreferrer"
            class="hr-thumb-wrap"
            aria-label="Open ${escapeHtml(hr.titleEn)} on Facebook"
          >
            <img src="${hr.thumb}" alt="${escapeHtml(hr.titleEn)}" loading="lazy" referrerpolicy="no-referrer" />
            <span class="hr-kind-badge ${isReel ? 'is-reel' : ''}">${badgeLabel}</span>
            <span class="hr-live-pill">🔥 Live Proof ↗</span>
          </a>
          <div class="hr-body">
            <div class="hr-meta">
              <span class="hr-client">${escapeHtml(hr.client)}</span>
              <span class="hr-dot">•</span>
              <span class="hr-industry">${escapeHtml(hr.industry)}</span>
            </div>
            <h3 class="hr-title">${escapeHtml(hr.titleEn)}</h3>
            <p class="hr-hook-ar" dir="rtl">${escapeHtml(hr.hookAr)}</p>
            <div class="hr-actions">
              <a href="${hr.url}" target="_blank" rel="noopener noreferrer" class="hr-fb-btn">
                View Live on Facebook ↗
              </a>
              ${
                hr.clientId
                  ? `<button type="button" class="hr-jump-btn" data-hr-client="${hr.clientId}">Client Work →</button>`
                  : ''
              }
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  grid.querySelectorAll('.hr-jump-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      spawnSparkles(e.clientX, e.clientY, 8);
      const cid = btn.dataset.hrClient;
      state.industryFilter = 'all';
      state.activeClientId = cid;
      state.formatFilter = 'all';
      document.querySelectorAll('.ind-tab').forEach((b) => {
        b.classList.toggle('active', b.dataset.cat === 'all');
      });
      renderClients();
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* ============================================================
   6. FEATURED CLIENTS SHELF & ACTIVE CLIENT STAGE
   ============================================================ */
function getFilteredClients() {
  if (state.industryFilter === 'all') return PORTFOLIO_DATA.clients;
  return PORTFOLIO_DATA.clients.filter((c) => c.category === state.industryFilter);
}

function renderClients() {
  const shelf = document.getElementById('clientShelf');
  if (!shelf) return;
  const list = getFilteredClients();
  if (!list.some((c) => c.id === state.activeClientId) && list.length) {
    state.activeClientId = list[0].id;
    state.formatFilter = 'all';
  }

  shelf.innerHTML = list
    .map((c) => {
      const active = c.id === state.activeClientId;
      return `
        <button type="button" class="client-pill-card ${active ? 'active' : ''}" data-client-id="${c.id}">
          <img src="${c.logo || c.cover}" alt="${c.nameEn}" class="client-thumb" loading="lazy" referrerpolicy="no-referrer" />
          <div class="client-pill-meta">
            <span class="client-pill-name">${c.nameEn}</span>
            <span class="client-pill-sub">${c.items.length} pieces • ${c.badgeEn || c.industryEn}</span>
          </div>
        </button>
      `;
    })
    .join('');

  shelf.querySelectorAll('.client-pill-card').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      spawnSparkles(e.clientX, e.clientY, 8);
      state.activeClientId = btn.dataset.clientId;
      state.formatFilter = 'all';
      renderClients();
    });
  });

  const activeClient = list.find((c) => c.id === state.activeClientId) || list[0];
  renderClientStage(activeClient);
}

function renderClientStage(client) {
  const stage = document.getElementById('clientStage');
  if (!stage || !client) return;

  const counts = {
    all: client.items.length,
    graphic: client.items.filter((i) => i.type === 'graphic').length,
    carousel: client.items.filter((i) => i.type === 'carousel').length,
    video: client.items.filter((i) => i.type === 'video').length,
    script: client.items.filter((i) => i.type === 'script' || i.type === 'strategy').length
  };

  const filteredItems = client.items.filter((item) => {
    if (state.formatFilter === 'all') return true;
    if (state.formatFilter === 'script') return item.type === 'script' || item.type === 'strategy';
    return item.type === state.formatFilter;
  });

  const pillars = client.pillarsEn || client.pillars;
  const refs = client.referencesEn || client.references;
  const strategyBlock =
    pillars || refs
      ? `
      <div class="strategy-box">
        ${
          pillars
            ? `<h4>🧭 Content Strategy Architecture (5 Strategic Pillars)</h4>
               <div class="pillars-list">
                 ${pillars.map((p) => `<div class="pillar-step">${p}</div>`).join('')}
               </div>`
            : ''
        }
        ${
          refs
            ? `<h4 style="margin-top:${pillars ? '16px' : '0'}">📌 Curated Visual References (Pinterest Moodboards)</h4>
               <div class="ref-links-row">
                 ${refs
                   .map(
                     (r) =>
                       `<a href="${r.url}" target="_blank" rel="noopener noreferrer" class="ref-link-btn">📌 ${r.label} ↗</a>`
                   )
                   .join('')}
               </div>`
            : ''
        }
      </div>
    `
      : '';

  const formatButtons = [
    { key: 'all', label: `All (${counts.all})` },
    counts.graphic ? { key: 'graphic', label: `🎨 Graphics (${counts.graphic})` } : null,
    counts.carousel ? { key: 'carousel', label: `🎠 Carousels (${counts.carousel})` } : null,
    counts.video ? { key: 'video', label: `🎬 HD Videos (${counts.video})` } : null,
    counts.script ? { key: 'script', label: `📝 Scripts & Strategy (${counts.script})` } : null
  ].filter(Boolean);

  stage.innerHTML = `
    <div class="client-banner">
      <span class="client-badge-tag">${client.industryEn}</span>
      <h3 class="client-banner-name">${client.nameEn}</h3>
      <div class="client-banner-role">${client.roleEn}</div>
      <p class="client-banner-summary">${client.summaryEn}</p>
      ${
        client.pendingDesignsNoteEn
          ? `<div class="pending-note">✦ ${client.pendingDesignsNoteEn}</div>`
          : ''
      }
    </div>

    ${strategyBlock}

    <div class="format-filters">
      ${formatButtons
        .map(
          (fb) =>
            `<button type="button" class="fmt-btn ${state.formatFilter === fb.key ? 'active' : ''}" data-fmt="${fb.key}">${fb.label}</button>`
        )
        .join('')}
    </div>

    <div class="work-grid">
      ${filteredItems.map((item, idx) => renderWorkCard(client.id, item, idx)).join('')}
    </div>
  `;

  stage.querySelectorAll('.fmt-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.formatFilter = btn.dataset.fmt;
      renderClientStage(client);
    });
  });

  stage.querySelectorAll('.work-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      spawnSparkles(e.clientX, e.clientY, 10);
      openModal(card.dataset.client, card.dataset.item);
    });
  });
}

function renderWorkCard(clientId, item, idx) {
  const hook = item.hookEn || item.titleEn;
  let mediaHtml = '';

  if (item.type === 'video') {
    mediaHtml = `
      <img src="${item.cover}" alt="${item.titleEn}" loading="lazy" referrerpolicy="no-referrer" />
      <div class="play-overlay-btn"><span class="play-circle">▶</span></div>
      <span class="media-pill-badge">🎬 ${item.tagEn}</span>
    `;
  } else if (item.type === 'carousel') {
    mediaHtml = `
      <img src="${item.slides[0]}" alt="${item.titleEn}" loading="lazy" referrerpolicy="no-referrer" />
      <span class="media-pill-badge">🎠 ${item.tagEn}</span>
      <span class="carousel-count-pill">1 / ${item.slides.length}</span>
    `;
  } else if (item.type === 'graphic' && item.image) {
    mediaHtml = `
      <img src="${item.image}" alt="${item.titleEn}" loading="lazy" referrerpolicy="no-referrer" />
      <span class="media-pill-badge">🎨 ${item.tagEn}</span>
    `;
  } else {
    mediaHtml = `
      <div class="concept-cover-art">
        <span class="cc-tag">✦ ${item.tagEn}</span>
        <p class="cc-quote">${hook}</p>
      </div>
    `;
  }

  return `
    <button type="button" class="work-card" data-client="${clientId}" data-item="${item.id}" style="animation-delay:${idx * 55}ms;">
      <div class="work-media-wrap">
        ${mediaHtml}
      </div>
      <div class="work-card-body">
        <h4 class="work-card-title">${item.titleEn}</h4>
        <p class="work-card-hook">${hook}</p>
        <span class="work-card-cta">Inspect Copy &amp; Art Direction →</span>
      </div>
    </button>
  `;
}

/* ============================================================
   7. INTERACTIVE LIGHTBOX MODAL (VIDEO + CAROUSEL + COPY)
   ============================================================ */
function openModal(clientId, itemId) {
  state.modal = {
    open: true,
    clientId,
    itemId,
    slideIndex: 0,
    tab: 'copy'
  };
  renderModal();
  const modal = document.getElementById('workModal');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('workModal');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  modal.querySelectorAll('video').forEach((v) => v.pause());
  modal.querySelectorAll('iframe').forEach((f) => {
    f.src = 'about:blank';
  });
  state.modal.open = false;
}

function getModalActiveText(item) {
  return state.modal.tab === 'copy'
    ? item.caption || item.hookAr
    : item.artDirection || 'Full visual direction crafted to match client brand guidelines and campaign tone.';
}

function renderModal() {
  const body = document.getElementById('modalBody');
  const client = PORTFOLIO_DATA.clients.find((c) => c.id === state.modal.clientId);
  if (!client || !body) return;
  const itemIdx = client.items.findIndex((i) => i.id === state.modal.itemId);
  const item = client.items[itemIdx] || client.items[0];

  let visualHtml = '';
  if (item.type === 'video' && (item.driveId || item.video)) {
    const isDrive = Boolean(item.driveId) || (item.video && item.video.includes('drive.google.com'));
    if (isDrive) {
      const driveId = item.driveId || (item.video.match(/\/d\/([^/]+)/) || [])[1] || '';
      const embedUrl = `https://drive.google.com/file/d/${driveId}/preview`;
      const viewUrl = `https://drive.google.com/file/d/${driveId}/view`;
      visualHtml = `
        <div class="modal-drive-wrap">
          <iframe
            class="modal-drive-player"
            src="${embedUrl}"
            title="${escapeHtml(item.titleEn)}"
            allow="autoplay; fullscreen"
            allowfullscreen
            loading="eager"
          ></iframe>
          <a class="drive-open-link" href="${viewUrl}" target="_blank" rel="noopener noreferrer">
            ↗ Open Original HD on Google Drive
          </a>
        </div>
      `;
    } else {
      visualHtml = `
        <video controls playsinline poster="${item.cover || ''}">
          <source src="${item.video}" type="video/mp4" />
        </video>
      `;
    }
  } else if (item.type === 'carousel' && item.slides?.length) {
    const cur = state.modal.slideIndex;
    visualHtml = `
      <img src="${item.slides[cur]}" alt="${item.titleEn} — Slide ${cur + 1}" referrerpolicy="no-referrer" />
      <div class="carousel-controls">
        <button type="button" class="car-btn" id="carPrev" aria-label="Previous slide">‹</button>
        <div class="carousel-dots">
          ${item.slides
            .map(
              (_, i) =>
                `<button type="button" class="car-dot ${i === cur ? 'active' : ''}" data-slide="${i}" aria-label="Slide ${i + 1}"></button>`
            )
            .join('')}
        </div>
        <button type="button" class="car-btn" id="carNext" aria-label="Next slide">›</button>
        <span style="font-size:0.82rem;font-weight:700;">${cur + 1} / ${item.slides.length}</span>
      </div>
    `;
  } else if (item.image || item.cover) {
    visualHtml = `<img src="${item.image || item.cover}" alt="${item.titleEn}" referrerpolicy="no-referrer" />`;
  } else {
    visualHtml = `
      <div class="concept-cover-art" style="border-radius:18px; min-height:280px; width:100%;">
        <span class="cc-tag">✦ ${item.tagEn}</span>
        <p class="cc-quote" style="font-size:1.25rem;">${item.hookEn || item.titleEn}</p>
      </div>
    `;
  }

  const activeText = getModalActiveText(item);

  body.innerHTML = `
    <div class="modal-visual-pane">
      ${visualHtml}
    </div>
    <div class="modal-text-pane">
      <div class="modal-client-kicker">
        <span>✦ ${client.nameEn}</span>
        <span>•</span>
        <span>${item.tagEn}</span>
      </div>
      <h3 class="modal-title">${item.titleEn}</h3>
      <p style="font-size:0.85rem; color:var(--beige-soft); line-height:1.6;">${item.hookEn || ''}</p>

      <div class="modal-tabs" role="tablist">
        <button type="button" class="modal-tab-btn ${state.modal.tab === 'copy' ? 'active' : ''}" data-mtab="copy">✍️ Original Copy &amp; Script</button>
        <button type="button" class="modal-tab-btn ${state.modal.tab === 'art' ? 'active' : ''}" data-mtab="art">🎨 Designer Art Direction</button>
      </div>

      <div class="modal-copy-box" id="modalCopyBox">${escapeHtml(activeText)}</div>

      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
        <div style="display:flex; align-items:center; flex-wrap:wrap; gap:8px;">
          <button type="button" class="copy-chip" id="modalCopyBtn">📋 Copy Text</button>
          ${
            item.fbUrl
              ? `<a href="${item.fbUrl}" target="_blank" rel="noopener noreferrer" class="modal-fb-btn">🔥 View Live High-Reach Post ↗</a>`
              : ''
          }
        </div>
        <span class="modal-sheet-ref">📄 ${item.sheetRef || ''}</span>
      </div>

      <div class="modal-footer-nav">
        <button type="button" class="insp-nav-btn" id="modalPrevItem">← Previous</button>
        <span class="insp-counter">${itemIdx + 1} / ${client.items.length}</span>
        <button type="button" class="insp-nav-btn" id="modalNextItem">Next →</button>
      </div>
    </div>
  `;

  body.querySelectorAll('.modal-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.modal.tab = btn.dataset.mtab;
      body.querySelectorAll('.modal-tab-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.mtab === state.modal.tab);
      });
      const box = document.getElementById('modalCopyBox');
      if (box) box.textContent = getModalActiveText(item);
    });
  });

  if (item.type === 'carousel' && item.slides?.length) {
    document.getElementById('carPrev')?.addEventListener('click', () => {
      state.modal.slideIndex = (state.modal.slideIndex - 1 + item.slides.length) % item.slides.length;
      renderModal();
    });
    document.getElementById('carNext')?.addEventListener('click', () => {
      state.modal.slideIndex = (state.modal.slideIndex + 1) % item.slides.length;
      renderModal();
    });
    body.querySelectorAll('.car-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        state.modal.slideIndex = Number(dot.dataset.slide);
        renderModal();
      });
    });
  }

  document.getElementById('modalCopyBtn')?.addEventListener('click', () => {
    copyToClipboard(getModalActiveText(item));
  });

  document.getElementById('modalPrevItem')?.addEventListener('click', () => {
    const prevIdx = (itemIdx - 1 + client.items.length) % client.items.length;
    state.modal.itemId = client.items[prevIdx].id;
    state.modal.slideIndex = 0;
    state.modal.tab = 'copy';
    renderModal();
  });
  document.getElementById('modalNextItem')?.addEventListener('click', () => {
    const nextIdx = (itemIdx + 1) % client.items.length;
    state.modal.itemId = client.items[nextIdx].id;
    state.modal.slideIndex = 0;
    state.modal.tab = 'copy';
    renderModal();
  });
}

function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/* ============================================================
   8. TOAST & CLIPBOARD UTILITIES
   ============================================================ */
let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function copyToClipboard(text) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => showToast('Copied to clipboard ✦'));
  } else {
    showToast('Copied to clipboard ✦');
  }
}

/* ============================================================
   BOOTSTRAPPING
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initMagicCanvas();
  initHeroInteractions();
  initFairyGuide();
  renderCharms();
  initKeychainPhysics();
  renderSneakPeek();
  renderHighReach();
  renderClients();
  initScrollChoreography();

  // High-Reach filter tabs
  document.querySelectorAll('.hr-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.hr-filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.hrFilter = btn.dataset.hr;
      renderHighReach();
    });
  });

  // Mobile menu
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  menuBtn?.addEventListener('click', () => drawer?.classList.toggle('open'));
  drawer?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => drawer.classList.remove('open'));
  });

  // Charm group filter buttons
  document.querySelectorAll('.charm-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.charm-filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.charmGroup = btn.dataset.group;
      renderCharms();
    });
  });

  // Industry filter tabs
  document.querySelectorAll('.ind-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.ind-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.industryFilter = btn.dataset.cat;
      renderClients();
    });
  });

  // About pillar quick jumps
  document.querySelectorAll('[data-filter-jump]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      spawnSparkles(e.clientX, e.clientY, 10);
      const cat = btn.dataset.filterJump;
      state.industryFilter = cat;
      document.querySelectorAll('.ind-tab').forEach((b) => {
        b.classList.toggle('active', b.dataset.cat === cat);
      });
      renderClients();
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Modal close + backdrop + keyboard shortcuts
  document.getElementById('modalClose')?.addEventListener('click', closeModal);
  document.getElementById('workModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'workModal') closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (!state.modal.open) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight') document.getElementById('carNext')?.click();
    if (e.key === 'ArrowLeft') document.getElementById('carPrev')?.click();
  });
});
