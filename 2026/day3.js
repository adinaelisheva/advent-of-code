import { test1, test2, test5, test30, test1p2, test6, test5p2, test196, real } from './data/day3.js';
const input = real;

const rows = input.split('/');
const maxSize = Math.min(rows.length, rows[0].length) - 1;

// Part 1
let count = 0;
for (let s = maxSize; s > 0; s--) {
  for (let r = 0; r < rows.length - s; r++) {
    for (let c = 0; c < rows[0].length - s; c++) {
      if (rows[r][c] === '#' && rows[r][c + s] === '#' && rows[r + s][c] === '#' && rows[r + s][c + s] === '#') {
        count++;
      }
    }
  }
}
console.log(`Part 1: found ${count} squares`);

// Part 2
function checkPotentiallyOobCell(r,c) {
  if (r < 0 || r >= rows.length || c < 0 || c >= rows[0].length) {
    return false;
  }
  return (rows[r][c] === '#');
}

function countSquaresOfSizeNAtAnyAngle(r, c, n) {
  let count = 0;
  // Don't go all the way to n because if we rotate a full 90 degrees,
  // we'll double count the previous squares
  for (let rise = 0; rise < n; rise++) {
    const run = n - rise;
    // We already know r,c is correct - check the other 3
    if (checkPotentiallyOobCell(r + rise, c + run) &&
        checkPotentiallyOobCell(r + rise + run, c + run - rise) &&
        checkPotentiallyOobCell(r + run, c - rise)) {
      count++;
    }
  }
  return count;
}

count = 0;
for (let s = maxSize; s > 0; s--) {
  for (let r = 0; r < rows.length; r++) {
    for (let c = 0; c < rows[0].length; c++) {
      if (rows[r][c] !== '#') {
        // Short circuit the counting if we aren't starting on a tree
        continue;
      }
      count += countSquaresOfSizeNAtAnyAngle(r, c, s);
    }
  }
}
console.log(`Part 2: found ${count} rotated squares`);