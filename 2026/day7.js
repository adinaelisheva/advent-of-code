import { test, alex, real } from './data/day7.js';
const input = test;

const locations = {};
const instructions = {};
for (const i of input) {
  instructions[i[0]] = i.slice(1);
}

function getLocationOf(key) {
  if (locations[key]) {
    return locations[key];
  }
  const iSet = instructions[key];
  let ret;
  if (iSet[0] === 'at') {
    ret = iSet[1].split(',').map(Number);
  } else if (iSet[0] === 'from') {
    const refLoc = getLocationOf(iSet[1]);
    const offsets = iSet[2].split(',');
    ret = [refLoc[0] + Number(offsets[0]), refLoc[1] + Number(offsets[1])];
  } else if (iSet[0] === 'btw') {
    const refLoc1 = getLocationOf(iSet[1]);
    const refLoc2 = getLocationOf(iSet[2]);
    ret = [(refLoc1[0] + refLoc2[0]) / 2, (refLoc1[1] + refLoc2[1]) / 2];
  }
  locations[key] = ret;
  return ret;
}

console.log(`Found SHOVEL at ${getLocationOf('SHOVEL')}`);

// Now fill in any missing reverse locations
let addedLocs = 0;
do {
  for (const k of Object.keys(instructions)) {
    const kLoc = locations[k];
    if (!kLoc) {
      // Not worth proceeding
      continue;
    }
    const iSet = instructions[k];
    if (iSet[0] === 'from' && !locations[iSet[1]]) {
      // Do the inverse math
      const offsets = iSet[2].split(',');
      locations[iSet[1]] = [kLoc[0] + (-1 * Number(offsets[0])), kLoc[1] + (-1 * Number(offsets[1]))];
      addedLocs++;
    } else if (iSet[0] === 'btw' && 
          (locations[iSet[1]] || locations[iSet[2]]) &&
          (!locations[iSet[1]] || !locations[iSet[2]])) {
      const knownInd = locations[iSet[1]] ? 1 : 2;
      const unknownInd = knownInd === 1 ? 2 : 1;
      const knownCoords = locations[iSet[knownInd]];
      const xDiff = knownCoords[0] - kLoc[0];
      const yDiff = knownCoords[1] - kLoc[1];
      const newLoc = [
        kLoc[0] > knownCoords[0] ? kLoc + xDiff : kLoc - xDiff,
        kLoc[1] > knownCoords[1] ? kLoc + yDiff : kLoc - yDiff
      ];
      locations[iSet[unknownInd]] = newLoc;
      addedLocs++;
    }
  }
} while (addedLocs > 0);

console.log(`Found X at ${getLocationOf('X')}`);