'use strict'

const state = {
    nodes: [],
    links: [],
    selected: null,
    view: {tx: 0, ty: 0, scale: 1},
    mode: null,
    req: null,
    active: null,
    path: null,
    bfs: null,
    nextId: 1
}

const STORE_KEY = 'netTopology.v1'
const NS = 'http://www.w3.org/2000/svg'
const R = 24

const $ = (id) => document.getElementById(id)
const svg = $('canvas')
const world = $('world')
const gridMinor = $('gridMinor')
const saveBtn = $('save-btn')
const stepBtn = $('step-btn')
const findBtn = $('find-btn')
const anycastBtn = $('anycast-btn')
const connectBtn = $('connect-btn')
const offBtn = $('off-btn')
const deleteBtn = $('delete-btn')
const clearBtn = $('clear-btn')
const demo = $('load-demo')
const bgMinor = $('bgMinor')
const linksLayer = $('linkSlayer')
const nodesLayer = $('nodeSlayer')
const reach1 = $('reach1')
const reach2 = $('reach2')
const reach3 = $('reach3')
const topbar = $('top-bar')
const banner = $('banner')
const nodeForm = $('nodeForm'), nfName = $('nfName'), nfRole = $('nfRole')
const linkForm  = $('linkForm'), lfTitle = $('lfTitle'), lfWeight = $('lfWeight')

const node = id => state.nodes.find(n => n.id === id)

const esc = s => String(s).replace(/[&<>""]/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'
}[c]))

const nameOf = id => esc(node(id).name)

function svgEl(tag, attrs = {}, parent) {
    const el = document.createElementNS(NS, tag)
    for (const k in attrs) {
        if (attrs[k] !== null && attrs[k] !== undefined) {
            el.setAttribute(k, attrs[k])
        }
    }

    if (parent) {
        parent.appendChild(el)
    }
    return el
}

function toWorld(cx, cy) {
    const r = svg.getBoundingClientRect(), v = state.view
    return {
        x: (cx - r.left - v.tx) / v.scale,
        y: (cy - r.top - v.ty) / v.scale,
    }
}

function toScreen(x, y) {
    const r = svg.getBoundingClientRect(), v = state.view
    return {
        x: x * v.scale + v.tx + r.left,
        y: y * v.scale + v.ty + r.top,
    }
}

function neighbors(id) {
    const out = []
    for (const l of state.links) {
        if (l.a === id) {
            out.push(l.b)
        } else if (l.b === id) {
            out.push(l.a)
        }
    }
    return out
}

const hasLink = (a, b) => state.links.some(l => (l.a === a && l.b === b) || (l.a === b && l.b === a))

let toastTimer
function toast(msg, ms = 2200) {
    const t = $('toast')
    t.textContent = msg
    t.classList.add('show')
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => t.classList.remove('show'), ms)
}

function setBanner(html, kind = 'prompt') {
    if (!html) {
        banner.hidden = true
        return
    }
    banner.className = 'banner ' + kind
    banner.innerHTML = html
    banner.hidden = false
    banner.style.top = (topbar.getBoundingClientRect().bottom + 12) + 'px'
}

function setReach(h1 = 0, h2 = 0, h3 = 0) {
    reach1.textContent = h1
    reach2.textContent = h2
    reach3.textContent = h3
}

function save() {
    try {
        localStorage.setItem(STORE_KEY, JSON.stringify({
        nodes: state.nodes, links: state.links, nextId: state.nextId, view: state.view
        }));
    } catch (e) {}
}

function load() {
    try {
        const d = JSON.parse(localStorage.getItem(STORE_KEY))
        if (d && Array.isArray(d.nodes) && Array.isArray(d.links)) {
            state.nodes = d.nodes
            state.links = d.links
            state.nextId = d.nextId || (d.nodes.length + d.links.length + 1)
            if (d.view && isFinite(d.view.scale)) {
                state.view = d.view
            }
        }
    } catch (e) {

    }
}

