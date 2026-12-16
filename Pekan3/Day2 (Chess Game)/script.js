const $ = (id) => document.getElementById(id)

const hudTurn = $('hud-turn'), hudStatus = $('hud-stats')
const canvas = $('canvas'), ctx = canvas.getContext('2d')
const capWhite = $('cap-white'), capBlack = $('cap-black')
const promoBox = $('promo'), promoOptions = $('promo-options')

const COLS = 8
const ROWS = 8
const CELL = 80

canvas.width = COLS * CELL
canvas.height = ROWS * CELL

const state = {
    board: [],
    turn: 'white',
    selected: null,
    validMoves: [],
    status: 'Playing',
    capture: {
        white: [],
        black: [],
    },
    enPassant: null,
    promotion: null,
}

function createBoard() {
    const back = ['rook', 'knight', 'bishop', 'queen', 'king', 'bishop', 'knight', 'rook']

    const board = []
    for (let r = 0; r <= ROWS; r++) {
        const row = []

        for (let c = 0; c < COLS; c++) {
            let p = null
            if (r === 0) {
                p = {
                    type: back[c],
                    color: 'black',
                    hasMoved: false,
                }
            }
            if (r === 0) { 
                p = { type: back[c], color: 'black', hasMoved: false }
            };
            if (r === 1) { 
                p = { type: 'peasant', color: 'black', hasMoved: false }
            };
            if (r === 6) {
                p = { type: 'peasant', color: 'white', hasMoved: false }
            };
            if (r === 7) { 
                p = { type: back[c], color: 'white', hasMoved: false } 
            };
            row.push(p)
        }
        board.push(row)
    }
    return board
}

function reset() {
    state.board = createBoard()
    state.turn = 'white'
    state.selected = null
    state.validMoves = []
    state.status = 'Playing'
    state.capture = { white: [], black: [] }
    state.enPassant = null
    state.promotion = null
    refresh()
}

function inside(r, c) {
    return r >= 0 && r < ROWS && c >= 0 && c < COLS
}

function opponent(color) {
    return color === 'white' ? 'black' : 'white'
}

const KNIGHT = [[-2,-1], [-2,1], [-1,-2], [-1,2], [1,-2], [1,2], [2,-1], [2,1]]
const BISHOP = [[-1,-1], [-1,1], [1,-1], [1,1]]
const ROOK = [[-1,0], [1,0], [0,-1], [0,1]]

function attacksFrom(board, r, c) {
    const p = board[r][c]
    const list = []
    if (p.type === 'peasant') {
        const dr = (p.color === 'white') ? -1 : 1
        list.push([r + dr, c - 1], [r + dr, c + 1])
    } else if (p.type === 'knight') {
        for (let i = 0; i < KNIGHT.length; i++ ) {
            list.push([r + KNIGHT[i][0], c + KNIGHT[i][1]])
        }
    } else if (p.type === 'king') {
        for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
                if (dr !== 0 || dc !== 0) {
                    list.push([r + dr, c + dc])
                }
            }
        }
    } else {
        let dirs = []
        if (p.type === 'rook' || p.type === 'queen') {
            dirs = dirs.concat(ROOK)
        }
        if (p.type === 'bishop' || p.type === 'queen') {
            dirs = dirs.concat(BISHOP)
        }

        for (let i = 0; i < dirs.length; i++) {
            let nr = r + dirs[i][0], nc = c + dirs[i][1]
            while (inside(nr, nc)) {
                list.push([nr, nc])
                if (board[nr][nc] !== null) {
                    break
                }
                nr += dirs[i][0]
                nc += dirs[i][1]
            }
        }
    }

    const result = []
    for (let i = 0; i < list.length; i++) {
        if (inside(list[i][0], list[i][1])) {
            result.push(list[i])
        }
    }
    return result
}

function isAttacked(board, r, c, byColor) {
    for (let rr = 0; rr < ROWS; rr++) {
        for (let cc = 0; cc < COLS; cc++) {
            const p = board[rr][cc];
            if (p === null || p.color !== byColor) continue;
            const a = attacksFrom(board, rr, cc);
            for (let i = 0; i < a.length; i++) if (a[i][0] === r && a[i][1] === c) return true;
        }
    }
    return false;
}

