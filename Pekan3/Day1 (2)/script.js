'use strict'
// const canvas = document.getElementById('canvas')
// const ctx = canvas.getContext('2d')

const state = {
    config: {
        cols: 48, rows: 30, cell: 20,
        tickMs: 250,
        ticksPerSecond: 4,
        startLength: 6,
        pelletMin: 3, pelletMax: 5,
        spawnEveryTicks: 12,
        pelletLifeTicks: 20,
        historySize: 21,
        highscoreKey: 'pythons_highscore'
    },

    mode: 'idle',
    playerName: '',
    timerId: null,

    snake: [],
    dir: 'right',
    pellets: [],
    tick: 0,

    inputQueue: [],
    history:[],
}

const cfg = state.config

const DIRS = {
    up: { x: 0, y: -1 },
    down: { x: 0, y: 1 },
    left: { x: -1, y: 0 },
    right: { x: 1, y: 0 },
}

const KEY_TO_DIR = {
    ArrowUp: 'up', KeyW: 'up',
    ArrowDown: 'down', KeyS: 'down',
    ArrowLeft: 'left', KeyA: 'left',
    ArrowRight: 'right', KeyD: 'right',
}

// ELEMEN DOM
const $ = (id) => document.getElementById(id)

const instrunctionsEl = $('instructions'), gameEl = $('game')
const startForm = $('start-form'), nameInput = $('player-name'), playBtn = $('play-btn')
const canvas = $('canvas'), ctx = canvas.getContext('2d')
const hudName = $('hud-name'), hudTime = $('hud-time'), hudScore = $('hud-score'), hudHigh = $('hud-high')
const gameOverEl = $('gameover'), goScore = $('go-score'), goHigh = $('go-high'), againBtn = $('again-btn')
const rewindBtn = $('rewind-btn'), rewindPanel = $('rewind-panel')
const seeker = $('seeker'), seekOut = $('seek-out'), resumeBtn = $('resume-btn'), cancelBtn = $('cancel-btn')

// SNAPSHOT
function takeSnapshot() {
    return {
        snake: state.snake.map((c) => ({ x: c.x, y: c.y })),
        dir: state.dir,
        pellets: state.pellets.map((p) => ({ x: p.x, y: p.y, expiresAt: p.expiresAt })),
        tick: state.tick
    }
}

function restoreSnapshot(snap) {
  state.snake = snap.snake.map((c) => ({ x: c.x, y: c.y }));
  state.dir = snap.dir;
  state.pellets = snap.pellets.map((p) => ({ x: p.x, y: p.y, expiresAt: p.expiresAt }));
  state.tick = snap.tick;
}


// HIGHSCORE
function loadHighscore() {
    try {
        const data = JSON.parse(localStorage.getItem(cfg.highscoreKey))
        if (data && typeof data.score === 'number') return data
    } catch (e) {}
    return { name: '-', score: 0 }
}

function saveHighscore(data) {
    try {
        localStorage.setItem(cfg.highscoreKey, JSON.stringify(data))
    } catch (e) {

    }
}

// PELLET
function spawnPellet() {
    const taken = new Set()
    state.snake.forEach((c) => taken.add(c.x + ',' + c.y))
    state.pellets.forEach((p) => taken.add(p.x + ',' + p.y))

    const free = []
    for (let y = 0; y < cfg.rows; y++) {
        for (let x = 0; x < cfg.cols; x++) {
            if (!taken.has(x + ',' + y)) free.push({ x, y })
        }
    }

    if (free.length === 0) return
    const cell = free[Math.floor(Math.random() * free.length)]
    state.pellets.push({x: cell.x, y: cell.y, expiresAt: state.tick + cfg.pelletLifeTicks})
}

function topUpPellets() {
    while (state.pellets.length < cfg.pelletMin) spawnPellet();
}

// GAME
function startLoop() {
    clearInterval(state.timerId)
    state.timerId = setInterval(step, cfg.tickMs)
}

function newGame() {
    const midX = Math.floor(cfg.cols / 2), midY = Math.floor(cfg.rows / 2)
    state.snake = []
    for (let i = 0; i < cfg.startLength; i++) state.snake.push({ x: midX -1, y:midY });
    state.dir = 'right';
    state.pellets = []
    state.tick = 0
    state.inputQueue = []
    topUpPellets()
    state.history = [takeSnapshot()]

    gameOverEl.hidden = true
    rewindPanel.hidden = true
    rewindBtn.disabled = false

    state.mode = 'playing'

    render(state);
    updateHud(state)
    startLoop()
}

function queueDirection(name) {
  const q = state.inputQueue;
  const last = q.length ? q[q.length - 1] : state.dir;
  const a = DIRS[last], b = DIRS[name];
  if (name === last) return;
  if (a.x + b.x === 0 && a.y + b.y === 0) return;
  if (q.length < 2) q.push(name);
}

