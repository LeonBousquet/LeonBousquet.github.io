'use strict';

/* =====================================================================
 * Snake — architecture MVC
 *  - Model      : état du jeu et règles (aucun accès au DOM)
 *  - View       : rendu canvas, HUD, overlay, effets visuels
 *  - Sound      : effets sonores (WebAudio) et musique du mode fête
 *  - Controller : boucle de jeu, entrées clavier / tactiles, réglages
 * ===================================================================== */

const { t } = window.I18N;

const COLS = 20;
const ROWS = 20;

const DIRS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

const MODES = {
  classic: { wrap: false, maze: false, desc: 'Walls are deadly. The original experience.' },
  wrap: { wrap: true, maze: false, desc: 'Go through an edge to come out the other side.' },
  maze: { wrap: false, maze: true, desc: 'Walls plus obstacles. Watch your turns!' },
};

const SPEEDS = {
  slow: { tick: 150, points: 5 },
  normal: { tick: 110, points: 10 },
  fast: { tick: 75, points: 15 },
};

const SKINS = {
  green: { head: '#b5f26b', tail: '#2e8b3a' },
  red: { head: '#ff8a7a', tail: '#a31d1d' },
  blue: { head: '#8fd0ff', tail: '#1f4fbf' },
  party: { party: true },
};

const BONUS_EVERY = 5;      // un bonus toutes les 5 pommes
const BONUS_LIFETIME = 45;  // durée de vie du bonus, en ticks
const MIN_SPEED_RATIO = 0.55;

// Accès au localStorage protégé (navigation privée, stockage bloqué...)
const store = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch { /* stockage indisponible : on ignore */ }
  },
};

const cellKey = (p) => p.x + ',' + p.y;
const pick = (value, allowed, fallback) => (value in allowed ? value : fallback);

function buildMaze() {
  const walls = [];
  const hLine = (y, x1, x2) => { for (let x = x1; x <= x2; x++) walls.push({ x, y }); };
  const vLine = (x, y1, y2) => { for (let y = y1; y <= y2; y++) walls.push({ x, y }); };
  // quatre "équerres" dans les coins, le centre reste libre pour le départ
  hLine(4, 3, 7); vLine(3, 5, 7);
  hLine(4, 12, 16); vLine(16, 5, 7);
  hLine(15, 3, 7); vLine(3, 12, 14);
  hLine(15, 12, 16); vLine(16, 12, 14);
  return walls;
}

/* ===================================================================== */

class Model {
  constructor() {
    const saved = store.get('snake.settings', {});
    this.settings = {
      mode: pick(saved.mode, MODES, 'classic'),
      speed: pick(saved.speed, SPEEDS, 'normal'),
      skin: pick(saved.skin, SKINS, 'green'),
    };

    this.bests = store.get('snake.bests', null);
    if (!this.bests) {
      // reprise de l'ancien record (1 point par pomme à l'époque)
      const legacy = Number(store.get('highScore', 0)) || 0;
      this.bests = legacy > 0 ? { 'classic-normal': legacy * SPEEDS.normal.points } : {};
    }

    this.reset();
  }

  reset() {
    const cx = COLS >> 1;
    const cy = ROWS >> 1;
    this.snake = [{ x: cx, y: cy }, { x: cx - 1, y: cy }, { x: cx - 2, y: cy }];
    this.prevSnake = this.snake;
    this.dir = DIRS.right;
    this.queue = [];
    this.grow = 0;
    this.score = 0;
    this.eaten = 0;
    this.alive = true;
    this.newRecord = false;
    this.walls = MODES[this.settings.mode].maze ? buildMaze() : [];
    this.wallSet = new Set(this.walls.map(cellKey));
    this.bonus = null;
    this.food = null;
    this.food = this.randomFreeCell();
  }

  saveSettings() {
    store.set('snake.settings', this.settings);
  }

  get bestKey() {
    return this.settings.mode + '-' + this.settings.speed;
  }

  get best() {
    return this.bests[this.bestKey] || 0;
  }