function findKing(board, color) {
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            if (board[r][c] !== null && board[r][c].type === 'king' && board[r][c].color === color) {
                return { row: r, col: c }
            }
        }
    }

    return null
}

function pseudoMoves(board, r, c, enPassant) {
    const p = board[r][c];
    const moves = [];
    if (p.type === 'peasant') {
        const dr = (p.color === 'white') ? -1 : 1;
        if (inside(r + dr, c) && board[r + dr][c] === null) {
            moves.push({ row: r + dr, col: c, special: null });
            if (!p.hasMoved && inside(r + 2 * dr, c) && board[r + 2 * dr][c] === null) {
                moves.push({ row: r + 2 * dr, col: c, special: 'double' });
            }
        }
        for (let dc = -1; dc <= 1; dc += 2) {
            const nr = r + dr, nc = c + dc;
            if (!inside(nr, nc)) continue;
            if (board[nr][nc] !== null && board[nr][nc].color !== p.color) {
                moves.push({ row: nr, col: nc, special: null });
            } else if (board[nr][nc] === null && enPassant && enPassant.row === nr && enPassant.col === nc) {
                moves.push({ row: nr, col: nc, special: 'enpassant' });
            }
        }
        return moves;
    }

    const a = attacksFrom(board, r, c);
    for (let i = 0; i < a.length; i++) {
        const t = board[a[i][0]][a[i][1]];
        if (t === null || t.color !== p.color){
            moves.push({ row: a[i][0], col: a[i][1], special: null });
        } 
    }

    // Castling
    if (p.type === 'king' && !p.hasMoved && !isAttacked(board, r, c, opponent(p.color))) {
        const enemy = opponent(p.color);
        const kRook = board[r][7], qRook = board[r][0];
        if (kRook && kRook.type === 'rook' && kRook.color === p.color && !kRook.hasMoved &&
            board[r][5] === null && board[r][6] === null && !isAttacked(board, r, 5, enemy)) {
            moves.push({ row: r, col: 6, special: 'castle' });
        }
        if (qRook && qRook.type === 'rook' && qRook.color === p.color && !qRook.hasMoved &&
            board[r][1] === null && board[r][2] === null && board[r][3] === null && !isAttacked(board, r, 3, enemy)) {
            moves.push({ row: r, col: 2, special: 'castle' });
        }
    }
    return moves;
}

function simulate(board, from, move) {
    const b = [];
    for (let r = 0; r < ROWS; r++) {
        b.push(board[r].slice());
    } 
    const piece = b[from.row][from.col];
    b[from.row][from.col] = null;
    if (move.special === 'enpassant') {
        b[from.row][move.col] = null;
    }
    b[move.row][move.col] = piece;
    if (move.special === 'castle') {
        if (move.col === 6) { 
            b[move.row][5] = b[move.row][7]; b[move.row][7] = null; 
        }
        else { 
            b[move.row][3] = b[move.row][0]; b[move.row][0] = null; 
        }
    }
    return b;
}

function legalMoves(board, r, c, enPassant) {
    const p = board[r][c]
    const result = []
    const moves = pseudoMoves(board, r, c, enPassant)
    for (let i = 0; i < moves.length; i++) {
        const b = simulate(board, { row: r, col: c }, moves[i])
        const k = findKing(b, p.color)
        if (!isAttacked(b, k.row, k.col, opponent(p.color))) {
            result.push(moves[i])
        }
    }
    return result
} 

function hasLegal(color) {
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            if (state.board[r][c] !== null && state.board[r][c].color === color && legalMoves(state.board, r, c, state.enPassant).length > 0) {
                return true
            }
        }
    }

    return false
}

function isInCheck(color) {
    const k = findKing(state.board, color)
    return isAttacked(state.board, k.row, k.col, opponent(color))
}

