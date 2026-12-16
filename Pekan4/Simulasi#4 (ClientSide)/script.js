const view = {tx: 1, ty: 1, scale: 1}
const $ = (id) => document.getElementById(id)
const world = $('world')
const grid = $('gridMinor')
const canvas = $('canvas')
const topbar = $('top-bar')
const saveBtn = $('save-btn')
const findBtn = $('find-btn')
const stepBtn = $('step-btn')
const connectBtn = $('connect-btn')
const delBtn = $('delete-btn')
const closed = $('closed-btn')
const clearBtn = $('clear-btn')
const createBtn = $('create-btn')
const createForm = $('create-form')
const nfName = $('nfName')

 
function render() {
  world.setAttribute('transform', `translate(${view.tx} ${view.ty}) scale(${view.scale})`)

  const size = 20 * view.scale                       
  grid.setAttribute('width', size)
  grid.setAttribute('height', size)
  grid.setAttribute('x', view.tx % size)          
  grid.setAttribute('y', view.ty % size)
  grid.setAttribute('viewBox', '0 0 20 20')          
}
render()

let pan = null

canvas.addEventListener('pointerdown', e => {
    canvas.setPointerCapture(e.pointerId)
    pan = { 
        sx: e.clientX, sy: e.clientY, tx: view.tx, ty: view.ty 
    }
})

canvas.addEventListener('pointermove', e => {
    if (!pan) return
    view.tx = pan.tx + (e.clientX - pan.sx)
    view.ty = pan.ty + (e.clientY - pan.sy)
    canvas.style.cursor = 'grabbing'
    render()
})

canvas.addEventListener('pointerup', () => { 
    pan = null 
    canvas.style.cursor = ''
})

canvas.addEventListener('wheel', e => {
    if (!e.ctrlKey) return
    e.preventDefault()

    const r = canvas.getBoundingClientRect()
    const mx = e.clientX - r.left, my = e.clientY - r.top

    const wx = (mx - view.tx) / view.scale
    const wy = (my - view.ty) / view.scale

    view.scale *= e.deltaY < 0 ? 1.1 : 0.9
    view.scale = Math.min(5, Math.max(0.5, view.scale))

    view.tx = mx - wx * view.scale
    view.ty = my - wy * view.scale
    render()
}, { passive: false })

canvas. addEventListener('dblclick', e => {
    e.preventDefault()

    createForm.hidden = false
    createForm.style.left = e.clientX + 'px'
    createForm.style.top = e.clientY + 'px'
    nfName.value = ''
    nfName.focus()
})

document.addEventListener('pointerdown', e => {
    if (!createForm.hidden && !createForm.contains(e.target)) {
        createForm.hidden = true
    }
})

can

render()