const BADGE = {
    KEY: ['KEY', '#0e87c9'],
    SERVER: ['SERVER', '#475569'],
    LOCKED: ['LOCKED', '#7c3aed']
}

const pairKey = (a, b) => a < b ? a + '~' + b : b + '~' + a

function render() {
    const { tx, ty, scale } = state.view
    world.setAttribute('transform', `translate(${tx} ${ty}) scale(${scale})`)

    const m = 20 * scale
    gridMinor.setAttribute('width', m)
    gridMinor.setAttribute('height', m)
    gridMinor.setAttribute('x', tx % m)
    gridMinor.setAttribute('y', ty % m)
    gridMinor.setAttribute('viewBox', '0 0 20 20')

    const hasSel = state.selected !== null && !!node(state.selected)
    connectBtn.disabled = !hasSel
    offBtn.disabled = !hasSel
    deleteBtn.disabled = !hasSel
    connectBtn.classList.toggle('active', state.mode === 'connect' || state.mode === 'connectPending')

    drawLinks()
    drawNodes()
}

function drawLinks() {
    linksLayer.replaceChildren()
    const pathEdges = new Set()
    if (state.path) {
        for (let i = 0; i < state.path.length - 1; i++) {
            pathEdges.add(pairKey(state.path[i], state.path[i + 1]))
        }
    }
    for (const l of state.links) {
        const a = node(l.a), b = node(l.b)
        if (!a || !b) {
            continue
        }
        const off = !a.online || !b.online

        const onPath = pathEdges.has(pairKey(l.a, l.b))
        svgEl('line', {
            x1: a.x, y1: a.y, x2: b.x, y2: b.y, 
            stroke: onPath ? '#16a34a' : off ? '#94a3b8' : '#64748b',
            'stroke-width': onPath ? 4 : 2,
            'stroke-dasharray': off ? '6 5' : null,
            'stroke-linecap': 'round'
        }, linksLayer)

        const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1

        const t = svgEl('text', {
            x: (a.x + b.x) / 2 + (-dy / len) * 12,
            y: (a.y + b.y) / 2 + (dx / len) * 12,
            'text-anchor': 'middle', 'dominant-baseline': 'middle',
            'font-size': 12, 'font-weight': 600,
            fill: off ? '#94a3b8' : '#0f172a',
            stroke: '#f8fafc', 'stroke-width': 4, 'paint-order': 'stroke'
        }, linksLayer)
        t.textContent = l.weight
    }
}