function evaluateStats() {
    const check = isInCheck(state.turn)
    const canMove = hasLegal(state.turn)
    if (!canMove) {
        state.status = check ? 'Checkmate' : 'Stalemate'
    } else {
        state.status = check ? 'Check' : 'Playing'
    }
}

function finishTurn() {
    state.turn = opponent(state.turn)
    state.selected = null
    state.validMoves = []
    evaluateStats()
}

function performMove(from, move) {
    const piece = state.board[from.row][from.col]

    let victim = state.board[move.row][move.col]
    if (move.special === 'enpassant') {
        victim = state.board[move.row][move.col]
    }
    if (victim !== null) {
        state.capture[victim.color].push(victim.type)
    }

    state.board = simulate(state.board, from, move)
    piece.hasMoved = true
    if (move.special === 'castle') {
        state.board[move.row][move.col === 6 ? 5 : 3].hasMoved = true
    }

    state.enPassant = null
    if (move.special === 'double') {
        state.enPassant = { row: (from.row + move.row) / 2, col: move.col }
    }

    if (piece.type ==='peasant' && (move.row === 0 || move.row === ROWS - 1)) {
        state.promotion = { row: move.row, col: move.col }
        state.status = 'Promotion'
        state.selected = null
        state.validMoves = []
        return
    }
    finishTurn()
}

function choosePromotion(type) {
    const p = state.board[state.promotion.row][state.promotion.col]
    p.type = type
    state.promotion = null
    finishTurn()
    refresh()
}

function handleClick(event) {
    if (state.promotion !== null) {
        return
    }
    if (state.status === 'Checkmate' || state.status === 'Stalemate') {
        return
    }

    const rect = canvas.getBoundingClientRect()
    const x = (event.clientX - rect.left) * (canvas.width / rect.width)
    const y = (event.clientY - rect.top) * (canvas.height / rect.height)
    const col = Math.floor(x / CELL)
    const row = Math.floor(y / CELL)
    if (!inside(row, col)) return

    if (state.selected !== null) {
        for (let i = 0; i < state.validMoves.length; i++) {
            const m = state.validMoves[i]
            if (m.row === row && m.col === col) {
                performMove(state.selected, m)
                refresh()
                return
            }
        }
    }

    const p = state.board[row][col]
    if (p !== null && p.color === state.turn) {
        state.selected = { row: row, col: col }
        state.validMoves = legalMoves(state.board, row, col, state.enPassant)
    } else {
        state.selected = null
        state.validMoves = []
    }
    refresh()
}

