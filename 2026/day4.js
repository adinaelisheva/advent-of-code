import { test, real } from './data/day4.js';
const input = real;

const lines = input.split(',');
let total = 0;

function attemptWorks(attempt, l) {
  let a = 0;
  for (let i = 0; i < l.length; i++,a++) {
    if (a === attempt.length) {
      a = 0;
    }
    if (l[i] === '?') {
      // This is fine and matches anything
      continue;
    }
    if (attempt[a] !== l[i]) {
      return false;
    }
  }
  return true;
}

function getUniqueLettersInLine(l) {
  return [...new Set(l.replaceAll('?', ''))];
}

function getPossibleLinesForLine(l) {
  const letterOptions = getUniqueLettersInLine(l);
  let lines = [l];
  while (lines[0].indexOf('?') >= 0) {
    const newLines = [];
    for (const line of lines) {
      for (const letter of letterOptions) {
        newLines.push(line.replace('?', letter));
      }
    }
    lines = newLines;
  }
  return lines;
}

function minInstructionsForCompleteLine(line) {
  let attempt = '';
  for (let i = 0; i < line.length; i++) {
    attempt += line[i];
    if (i === line.length - 1 || attemptWorks(attempt, line)) {
      break;
    }
  }
  return attempt.length;
}

function minInstructionsForLine(l) {
  // handle some degenerate cases
  // if the line has only one (or 0) real letter, we can just repeat 1 letter
  if (getUniqueLettersInLine(l).length < 2) {
    return 1;
  }
  // If it has no ?s, we can skip straight to finding the min of the complete line
  if (l.indexOf('?') === -1) {
    return minInstructionsForCompleteLine(l);
  }
  let min = Infinity;
  // Find the min of each possible option for this line, with its ?s
  for (const line of getPossibleLinesForLine(l)) {
    min = Math.min(min, minInstructionsForCompleteLine(line));
  }
  return min;
}

for (const l of lines) {
  total += minInstructionsForLine(l);
}
console.log(`${total} instructions required`);

const part2 = input.replaceAll(',','');
for (let attemptLen = 1; attemptLen < part2.length; attemptLen++) {
  let attempt = [];
  let worked = true;
  for (let a = 0, i = 0; i < part2.length; a++, i++) {
    // a iterates through the subseq
    if (a >= attemptLen) { a = 0; }
    if (part2[i] === '?') {
      // A ? matches anything
      continue;
    }
    if (!attempt[a]) {
      attempt[a] = part2[i];
      continue;
    }
    if (attempt[a] !== part2[i]) {
      // This attempt fails
      worked = false;
      break;
    }
  }
  if (worked) {
    // This attempt worked
    console.log(`Part 2: need ${attempt.length} instructions`);
    break;
  }
}