  // la vitesse augmente progressivement avec le nombre de pommes mangées
  get tickMs() {
    const ratio = Math.max(MIN_SPEED_RATIO, 1 - this.eaten * 0.015);
    return Math.round(SPEEDS[this.settings.speed].tick * ratio);
  }

  // les changements de direction sont mis en file pour ne perdre aucune touche
  // (ex : haut puis gauche très rapidement) sans jamais pouvoir faire demi-tour
  queueDirection(name) {
    const d = DIRS[name];
    const last = this.queue.length ? this.queue[this.queue.length - 1] : this.dir;
    if (this.queue.length >= 3) return false;
    if (d === last || (d.x === -last.x && d.y === -last.y)) return false;
    this.queue.push(d);
    return true;
  }

  // choisit une case libre au hasard (null si le plateau est plein)
  randomFreeCell() {
    const taken = new Set(this.wallSet);
    this.snake.forEach((p) => taken.add(cellKey(p)));
    if (this.food) taken.add(cellKey(this.food));
    if (this.bonus) taken.add(cellKey(this.bonus));
    const free = [];
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        if (!taken.has(x + ',' + y)) free.push({ x, y });
      }
    }
    return free.length ? free[Math.floor(Math.random() * free.length)] : null;
  }

  addScore(points) {
    this.score += points;
    if (this.score > this.best) {
      this.bests[this.bestKey] = this.score;
      this.newRecord = true;
      store.set('snake.bests', this.bests);
    }
  }

  // avance le serpent d'une case ; renvoie la liste des événements survenus
  step() {
    const events = [];
    if (this.queue.length) this.dir = this.queue.shift();

    const head = this.snake[0];
    let x = head.x + this.dir.x;
    let y = head.y + this.dir.y;

    if (MODES[this.settings.mode].wrap) {
      x = (x + COLS) % COLS;
      y = (y + ROWS) % ROWS;
    }

    const next = { x, y };
    const eatsFood = this.food && x === this.food.x && y === this.food.y;
    const eatsBonus = this.bonus && x === this.bonus.x && y === this.bonus.y;

    // la queue libère sa case pendant ce tick, sauf si le serpent grandit
    const growing = this.grow > 0 || eatsFood || eatsBonus;
    const body = growing ? this.snake : this.snake.slice(0, -1);
    const hitsWall = x < 0 || x >= COLS || y < 0 || y >= ROWS || this.wallSet.has(cellKey(next));
    const hitsSelf = body.some((p) => p.x === x && p.y === y);

    if (hitsWall || hitsSelf) {
      this.alive = false;
      this.prevSnake = this.snake;
      events.push({ type: 'die' });
      return events;
    }

    this.prevSnake = this.snake;
    this.snake = [next, ...this.snake];

    const points = SPEEDS[this.settings.speed].points;

    if (eatsFood) {
      this.grow += 2;
      this.eaten++;
      this.addScore(points);
      events.push({ type: 'eat', x, y, points });
    }
    if (eatsBonus) {
      this.grow += 3;
      this.addScore(points * 5);
      events.push({ type: 'bonus', x, y, points: points * 5 });
      this.bonus = null;
    }

    if (this.grow > 0) this.grow--;
    else this.snake.pop();

    if (eatsFood) {
      this.food = null;
      this.food = this.randomFreeCell();
      if (!this.food) {
        this.alive = false;
        events.push({ type: 'win' });
        return events;
      }
      if (this.eaten % BONUS_EVERY === 0 && !this.bonus) {
        const cell = this.randomFreeCell();
        if (cell) {
          this.bonus = { ...cell, ttl: BONUS_LIFETIME };
          events.push({ type: 'bonusSpawn' });
        }
      }
    }

    if (this.bonus && !eatsBonus && --this.bonus.ttl <= 0) {
      this.bonus = null;
    }

    return events;
  }
}

/* ===================================================================== */

const hexToRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mixRgb = (a, b, t) => 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',') + ')';

