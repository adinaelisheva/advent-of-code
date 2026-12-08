const test = '9,*9,/2,1->9,oct,bksp';
const real = '*5,oct,7,0->9,bksp,8,1->9,/3,*6';
const input = real;

function add(digit, current) {
  if (current === '0') {
    return digit;
  }
  return current + digit;
}

function mult(digit, current) {
  return `${Number(current) * Number(digit)}`;
}

function div(digit, current) {
  return `${Math.floor(Number(current) / Number(digit))}`;
}

function replace(digit, replacement, current) {
  return current.replaceAll(digit, replacement);
}

function oct(current) {
  return Number(current).toString(8);
}

function backspace(current) {
  return current.slice(0, -1);
}

function executeButton(current, button, lengthLimit) {
  let ret = current;
  if (button.startsWith('*')) {
    ret = mult(button.slice(1), current);
  } else if (button.startsWith('/')) {
    ret = div(button.slice(1), current);
  } else if (button.indexOf('->') > -1) {
    const parts = button.split('->');
    ret = replace(parts[0], parts[1], current);
  } else if (button === 'oct') {
    ret = oct(current);
  } else if (button === 'bksp') {
    ret = backspace(current);
  } else {
    // If we got this far it has to be a regular button
    ret = add(button, current);
  }
  if (lengthLimit && ret.length > lengthLimit) {
    return current;
  }
  return ret;
}

const buttons = input.split(',');
let results = {};

function try3Buttons(current, depth) {
  results[current] = true;
  if (depth >= 3) {
    return;
  }
  for (const b of buttons) {
    const newVal = executeButton(current, b);
    try3Buttons(newVal, depth + 1);
  }
}

function sumEveryOption() {
  const nums = Object.keys(results);
  return nums.reduce((acc, cur) => acc + Number(cur), 0);
}

results = {};
try3Buttons('0', 0);
console.log(`Part 1 - Sum of all results is ${sumEveryOption()}`);

// Part 2
function tryMax4Len(current, depth) {
  if (results[current]) {
    // Already tried this branch
    return;
  }
  results[current] = true;
  for (const b of buttons) {
    const newVal = executeButton(current, b, 4);
    tryMax4Len(newVal, depth + 1);
  }
}

results = {};
tryMax4Len('0', 0);
console.log(`Part 2 - Sum of all results is ${sumEveryOption()}`);