import assert from "node:assert/strict";
import {decide} from "./decide.mjs";

// This independent enumeration starts with all possible denominators Q.
// It constructs p from Q; the production algorithm instead constructs Q from p.
const maxDigit = 12;
function quotient(p, q) {
  const r = p.slice();
  const result = [];
  for (let i = r.length-q.length; i >= 0; i--) {
    const c = r[i+q.length-1]/q.at(-1);
    result[i] = c;
    for (let j = 0; j < q.length; j++) r[i+j] -= c*q[j];
  }
  return r.every(c => c === 0n) ? result : null;
}

function multiply(p, q) {
  const result = Array(p.length+q.length-1).fill(0n);
  for (let i = 0; i < p.length; i++) {
    for (let j = 0; j < q.length; j++) result[i+j] += p[i]*q[j];
  }
  return result;
}

let cyclotomics = [];
for (let order = 1; order <= 2*maxDigit**2; order++) {
  let p = Array(order+1).fill(0n);
  p[0] = -1n;
  p[order] = 1n;
  for (const factor of cyclotomics) {
    if (order%factor.order === 0) {
      p = quotient(p, factor.p);
      assert.ok(p);
    }
  }
  cyclotomics.push({order,p});
}
cyclotomics = cyclotomics.filter(({p}) => p.length-1 <= maxDigit);

function candidateDenominators(radix) {
  const maxDegree = Math.floor(maxDigit/(radix-1));
  const expected = new Map();
  const counts = Array(cyclotomics.length).fill(0);
  function visit(q, start, residualAtOne) {
    const s = counts[0];
    if (s > 0 && counts.every((count, i) => i === 0 || count < s)) {
      const dilated = Array(radix*(q.length-1)+1).fill(0n);
      q.forEach((c,i) => dilated[radix*i] = c);
      const p = quotient(dilated, q);
      if (p && p.every(c => c === 0n || c === 1n)) {
        let denominator = residualAtOne;
        for (let j = 2; j < s; j++) denominator *= BigInt(j);
        const mask = p.reduce((a,c,i) => a+Number(c)*2**i, 0);
        assert.equal(expected.has(mask), false);
        expected.set(mask, [s-1,"1/"+denominator]);
      }
    }
    for (let i = start; i < cyclotomics.length; i++) {
      const {p} = cyclotomics[i];
      if (q.length+p.length-2 > maxDegree) continue;
      const atOne = i === 0 ? 1n : p.reduce((a,b) => a+b);
      counts[i]++;
      visit(multiply(q,p), i, residualAtOne*atOne);
      counts[i]--;
    }
  }
  visit([1n], 0, 1n);
  return expected;
}

for (let radix = 2; radix <= 6; radix++) {
  const expected = candidateDenominators(radix);
  for (let mask = 3; mask < 2**(maxDigit+1); mask += 2) {
    const digits = Array.from({length:maxDigit+1}, (_,i) => i).filter(i => mask & 2**i);
    const result = decide(radix, digits);
    const observation = result.smooth ? [result.exponent,result.leadingCoefficient] : undefined;
    assert.deepEqual(observation, expected.get(mask), JSON.stringify({radix,digits}));
  }
  console.log("Radix "+radix+": "+expected.size+" smooth dictionaries out of 4095; all classifications and constants agree.");
}