class View {
  constructor() {
    this.board = document.getElementById('board');
    this.canvas = document.getElementById('canvas');
    this.ctx = this.canvas.getContext('2d');
    this.overlay = document.getElementById('overlay');
    this.overlayTitle = document.getElementById('overlayTitle');
    this.overlayText = document.getElementById('overlayText');
    this.overlayHint = document.getElementById('overlayHint');
    this.overlayBadge = document.getElementById('overlayBadge');
    this.playBtn = document.getElementById('playBtn');
    this.pauseBtn = document.getElementById('pauseBtn');
    this.muteBtn = document.getElementById('muteBtn');
    this.dpad = document.getElementById('dpad');
    this.modeSet = document.getElementById('modeSet');
    this.speedSet = document.getElementById('speedSet');
    this.modeDesc = document.getElementById('modeDesc');
    this.hud = {
      score: document.getElementById('score'),
      length: document.getElementById('length'),
      best: document.getElementById('best'),
    };
    this.hudValues = {};

    this.isTouch = window.matchMedia('(pointer: coarse)').matches;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.particles = [];
    this.popups = [];
    this.shake = 0;
    this.flash = 0;

    this.skinRgb = {};
    for (const [name, skin] of Object.entries(SKINS)) {
      if (!skin.party) this.skinRgb[name] = { head: hexToRgb(skin.head), tail: hexToRgb(skin.tail) };
    }

    this.resize();
    new ResizeObserver(() => this.resize()).observe(this.board);
  }

  resize() {
    const size = this.canvas.clientWidth;
    if (!size) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    this.size = size;
    this.cell = size / COLS;
    this.canvas.width = Math.round(size * dpr);
    this.canvas.height = Math.round(size * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.buildBackground(dpr);
  }

  // damier pré-rendu une seule fois (redessiné uniquement au redimensionnement)
  buildBackground(dpr) {
    const bg = document.createElement('canvas');
    bg.width = this.canvas.width;
    bg.height = this.canvas.height;
    const g = bg.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.fillStyle = '#002b36';
    g.fillRect(0, 0, this.size, this.size);
    g.fillStyle = '#03323e';
    for (let y = 0; y < ROWS; y++) {
      for (let x = (y % 2); x < COLS; x += 2) {
        g.fillRect(x * this.cell, y * this.cell, this.cell, this.cell);
      }
    }
    this.background = bg;
  }

  /* ---------- DOM ---------- */

  setHud(name, value) {
    if (this.hudValues[name] === value) return;
    const bump = this.hudValues[name] !== undefined && value > this.hudValues[name];
    this.hudValues[name] = value;
    const el = this.hud[name];
    el.textContent = value;
    if (bump && !this.reducedMotion) {
      el.classList.remove('bump');
      void el.offsetWidth; // relance l'animation
      el.classList.add('bump');
    }
  }

  updateHud(model) {
    this.setHud('score', model.score);
    this.setHud('length', model.snake.length);
    this.setHud('best', model.best);
  }

  showOverlay({ title, text, button, hint = '', badge = false }) {
    this.overlayTitle.textContent = title;
    this.overlayText.innerHTML = text;
    this.playBtn.textContent = button;
    this.overlayHint.textContent = hint;
    this.overlayBadge.classList.toggle('is-hidden', !badge);
    this.overlay.classList.remove('is-closed');
    this.pauseBtn.classList.add('is-hidden');
  }

  hideOverlay() {
    this.overlay.classList.add('is-closed');
    this.pauseBtn.classList.toggle('is-hidden', !this.isTouch);
  }

  lockSettings(locked) {
    this.modeSet.disabled = locked;
    this.speedSet.disabled = locked;
  }

  syncSettings(settings) {
    for (const [name, value] of Object.entries(settings)) {
      const input = document.querySelector(`input[name="${name}"][value="${value}"]`);
      if (input) input.checked = true;
    }
    this.modeDesc.textContent = t(MODES[settings.mode].desc);
  }

  setMuted(muted) {
    this.muteBtn.setAttribute('aria-pressed', String(muted));
  }

  /* ---------- Effets ---------- */

  burst(gx, gy, color, count) {
    if (this.reducedMotion) return;
    const cx = (gx + 0.5) * this.cell;
    const cy = (gy + 0.5) * this.cell;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (0.05 + Math.random() * 0.15) * this.cell;
      this.particles.push({
        x: cx, y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        size: this.cell * (0.08 + Math.random() * 0.1),
        color,
      });
    }
  }

