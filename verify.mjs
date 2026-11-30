import assert from "node:assert/strict";

// Coefficients are exact integers in ascending degree order.
function multiply(a, b) {
  const product = Array(a.length + b.length - 1).fill(0n);
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < b.length; j++) product[i+j] += a[i]*b[j];
  }
  return product;
}

function monomialPlus(n, constant) {
  return [constant, ...Array(n-1).fill(0n), 1n];
}

// Long division by a monic polynomial.
function divide(f, g) {
  if (f.length < g.length) return null;
  assert.equal(g.at(-1), 1n);
  const r = f.slice();
  const quotient = Array(r.length-g.length+1).fill(0n);
  for (let k = quotient.length-1; k >= 0; k--) {
    const c = r[k+g.length-1];
    quotient[k] = c;
    for (let j = 0; j < g.length; j++) r[k+j] -= c*g[j];
  }
  return r.every(c => c === 0n) ? quotient : null;
}

const cyclotomics = new Map();
function phiPolynomial(n) {
  if (!cyclotomics.has(n)) {
    let p = monomialPlus(n, -1n);
    for (let d = 1; d < n; d++) {
      if (n%d === 0) {
        p = divide(p, phiPolynomial(d));
        assert.ok(p);
      }
    }
    cyclotomics.set(n, p);
  }
  return cyclotomics.get(n);
}

function phi(n) {
  let result = n;
  let remaining = n;
  for (let p = 2; p*p <= remaining; p++) {
    if (remaining%p === 0) {
      result -= result/p;
      while (remaining%p === 0) remaining /= p;
    }
  }
  return remaining > 1 ? result-result/remaining : result;
}

const limit = 13;
const factors = [];
for (let n = 2; n <= 2*limit*limit; n += 2) {
  if (phi(n) <= limit) factors.push(phiPolynomial(n));
}

function isTwoCyclotomic(p) {
  let r = p;
  for (const factor of factors) {
    let quotient;
    while ((quotient = divide(r, factor)) !== null) r = quotient;
  }
  return r.length === 1;
}

// In a polynomial with 0,1 coefficients, its smallest positive exponent
// must be the smallest generator in any binomial product.
function isBinomialProduct(p) {
  while (p.length > 1) {
    const a = p.findIndex((c, i) => i > 0 && c !== 0n);
    p = divide(p, monomialPlus(a, 1n));
    if (!p || !p.every(c => c === 0n || c === 1n)) return false;
  }
  return true;
}

const witness = [0,1,2,6,7,11,12,13];
const polynomial = Array.from({length:14}, (_,i) => BigInt(witness.includes(i)));
assert.deepEqual([2,4,8,18].map(phiPolynomial).reduce(multiply), polynomial);
assert.equal(isBinomialProduct(polynomial), false);

// Independent coefficient check. One computation splits off the units
// digit, while the other uses the three geometric series in the proof.
const cutoff = 10000;
const binary = Array(cutoff+1).fill(0n);
binary[0] = 1n;
for (let n = 1; n <= cutoff; n++) {
  for (const d of witness) {
    if (d <= n && (n-d)%2 === 0) binary[n] += binary[(n-d)/2];
  }
}
const rational = Array(cutoff+1).fill(0n);
rational[0] = rational[1] = rational[2] = 1n;
for (const step of [2,4,9]) {
  for (let n = step; n <= cutoff; n++) rational[n] += rational[n-step];
}
assert.deepEqual(binary, rational);
console.log("Witness factorization and all 10001 coefficient comparisons passed.");

const exceptions = [];
let twoCyclotomicCount = 0;
// Each mask independently selects exponents 1 through 13.
for (let mask = 1; mask < 2**limit; mask++) {
  const degree = 32-Math.clz32(mask);
  const p = [1n];
  for (let i = 0; i < degree; i++) p.push(BigInt((mask >> i)&1));
  if (!isTwoCyclotomic(p)) continue;
  twoCyclotomicCount++;
  if (!isBinomialProduct(p)) {
    exceptions.push(p.flatMap((c,i) => c === 1n ? [i] : []));
  }
}
console.log("All " + (2**limit-1) + " nonconstant Newman polynomials with constant 1 through degree " + limit + " checked.");
console.log("2-cyclotomic:", twoCyclotomicCount);
console.log("Outside the binomial family:", JSON.stringify(exceptions));
assert.equal(twoCyclotomicCount, 75);
assert.deepEqual(exceptions, [witness]);
