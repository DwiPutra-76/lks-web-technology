const $ = (id) => document.getElementById(id)

const canvas = $('canvas'), ctx = canvas.getContext('2d')
const overlay = $('overlay')
const hudWhite = $('hud-count-white'), hudBlack = $('hud-count-black')
const hudTurn = $('hud-turn')
const textWin = $('text-winner')
const winReason = $('winner-reason')

canvas.width = 640
canvas.height = 640

const SIZE = 8
const CELL = 80

const state = {
    board: [],
    turn: 'white',
    selected: null,
    validMoves: [],
    chainPiece: null,
    winner: null,
    reason: '',   
}

function reset() {
    state.board = []
    for (let r = 0; r < SIZE; r++) {
        const row = []
        for (let c = 0; c < SIZE; c++) {
            let piece = null
            if ((r + c) % 2 === 1) {
                if (r <= 2) {
                    piece = {color: 'black', king: false}
                }
                if (r >= 5) {
                    piece = {color: 'white', king: false}
                }
            }
            row.push(piece)
        }

        state.board.push(row)
    }

    state.turn = 'white'
    state.selected = null
    state.validMoves = []
    state.chainPiece = null
    state.winner = null
    state.reason = ''
    refresh()
}

function isInside(r, c) {
    return r >= 0 && r < SIZE && c >= 0 && c < SIZE
}

function getDir(piece) {
    if (piece.king) {
        return [[-1, -1], [-1, 1], [1, -1], [1, 1]]
    }
    if (piece.color === 'white') {
        return [[-1, -1], [-1, 1]]
    }
    return [[1, -1], [1, 1]]
}

function getMoves(r, c) {
    const moves = []
    const piece = state.board[r][c]
    if (piece === null) {
        return moves
    }

    const dirs = getDir(piece)
    for (let i = 0; i < dirs.length; i++) {
        const nr = r + dirs[i][0]
        const nc = c + dirs[i][1]
        if (!isInside(nr, nc)) {
            continue
        }

        const target = state.board[nr][nc]
        if (target === null) {
            moves.push({ row: nr, col: nc, capture: null  })
        } else if (target.color !== piece.color) {
            const jr = r + dirs[i][0] * 2
            const jc = c + dirs[i][1] * 2
            if (isInside(jr, jc) && state.board[jr][jc] === null) {
                moves.push({row: jr, col: jc, capture: { row: nr, col: nc }})
            }
        }
    }

    return moves
}

function getCaptures(r, c) {
    const all = getMoves(r, c)
    const result = []
    for (let i = 0; i < all.length; i++) {
        if (all[i].capture !== null) {
            result.push(all[i])
        }
    }

    return result
}

function playerCapture(color) {
    for (let r = 0; r < SIZE; r++) {
        for (let c = 0; c < SIZE; c++) {
            const p = state.board[r][c]
            if (p !== null && p.color === color && getCaptures(r, c).length > 0) {
                return true
            }
        }
    }
    return false
}

function getLegal(r, c) {
    const piece = state.board[r][c]
    if (piece === null || piece.color !== state.turn) {
        return []
    }

    if (state.chainPiece !== null) {
        if (state.chainPiece.row === r && state.chainPiece.col === c) {
            return getCaptures(r, c)
        }
        return []
    }

    if (playerCapture(state.turn)) {
        return getCaptures(r, c)
    }

    return getMoves(r, c)
}

function hasAnyLegal(color) {
    const savedTurn = state.turn
    state.turn = color
    let found = false

    for (let r = 0; r < SIZE; r++) {
        for (let c = 0; c < SIZE; c++) {
            const p = state.board[r][c]
            if (p !== null && p.color === color && getLegal(r, c).length > 0) {
                found = true
            }
        }
    }
    state.turn = savedTurn
    return found
}

function countPieces(color) {
    let total = 0
    for (let r = 0; r < SIZE; r++) {
        for (let c = 0; c < SIZE; c++) {
            const p = state.board[r][c]
            if (p !== null && p.color === color) {
                total++
            }
        }
    }
    return total
}

function movePiece(from, move) {
    const piece = state.board[from.row][from.col]

    state.board[from.row][from.col] = null
    state.board[move.row][move.col] = piece

    if (move.capture !== null) {
        state.board[move.capture.row][move.capture.col] = null
    }

    let justPromote = false
    if (!piece.king) {
        if (piece.color === 'white' && move.row === 0) {
            piece.king = true
            justPromote = true
        }
        if (piece.color === 'black' && move.row === SIZE - 1) {
            piece.king = true
            justPromote = true
        }
    }

    if (move.capture !== null && !justPromote && getCaptures(move.row, move.col).length > 0) {
        state.chainPiece = { row: move.row, col: move.col }
        state.selected = { row: move.row, col: move.col }
        state.validMoves = getCaptures(move.row, move.col)
        return
    }

    state.chainPiece = null
    state.selected = null
    state.validMoves = []
    state.turn = (state.turn === 'white') ? 'black' : 'white'
    checkWinner()
}