function drawPiece(ctx, piece, col, row, cellSize) {
  if (!piece) return;

  const x = col * cellSize;
  const y = row * cellSize;
  const cx = x + cellSize / 2;
  const cy = y + cellSize / 2;
  const s = cellSize;

  ctx.save();

  const isWhite = piece.color === 'white';
  const fillColor = isWhite ? '#FFFFFF' : '#1E293B';
  const strokeColor = isWhite ? '#0F172A' : '#F8FAFC';
  const accentColor = isWhite ? '#475569' : '#CBD5E1';

  ctx.fillStyle = fillColor;
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  switch (piece.type) {
    case 'peasant':
      ctx.beginPath();
      ctx.arc(cx, cy - s * 0.15, s * 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx - s * 0.1, cy - s * 0.03);
      ctx.lineTo(cx + s * 0.1, cy - s * 0.03);
      ctx.lineTo(cx + s * 0.15, cy + s * 0.2);
      ctx.lineTo(cx - s * 0.15, cy + s * 0.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.rect(cx - s * 0.2, cy + s * 0.2, s * 0.4, s * 0.08);
      ctx.fill();
      ctx.stroke();
      break;

    case 'rook':
      ctx.beginPath();
      ctx.rect(cx - s * 0.2, cy + s * 0.18, s * 0.4, s * 0.1);
      ctx.rect(cx - s * 0.16, cy - s * 0.12, s * 0.32, s * 0.3);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx - s * 0.2, cy - s * 0.12);
      ctx.lineTo(cx - s * 0.2, cy - s * 0.24);
      ctx.lineTo(cx - s * 0.11, cy - s * 0.24);
      ctx.lineTo(cx - s * 0.11, cy - s * 0.17);
      ctx.lineTo(cx - s * 0.04, cy - s * 0.17);
      ctx.lineTo(cx - s * 0.04, cy - s * 0.24);
      ctx.lineTo(cx + s * 0.04, cy - s * 0.24);
      ctx.lineTo(cx + s * 0.04, cy - s * 0.17);
      ctx.lineTo(cx + s * 0.11, cy - s * 0.17);
      ctx.lineTo(cx + s * 0.11, cy - s * 0.24);
      ctx.lineTo(cx + s * 0.2, cy - s * 0.24);
      ctx.lineTo(cx + s * 0.2, cy - s * 0.12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;

    case 'knight':
      ctx.beginPath();
      ctx.moveTo(cx - s * 0.18, cy + s * 0.25);
      ctx.lineTo(cx + s * 0.18, cy + s * 0.25);
      ctx.lineTo(cx + s * 0.14, cy + s * 0.15);
      ctx.lineTo(cx + s * 0.08, cy - s * 0.05);
      ctx.lineTo(cx + s * 0.18, cy - s * 0.12);
      ctx.lineTo(cx + s * 0.12, cy - s * 0.26);
      ctx.lineTo(cx - s * 0.04, cy - s * 0.26);
      ctx.lineTo(cx - s * 0.2, cy - s * 0.1);
      ctx.lineTo(cx - s * 0.2, cy + s * 0.02);
      ctx.lineTo(cx - s * 0.08, cy - s * 0.02);
      ctx.lineTo(cx - s * 0.14, cy + s * 0.15);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.fillStyle = accentColor;
      ctx.arc(cx + s * 0.02, cy - s * 0.16, s * 0.03, 0, Math.PI * 2);
      ctx.fill();
      break;

    case 'bishop':
      ctx.beginPath();
      ctx.rect(cx - s * 0.18, cy + s * 0.2, s * 0.36, s * 0.08);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx - s * 0.14, cy + s * 0.2);
      ctx.bezierCurveTo(cx - s * 0.22, cy - s * 0.05, cx - s * 0.1, cy - s * 0.22, cx, cy - s * 0.24);
      ctx.bezierCurveTo(cx + s * 0.1, cy - s * 0.22, cx + s * 0.22, cy - s * 0.05, cx + s * 0.14, cy + s * 0.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy - s * 0.27, s * 0.04, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.strokeStyle = accentColor;
      ctx.moveTo(cx - s * 0.04, cy - s * 0.08);
      ctx.lineTo(cx + s * 0.06, cy - s * 0.14);
      ctx.stroke();
      break;

    case 'queen':
      ctx.beginPath();
      ctx.rect(cx - s * 0.2, cy + s * 0.2, s * 0.4, s * 0.08);
      ctx.fill();
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(cx - s * 0.16, cy + s * 0.2);
      ctx.lineTo(cx - s * 0.22, cy - s * 0.15);
      ctx.lineTo(cx - s * 0.09, cy + s * 0.02);
      ctx.lineTo(cx, cy - s * 0.22);
      ctx.lineTo(cx + s * 0.09, cy + s * 0.02);
      ctx.lineTo(cx + s * 0.22, cy - s * 0.15);
      ctx.lineTo(cx + s * 0.16, cy + s * 0.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      const qDots = [-0.22, 0, 0.22];
      for (let i = 0; i < qDots.length; i++) {
        ctx.beginPath();
        const dy = qDots[i] === 0 ? -0.26 : -0.19;
        ctx.arc(cx + s * qDots[i], cy + s * dy, s * 0.035, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      break;

    case 'king':
      ctx.beginPath();
      ctx.rect(cx - s * 0.2, cy + s * 0.2, s * 0.4, s * 0.08);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx - s * 0.16, cy + s * 0.2);
      ctx.lineTo(cx - s * 0.18, cy - s * 0.12);
      ctx.lineTo(cx + s * 0.18, cy - s * 0.12);
      ctx.lineTo(cx + s * 0.16, cy + s * 0.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.strokeStyle = fillColor;
      ctx.lineWidth = 4;
      ctx.moveTo(cx - s * 0.12, cy - s * 0.05);
      ctx.lineTo(cx + s * 0.12, cy - s * 0.05);
      ctx.stroke();

      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 2.5;

      ctx.beginPath();
      ctx.moveTo(cx, cy - s * 0.15);
      ctx.lineTo(cx, cy - s * 0.29);
      ctx.moveTo(cx - s * 0.06, cy - s * 0.23);
      ctx.lineTo(cx + s * 0.06, cy - s * 0.23);
      ctx.stroke();
      break;
  }

  ctx.restore();
}

function drawBoard() {
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            ctx.fillStyle = ((r + c) % 2 === 0) ? '#e2e8f0' : '#334155'
            ctx.fillRect(c * CELL, r * CELL, CELL, CELL)
        }
    }
}

function drawHighlights() {
    if (state.status === 'Check' || state.status === 'Checkmate') {
        const k = findKing(state.board, state.turn)
        ctx.fillStyle = 'rgba(239, 68, 68, 0.6)'
        ctx.fillRect(k.col * CELL, k.row * CELL, CELL, CELL)
    }
    if (state.selected !== null) {
        ctx.fillStyle = 'rgba(251, 191, 36, 0.5)'
        ctx.fillRect(state.selected.col * CELL, state.selected.row * CELL, CELL, CELL)
    }
}

function drawMoveHints() {
    for (let i = 0; i < state.validMoves.length; i++) {
        const m = state.validMoves[i]
        const x = m.col * CELL + CELL / 2
        const y = m.row * CELL + CELL / 2
        const isCapture = state.board[m.row][m.col] !== null || m.special === 'enpasssant'

        ctx.beginPath()
        if (isCapture) {
            ctx.arc(x, y, 36, 0, Math.PI * 2)
            ctx.lineWidth = 4
            ctx.strokeStyle = 'rgba(251, 191, 36, 0.9)'
            ctx.stroke()
        } else {
            ctx.arc(x, y, 11, 0, Math.PI * 2)
            ctx.fillStyle = 'rgba(251, 191, 36, 0.9)'
            ctx.fill()
        }
    }
}

function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    drawBoard()
    drawHighlights()
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            const p = state.board[r][c]
            if (p !== null) {
                drawPiece(ctx, p, c, r, CELL)
            }
        }
    }
    drawMoveHints()
}

