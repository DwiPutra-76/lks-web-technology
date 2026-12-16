const $ = (id) => document.getElementById(id)

const canvas = $('canvas')
const ctx = canvas.getContext('2d')
const exportBtn = $('export-btn')
const optimalBtn = $('optimal-btn')
const linkBtn = $('link-btn')
const removeBtn = $('remove-btn')
const resetBtn = $('reset-btn')
const overlay = $('overlay')
const addBtn = $('add-btn')

let checkpoint = []
let edge = []
let view = {x: 0, y: 0, k: 1}


function drawGrid(w, h) {
    const step = 20 * k
    const ox = ((view.x % step) + step) % step
    const oy = ((view.y % step) + step) % step
    ctx.strokeStyle = '#e6e8ee'
    ctx.lineWidth = 1
    ctx.beginPath()
    for (let x = ox; x < w; x += step) {
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
    }

    for (let y = oy; y < h; y += step) {
        ctx.moveTo(y, 0)
        ctx,lineTo(y, w)
    }
    ctx.stroke()
}

canvas.addEventListener('dblclick', (e) => {
    e.preventDefault();

    
})