function checkWinner() {
    if (countPieces('white') === 0) {
        state.winner = 'black'
        state.reason = 'Semua bidak putih telah ditangkap'
    } else if (countPieces('black') === 0) {
        state.winner = 'white'
        state.reason = 'Semua bidak hitam telah ditangkap'
    } else if (!    hasAnyLegal(state.turn)) {
        state.winner = (state.turn === 'white') ? 'black' : 'white'
        state.reason = (state.turn === 'white' ? 'Putih' : 'Hitam') + ' tidak memiliki langkah yang sah'
    }
}

function handleClick(event) {
    if (state.winner !== null) return

    const rect = canvas.getBoundingClientRect()
    const x = (event.clientX - rect.left) * (canvas.width / rect.width)
    const y = (event.clientY - rect.top) * (canvas.height / rect.height)
    const col = Math.floor(x / CELL)
    const row = Math.floor(y / CELL)
    if (!isInside(row, col)) return

    if (state.selected !== null) {
        for (let i = 0; i < state.validMoves.length; i++) {
            const m = state.validMoves[i]
            if (m.row === row && m.col === col) {
                movePiece(state.selected, m)
                refresh()
                return
            }
        }
    }

    if (state.chainPiece !== null) return

    const piece = state.board[row][col]
    if (piece !== null && piece.color === state.turn) {
        state.selected = { row: row, col: col }
        state.validMoves = getLegal(row, col)
    } else {
        state.selected = null
        state.validMoves = []
    }
    refresh()
}

function drawBoard() {
    for (let r = 0; r < SIZE; r++) {
        for (let c = 0; c < SIZE; c++) {
            ctx.fillStyle = ((r + c) % 2 === 1) ? '#334155' : '#e2e8f0'
            ctx.fillRect(c * CELL, r * CELL, CELL, CELL)
        }
    }
}

function drawPiece(r, c, piece) {
    const x = c * CELL + CELL / 2
    const y = r * CELL + CELL / 2
    const radius = 30
    const isWhite = piece.color === 'white'

    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = isWhite ? '#f8fafc' : '#0f172a';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = isWhite ? '#1e293b' : '#e2e8f0';
    ctx.stroke();

    if (piece.king) {
        ctx.beginPath()
        ctx.arc(x, y, 12, 0, Math.PI * 2)
        ctx.fillStyle = '#fbbf24'
        ctx.fill()
        ctx.lineWidth = 2
        ctx.strokeStyle = isWhite ? '#1e293b' : '#0f172a'
        ctx.stroke()
    }
}

function drawSelection() {
    if (state.selected === null) return;

    const x = state.selected.col * CELL + CELL / 2;
    const y = state.selected.row * CELL + CELL / 2;
    ctx.beginPath();
    ctx.arc(x, y, 36, 0, Math.PI * 2);
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#fbbf24';
    ctx.stroke();

    for (let i = 0; i < state.validMoves.length; i++) {
        const m = state.validMoves[i];
        ctx.beginPath();
        ctx.arc(m.col * CELL + CELL / 2, m.row * CELL + CELL / 2, 11, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(251, 191, 36, 0.9)';
        ctx.fill();
    }
}

function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    drawBoard()
    for (let r = 0; r < SIZE; r++) {
        for (let c = 0; c < SIZE; c++) {
            if (state.board[r][c] !== null) {
                drawPiece(r, c, state.board[r][c])
            }
        }
    }
    drawSelection()
}


function update() {
    hudTurn.textContent = (state.turn === 'white') ? 'Putih' : 'Hitam'
    hudWhite.textContent = countPieces('white')
    hudBlack.textContent = countPieces('black')

    if (state.winner !== null) {
        textWin.textContent = ((state.winner === 'white') ? 'Putih' : 'Hitam') + ' Menang!'
        winReason.textContent = state.reason
        overlay.hidden = false
    } else {
        overlay.hidden = true
    }
}

function refresh() {
    render()
    update()
}

canvas.addEventListener('click', handleClick)
$('reset-btn').addEventListener('click', reset)
$('again-btn').addEventListener('click', reset)
reset()