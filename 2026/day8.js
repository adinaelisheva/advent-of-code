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

const input = test;

function findPw(seed, start, length) {
  let s = seed;
  let finalIndex = start - 1;
  for (let n = 1; s.length < finalIndex + length;n++) {
    console.log(`${n} - ${s.length}`);
    const substring = s.slice(0, n);
    s = s + substring.split('').reverse().join('');
    // console.log(s);
    
    // Chop off the unneeded bits
    s = s.slice(1);
    finalIndex--;
  }
  return s.slice(finalIndex, finalIndex + input.length);
}

console.log(`Initial password is ${findPw(input.seed, input.start, input.length)}`);
console.log(`Real password is ${findPw(input.seed, input.start + 100000000000000, input.length)}`);