function drawNodes() {
    nodesLayer.replaceChildren()
    const pathNodes = new Set(state.path || [])
    const b = state.bfs

    for (const n of state.nodes) {
        const g = svgEl('g', {
            class: 'node', 
            'data-id': n.id, transform: `translate(${n.x} ${n.y})`
        }, nodesLayer)
        g.style.cursor = 'pointer'
        const sel = n.id === state.selected

        let bfsRole = null, d = null

        if(b && b.dist.has(n.id) && b.dist.get(n.id) <= b.frame) {
            d = b.dist.get(n.id)
            bfsRole = d === b.frame ? 'frontier' : 'visited'
        }

        let fill = '#ffffff', stroke = '#334155', sw = 2, dash = null;
        if (pathNodes.has(n.id)) { 
            stroke = '#16a34a'; sw = 3.5;
        }
        if (bfsRole === 'frontier') { 
            fill = '#fde68a'; stroke = '#f59e0b'; sw = 3;
        }
        if (bfsRole === 'visited')  { 
            fill = '#dbeafe'; stroke = '#3b82f6'; sw = 3; 
        }
        if (!n.online) { 
            fill = '#94a3b8'; stroke = '#e11d48'; sw = 3; dash = '3 3'; 

        }
        if (sel) stroke = '#2563eb';

        svgEl('circle', { r: R, fill, stroke, 'stroke-width': sw, 'stroke-dasharray': dash }, g)
        
        if (d !== null) {
            const t = svgEl('text', { y: 1, 'text-anchor': 'middle', 'dominant-baseline': 'middle',
                'font-size': 13, 'font-weight': 700, fill: '#1e3a8a' }, g);
            t.textContent = d;
        } else {
            svgEl('circle', { r: 4, fill: n.online ? '#475569' : '#e2e8f0' }, g);
        }   

        const lab = svgEl('text', { y: R, 'text-anchor': 'middle', 'font-size': 13, 'font-weight':700,
            fill: sel ? '#2563eb' : n.online ? '#0f172a' : '#64748b',
            stroke: '#f8fafc', 'stroke-width': 3, 'paint-order': 'stroke'
         }, g)
        
        lab.textContent = n.name

        const badges = [];
        if (BADGE[n.role]) badges.push(BADGE[n.role]);
        if (!n.online) badges.push(['OFFLINE', '#e11d48']);
        const widths = badges.map(x => x[0].length * 6.4 + 12);
        let x = -(widths.reduce((s, w) => s + w, 0) + 4 * (badges.length - 1)) / 2;
        badges.forEach((bd, i) => {
            svgEl('rect', { x, y: -R - 22, width: widths[i], height: 14, rx: 3, fill: bd[1] }, g);
            const bt = svgEl('text', { x: x + widths[i] / 2, y: -R - 12, 'text-anchor': 'middle',
                'font-size': 9, 'font-weight': 700, fill: '#fff' }, g);
            bt.textContent = bd[0];
            x += widths[i] + 4;
        });
    }
}

function hideForms() { 
    nodeForm.hidden = true; linkForm.hidden = true;
}
function resetMode() { 
    state.mode = null; state.req = null; hideForms(); 

}
function cancelMode() { 
    resetMode(); setBanner(null); render(); 

}

function stopAnim() { 
    if (state.bfs && state.bfs.timer) clearInterval(state.bfs.timer); 

}
function clearViz() { 
    stopAnim(); state.path = null; state.bfs = null; state.active = null; 
    setReach(0, 0, 0); 

}

// DRAG NODE, PAN, KLIK, DOUBLE-CLICK
let drag = null, pan = null, lastTap = null

svg.addEventListener("pointerdown", e => {
    if (e.button !== undefined && e.button !== 0) return
    
    const g = e.target.closest('.node')
    svg.setPointerCapture(e.pointerId)
    if(g) {
        const n = node(g.dataset.id), p = toWorld(e.clientX, e.clientY)
        drag = {
            id: n.id,
            dx: n.x - p.x,
            dy: n.y - p.y,
            sx: e.clientX,
            sy: e.clientY,
            moved: false,
        }
    } else {
        pan = { sx: e.clientX, sy: e.clientY, tx: state.view.tx, ty: state.view.ty, moved: false }
    }
})

svg.addEventListener('pointermove', e => {
    if (drag) {
        if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 4) return;
        drag.moved = true;
        const p = toWorld(e.clientX, e.clientY), n = node(drag.id);
        n.x = p.x + drag.dx; n.y = p.y + drag.dy;
        render();
    } else if (pan) {
        const dx = e.clientX - pan.sx, dy = e.clientY - pan.sy;
        if (!pan.moved && Math.hypot(dx, dy) < 4) return;
        pan.moved = true;
        svg.style.cursor = 'grabbing';
        state.view.tx = pan.tx + dx; state.view.ty = pan.ty + dy;
        render();
    }
})

svg.addEventListener('pointerup', e => {
    svg.style.cursor = ''
    if (drag) {
        const d = drag; drag = null
        if(d.moved) {
            save()
        }else {
            onNodeClick(d.id)
        }
    } else if (pan) {
        const p = pan; pan = null
        if (p.moved) {
            save()
        }else {
            onCanvasClick(e)
        }
    }
})

svg.addEventListener('pointercancel', e => {
    drag = null
    pan = null
    svg.style.cursor = ''   
})

