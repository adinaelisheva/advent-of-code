const test = {
  seed: 'abcde',
  start: 60,
  length: 8,
};

const real = {
  seed: 'bdmwrvhq',
  start: 1514,
  length: 16,
};

const input = real;

// A bunch of work I tried for p2 that ended up not being needed but oh well
function findPw(seed, start, length) {
  let s = seed;
  let finalIndex = start - 1;
  for (let n = 1; s.length < finalIndex + length;n++) {
    const substring = s.slice(0, n);
    s = s + substring.split('').reverse().join('');
    
    // Chop off the unneeded bits
    s = s.slice(1);
    finalIndex--;
  }
  return s.slice(finalIndex, finalIndex + input.length);
}

console.log(`Initial password is ${findPw(input.seed, input.start, input.length)}`);

// After every algorithmic step, one of these lengths will be hit - seed length +  triangle(n)
// Find the smallest one bigger than our goal index
function closestLengthGreaterThan(goal) {
  let sum = input.seed.length;
  let n = 0;
  for (; sum < goal; n++) {
    sum += n + 1;
  }
  return {n, sum};
}
// Huge h/t to u/zeekar for this great step by step help: 
// https://www.reddit.com/r/adventofcode/comments/1yg8atm/comment/19ttz2catzwg3/
function findCharacterAtFinalPos(p) {
  while (p > input.seed.length) {
    // N is the index of the algorithmic step that generated this string
    // sum is the length of the entire string (including the initial seed)
    const {n, sum} = closestLengthGreaterThan(p);
    // Since we're on step N, N is the index where that copying started - the last letter
    // equals the letter at position N.
    // But, we need to find our specific pos which is somewhat further back in the string.
    // Since it's a negative dist from the end, but the string is reversed when copied, 
    // we increment
    p = n + (sum - p);
    console.log(p);
  }
  return (input.seed[p-1]);
}
finalIndex = 100000000000060;
let s = '';
for (let i = 0; i < input.length; i++) {
  console.log(s);
  s += findCharacterAtFinalPos(finalIndex + i);
}
console.log(`After string extension, password is ${s}`);