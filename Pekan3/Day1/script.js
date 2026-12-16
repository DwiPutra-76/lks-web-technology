const canvas = document.getElementById('canvas')
const ctx = canvas.getContext('2d')

const state = {
    canvas: {
        width: 600,
        height: 400,
    },
    player: {
        width: 80,
        height: 16,
        x: 0,
        y: 0,
        speed: 350,
        bottomGap: 24,
    },
    ball: {
        r: 12,
        x: 0,
        y: 0,
        speed: 220,
        baseSpeed: 220,
        speedStep: 15,
    },
    score: 0,
    keys: {
        left: false,
        right: false,
    },
    maxDt: 0.1,
    lives: 3,
    gameOver: false
}

function resetBall() {
    state.ball.y = -state.ball.r
    state.ball.x = Math.random() * (state.canvas.width - state.ball.r * 2) + state.ball.r
}

function resetGame() {
    state.player.x = (state.canvas.width - state.player.width) / 2
    state.player.y = state.canvas.height - state.player.bottomGap - state.player.height
    
    state.score = 0
    state.lives = 3
    state.gameOver = false
    state.ball.speed = state.ball.baseSpeed

    resetBall()
}

window.addEventListener('keydown', (e) => {
    state.keys[e.code] = true;

    if (state.gameOver && (e.code === 'Enter' || e.code === 'Space')) {
        resetGame()

        last = performance.now()
        requestAnimationFrame(loop)
    }
})

window.addEventListener('keyup', (e) => {
    state.keys[e.code] = false;
})

function hitsRect(cx, cy, r, rx, ry, rw, rh) {
    const nx = Math.max(rx, Math.min(cx, rx + rw))
    const ny = Math.max(ry, Math.min(cy, ry + rh))
    const dx = cx - nx
    const dy = cy - ny
    return dx * dx + dy * dy <= r * r
}

function update(dt) {
    if (state.keys['KeyA']) {
        state.player.x -= state.player.speed * dt
    }

    if (state.keys['KeyD']) {
        state.player.x += state.player.speed * dt
    }

    state.player.x = Math.max(0, Math.min(state.canvas.width - state.player.width, state.player.x))

    state.ball.y += state.ball.speed * dt

    if (hitsRect(state.ball.x, state.ball.y, state.ball.r, state.player.x, state.player.y, state.player.width, state.player.height)) {
        state.score += 10
        state.ball.speed += state.ball.speedStep
        resetBall()
    } else if (state.ball.y - state.ball.r > state.canvas.height) {
        state.lives -= 1
        if (state.lives <= 0) {
            state.gameOver = true
        } else {
            resetBall()
        }
    }

    
}

function render() {
    const { canvas: c, player: p, ball: b } = state
    
    ctx.clearRect(0, 0, c.width, c.height)
    
    ctx.fillStyle = 'steelblue'
    ctx.fillRect(p.x, p.y, p.width, p.height)
    
    ctx.beginPath()
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2)
    ctx.fillStyle = 'tomato'
    ctx.fill()

    ctx.fillStyle = 'black',
    ctx.font = 'bold 10px sans-serif'
    ctx.textAlign = 'left'
    ctx.baseLine = 'top',
    ctx.fillText('Skor: ' + state.score, 12, 10)

    ctx.textAlign = 'right'
    ctx.fillText('Nyawa: ' + state.lives, c.width - 12, 10)

    if (state.gameOver) {
        ctx.fillStyle = 'black'
        ctx.textAlign = 'center'
        ctx.baseLine = 'middle'
        ctx.font = 'bold 44px sans-serif'
        ctx.fillText('GAME OVER', c.width / 2, c.height / 2 - 20)
        ctx.font = '24px sans-serif'
        ctx.fillText('Skor akhir: ' + state.score, c.width / 2, c.height / 2 + 24)
    }
}

let last = performance.now()

function loop(now) {
    const dt = Math.min((now - last) / 1000, state.maxDt)
    last = now
    
    update(dt)
    render()
    if (!state.gameOver) requestAnimationFrame(loop)
}

resetGame()
requestAnimationFrame(loop)
resetGame()