  popup(gx, gy, text, color) {
    this.popups.push({ x: (gx + 0.5) * this.cell, y: (gy + 0.5) * this.cell, text, color, life: 1 });
  }

  hit() {
    this.shake = this.reducedMotion ? 0 : 1;
    this.flash = 1;
  }

  updateEffects(dt) {
    const f = dt / 16.67;
    for (const p of this.particles) {
      p.x += p.vx * f;
      p.y += p.vy * f;
      p.vx *= 0.94;
      p.vy *= 0.94;
      p.life -= 0.03 * f;
    }
    this.particles = this.particles.filter((p) => p.life > 0);
    for (const p of this.popups) {
      p.y -= 0.6 * f;
      p.life -= 0.022 * f;
    }
    this.popups = this.popups.filter((p) => p.life > 0);
    this.shake = Math.max(0, this.shake - 0.04 * f);
    this.flash = Math.max(0, this.flash - 0.06 * f);
  }

  /* ---------- Rendu ---------- */

  render(model, alpha, now) {
    const ctx = this.ctx;
    const c = this.cell;
    if (!c) return;

    ctx.save();
    if (this.shake > 0) {
      const amp = this.shake * c * 0.4;
      ctx.translate((Math.random() - 0.5) * amp, (Math.random() - 0.5) * amp);
    }

    ctx.drawImage(this.background, 0, 0, this.size, this.size);
    this.drawWalls(model.walls);
    if (model.food) this.drawApple(model.food, now);
    if (model.bonus) this.drawBonus(model.bonus, now);
    this.drawSnake(model, alpha, now);
    this.drawParticles();
    ctx.restore();

    if (this.flash > 0) {
      ctx.fillStyle = `rgba(220, 50, 47, ${this.flash * 0.35})`;
      ctx.fillRect(0, 0, this.size, this.size);
    }
  }

  roundRect(x, y, w, h, r) {
    const ctx = this.ctx;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
    else ctx.rect(x, y, w, h);
  }

  drawWalls(walls) {
    const ctx = this.ctx;
    const c = this.cell;
    for (const w of walls) {
      this.roundRect(w.x * c + 1, w.y * c + 1, c - 2, c - 2, c * 0.2);
      ctx.fillStyle = '#4d6770';
      ctx.fill();
      this.roundRect(w.x * c + 1, w.y * c + 1, c - 2, c * 0.35, c * 0.2);
      ctx.fillStyle = '#6b8891';
      ctx.fill();
    }
  }