function step() {
  if (state.inputQueue.length) state.dir = state.inputQueue.shift();

  const d = DIRS[state.dir];
  const head = state.snake[0];
  const next = {
    x: (head.x + d.x + cfg.cols) % cfg.cols,
    y: (head.y + d.y + cfg.rows) % cfg.rows
  };

  const pelletIdx = state.pellets.findIndex((p) => p.x === next.x && p.y === next.y);
  const growing = pelletIdx !== -1;

  const body = growing ? state.snake : state.snake.slice(0, -1);
  if (body.some((c) => c.x === next.x && c.y === next.y)) {
    endGame();
    return;
  }

  state.snake.unshift(next);
  if (growing) state.pellets.splice(pelletIdx, 1);
  else state.snake.pop();

  state.tick++;
  state.pellets = state.pellets.filter((p) => p.expiresAt > state.tick);
  if (state.tick % cfg.spawnEveryTicks === 0 && state.pellets.length < cfg.pelletMax) spawnPellet();
  topUpPellets();

  state.history.push(takeSnapshot());
  if (state.history.length > cfg.historySize) state.history.shift();

  render(state);
  updateHud(state);
}

function endGame() {
  state.mode = 'over';
  clearInterval(state.timerId);
  rewindBtn.disabled = true;
  rewindPanel.hidden = true;

  const score = state.snake.length;
  let high = loadHighscore();
  if (score > high.score) {
    high = { name: state.playerName, score };
    saveHighscore(high);
  }
  hudHigh.textContent = high.score;
  goScore.textContent = 'Your score: ' + score;
  goHigh.textContent = 'Highscore: ' + high.score + ' (' + high.name + ')';
  gameOverEl.hidden = false;
  againBtn.focus();
}

function startRewind() {
  if (state.mode !== 'playing') return;
  state.mode = 'rewinding';
  clearInterval(state.timerId);

  const maxSeconds = Math.floor((state.history.length - 1) / cfg.ticksPerSecond);
  seeker.max = maxSeconds;
  seeker.value = 0;
  seeker.disabled = maxSeconds === 0;
  seekOut.textContent = '0 s';
  rewindPanel.hidden = false;
  rewindBtn.disabled = true;
  (seeker.disabled ? resumeBtn : seeker).focus();
}

function seekIndex() {
  return state.history.length - 1 - Number(seeker.value) * cfg.ticksPerSecond;
}

function previewRewind() {
  seekOut.textContent = seeker.value + ' s';
  const snap = state.history[seekIndex()];
  render(snap);
  updateHud(snap);
}

function commitRewind() {
  const idx = seekIndex();
  restoreSnapshot(state.history[idx]);
  state.history = state.history.slice(0, idx + 1);
  resumePlaying();
}

function resumePlaying() {
  state.mode = 'playing';
  state.inputQueue = [];
  rewindPanel.hidden = true;
  rewindBtn.disabled = false;
  if (document.activeElement) document.activeElement.blur();
  render(state);
  updateHud(state);
  startLoop();
}

function drawGrid() {
  const { cols, rows, cell } = cfg;
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 1; x < cols; x++) {
    ctx.moveTo(x * cell + 0.5, 0);
    ctx.lineTo(x * cell + 0.5, canvas.height);
  }
  for (let y = 1; y < rows; y++) {
    ctx.moveTo(0, y * cell + 0.5);
    ctx.lineTo(canvas.width, y * cell + 0.5);
  }
  ctx.stroke();
}

function render(view) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawGrid()
  const cell = cfg.cell;

  view.pellets.forEach((p) => {
    const left = p.expiresAt - view.tick;
    if (left <= 6 && left % 2 === 0) return;
    ctx.fillStyle = '#e04f3d';
    ctx.beginPath();
    ctx.arc(p.x * cell + cell / 2, p.y * cell + cell / 2, cell / 2 - 2, 0, Math.PI * 2);
    ctx.fill();
  });

  view.snake.forEach((c, i) => {
    ctx.fillStyle = i === 0 ? '#14572a' : '#2e9a4f';
    ctx.fillRect(c.x * cell + 1, c.y * cell + 1, cell - 2, cell - 2);
  });
}

function formatTime(tick) {
  const total = Math.floor(tick / cfg.ticksPerSecond);
  const mm = String(Math.floor(total / 60)).padStart(2, '0');
  const ss = String(total % 60).padStart(2, '0');
  return mm + ':' + ss;
}

function updateHud(view) {
  hudTime.textContent = formatTime(view.tick);
  hudScore.textContent = view.snake.length;
}

nameInput.addEventListener('input', () => {
  playBtn.disabled = nameInput.value.trim() === '';
});

startForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = nameInput.value.trim();
  if (!name) return;
  state.playerName = name;
  hudName.textContent = name;
  hudHigh.textContent = loadHighscore().score;
  instructions.hidden = true;
  gameEl.hidden = false;
  newGame();
});

againBtn.addEventListener('click', newGame);
rewindBtn.addEventListener('click', startRewind);
seeker.addEventListener('input', previewRewind);
resumeBtn.addEventListener('click', commitRewind);
cancelBtn.addEventListener('click', resumePlaying);

document.addEventListener('keydown', (e) => {
  if (gameEl.hidden) return;

  if (e.code === 'Space') {
    if (state.mode === 'playing' || state.mode === 'rewinding') {
      e.preventDefault();
      if (e.repeat) return;
      if (state.mode === 'playing') startRewind(); else commitRewind();
    }
    return;
  }

  const dir = KEY_TO_DIR[e.code];
  if (dir && state.mode === 'playing') {
    e.preventDefault();
    queueDirection(dir);
  }
});

document.addEventListener('keyup', (e) => {
  if (e.code === 'Space' && (state.mode === 'playing' || state.mode === 'rewinding')) e.preventDefault();
});