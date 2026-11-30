# Proof

Write $\Phi_j$ for the $j$th cyclotomic polynomial. A normalized Newman polynomial has coefficients in $\{0,1\}$ and constant coefficient 1. A 2-cyclotomic polynomial is a product of cyclotomic polynomials of even index. Every Newman polynomial whose roots are all roots of unity already has constant coefficient 1, since 0 is not a root.

## The witness

Set $S(x)=1+x+\cdots+x^7$. Direct multiplication gives

$$P(x)=S(x)(1-x^3+x^6)=1+x+x^2+x^6+x^7+x^{11}+x^{12}+x^{13}.$$

Here $S=(1+x)(1+x^2)(1+x^4)=\Phi_2\Phi_4\Phi_8$ and $1-x^3+x^6=\Phi_{18}$. The latter equality follows from $(1+x^9)/(1+x^3)=1-x^3+x^6$. Hence $P$ is a Newman 2-cyclotomic polynomial.

Suppose $P=\prod_i(1+x^{a_i})$ with positive integer exponents. The coefficient of $x$ is 1, so exactly one exponent is 1. The coefficient of $x^2$ is also 1. With only one exponent equal to 1, the only way to make 2 is to include an exponent equal to 2. Now the indices with exponents 1 and 2 make a subset with sum 3, contradicting the zero coefficient at $x^3$.

## The binary partition function

Let $D$ be the support of $P$ and count expansions using one element of $D$ at each binary position, with finite support. The generating function is the formal power series $F(x)=\prod_{j\ge0}P(x^{2^j})$. Every fixed coefficient stabilizes in the finite partial products. Since $\prod_{j\ge0}(1+x^{a2^j})=1/(1-x^a)$ and

$$P(x)=\frac{(1+x)(1+x^2)(1+x^4)(1+x^9)}{1+x^3},$$

we get

$$F(x)=\frac{1-x^3}{(1-x)(1-x^2)(1-x^4)(1-x^9)}
      =\frac{1+x+x^2}{(1-x^2)(1-x^4)(1-x^9)}.$$

The only common root of the three denominator factors is 1, since $\gcd(2,4,9)=1$. The pole at 1 has order 3 with $\lim_{x\to1}(1-x)^3F(x)=3/(2\cdot4\cdot9)=1/24$. Every other pole is a root of unity of order of pole at most 2. Partial fractions therefore give $b(n)=(1/24)\binom{n+2}{2}+O(n)=n^2/48+O(n)$. The digit 1 belongs to $D$, so every integer has an expansion and $\gcd(D)=1$.

## Minimal degree

For degree at most $m=13$, every possible even cyclotomic index $j$ satisfies $\varphi(j)\le m$ and $j\le2m^2$. To see the latter bound, write $j=\prod p^a$. Then $j/\varphi(j)^2=\prod_{p^a\parallel j} p^{2-a}/(p-1)^2$. The factor at 2 is at most 2, and each factor at an odd prime is at most 1.

The verifier enumerates all $2^{13}-1$ nonempty subsets of $\{1,\ldots,13\}$, then adds exponent 0 to each. It repeatedly divides by every $\Phi_j$ with even $j\le338$ and $\varphi(j)\le13$. Exact monic division and unique factorization decide membership in the 2-cyclotomic class. Of the 75 polynomials that pass, the least positive exponent $a$ forces $1+x^a$ in any binomial product. Divide and repeat, rejecting if division leaves a remainder or a quotient with a coefficient outside $\{0,1\}$. This rejection is valid because the quotient of a genuine binomial product by a forced factor is a product with nonnegative coefficients bounded coefficientwise by the original polynomial. The unique failure is $P$.

## Minimum number of terms and all greater heights

For a normalized Newman 2-cyclotomic polynomial, $P(1)$ is a power of two. Indeed, $\Phi_j(1)$ is 2 for even $j$ that are powers of 2, and 1 for the remaining even indices. A polynomial with two terms already has the required binomial form. Every product of even-index cyclotomics is reciprocal. Hence a four-term polynomial of degree $M$ has exponents $0,a,M-a,M$ and equals $(1+x^a)(1+x^{M-a})$. This is the height-one case established in Proposition 5 of Protasov and Wang. Our eight-term example attains the resulting lower bound. [Proposition 5](https://www.mathnet.ru/links/d119f97efb99cb274d09c0f7e0a07db7/sm9045_eng.pdf)

For every $h\ge2$, put $L=2^{h+1}$. Choose any $3\le a\le L/2$ that is not a power of two. There is always the choice $a=3$. Define

$$P_{h,a}(x)=(1+x+\cdots+x^{L-1})(1-x^a+x^{2a}).$$

Its support is $[0,a-1]\cup[2a,L-1]\cup[L+a,L+2a-1]$, with integer intervals. This follows by adding the indicator functions of $[0,L-1]$ and $[2a,L+2a-1]$ and subtracting that of $[a,L+a-1]$. The polynomial has $L$ positive coefficients. Its first factor has cyclotomic indices $2,4,\ldots,2^{h+1}$. Every root of the second factor maps under $x\mapsto x^a$ to a primitive sixth root of unity, so it has even order.

In any binomial product, the coefficients of degrees below $a$ force generators $1,2,4,\ldots,2^{\lfloor\log_2 a\rfloor}$. Inductively, the previously forced powers already represent every integer less than the next power $2^j$ exactly once. A further generator smaller than $2^j$ would duplicate a represented value. Since $2^j<a$ is present and exceeds the sum of the previously forced powers, the next generator must equal $2^j$. These powers then represent $a$, which is missing. Hence every $P_{h,a}$ is a counterexample at height $h$. For fixed $h$, the first gap distinguishes all of these dictionaries.

Telescoping gives the binary generating function

$$\frac{1}{(1+x^a+x^{2a})\prod_{j=0}^{h}(1-x^{2^j})}.$$

Every root of $1+x^a+x^{2a}$ has order divisible by 3 and is simple. Those roots are disjoint from the roots of the other factors. Only 1 is a pole of order $h+1$. Its principal coefficient is $1/(3\cdot2^{h(h+1)/2})$, so $b_{h,a}(n)=n^h/(3\cdot2^{h(h+1)/2}h!)+O(n^{h-1})$ for each fixed pair $(h,a)$.