svg.addEventListener('wheel', e => {
    if (!e.ctrlKey) return
    e.preventDefault()
    const r = svg.getBoundingClientRect(), v = state.view
    const mx = e.clientX - r.left, my = e.clientY - r.top
    const wx = (mx - v.tx) / v.scale, wy = (my - v.ty) / v.scale
    v.scale = Math.min(4, Math.max(0.25, v.scale * (e.deltaY < 0 ? 1.1 : 0.9)))
    v.tx = mx - wx * v.scale
    v.ty = my - wy * v.scale
    render()
    save()
}, {passive: false})

document.addEventListener('pointerdown', e => {
    if (!nodeForm.hidden && !nodeForm.contains(e.target)) nodeForm.hidden = true
    if (!linkForm.hidden && !linkForm.contains(e.target)) cancelMode()
}, true)

function onCanvasClick(e) {
    const now = Date.now();
    // double-click / double-tap manual (jalan juga di layar sentuh)
    if (lastTap && now - lastTap.t < 450 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 24) {
        lastTap = null;
        openNodeForm(e.clientX, e.clientY);
        return;
    }
    lastTap = { t: now, x: e.clientX, y: e.clientY };
    if (state.mode) cancelMode();
    state.selected = null;
    render();
}

function onNodeClick(id) {
    lastTap = null;
    switch (state.mode) {
        case 'connect':  return pickTarget(id);
        case 'connectPending': return;
        case 'pickSrc':
        state.req = { src: id }; state.mode = 'pickDst';
        setBanner(`Source: <b>${nameOf(id)}</b>. Choose destination node`);
        return;
        case 'pickDst': { const src = state.req.src; resetMode(); runPath(src, id); return; }
        case 'anycast': resetMode(); runAnycast(id); return;
        case 'step':    resetMode(); runStep(id); return;
        default:
        state.selected = id;
        render();
    }
}

let formPos = { x: 0, y: 0 };

function placePopup(el, x, y) {
    el.hidden = false;
    const w = el.offsetWidth, h = el.offsetHeight;
    el.style.left = Math.max(8, Math.min(x + 8, innerWidth - w - 8)) + 'px';
    el.style.top  = Math.max(8, Math.min(y + 8, innerHeight - h - 8)) + 'px';
    }

    function openNodeForm(cx, cy) {
    linkForm.hidden = true;
    formPos = toWorld(cx, cy);
    nfName.value = '';
    nfRole.value = 'STANDARD';
    placePopup(nodeForm, cx, cy);
    setTimeout(() => nfName.focus(), 0);
    }

    nodeForm.addEventListener('submit', e => {
    e.preventDefault();                                   // Enter atau klik Create
    const name = nfName.value.trim();
    if (!name) { toast('Enter a hostname'); nfName.focus(); return; }
    state.nodes.push({ id: 'n' + state.nextId++, name, x: formPos.x, y: formPos.y, role: nfRole.value, online: true });
    nodeForm.hidden = true;
    save(); render();
});

connectBtn.onclick = () => {
    if (!state.selected) return;
    if (state.mode === 'connect' || state.mode === 'connectPending') { cancelMode(); return; }
    resetMode();
    state.mode = 'connect';
    setBanner('Choose target node');
    render();
};

function pickTarget(id) {
    const src = state.selected;
    if (id === src) { toast('Choose a different node'); return; }
    if (hasLink(src, id)) { toast('A link between these nodes already exists'); return; }
    state.mode = 'connectPending';
    state.req = { src, dst: id };
    lfTitle.textContent = `${node(src).name} ↔ ${node(id).name}`;
    lfWeight.value = '';
    const p = toScreen(node(id).x, node(id).y);
    placePopup(linkForm, p.x + 30, p.y - 10);
    setTimeout(() => lfWeight.focus(), 0);
}