function makePieceCanvas(type, color, size) {
    const mini = document.createElement('canvas')
    mini.width = size
    mini.height = size
    mini.style.width = size + 'px'
    mini.style.height = size + 'px'
    mini.className = 'mini'
    drawPiece(mini.getContext('2d'), { type: type, color: color }, 0, 0, size)
    return mini
}

function fillCapture(box, color) {
    box.innerHTML = ''
    for (let i = 0; i < state.capture[color].length; i++) {
        box.appendChild(makePieceCanvas(state.capture[color][i], color, 40))
    }
}

function update() {
    hudTurn.textContent = (state.turn === 'white') ? 'White' : 'Black'
    hudStatus.textContent = state.status
    fillCapture(capWhite, 'white')
    fillCapture(capBlack, 'black')

    promoBox.hidden = (state.promotion === null)
    if (state.promotion !== null) {
        promoOptions.innerHTML = ''
        const types = ['queen', 'rook', 'bishop', 'knight']
        for (let i = 0; i < types.length; i++) {
            const btn = document.createElement('button')
            btn.type = 'button'
            btn.appendChild(makePieceCanvas(types[i], state.turn, 64))
            btn.addEventListener('click', function () {
                choosePromotion(types[i])
            })
            promoOptions.appendChild(btn)
        }
    }
}

function refresh() {
    render()
    update()
}

canvas.addEventListener('click', handleClick)
$('reset-btn').addEventListener('click', reset)
reset()