  drawApple(food, now) {
    const ctx = this.ctx;
    const c = this.cell;
    const r = c * 0.36 * (1 + Math.sin(now / 180) * 0.06);
    const cx = (food.x + 0.5) * c;
    const cy = (food.y + 0.55) * c;

    ctx.fillStyle = 'rgba(220, 50, 47, 0.18)';
    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#e0453a';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.beginPath();
    ctx.arc(cx - r * 0.35, cy - r * 0.3, r * 0.25, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#6b4320';
    ctx.lineWidth = Math.max(1, r * 0.16);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, cy - r * 0.8);
    ctx.lineTo(cx + r * 0.12, cy - r * 1.15);
    ctx.stroke();

    ctx.fillStyle = '#7ccf45';
    ctx.beginPath();
    ctx.ellipse(cx + r * 0.42, cy - r * 1.0, r * 0.36, r * 0.16, -0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  drawBonus(bonus, now) {
    const ctx = this.ctx;
    const c = this.cell;
    // clignote quand il va disparaître
    if (bonus.ttl < 12 && Math.floor(now / 120) % 2) return;

    const cx = (bonus.x + 0.5) * c;
    const cy = (bonus.y + 0.5) * c;
    const r = c * 0.42;
    const spin = now / 600;

    ctx.strokeStyle = 'rgba(242, 193, 78, 0.75)';
    ctx.lineWidth = Math.max(1.5, c * 0.07);
    ctx.beginPath();
    ctx.arc(cx, cy, c * 0.62, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (bonus.ttl / BONUS_LIFETIME));
    ctx.stroke();

    ctx.fillStyle = '#f2c14e';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 ? r * 0.45 : r;
      const a = spin + (i * Math.PI) / 5 - Math.PI / 2;
      ctx.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
    }
    ctx.closePath();
    ctx.fill();
  }

  segmentColor(skin, i, n, now) {
    if (SKINS[skin].party) {
      return `hsl(${(now / 6 + i * 22) % 360}, 90%, 62%)`;
    }
    const rgb = this.skinRgb[skin];
    return mixRgb(rgb.head, rgb.tail, n > 1 ? i / (n - 1) : 0);
  }

  drawSnake(model, alpha, now) {
    const ctx = this.ctx;
    const c = this.cell;
    const n = model.snake.length;

    // position interpolée de chaque segment entre le tick précédent et l'actuel
    const pts = model.snake.map((p, i) => {
      const q = model.prevSnake[i] || p;
      let dx = p.x - q.x;
      let dy = p.y - q.y;
      if (dx > 1) dx -= COLS; else if (dx < -1) dx += COLS;
      if (dy > 1) dy -= ROWS; else if (dy < -1) dy += ROWS;
      return { x: (q.x + dx * alpha + 0.5) * c, y: (q.y + dy * alpha + 0.5) * c };
    });
    const linked = (a, b) => Math.abs(a.x - b.x) <= c * 1.5 && Math.abs(a.y - b.y) <= c * 1.5;

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // contour sombre
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.lineWidth = c * 0.92;
    ctx.beginPath();
    pts.forEach((p, i) => {
      if (i === 0 || !linked(pts[i - 1], p)) ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x, p.y);
    });
    ctx.stroke();

    // corps, de la queue vers la tête
    ctx.lineWidth = c * 0.76;
    for (let i = n - 1; i >= 1; i--) {
      const color = this.segmentColor(model.settings.skin, i, n, now);
      if (linked(pts[i], pts[i - 1])) {
        ctx.strokeStyle = color;
        ctx.beginPath();
        ctx.moveTo(pts[i].x, pts[i].y);
        ctx.lineTo(pts[i - 1].x, pts[i - 1].y);
        ctx.stroke();
      } else {
        // segment coupé par le bord (mode sans murs) : simple rond
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(pts[i].x, pts[i].y, c * 0.38, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // tête
    const head = pts[0];
    ctx.fillStyle = this.segmentColor(model.settings.skin, 0, n, now);
    ctx.beginPath();
    ctx.arc(head.x, head.y, c * 0.44, 0, Math.PI * 2);
    ctx.fill();

    this.drawEyes(head, model.dir, model.alive, now);
  }

  drawEyes(head, dir, alive, now) {
    const ctx = this.ctx;
    const c = this.cell;
    const px = -dir.y;
    const py = dir.x;
    const blink = alive && now % 3200 < 120;

    for (const side of [-1, 1]) {
      const ex = head.x + dir.x * c * 0.14 + px * side * c * 0.2;
      const ey = head.y + dir.y * c * 0.14 + py * side * c * 0.2;

      if (!alive) {
        const s = c * 0.1;
        ctx.strokeStyle = '#102a30';
        ctx.lineWidth = Math.max(1.5, c * 0.06);
        ctx.beginPath();
        ctx.moveTo(ex - s, ey - s); ctx.lineTo(ex + s, ey + s);
        ctx.moveTo(ex + s, ey - s); ctx.lineTo(ex - s, ey + s);
        ctx.stroke();
        continue;
      }

      ctx.fillStyle = '#fff';
      ctx.beginPath();
      if (blink) ctx.ellipse(ex, ey, c * 0.12, c * 0.03, Math.atan2(py, px), 0, Math.PI * 2);
      else ctx.arc(ex, ey, c * 0.12, 0, Math.PI * 2);
      ctx.fill();

      if (!blink) {
        ctx.fillStyle = '#102a30';
        ctx.beginPath();
        ctx.arc(ex + dir.x * c * 0.04, ey + dir.y * c * 0.04, c * 0.065, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  drawParticles() {
    const ctx = this.ctx;
    for (const p of this.particles) {
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `${Math.round(this.cell * 0.7)}px Silkscreen, monospace`;
    for (const p of this.popups) {
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.5));
      ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
      ctx.fillText(p.text, p.x + 1, p.y + 2);
      ctx.fillStyle = p.color;
      ctx.fillText(p.text, p.x, p.y);
    }
    ctx.globalAlpha = 1;
  }
}

/* ===================================================================== */

class Sound {
  constructor() {
    this.muted = store.get('snake.muted', false) === true;
    this.audio = null;
    this.music = null;
    this.tracks = ['music/mario.mp3', 'music/crazyFrog.mp3'];
  }

  // l'AudioContext doit être créé après une interaction de l'utilisateur
  unlock() {
    if (!this.audio) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.audio = new AudioCtx();
    }
    if (this.audio && this.audio.state === 'suspended') this.audio.resume();
  }

  tone(from, to, duration, { type = 'square', volume = 0.06, delay = 0 } = {}) {
    if (this.muted || !this.audio) return;
    const t = this.audio.currentTime + delay;
    const osc = this.audio.createOscillator();
    const gain = this.audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, t);
    osc.frequency.exponentialRampToValueAtTime(to, t + duration);
    gain.gain.setValueAtTime(volume, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(gain).connect(this.audio.destination);
    osc.start(t);
    osc.stop(t + duration + 0.02);
  }

  start() {
    this.tone(392, 392, 0.08);
    this.tone(784, 784, 0.12, { delay: 0.09 });
  }

  eat() {
    this.tone(520, 900, 0.08);
  }

  bonusSpawn() {
    this.tone(1200, 1600, 0.06, { type: 'triangle', volume: 0.05 });
    this.tone(1600, 2000, 0.06, { type: 'triangle', volume: 0.05, delay: 0.07 });
  }

  bonus() {
    [523, 659, 784, 1047].forEach((f, i) => this.tone(f, f, 0.09, { delay: i * 0.06 }));
  }

  die() {
    this.tone(330, 55, 0.55, { type: 'sawtooth', volume: 0.08 });
  }

  win() {
    [523, 659, 784, 1047, 784, 1047].forEach((f, i) => this.tone(f, f, 0.14, { delay: i * 0.12 }));
  }

  playMusic() {
    if (this.muted) return;
    if (!this.music) {
      this.music = new Audio();
      this.music.loop = true;
      this.music.volume = 0.35;
    }
    if (!this.music.src) {
      this.music.src = this.tracks[Math.floor(Math.random() * this.tracks.length)];
    }
    this.music.play().catch(() => {});
  }

  stopMusic(rewind = false) {
    if (!this.music) return;
    this.music.pause();
    if (rewind) this.music.removeAttribute('src');
  }

  toggleMute() {
    this.muted = !this.muted;
    store.set('snake.muted', this.muted);
    if (this.muted) this.stopMusic();
    return this.muted;
  }
}

/* ===================================================================== */

const KEYMAP = {
  ArrowUp: 'up', KeyW: 'up',
  ArrowDown: 'down', KeyS: 'down',
  ArrowLeft: 'left', KeyA: 'left',
  ArrowRight: 'right', KeyD: 'right',
};

const RESTART_GUARD_MS = 450;

class Controller {
  constructor(model, view, sound) {
    this.model = model;
    this.view = view;
    this.sound = sound;
    this.state = 'ready'; // ready | running | paused | over
    this.acc = 0;
    this.last = performance.now();
    this.endedAt = -Infinity;
    this.swipe = null;

    this.view.syncSettings(model.settings);
    this.view.setMuted(sound.muted);
    this.view.updateHud(model);
    this.showReady();
    this.bindInputs();

    requestAnimationFrame(this.frame);
  }

  /* ---------- Boucle de jeu (pas de temps fixe + interpolation) ---------- */

  frame = (now) => {
    const dt = Math.min(now - this.last, 250);
    this.last = now;

    if (this.state === 'running') {
      this.acc += dt;
      while (this.state === 'running' && this.acc >= this.model.tickMs) {
        this.acc -= this.model.tickMs;
        this.tick();
      }
    }

    const alpha = this.state === 'over' ? 1 : Math.min(1, this.acc / this.model.tickMs);
    this.view.updateEffects(dt);
    this.view.render(this.model, alpha, now);
    requestAnimationFrame(this.frame);
  };

  tick() {
    const model = this.model;
    for (const ev of model.step()) {
      switch (ev.type) {
        case 'eat':
          this.sound.eat();
          this.view.burst(ev.x, ev.y, '#ff6b5e', 14);
          this.view.popup(ev.x, ev.y, '+' + ev.points, '#ffffff');
          break;
        case 'bonus':
          this.sound.bonus();
          this.view.burst(ev.x, ev.y, '#f2c14e', 26);
          this.view.popup(ev.x, ev.y, '+' + ev.points, '#f2c14e');
          break;
        case 'bonusSpawn':
          this.sound.bonusSpawn();
          break;
        case 'die':
          this.sound.die();
          this.view.hit();
          this.end('over');
          break;
        case 'win':
          this.sound.win();
          this.end('won');
          break;
      }
    }
    this.view.updateHud(model);
  }

  /* ---------- États ---------- */

  start() {
    if (performance.now() - this.endedAt < RESTART_GUARD_MS) return false;
    this.sound.unlock();
    this.model.reset();
    this.acc = 0;
    this.state = 'running';
    this.view.updateHud(this.model);
    this.view.hideOverlay();
    this.view.lockSettings(true);
    this.sound.start();
    this.sound.stopMusic(true);
    this.updateMusic();
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    return true;
  }

  pause() {
    if (this.state !== 'running') return;
    this.state = 'paused';
    this.sound.stopMusic();
    this.showPaused();
  }

  showPaused() {
    this.view.showOverlay({
      title: t('Paused'),
      text: `${t('Score')} <strong>${this.model.score}</strong>`,
      button: t('Resume'),
      hint: this.view.isTouch ? '' : t('Press Space to resume'),
    });
  }

  resume() {
    if (this.state !== 'paused') return;
    this.sound.unlock();
    this.state = 'running';
    this.view.hideOverlay();
    this.updateMusic();
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  }

  end(result) {
    this.state = 'over';
    this.endedAt = performance.now();
    this.acc = 0;
    this.sound.stopMusic(true);
    this.view.lockSettings(false);

    this.result = result;
    this.showEnd();
    // focus différé pour éviter qu'une touche encore enfoncée ne relance la partie
    setTimeout(() => {
      if (this.state === 'over') this.view.playBtn.focus({ preventScroll: true });
    }, RESTART_GUARD_MS);
  }

  showEnd() {
    const model = this.model;
    this.view.showOverlay({
      title: this.result === 'won' ? t('You win!') : t('Game over'),
      text: `${t('Score')} <strong>${model.score}</strong> · ${t('Best')} <strong>${model.best}</strong><br>${t('Length')} ${model.snake.length}`,
      button: t('Play again'),
      hint: this.view.isTouch ? '' : t('Press Space to play again'),
      badge: model.newRecord,
    });
  }

  showReady() {
    this.state = 'ready';
    this.acc = 0;
    this.view.lockSettings(false);
    this.view.showOverlay({
      title: 'Snake',
      text: t('Eat the apples, grow longer, and don’t bite your own tail.'),
      button: t('Play'),
      hint: this.view.isTouch ? t('Swipe on the board or use the pad') : t('Press Space or an arrow key to start'),
    });
  }

  // réaffiche les textes générés en JS dans la nouvelle langue
  refreshLanguage() {
    this.view.syncSettings(this.model.settings);
    if (this.state === 'ready') this.showReady();
    else if (this.state === 'paused') this.showPaused();
    else if (this.state === 'over') this.showEnd();
  }

  primaryAction() {
    if (this.state === 'running') this.pause();
    else if (this.state === 'paused') this.resume();
    else this.start();
  }

  steer(dir) {
    if (this.state === 'running') {
      this.model.queueDirection(dir);
    } else if ((this.state === 'ready' || this.state === 'over') && this.start()) {
      this.model.queueDirection(dir);
    }
  }

  updateMusic() {
    if (this.state === 'running' && SKINS[this.model.settings.skin].party) this.sound.playMusic();
    else this.sound.stopMusic();
  }

  toggleMute() {
    this.sound.unlock();
    this.view.setMuted(this.sound.toggleMute());
    this.updateMusic();
  }

  changeSetting(name, value) {
    const model = this.model;
    model.settings[name] = value;
    model.saveSettings();
    this.view.syncSettings(model.settings);

    if (name === 'skin') {
      this.updateMusic();
    } else if (this.state === 'ready' || this.state === 'over') {
      // nouveau mode / nouvelle vitesse : on prépare un plateau propre
      model.reset();
      this.view.updateHud(model);
      this.showReady();
    }
  }

  /* ---------- Entrées ---------- */

  bindInputs() {
    const view = this.view;

    window.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const inForm = e.target instanceof HTMLInputElement;
      const dir = KEYMAP[e.code];

      if (dir) {
        // dans les réglages, on laisse les flèches naviguer entre les options
        if (inForm && this.state !== 'running') return;
        e.preventDefault();
        this.steer(dir);
        return;
      }

      switch (e.code) {
        case 'Space':
        case 'Enter':
        case 'NumpadEnter':
          e.preventDefault();
          if (!e.repeat) this.primaryAction();
          break;
        case 'KeyP':
        case 'Escape':
          if (this.state === 'running' || this.state === 'paused') {
            e.preventDefault();
            this.primaryAction();
          }
          break;
        case 'KeyM':
          this.toggleMute();
          break;
      }
    });

    view.playBtn.addEventListener('click', () => this.primaryAction());
    view.pauseBtn.addEventListener('click', () => this.pause());
    view.muteBtn.addEventListener('click', () => this.toggleMute());

    document.querySelectorAll('.panel input[type="radio"]').forEach((input) => {
      input.addEventListener('change', () => this.changeSetting(input.name, input.value));
    });

    document.addEventListener('langchange', () => this.refreshLanguage());

    // pause automatique quand on quitte l'onglet ou la fenêtre
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.pause(); });
    window.addEventListener('blur', () => this.pause());

    // swipe sur le plateau (on peut enchaîner plusieurs virages sans lever le doigt)
    const board = view.board;
    board.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') return;
      this.swipe = { x: e.clientX, y: e.clientY };
    });
    board.addEventListener('pointermove', (e) => {
      if (!this.swipe || this.state !== 'running') return;
      const dx = e.clientX - this.swipe.x;
      const dy = e.clientY - this.swipe.y;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 22) return;
      this.model.queueDirection(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
      this.swipe = { x: e.clientX, y: e.clientY };
    });
    const endSwipe = () => { this.swipe = null; };
    board.addEventListener('pointerup', endSwipe);
    board.addEventListener('pointercancel', endSwipe);

    // pavé directionnel tactile
    view.dpad.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        btn.classList.add('pressed');
        this.steer(btn.dataset.dir);
      });
      const release = () => btn.classList.remove('pressed');
      btn.addEventListener('pointerup', release);
      btn.addEventListener('pointerleave', release);
      btn.addEventListener('pointercancel', release);
    });
  }
}

const app = new Controller(new Model(), new View(), new Sound());
