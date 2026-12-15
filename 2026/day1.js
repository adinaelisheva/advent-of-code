import { test, real } from './data/day1.js';
// Part 1
const input = real;

const counts = {};
for (const i of input) {
  if (counts[i]) { 
    counts[i]++;
  } else {
    counts[i] = 1;
  }
}

// Sort keys by their counts
const res = Object.keys(counts);
res.sort((a,b) => {return counts[b] - counts[a];});

console.log(`Part 1: Top 3 product = ${res[0]*res[1]*res[2]}`);

// Part 2

// Reverse the sort
res.sort((a,b) => {return counts[a] - counts[b];});

console.log(`Bottom 3 product = ${res[0]*res[1]*res[2]}`);
