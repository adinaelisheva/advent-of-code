import {tiny, test1, test2, real} from './data/day9.js';
const input = real;

const costs = {
  '|': 2,
  '-': 3,
  'F': 5,
  '7': 7,
  'L': 11,
  'J': 13,
}

// Dirs a trace can enter a cell from
const ABOVE = 0;
const LEFT = 1;
const RIGHT = 2;
const BELOW = 3;

function adjustForOffset(r, c, offset) {
  if (offset === ABOVE) r--;
  if (offset === BELOW) r++;
  if (offset === LEFT) c--;
  if (offset === RIGHT) c++;
  return [r,c];
}
function isBlocked(r, c, offset) {
  [r, c] = adjustForOffset(r, c, offset);
  if (r < 0 || c < 0 || r >= input.length || c >= input.length || getTraceAt(r,c) === '#') {
    // Blocked for everyone
    return true;
  }
  if (offset === ABOVE && (getTraceAt(r,c) === 'L' || getTraceAt(r,c) === 'J' || getTraceAt(r,c) === '-')) {
    return true;
  }
  if (offset === BELOW && (getTraceAt(r,c) === 'F' || getTraceAt(r,c) === '7' || getTraceAt(r,c) === '-')) {
    return true;
  }
  if (offset === LEFT && (getTraceAt(r,c) === '7' || getTraceAt(r,c) === 'J' || getTraceAt(r,c) === '|')) {
    return true;
  }
  if (offset === RIGHT && (getTraceAt(r,c) === 'L' || getTraceAt(r,c) === 'F' || getTraceAt(r,c) === '|')) {
    return true;
  }
  return false;
}
function getTraceAt(r, c, offset) {
  [r, c] = adjustForOffset(r, c, offset);
  if (r < 0 || c < 0 || r >= input.length || c >= input.length) {
    return null;
  }
  return input[r][c];
}
function setTraceAt(r, c, val) {
  input[r] = input[r].slice(0, c) + val + input[r].slice(c + 1);
}

function print() {
  console.log('\n\n\n\n\n\n\n\n\n');
  for (const r of input) {
    console.log(`${r}\n`);
  }
}

let inputsToCells = {};
function updateInputsToCells(r,c,dir) {
  const key = `${r},${c}`;
  if (!inputsToCells[key]) {
    inputsToCells[key] = [];
  }
  inputsToCells[key].push(dir);
}
function getRCFromKey(key) {
  const parts = key.split(',');
  return [Number(parts[0]), Number(parts[1])];
}

function respondToBlockages() {
  let adjusted = false;
  for (let r = 0; r < input.length; r++) {
    for (let c = 0; c < input[0].length; c++) {
      if (getTraceAt(r, c) !== '.') {
        continue;
      }
      if (isBlocked(r, c, ABOVE) && isBlocked(r, c, RIGHT)) {
        setTraceAt(r, c, '7');
        adjusted = true;
      } else if (isBlocked(r, c, ABOVE) && isBlocked(r, c, LEFT)) {
        setTraceAt(r, c, 'F');
        adjusted = true;
      } else if (isBlocked(r, c, BELOW) && isBlocked(r, c, RIGHT)) {
        setTraceAt(r, c, 'J');
        adjusted = true;
      } else if (isBlocked(r, c, BELOW) && isBlocked(r, c, LEFT)) {
        setTraceAt(r, c, 'L');
        adjusted = true;
      } else if (isBlocked(r, c, BELOW) && isBlocked(r, c, ABOVE)) {
        setTraceAt(r, c, '-');
        adjusted = true;
      } else if (isBlocked(r, c, LEFT) && isBlocked(r, c, RIGHT)) {
        setTraceAt(r, c, '|');
        adjusted = true;
      }
    }
  }
  return adjusted;
}

// A single pass
function adjustTraces() {
  let adjusted = respondToBlockages();

  inputsToCells = {};
  for (let r = 0; r < input.length; r++) {
    for (let c = 0; c < input[0].length; c++) {
      if (getTraceAt(r, c) !== '.') {
        continue;
      }
      if (getTraceAt(r-1, c) === '|' || getTraceAt(r-1, c) === 'F' || getTraceAt(r-1, c) === '7') {
        updateInputsToCells(r, c, ABOVE);
      }
      if (getTraceAt(r+1, c) === '|' || getTraceAt(r+1, c) === 'L' || getTraceAt(r+1, c) === 'J') {
        updateInputsToCells(r, c, BELOW);
      }
      if (getTraceAt(r, c-1) === '-' || getTraceAt(r, c-1) === 'L' || getTraceAt(r, c-1) === 'F') {
        updateInputsToCells(r, c, LEFT);
      }
      if (getTraceAt(r, c+1) === '-' || getTraceAt(r, c+1) === 'J' || getTraceAt(r, c+1) === '7') {
        updateInputsToCells(r, c, RIGHT);
      }
    }
  }
  const inputtedCells = Object.keys(inputsToCells);
  for (const k of inputtedCells) {
    if (inputsToCells[k].length === 2) {
      adjusted = true;
      const [r, c] = getRCFromKey(k);
      if (inputsToCells[k].includes(ABOVE) && inputsToCells[k].includes(LEFT)) {
        setTraceAt(r, c, 'J');
      } else if (inputsToCells[k].includes(ABOVE) && inputsToCells[k].includes(RIGHT)) {
        setTraceAt(r, c, 'L');
      } else if (inputsToCells[k].includes(BELOW) && inputsToCells[k].includes(LEFT)) {
        setTraceAt(r, c, '7');
      } else if (inputsToCells[k].includes(BELOW) && inputsToCells[k].includes(RIGHT)) {
        setTraceAt(r, c, 'F');
      } else if (inputsToCells[k].includes(BELOW) && inputsToCells[k].includes(ABOVE)) {
        setTraceAt(r, c, '|');
      } else if (inputsToCells[k].includes(LEFT) && inputsToCells[k].includes(RIGHT)) {
        setTraceAt(r, c, '-');
      }
      delete inputsToCells[k];
    }
  }

  return adjusted;
}

function calculate() {
  let sum = 0;
  for (let r = 0; r < input.length; r++) {
    for (let c = 0; c < input[0].length; c++) {
      const trace = getTraceAt(r,c);
      const cost = costs[trace];
      if (!cost) { continue; }
      sum += cost * (1 + r + (c * 1000));
    }
  }
  return sum;
}

let stillChanging = true;
while (stillChanging) {
  stillChanging = adjustTraces();
  print();
}
console.log(`Cost to print traces is ${calculate()}`);