  const ops = {
    '+': (num1, num2) => Math.abs(num1) + Math.abs(num2),
    '-': (num1, num2) => num1 - num2,
    '*': (num1, num2) => num1 * num2,
    '/': (num1, num2) => num1 / num2,
  }
  const reverseOps = {
    '+': (num1, num2) => num1 - num2,
    '-': (num1, num2) => Math.abs(num1) + Math.abs(num2),
    '*': (num1, num2) => num1 / num2,
    '/': (num1, num2) => num1 * num2,
  }

function MissingDigit(str) {
  console.log({ input: str });
  const [left, right] = str.split(' = ');
  if (!right.includes(' ') && right.includes('x')) {
    const rest = left.split(' ');
    const opIdx = rest.findIndex(el => Number.isNaN(el));
    const op = rest.splice(opIdx-1, 1);
    const [num1, num2] = rest;

    return ops[op[0]](Math.abs(num1), Math.abs(num2)) / getMultiplier(right);
  }
  if (!left.includes(' ') && left.includes('x')) {
    const rest = right.split(' ');
    const opIdx = rest.findIndex(el => Number.isNaN(el));
    const op = rest.splice(opIdx-1, 1);
    const [num1, num2] = rest;
    return ops[op[0]](Math.abs(num1), Math.abs(num2)) / getMultiplier(left);
  }
  if (left.includes('x')) {
    const leftTerms = left.split(' ');
    const num = leftTerms.find(el => !Object.keys(ops).includes(el) && !el.includes('x'));
    const operation = getOperation(left);
    return operation(right, num) / getMultiplier(left);
  } 
   if (right.includes('x')) {
    const rightTerms = right.split(' ');
    const num = rightTerms.find(el => !Object.keys(ops).includes(el) && !el.includes('x'));
    const operation = getOperation(right);
    return operation(left, num) / getMultiplier(right);
  }
}

function getMultiplier(str) {
  const terms = str.split(' ');
  const xIndex = terms.findIndex(el => el.includes("x"));
  let multiplier = terms[xIndex].slice(0, -1);
  if (terms.indexOf(el => el.includes('x')) === 1 && terms[1] === '-') {
      multiplier *= -1;
  }
  return multiplier; 
}

function getOperation(str) {
  const terms = str.split(' ');
  const xIndex = terms.findIndex(el => el.includes('x'));
  const operator = terms[1];
  if (xIndex === 2 && operator === '-') {
    return ops[operator];
  }
  return reverseOps[operator];
}

console.log(MissingDigit('7x - 10 = 60'));
console.log(MissingDigit('124 + 12x = 136'));
console.log(MissingDigit('20 = 3x + 5'));
console.log(MissingDigit('48 = 36 - 6x'));
console.log(MissingDigit('10x = 36 + 74'));
console.log(MissingDigit('108 - 48 = 6x'));