linkForm.addEventListener('submit', e => {
        e.preventDefault();
        const w = Number(lfWeight.value);
        if (!lfWeight.value.trim() || !isFinite(w) || w <= 0) { toast('Enter a positive number'); lfWeight.focus(); return; }
        const { src, dst } = state.req;
        if (hasLink(src, dst)) { cancelMode(); return; }
        state.links.push({ id: 'l' + state.nextId++, a: src, b: dst, weight: w });
        resetMode(); setBanner(null);
        save(); refreshViz(); render();
});

function toggleOffline() {
    const n = node(state.selected);
    if (!n) return;
    n.online = !n.online;
    toast(`${n.name} is now ${n.online ? 'Online' : 'Offline'}`);
    save(); refreshViz(); render();
}

function deleteSelected() {
    const id = state.selected;
    if (!id || !node(id)) return;
    state.nodes = state.nodes.filter(n => n.id !== id);
    state.links = state.links.filter(l => l.a !== id && l.b !== id);
    state.selected = null;
    if (state.mode) { resetMode(); setBanner(null); }
    save(); refreshViz(); render();
}

function clearAll() {
    state.nodes = []; state.links = []; state.selected = null;
    resetMode(); clearViz(); setBanner(null);
    save(); render();
}

offBtn.onclick = toggleOffline;
deleteBtn.onclick = deleteSelected;
clearBtn.onclick = clearAll;

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        if (!nodeForm.hidden || !linkForm.hidden || state.mode) cancelMode();
        else { clearViz(); setBanner(null); render(); }
        return;
    }
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (e.key === 'o' || e.key === 'O') toggleOffline();
    else if (e.key === 'Backspace' || e.key === 'Delete') { e.preventDefault(); deleteSelected(); }
});

function findPath(srcId, dstId) {
  const src = node(srcId), dst = node(dstId);
  if (!src || !dst || !src.online || !dst.online) return null;     
  const key = (id, a) => id + '|' + (a ? 1 : 0);
  const s0 = src.role === 'KEY';
  const q = [[srcId, s0]];
  const visited = new Set([key(srcId, s0)]);
  const parent = new Map();

  for (let h = 0; h < q.length; h++) {                             
    const [id, a] = q[h];
    if (id === dstId) {
      const path = [];
      for (let k = key(id, a); k; k = parent.get(k)) path.push(k.split('|')[0]);
      return path.reverse();
    }
    for (const nid of neighbors(id)) {
      const nb = node(nid);
      if (!nb.online) continue;                                     
      if (nb.role === 'LOCKED' && !a) continue;                     
      const na = a || nb.role === 'KEY';
      const k = key(nid, na);
      if (visited.has(k)) continue;
      visited.add(k);
      parent.set(k, key(id, a));
      q.push([nid, na]);
    }
  }
  return null;
}

function runPath(src, dst) {
  stopAnim(); state.bfs = null; setReach(0, 0, 0);
  state.active = { type: 'path', src, dst };
  state.path = findPath(src, dst);
  if (state.path) {
    setBanner(`<b>Route:</b> ${state.path.map(nameOf).join(' → ')} &nbsp;·&nbsp; <b>Total Hops: ${state.path.length - 1}</b>`, 'ok');
  } else {
    setBanner('Destination Host Unreachable (0 valid routes)', 'error');
    toast('Destination Host Unreachable (0 valid routes)');
  }
  render();
}

function findNearestServer(srcId) {
  const src = node(srcId);
  if (!src || !src.online) return null;
  const key = (id, a) => id + '|' + (a ? 1 : 0);
  const target = key(srcId, src.role === 'KEY');
  const q = [], visited = new Set(), next = new Map();

  for (const n of state.nodes) {                                    
    if (n.role === 'SERVER' && n.online) {
      for (const a of [false, true]) { visited.add(key(n.id, a)); q.push([n.id, a]); }
    }
  }
  for (let h = 0; h < q.length; h++) {
    const [vid, va] = q[h], vk = key(vid, va);
    if (vk === target) {
      const path = [];
      for (let k = vk; k; k = next.get(k)) path.push(k.split('|')[0]);
      return path;                                                  
    }
    const v = node(vid);
    for (const uid of neighbors(vid)) {
      if (!node(uid).online) continue;
      for (const ua of [false, true]) {                             
        if (v.role === 'LOCKED' && !ua) continue;
        if ((ua || v.role === 'KEY') !== va) continue;
        const uk = key(uid, ua);
        if (visited.has(uk)) continue;
        visited.add(uk); next.set(uk, vk); q.push([uid, ua]);
      }
    }
  }
  return null;
}

