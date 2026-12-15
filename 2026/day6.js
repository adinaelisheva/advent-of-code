import { real, test } from './data/day6.js';
const input = real;

const map = {};

// Adds both directions
function addToMap(x,y) {
  if (!map[x]) {
    map[x] = [];
  }
  map[x].push(y);
  if (!map[y]) {
    map[y] = [];
  }
  map[y].push(x);
}

const points = input.split(';');
for (const p of points) {
  const parts = p.split('-');
  const x = parts[0];
  const ys = parts[1].split(',');
  for (const y of ys) {
    addToMap(Number(x), Number(y));
  }
}

const corners = {};
const edges = {};
const cornersAndEdges = {};
const middles = [];
for (const k of Object.keys(map)) {
  const numK = Number(k);
  if (map[numK].length === 2) {
    corners[numK] = true;
    cornersAndEdges[numK] = true;
  } else if (map[numK].length === 3) {
    edges[numK] = true;
    cornersAndEdges[numK] = true;
  } else {
    middles.push(numK);
  }
}

function countPathToEdge(point) {
  let count = 0;
  let toVisit = [point];
  let willHaveVisited = {};
  while (toVisit.length > 0) {
    // BFS
    const cur = toVisit.shift();
    count++;
    for (const n of map[cur]) {
      const numN = Number(n);
      if (willHaveVisited[numN]) {
        continue;
      }
      if (cornersAndEdges[numN]) {
        return count;
      }
      toVisit.push(numN);
      willHaveVisited[numN] = true;
    }
  }
  return count;
}

let maxDistance = 0;
let maxNode = undefined;
for (const m of middles) {
  const d = countPathToEdge(m);
  if (d > maxDistance) {
    maxDistance = d;
    maxNode = m;
  }
}
console.log(`Middle node is ${maxNode} with distance ${maxDistance}`);

// Create coordinate grid
const coordsToPt = {};
const ptToCoords = {};

function addCoordsToPt(coords, pt) {
  ptToCoords[pt] = coords;
  coordsToPt[`${coords[0]},${coords[1]}`] = pt;
}

function getUnvisitedEdgeNeighbor(node) {
  for (const pt of map[node]) {
    if (!ptToCoords[pt] && map[pt].length < 4) {
      return pt;
    }
  }
}

// Some testing enabled me to confirm these starting values/locations

let next = Object.keys(corners)[2];
let x = 1, y = 1;
// Go along one side
do {
  addCoordsToPt([1, x], next);
  next = getUnvisitedEdgeNeighbor(next);
  x++;
} while (map[next].length > 2)
// Go down the next side
do {
  addCoordsToPt([y, x], next);
  next = getUnvisitedEdgeNeighbor(next);
  y++;
} while (map[next].length > 2)
// Go across the bottom
do {
  addCoordsToPt([y, x], next);
  next = getUnvisitedEdgeNeighbor(next);
  x--;
} while (map[next].length > 2)
// Now back up along the other side
do {
  addCoordsToPt([y, 1], next);
  next = getUnvisitedEdgeNeighbor(next);
  y--;
} while (next && map[next].length > 2)

function findUnvisitedNeighbor(node) {
  for (const pt of map[node]) {
    if (!ptToCoords[pt]) {
      return pt;
    }
  }
}

// Now fill in all the middles
for (let r = 1; ; r++) {
  let rtm = r+1; // Row to map
  if (coordsToPt[`${rtm},2`]) {
    // We're at the bottom
    break;
  }
  for (let c = 2; ; c++) {
    if (coordsToPt[`${rtm},${c}`]) {
      // We hit an edge we've already mapped
      break;
    }
    const node = coordsToPt[`${r},${c}`];
    next = findUnvisitedNeighbor(node);
    addCoordsToPt([rtm, c], next);
  }
}

// Some testing enabled me to find these magical offsets
function getAdjustedCoords(pt) {
  const coords = ptToCoords[pt];
  return [coords[0] + 19, coords[1] + 25];
}

console.log(`Point 1 is at ${getAdjustedCoords(1)}`);
console.log(`Point 2 is at ${getAdjustedCoords(2)}`);
console.log(`Point 3 is at ${getAdjustedCoords(3)}`);
console.log(`Point 2026 is at ${getAdjustedCoords(2026)}`);