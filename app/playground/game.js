// Vidrow Playground: falling-block puzzle, ported from the footer playground
// prototype. 20 x 20 board, 7-bag randomiser, SRS rotation with wall kicks,
// ghost, 3-piece preview, R to restart, Esc hands the game to an auto-player.
// mountGame(root) starts it and returns a function that stops it.
export function mountGame(root) {
  var COLS = 20, ROWS = 20, HIDDEN = 2;                 // two spawn rows above the visible board

  var SHAPES = {
    I: [[0,0,0,0],[1,1,1,1],[0,0,0,0],[0,0,0,0]],
    O: [[1,1],[1,1]],
    T: [[0,1,0],[1,1,1],[0,0,0]],
    S: [[0,1,1],[1,1,0],[0,0,0]],
    Z: [[1,1,0],[0,1,1],[0,0,0]],
    J: [[1,0,0],[1,1,1],[0,0,0]],
    L: [[0,0,1],[1,1,1],[0,0,0]]
  };
  /* Vidrow acid-yellow and violet family */
  var COLORS = { I: '#715be4', O: '#f5fa5e', T: '#8475e0', S: '#f8f3b4', Z: '#f7e36e', J: '#5b47cf', L: '#b2a6f3' };

  /* SRS kick tables, y-up as published; flipped to screen y when applied */
  var KICKS = {
    '0>1': [[0,0],[-1,0],[-1,1],[0,-2],[-1,-2]], '1>0': [[0,0],[1,0],[1,-1],[0,2],[1,2]],
    '1>2': [[0,0],[1,0],[1,-1],[0,2],[1,2]],     '2>1': [[0,0],[-1,0],[-1,1],[0,-2],[-1,-2]],
    '2>3': [[0,0],[1,0],[1,1],[0,-2],[1,-2]],    '3>2': [[0,0],[-1,0],[-1,-1],[0,2],[-1,2]],
    '3>0': [[0,0],[-1,0],[-1,-1],[0,2],[-1,2]],  '0>3': [[0,0],[1,0],[1,1],[0,-2],[1,-2]]
  };
  var KICKS_I = {
    '0>1': [[0,0],[-2,0],[1,0],[-2,-1],[1,2]],   '1>0': [[0,0],[2,0],[-1,0],[2,1],[-1,-2]],
    '1>2': [[0,0],[-1,0],[2,0],[-1,2],[2,-1]],   '2>1': [[0,0],[1,0],[-2,0],[1,-2],[-2,1]],
    '2>3': [[0,0],[2,0],[-1,0],[2,1],[-1,-2]],   '3>2': [[0,0],[-2,0],[1,0],[-2,-1],[1,2]],
    '3>0': [[0,0],[1,0],[-2,0],[1,-2],[-2,1]],   '0>3': [[0,0],[-1,0],[2,0],[-1,2],[2,-1]]
  };
  var LINE_SCORE = [0, 100, 300, 500, 800];

  /* ---- DOM ---- */
  var $ = function (id) { return root.querySelector('#' + id); };
  var stopped = false, raf = 0, ac = new AbortController(), on = { signal: ac.signal };
  var canvas = $('pg-canvas'), ctx = canvas.getContext('2d');
  var nextCv = $('pg-next'), nextCtx = nextCv.getContext('2d');
  var boardEl = canvas.parentElement;
  var overlay = $('pg-overlay'), ovTitle = $('pg-ov-title'), ovSub = $('pg-ov-sub'), ovKicker = $('pg-kicker'), startBtn = $('pg-start');
  var elScore = $('pg-score'), elLevel = $('pg-level'), elLines = $('pg-lines'), elBest = $('pg-best'), elAuto = $('pg-auto');
  var bestCard = elBest.parentElement;

  var BEST_KEY = 'vidrow-playground-best';
  var best = +(localStorage.getItem(BEST_KEY) || 0), bestAtStart = best;
  elBest.textContent = best.toLocaleString();

  /* ---- crisp canvases on hi-dpi ---- */
  var cell = 30;
  function fitCanvas(cv, c2d) {
    var dpr = Math.min(window.devicePixelRatio || 1, 3);
    cv.width = Math.round(cv.clientWidth * dpr); cv.height = Math.round(cv.clientHeight * dpr);
    c2d.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function resize() {
    cell = canvas.clientWidth / COLS;
    fitCanvas(canvas, ctx); fitCanvas(nextCv, nextCtx);
    draw(); drawSide();
  }

  /* ---- state ---- */
  var board, bag, queue, cur, score = 0, lines = 0, level = 1;
  var state = 'idle';                 // idle | play | pause | over
  var dropAcc = 0, lockTimer = 0, lockMoves = 0, clearing = null, last = 0;
  var auto = false, plan = null, autoAcc = 0;

  function emptyBoard() {
    var b = [];
    for (var r = 0; r < ROWS + HIDDEN; r++) b.push(new Array(COLS).fill(null));
    return b;
  }
  function refillBag() {
    var t = Object.keys(SHAPES);
    for (var i = t.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = t[i]; t[i] = t[j]; t[j] = x; }
    bag = bag.concat(t);
  }
  function takeNext() {
    while (queue.length < 4) { if (!bag.length) refillBag(); queue.push(bag.shift()); }
    var t = queue.shift();
    while (queue.length < 4) { if (!bag.length) refillBag(); queue.push(bag.shift()); }
    return t;
  }
  function rotateMatrix(m, dir) {
    var n = m.length, out = [];
    for (var r = 0; r < n; r++) {
      out.push([]);
      for (var c = 0; c < n; c++) out[r].push(dir > 0 ? m[n - 1 - c][r] : m[c][n - 1 - r]);
    }
    return out;
  }
  function spawn(type) {
    var m = SHAPES[type].map(function (row) { return row.slice(); });
    cur = { type: type, m: m, rot: 0, x: Math.floor((COLS - m.length) / 2), y: HIDDEN - 1 };
    if (type === 'I') cur.y = HIDDEN - 2;
    lockTimer = 0; lockMoves = 0; dropAcc = 0; plan = null; autoAcc = 0;
    if (collides(cur.m, cur.x, cur.y)) gameOver();
  }
  function collides(m, x, y, b) {
    b = b || board;
    for (var r = 0; r < m.length; r++) for (var c = 0; c < m.length; c++) {
      if (!m[r][c]) continue;
      var bx = x + c, by = y + r;
      if (bx < 0 || bx >= COLS || by >= ROWS + HIDDEN) return true;
      if (by >= 0 && b[by][bx]) return true;
    }
    return false;
  }
  function grounded() { return collides(cur.m, cur.x, cur.y + 1); }
  function gravityMs() { return Math.max(40, Math.pow(0.8 - (level - 1) * 0.007, level - 1) * 1000); }

  /* ---- actions ---- */
  function afterMove() {
    if (grounded() && lockMoves < 15) { lockTimer = 0; lockMoves++; }
  }
  function move(dx) {
    if (!collides(cur.m, cur.x + dx, cur.y)) { cur.x += dx; afterMove(); return true; }
    return false;
  }
  function rotate(dir) {
    if (cur.type === 'O') return true;
    var m = rotateMatrix(cur.m, dir), to = (cur.rot + dir + 4) % 4;
    var kicks = (cur.type === 'I' ? KICKS_I : KICKS)[cur.rot + '>' + to];
    for (var i = 0; i < kicks.length; i++) {
      var nx = cur.x + kicks[i][0], ny = cur.y - kicks[i][1];
      if (!collides(m, nx, ny)) { cur.m = m; cur.x = nx; cur.y = ny; cur.rot = to; afterMove(); return true; }
    }
    return false;
  }
  function softDrop() {
    if (!grounded()) { cur.y++; addScore(1); dropAcc = 0; }
  }
  function hardDrop() {
    var d = 0;
    while (!grounded()) { cur.y++; d++; }
    addScore(d * 2);
    boardEl.classList.remove('is-shake'); void boardEl.offsetWidth; boardEl.classList.add('is-shake');
    lock();
  }
  function lock() {
    var above = true;
    for (var r = 0; r < cur.m.length; r++) for (var c = 0; c < cur.m.length; c++) {
      if (!cur.m[r][c]) continue;
      var by = cur.y + r;
      if (by >= 0) board[by][cur.x + c] = cur.type;
      if (by >= HIDDEN) above = false;
    }
    if (above) { gameOver(); return; }               // locked entirely out of sight
    var full = [];
    for (var y = 0; y < ROWS + HIDDEN; y++) if (board[y].every(Boolean)) full.push(y);
    cur = null;
    if (full.length) clearing = { rows: full, t: 0 };
    else nextPiece();
  }
  function finishClear() {
    var n = clearing.rows.length;
    clearing.rows.forEach(function (y) { board.splice(y, 1); board.unshift(new Array(COLS).fill(null)); });
    clearing = null;
    lines += n;
    level = Math.floor(lines / 10) + 1;
    addScore(LINE_SCORE[n] * level, true);
    nextPiece(); updateHud();
  }
  function nextPiece() { spawn(takeNext()); drawSide(); }

  function addScore(n, big) {
    if (!n) return;
    score += n;
    if (big) bump(elScore);
    if (score > best) {
      best = score; elBest.textContent = best.toLocaleString();
      if (bestAtStart > 0 && !bestCard.classList.contains('is-new')) bestCard.classList.add('is-new');  // passed the old best
    }
    updateHud();
  }
  function bump(el) { el.classList.add('is-bump'); setTimeout(function () { el.classList.remove('is-bump'); }, 220); }

  /* ---- auto-player: scores every rotation × column, then walks the piece there ---- */
  function evaluate(b) {
    var heights = [], holes = 0, agg = 0, bump2 = 0;
    for (var c = 0; c < COLS; c++) {
      var h = 0, seen = false;
      for (var r = 0; r < ROWS + HIDDEN; r++) {
        if (b[r][c]) { if (!seen) { h = ROWS + HIDDEN - r; seen = true; } }
        else if (seen) holes++;
      }
      heights.push(h); agg += h;
    }
    for (var i = 0; i < COLS - 1; i++) bump2 += Math.abs(heights[i] - heights[i + 1]);
    return -0.51 * agg - 0.36 * holes - 0.18 * bump2;
  }
  function makePlan() {
    var bestScore = -Infinity, choice = null, m = cur.m;
    for (var rot = 0; rot < 4; rot++) {
      for (var x = -3; x < COLS; x++) {
        if (collides(m, x, cur.y)) continue;
        var y = cur.y; while (!collides(m, x, y + 1)) y++;
        var b = board.map(function (row) { return row.slice(); });
        for (var r = 0; r < m.length; r++) for (var c = 0; c < m.length; c++) if (m[r][c] && y + r >= 0) b[y + r][x + c] = cur.type;
        var cleared = 0;
        for (var rr = b.length - 1; rr >= 0; rr--) if (b[rr].every(Boolean)) { b.splice(rr, 1); cleared++; }
        while (b.length < ROWS + HIDDEN) b.unshift(new Array(COLS).fill(null));
        var s = evaluate(b) + 0.76 * cleared;
        if (s > bestScore) { bestScore = s; choice = { rots: rot, x: x }; }
      }
      if (cur.type === 'O') break;
      m = rotateMatrix(m, 1);
    }
    return choice || { rots: 0, x: cur.x };
  }
  function autoStep(dt) {
    if (!plan) plan = makePlan();
    autoAcc += dt;
    var stepMs = Math.max(18, 70 - level * 5);
    while (autoAcc >= stepMs && cur && !clearing && state === 'play') {
      autoAcc -= stepMs;
      if (plan.rots > 0) { plan.rots--; if (!rotate(1)) plan.rots = 0; }
      else if (cur.x < plan.x) { if (!move(1)) plan.x = cur.x; }
      else if (cur.x > plan.x) { if (!move(-1)) plan.x = cur.x; }
      else { hardDrop(); break; }
    }
  }
  function setAuto(on) {
    auto = on; plan = null; autoAcc = 0;
    elAuto.hidden = !auto;
  }

  /* ---- flow ---- */
  function start() {
    board = emptyBoard(); bag = []; queue = [];
    score = 0; lines = 0; level = 1; clearing = null;
    bestAtStart = best; bestCard.classList.remove('is-new');
    state = 'play'; overlay.hidden = true;
    keys.left = keys.right = keys.soft = false; das.dir = 0;
    nextPiece(); updateHud();
    last = performance.now();
  }
  function pause() {
    if (state === 'play') {
      state = 'pause'; showOverlay('Paused', 'Paused', 'Take a breath. Your stack will wait.', 'Resume');
    } else if (state === 'pause') {
      state = 'play'; overlay.hidden = true; last = performance.now();
    }
  }
  function gameOver() {
    state = 'over';
    var isBest = score > bestAtStart && score > 0;
    localStorage.setItem(BEST_KEY, best);
    showOverlay(isBest ? 'New best score' : 'Game over', score.toLocaleString(),
      lines + ' lines · level ' + level + (isBest ? '. Nice climb.' : '. Best: ' + best.toLocaleString()), 'Play again');
  }
  function showOverlay(kicker, title, sub, btn) {
    ovKicker.textContent = kicker; ovTitle.textContent = title; ovSub.textContent = sub; startBtn.textContent = btn;
    overlay.hidden = false;
  }
  function updateHud() {
    elScore.textContent = score.toLocaleString(); elLevel.textContent = level; elLines.textContent = lines;
  }

  function tick(now) {
    var dt = Math.min(100, now - last); last = now;
    if (state === 'play') {
      if (clearing) {
        clearing.t += dt;
        if (clearing.t > 260) finishClear();
      } else if (cur) {
        if (auto) autoStep(dt); else handleRepeat(dt);
        if (cur && state === 'play' && !clearing) {
          if (grounded()) {
            lockTimer += dt;
            if (lockTimer >= 500) lock();
          } else {
            dropAcc += dt * (keys.soft ? 20 : 1);
            var g = gravityMs();
            while (dropAcc >= g && cur && !grounded()) {
              dropAcc -= g; cur.y++;
              if (keys.soft) addScore(1);
            }
          }
        }
      }
    }
    draw();
    if (!stopped) raf = requestAnimationFrame(tick);
  }

  /* ---- input: DAS/ARR for left/right ---- */
  var keys = { left: false, right: false, soft: false }, das = { dir: 0, t: 0, charged: false };
  var DAS = 160, ARR = 45;
  function press(dir) { das.dir = dir; das.t = 0; das.charged = false; move(dir); }
  function handleRepeat(dt) {
    if (!das.dir) return;
    das.t += dt;
    if (!das.charged) { if (das.t >= DAS) { das.charged = true; das.t = 0; move(das.dir); } }
    else while (das.t >= ARR) { das.t -= ARR; if (!move(das.dir)) break; }
  }
  function release(dir) {
    if (das.dir === dir) {
      var other = dir < 0 ? keys.right : keys.left;
      das.dir = other ? -dir : 0; das.t = 0; das.charged = false;
    }
  }

  function act(a) {                                   // a single game action from keyboard or touch
    if (state !== 'play' || !cur || clearing) return;
    if (auto) setAuto(false);                         // touching the controls takes the game back
    if (a === 'left') { keys.left = true; press(-1); }
    else if (a === 'right') { keys.right = true; press(1); }
    else if (a === 'soft') { keys.soft = true; softDrop(); }
    else if (a === 'rotate') rotate(1);
    else if (a === 'ccw') rotate(-1);
    else if (a === 'hard') hardDrop();
  }
  function actUp(a) {
    if (a === 'left') { keys.left = false; release(-1); }
    else if (a === 'right') { keys.right = false; release(1); }
    else if (a === 'soft') keys.soft = false;
  }

  var CODES = {
    ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowDown: 'soft', KeyS: 'soft',
    ArrowUp: 'rotate', KeyX: 'rotate', KeyW: 'rotate', KeyZ: 'ccw',
    Space: 'hard',
    KeyP: 'pause', Escape: 'auto', KeyR: 'restart', Enter: 'enter'
  };
  function onKeyDown(e) {
    var a = CODES[e.code];
    if (!a || e.metaKey || e.ctrlKey || e.altKey) return;
    e.preventDefault();
    if (a === 'pause') { pause(); return; }
    if (a === 'restart') { if (!e.repeat) { setAuto(false); start(); } return; }
    if (a === 'auto') {
      if (e.repeat) return;
      if (state === 'play') setAuto(!auto);
      else { setAuto(true); start(); }
      return;
    }
    if (a === 'enter') { if (state !== 'play') startBtn.click(); return; }
    if (e.repeat) return;
    act(a);
  }
  document.addEventListener('keydown', onKeyDown);
  function onKeyUp(e) { var a = CODES[e.code]; if (a) actUp(a); }
  document.addEventListener('keyup', onKeyUp);
  function onBlur() {
    keys.left = keys.right = keys.soft = false; das.dir = 0;
    if (state === 'play' && !auto) pause();
  }
  window.addEventListener('blur', onBlur);

  /* touch buttons: tap acts once, holding left/right/soft repeats */
  root.querySelectorAll('.pg-touch button').forEach(function (b) {
    var a = b.getAttribute('data-act');
    b.addEventListener('pointerdown', function (e) { e.preventDefault(); act(a); }, on);
    var up = function () { actUp(a); };
    b.addEventListener('pointerup', up, on); b.addEventListener('pointerleave', up, on); b.addEventListener('pointercancel', up, on);
  });

  startBtn.addEventListener('click', function () {
    if (state === 'pause') pause(); else { setAuto(false); start(); }
  }, on);

  /* ---- drawing ---- */
  function drawCell(c2d, x, y, s, color, alpha) {
    var g = Math.max(1.5, s * 0.06);
    c2d.globalAlpha = alpha == null ? 1 : alpha;
    c2d.fillStyle = color;
    c2d.fillRect(x + g / 2, y + g / 2, s - g, s - g);
    c2d.globalAlpha = 1;
  }
  function draw() {
    var w = COLS * cell, h = ROWS * cell;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#ececef';                                           // faint cell grid
    for (var gx = 1; gx < COLS; gx++) ctx.fillRect(gx * cell - .5, 0, 1, h);
    for (var gy = 1; gy < ROWS; gy++) ctx.fillRect(0, gy * cell - .5, w, 1);
    if (!board) return;

    for (var r = HIDDEN; r < ROWS + HIDDEN; r++) for (var c = 0; c < COLS; c++) {
      var t = board[r][c];
      if (!t) continue;
      if (clearing && clearing.rows.indexOf(r) !== -1) {
        var k = clearing.t / 260;
        ctx.globalAlpha = 1 - k; ctx.fillStyle = k < .4 ? '#121212' : '#715be4';
        var shrink = cell * k * 0.5;
        ctx.fillRect(c * cell + shrink, (r - HIDDEN) * cell + shrink, cell - shrink * 2, cell - shrink * 2);
        ctx.globalAlpha = 1;
      } else drawCell(ctx, c * cell, (r - HIDDEN) * cell, cell, COLORS[t]);
    }

    if (cur && state !== 'idle') {
      var gy2 = cur.y; while (!collides(cur.m, cur.x, gy2 + 1)) gy2++;
      ctx.strokeStyle = '#9b8fe8'; ctx.globalAlpha = .7; ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 3]);
      eachCell(cur.m, function (cc, rr) {
        var py = (gy2 + rr - HIDDEN) * cell;
        if (py >= 0) ctx.strokeRect((cur.x + cc) * cell + 2.5, py + 2.5, cell - 5, cell - 5);
      });
      ctx.setLineDash([]); ctx.globalAlpha = 1;
      var fade = grounded() ? 1 - (lockTimer / 500) * 0.35 : 1;
      eachCell(cur.m, function (cc, rr) {
        var py = (cur.y + rr - HIDDEN) * cell;
        if (py > -cell) drawCell(ctx, (cur.x + cc) * cell, py, cell, COLORS[cur.type], fade);
      });
    }
  }
  function eachCell(m, fn) {
    for (var r = 0; r < m.length; r++) for (var c = 0; c < m.length; c++) if (m[r][c]) fn(c, r);
  }
  function drawMini(c2d, type, cx, cy, s, dim) {
    var m = SHAPES[type], minR = 9, maxR = -1, minC = 9, maxC = -1;
    eachCell(m, function (c, r) { minR = Math.min(minR, r); maxR = Math.max(maxR, r); minC = Math.min(minC, c); maxC = Math.max(maxC, c); });
    var w = (maxC - minC + 1) * s, h = (maxR - minR + 1) * s;
    eachCell(m, function (c, r) { drawCell(c2d, cx - w / 2 + (c - minC) * s, cy - h / 2 + (r - minR) * s, s, COLORS[type], dim ? .35 : 1); });
  }
  function drawSide() {
    var nw = nextCv.clientWidth, nh = nextCv.clientHeight;
    nextCtx.clearRect(0, 0, nw, nh);
    if (!queue) return;
    if (nw > nh) for (var j = 0; j < 3; j++) drawMini(nextCtx, queue[j], nw * (j * 2 + 1) / 6, nh / 2, Math.min(nh / 3.2, nw / 15) * (j === 0 ? 1 : .8));   // wide strip on phones
    else for (var i = 0; i < 3; i++) drawMini(nextCtx, queue[i], nw / 2, nh * (i * 2 + 1) / 6, i === 0 ? nw / 6 : nw / 7.5);
  }

  window.addEventListener("resize", resize);
  resize();
  raf = requestAnimationFrame(function (t) { last = t; tick(t); });
  return function () {
    stopped = true;
    ac.abort();
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", resize);
    window.removeEventListener("blur", onBlur);
    document.removeEventListener("keydown", onKeyDown);
    document.removeEventListener("keyup", onKeyUp);
  };
}
