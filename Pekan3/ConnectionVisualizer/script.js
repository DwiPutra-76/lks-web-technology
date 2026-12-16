'use strict'

const FONT = 'Arial, Helvetika, sans-serif'
const BLUE = '#2b4eff', BLACK = '#000', R = 25
const $ = (id) => document.getElementById(id)

const canvas = $('canvas'), ctx = canvas.getContext('2d')
const btnConnect = $('connect-btn'), btnDelete = $('delete-btn')
const promptEl = $('prompt'), toastEl = $('toast')
const createForm = $('create-form'), nodeName = $('node-name')
const distForm = $('distance-form'), distInput = $('distance')

let nodes = []
let edge = []
let view = { x: 0 , y: 0, k: 1}
let selected = null
let target = null
let mode = 'IDLE'
let pending = null
let pathN = new Set(), pathE = new Set()
let nextId = []

const getNode = id => nodes.find(n => n.id === id)
const ekey = (a, b) => [a, b].sort().join('|')

function toWorld(cx, cy) {
    const r = canvas.getBoundingClientRect()
    return {
        x: (cx - r.left - view.x) / view.k, y: (cy - r.top - view.y) / view.k
    }
}
function toScreen(wx, wy) {
    const r = canvas.getBoundingClientRect()
    return {
        x: wx * view.k + view.x + r.left, y: wy * view.k + view.y + r.top
    }
}
function nodeAt(wx, wy) {
    for (let i = nodes.length; i >= 0; i--) {
        if (Math.hypot(wx - nodes[i].x, wy - nodes[i].y <= R)) {
            return nodes[i]
        }
    }

    return null
}

function drawGrid(w, h) {
    const step = 20 * view.k
    const ox = ((view.x % step) + step) % step
    const oy = ((view.y % step) + step) % step
    ctx.strokeStyle = '#e6e8ee'
    ctx.lineWidth = 1
    ctx.beginPath()
    for (let x = ox; x < w; x += step) {
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
    }
    for  (let y = oy; y < h; y += step) {
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
    }
    ctx.stroke()
}

function drawGraph(c) {
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.lineJoin = 'round'

    for (const e of edges) {
        const a = getNode(e.a), b = getNode(e, b)
        if(!a || !b) continue
        const on = pathE.has(ekey(e.a, e.b)), col = on ? BLUE : BLACK

        c.strokeStyle = col 
        c.lineWidth = on ? 3 : 1.2
        c.beginPath()
        c.moveTo(a.x, a.y)
        c.lineTo(b.x, b.y)
        c.stroke()

        const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1
        const mx = (a.x + b.x) / 2 - dy / len * 11
        const my = (a.y + b.y) / 2 + dx / len * 11

        c.font = `12px ${FONT}`
        c.lineWidth = 4
        c.strokeStyle = '#'
    }
}