function runAnycast(src) {
  stopAnim(); state.bfs = null; setReach(0, 0, 0);
  state.active = { type: 'anycast', src };
  state.path = findNearestServer(src);
  if (state.path) {
    const srv = state.path[state.path.length - 1];
    setBanner(`<b>Nearest server:</b> ${nameOf(srv)} &nbsp;·&nbsp; ${state.path.map(nameOf).join(' → ')} &nbsp;·&nbsp; <b>Total Hops: ${state.path.length - 1}</b>`, 'ok');
  } else {
    setBanner('Destination Host Unreachable (0 valid routes)', 'error');
    toast('Destination Host Unreachable (0 valid routes)');
  }
  render();
}

function runStep(srcId) {
  clearViz();
  const src = node(srcId);
  if (!src || !src.online) { setBanner('Source host is offline', 'error'); render(); return; }

  const key = (id, a) => id + '|' + (a ? 1 : 0);
  const s0 = src.role === 'KEY';
  const dist = new Map([[srcId, 0]]), levels = [[srcId]];
  const q = [[srcId, s0, 0]], visited = new Set([key(srcId, s0)]);
  for (let h = 0; h < q.length; h++) {
    const [id, a, d] = q[h];
    for (const nid of neighbors(id)) {
      const nb = node(nid);
      if (!nb.online) continue;
      if (nb.role === 'LOCKED' && !a) continue;
      const na = a || nb.role === 'KEY', k = key(nid, na);
      if (visited.has(k)) continue;
      visited.add(k);
      if (!dist.has(nid)) { dist.set(nid, d + 1); (levels[d + 1] = levels[d + 1] || []).push(nid); }
      q.push([nid, na, d + 1]);
    }
  }
  state.bfs = { levels, dist, frame: 0, timer: null };
  showFrame();
  state.bfs.timer = setInterval(() => {
    const b = state.bfs;
    if (!b) return;
    if (b.frame >= b.levels.length - 1) { stopAnim(); finishStep(); return; }
    b.frame++;
    showFrame();
  }, 900);
}

function showFrame() {
  const b = state.bfs;
  let c1 = 0, c2 = 0, c3 = 0, seen = 0;
  b.dist.forEach(d => {
    if (d > b.frame) return;
    seen++;
    if (d === 1) c1++; else if (d === 2) c2++; else if (d >= 3) c3++;
  });
  setReach(c1, c2, c3);
  setBanner(`<b>Hop ${b.frame}</b> &nbsp;·&nbsp; Frontier: ${b.levels[b.frame].map(nameOf).join(', ')} &nbsp;·&nbsp; Visited: ${seen}`, 'prompt');
  if (b.frame >= b.levels.length - 1) { stopAnim(); finishStep(); }
  render();
}

function finishStep() {
  const b = state.bfs;
  if (!b) return;
  setBanner(`BFS complete &nbsp;·&nbsp; ${b.dist.size - 1} reachable host(s) &nbsp;·&nbsp; max ${b.levels.length - 1} hop(s)`, 'ok');
}

function refreshViz() {
  if (state.bfs) { clearViz(); setBanner(null); return; }          
  const a = state.active;
  if (!a) return;
  if (!node(a.src) || (a.dst && !node(a.dst))) { clearViz(); setBanner(null); return; }
  if (a.type === 'path') runPath(a.src, a.dst); else runAnycast(a.src);
}

