const $ = (id) => document.getElementById(id)

const canvas = $('canvas'), ctx = canvas.getContext('2d')

const ROWS = 10
const COLS = 10
const CELL = 50
const SPEED = 60
const START = { row: 1, col: 1 }
const END = { row: 8, col: 8 }

const COLORS = {
    empty: '#0f172a',
    wall: '#334155',
    visited: '#38bdf8',
    shortest: '#facc15',
    start: '#22c55e',
    end: '#ef4444'
}

canvas.width = COLS * CELL
canvas.height = ROWS * CELL

function getNeighbors(row, col, grid) {
    const neighbors = []
    const dirs = [
        {r: -1, col: 0},
        {r: 1, col: 0},
        {r: 0, col: -1},
        {r: 0, col: 1},
    ]

    for (let i = 0; i < dirs.length; i++) {
        const nr = row + dirs[i].r
        const nc = col + dirs[i].c

        if (nr >= 0 && nr < grid.length && nc >= 0 && nc < grid[0].length && grid[nr][nc] === 0) {
            neighbors.push({ row: nr, col: nc })
        }
    }
    return neighbors
}

function findShortestPath(grid, start, end) {
    const queue = [start]
    const visited = new Set()
    visited.add()
}