import assert from "node:assert/strict";
import {pathToFileURL} from "node:url";

// Ascending coefficients; [] represents the zero polynomial.
function trim(p) {
  while (p.length && p.at(-1) === 0n) p.pop();
  return p;
}

function integerGcd(a, b) {
  while (b !== 0n) [a,b] = [b, a%b];
  return a < 0n ? -a : a;
}

function primitive(p) {
  trim(p);
  if (!p.length) return [];
  const content = p.reduce(integerGcd, 0n);
  return p.map(c => c / (p.at(-1) > 0n ? content : -content));
}

// Rational polynomial gcd by fraction-free remainder steps.
function gcdPolynomial(a, b) {
  a = primitive(a.slice());
  b = primitive(b.slice());
  while (b.length) {
    while (a.length >= b.length) {
      const shift = a.length-b.length;
      const lead = a.at(-1);
      a = a.map(c => c*b.at(-1));
      for (let i = 0; i < b.length; i++) a[i+shift] -= lead*b[i];
      a = primitive(a);
    }
    [a,b] = [b,a];
  }
  return a;
}

export function decide(radix, digits) {
  if (!Number.isSafeInteger(radix) || radix < 2) throw Error("The radix must be an integer of at least 2.");
  if (digits.length < 2 || !digits.includes(0) || new Set(digits).size !== digits.length ||
      !digits.every(d => Number.isSafeInteger(d) && d >= 0)) {
    throw Error("Use distinct nonnegative integer digits, including 0 and at least one positive digit.");
  }
  const M = digits.reduce((a,b) => Math.max(a,b));
  let m = digits.length;
  let s = 0;
  while (m%radix === 0) {
    m /= radix;
    s++;
  }
  if (m !== 1) return {smooth:false, reason:"dictionary size is not a power of the radix"};
  if (M%(radix-1) !== 0) return {smooth:false, reason:"degree obstruction"};
  const L = M/(radix-1);
  const q = [1n];
  for (let n = 1; n <= L; n++) {
    let c = n%radix === 0 ? q[n/radix] : 0n;
    for (const d of digits) if (d > 0 && d <= n) c -= q[n-d];
    q.push(c);
  }
  for (let n = 0; n <= M+L; n++) {
    let c = 0n;
    for (const d of digits) if (d <= n && n-d <= L) c += q[n-d];
    if (c !== (n%radix === 0 ? q[n/radix] : 0n)) {
      return {smooth:false, reason:"polynomial identity failed", degree:n};
    }
  }
  let r = q;
  for (let order = 0; order < s; order++) {
    const quotient = [];
    let sum = 0n;
    for (let i = 0; i < r.length-1; i++) {
      sum += r[i];
      quotient.push(sum);
    }
    assert.equal(sum+r.at(-1), 0n);
    r = quotient;
  }
  const rAtOne = r.reduce((a,b) => a+b);
  assert.ok(rAtOne > 0n);
  let common = r;
  let derivative = r;
  for (let order = 1; order < s && common.length > 1; order++) {
    derivative = derivative.slice(1).map((c,i) => c*BigInt(i+1));
    common = gcdPolynomial(common, derivative);
  }
  if (common.length > 1) return {smooth:false, reason:"another root has maximal multiplicity"};
  let denominator = rAtOne;
  for (let j = 2; j < s; j++) denominator *= BigInt(j);
  return {smooth:true, exponent:s-1, leadingCoefficient:"1/"+denominator, Q:q.map(String)};
}

function test() {
  const consecutive = n => Array.from({length:n}, (_,i) => i);
  for (const radix of [2,3,4,5,6,10]) {
    for (const s of [1,2,3]) {
      const result = decide(radix, consecutive(radix**s));
      const denominator = BigInt(radix)**BigInt(s*(s-1)/2) * (s === 3 ? 2n : 1n);
      assert.equal(result.smooth, true);
      assert.equal(result.exponent, s-1);
      assert.equal(result.leadingCoefficient, "1/"+denominator);
    }
  }
  assert.equal(decide(2,[0,1,2]).reason, "dictionary size is not a power of the radix");
  assert.equal(decide(3,[0,1,3]).reason, "degree obstruction");
  assert.equal(decide(2,[0,1,2,5]).reason, "polynomial identity failed");
  assert.equal(decide(3,[0,2,4]).reason, "another root has maximal multiplicity");
  assert.equal(decide(3,consecutive(9).map(d => 2*d)).reason, "another root has maximal multiplicity");
  assert.equal(decide(2,[0,1,2,6,7,11,12,13]).leadingCoefficient, "1/48");
  console.log("All finite-criterion examples passed.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv.length === 3 && process.argv[2] === "--test") test();
  else if (process.argv.length === 4 && /^\d+(,\d+)+$/.test(process.argv[3])) {
    console.log(JSON.stringify(decide(Number(process.argv[2]), process.argv[3].split(",").map(Number)), null, 2));
  } else {
    console.error("Usage: node decide.mjs RADIX 0,1,2,...  or  node decide.mjs --test");
    process.exitCode = 2;
  }
}