function startPick(mode, label) {
  cancelMode(); clearViz();
  if (state.selected && node(state.selected)) {
    const id = state.selected;
    if (mode === 'pickSrc') {
      state.req = { src: id }; state.mode = 'pickDst';
      setBanner(`Source: <b>${nameOf(id)}</b>. Choose destination node`);
    } else if (mode === 'anycast') runAnycast(id);
    else runStep(id);
  } else {
    state.mode = mode;
    setBanner(label);
  }
  render();
}

findBtn.onclick = () => {
  if (state.nodes.length < 2) { toast('Add at least two nodes first'); return; }
  startPick('pickSrc', 'Find Path: choose source node');
};

anycastBtn.onclick = () => {
  if (!state.nodes.some(n => n.role === 'SERVER')) { toast('Create a SERVER node first'); return; }
  startPick('anycast', 'Anycast: choose source node');
};

stepBtn.onclick = () => {
  if (!state.nodes.length) { toast('Add some nodes first'); return; }
  startPick('step', 'Step BFS: choose source node');
};

saveBtn.onclick = () => {
  let x0 = 0, y0 = 0, x1 = 800, y1 = 600;
  if (state.nodes.length) {
    const xs = state.nodes.map(n => n.x), ys = state.nodes.map(n => n.y);
    x0 = Math.min(...xs) - 100; x1 = Math.max(...xs) + 100;
    y0 = Math.min(...ys) - 70;  y1 = Math.max(...ys) + 70;
  }
  x0 = Math.floor(x0); y0 = Math.floor(y0);
  const w = Math.ceil(x1 - x0), h = Math.ceil(y1 - y0);
  const ser = new XMLSerializer();
  const out = [
    `<svg xmlns="${NS}" width="${w}" height="${h}" viewBox="${x0} ${y0} ${w} ${h}" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif">`,
    `<defs><pattern id="g" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0"/></pattern></defs>`,
    `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#f8fafc"/>`,
    `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="url(#g)"/>`,
    ser.serializeToString(linksLayer),
    ser.serializeToString(nodesLayer),
    `</svg>`
  ].join('');
  const url = URL.createObjectURL(new Blob([out], { type: 'image/svg+xml' }));
  const a = document.createElement('a');
  a.href = url; a.download = 'result.svg';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast('Saved result.svg');
};

demo.onclick = () => {
  cancelMode(); clearViz();
  state.nodes = []; state.links = []; state.selected = null; state.nextId = 1;
  const defs = [
    ['Auth-Gateway', 524, 170, 'KEY', true],     ['Client-PC', 366, 327, 'STANDARD', true],
    ['Router-A', 524, 327, 'STANDARD', false],   ['Switch-1', 699, 254, 'STANDARD', true],
    ['Switch-2', 699, 420, 'STANDARD', true],    ['Edge-Server-1', 895, 170, 'SERVER', true],
    ['Core-DB', 895, 327, 'LOCKED', true],       ['Edge-Server-2', 524, 494, 'SERVER', true]
  ];
  const idOf = {};
  for (const [name, x, y, role, online] of defs) {
    const id = 'n' + state.nextId++;
    idOf[name] = id;
    state.nodes.push({ id, name, x, y, role, online });
  }
  const links = [
    ['Auth-Gateway', 'Router-A', 8], ['Client-PC', 'Router-A', 5], ['Router-A', 'Switch-1', 10],
    ['Router-A', 'Switch-2', 12], ['Switch-1', 'Edge-Server-1', 7], ['Switch-1', 'Core-DB', 4],
    ['Switch-2', 'Core-DB', 6], ['Switch-2', 'Edge-Server-2', 9]
  ];
  for (const [a, b, w] of links) state.links.push({ id: 'l' + state.nextId++, a: idOf[a], b: idOf[b], weight: w });
  state.view = { scale: 1, tx: innerWidth / 2 - 630, ty: innerHeight / 2 + 30 - 332 };
  save(); render();
  toast('Demo loaded');
};

load();
render();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').catch(() => {})
    })
}