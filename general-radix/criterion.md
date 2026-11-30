# When a finite digit dictionary has smooth coefficient growth

Fix an integer radix $\ell\ge2$ and a finite set $D$ of nonnegative integers containing $0$ and at least one positive digit. Put $p(z)=\sum_{d\in D}z^d$, $M=\max D$, and let $b(n)$ count expansions $n=\sum d_j\ell^j$ with finitely many nonzero digits in $D$. Write $F(z)=\sum b(n)z^n=\prod_{j\ge0}p(z^{\ell^j})$. The product converges locally uniformly in the open unit disk, because $p(0)=1$.

**Theorem.** There exist constants $c>0$ and $\alpha\in\mathbb R$ such that $b(n)\sim c n^\alpha$ if and only if both conditions hold:

1. There is a polynomial $Q$, with $Q(0)=1$, such that $Q(z^\ell)=p(z)Q(z)$.
2. Among the roots of $Q$, the root at 1 has strictly larger multiplicity than every other root.

In this case $\deg Q=M/(\ell-1)$. If $Q=(1-z)^s R$ with $R(1)\ne0$, then $|D|=\ell^s$, $\alpha=s-1$, and $c=1/((s-1)!\,R(1))$. The criterion uses finite polynomial arithmetic on $p$. It answers the smoothness question for general finite dictionaries formulated in §3 of Coons. [Coons, November 2026](https://arxiv.org/html/2611.08109v1#S3)

## Why smooth coefficients force a polynomial reciprocal

Suppose $b(n)\sim c n^\alpha$. As the coefficients are nonnegative integers, $\alpha<0$ is impossible. Let $s=\alpha+1$ and $A=c\Gamma(s)$. Then $t^sF(e^{-t})\to A$ as real $t\downarrow0$. Indeed $t\sum_{n\ge1}(tn)^{s-1}e^{-tn}\to\Gamma(s)$ by Riemann sums, and the tail error from replacing $b(n)$ by $cn^{s-1}$ is bounded by any fixed relative error once the starting index is large enough. The functional equation $F(z)=p(z)F(z^\ell)$ yields $|D|=\ell^s$ by taking the ratio along the positive real radius.

Write $m=|D|$ and set

$$H(t)=\prod_{j=1}^{\infty}\frac{p(e^{-t/\ell^j})}{m}.$$

On each compact subset of the complex plane its factors are $1+O(\ell^{-j})$ uniformly. Thus $H$ is entire, $H(0)=1$, and

$$|H(t)|\le \exp\!\left(\frac{M}{\ell-1}\max(0,-\Re t)\right).$$

The bound follows by applying the triangle inequality to each normalized sum and summing the resulting geometric series of exponents. For real $t>0$, iteration gives $F(e^{-t/\ell^k})=F(e^{-t})m^k H_k(t)$, where $H_k$ is the product of the first $k$ factors. Multiplying by $(t/\ell^k)^s$ and passing to the limit gives

$$t^s H(t) F(e^{-t})=A.$$

This identity extends to $\Re t>0$ with the analytic branch of $t^s$ that is positive on the positive real axis. Periodicity of $F(e^{-t})$ gives $(t+2\pi i)^s H(t+2\pi i)=t^sH(t)$ there. As $t\downarrow0$ through positive reals, the right side is asymptotic to $t^s$. The factor $(t+2\pi i)^s$ has finite nonzero limit. The nonzero entire function $H$ has a zero of some finite integer order at $2\pi i$. This order must equal $s$.

Consequently $U(t)=t^sH(t)/A$ is entire and is $2\pi i$-periodic by analytic continuation. It descends under $z=e^{-t}$ to a holomorphic function $Q$ on $\mathbb C\setminus\{0\}$. In $0<|z|<1$, $F(z)Q(z)=1$, so $Q$ extends to 0 with $Q(0)=1$. For $|z|\ge2$ choose $t=-\log z$ with $|\Im t|\le\pi$. The growth bound gives $|Q(z)|=O((1+\log|z|)^s |z|^{M/(\ell-1)})$. Cauchy's estimates for the Taylor coefficients now give $\deg Q\le M/(\ell-1)$. Substitution into the functional equation gives $Q(z^\ell)=p(z)Q(z)$. Comparing degrees yields equality.

## Which rational cases are smooth?

Conversely, if a normalized polynomial $Q$ obeys that identity, iteration gives $F=1/Q$ as a formal power series. Every root of $Q$ is a root of unity: its forward orbit under the $\ell$th-power map lies among the finite set of nonzero roots of $Q$. Also $Q(1)=m Q(1)$ forces $Q(1)=0$. Write $Q=(1-z)^sR$, $R(1)\ne0$. Taking the limit of $Q(z^\ell)/Q(z)$ at 1 shows $m=\ell^s$, and $R(1)>0$ since $1/Q(r)=F(r)>0$ for $0<r<1$.

If the pole at 1 is uniquely of largest order, partial fractions at the roots of unity give $b(n)=c n^{s-1}+O(n^{s-2})$ with the claimed $c$. When $s=1$, the unique simple root condition forces $Q=1-z$ and $b(n)=1$ exactly.

For necessity suppose the coefficients are smooth. The order at 1 is $s=\alpha+1$ by the real asymptotic proved above. At any root of unity $\xi\ne1$,

$$F(r\xi)=c\sum_{n\ge1} n^{s-1}(r\xi)^n+o((1-r)^{-s})
         =o((1-r)^{-s})\qquad(r\uparrow1).$$

For the error, bound its absolute value by the positive series of the coefficient errors and use the same Abelian estimate as above. For the main term, the generating function of the polynomial $n^{s-1}$ is rational with its only pole at 1. This excludes a pole of order at least $s$ at $\xi$ and proves the criterion.

## Finite test

First check that $|D|=\ell^s$ for an integer $s\ge1$ and $L=M/(\ell-1)$ is an integer. Write $q_0=1$ and compute the integer coefficients

$$q_n=\begin{cases}q_{n/\ell},&\ell\mid n,\\0,&\ell\nmid n\end{cases}
       -\sum_{\substack{d\in D\\1\le d\le n}}q_{n-d}\qquad(1\le n\le L).$$

Check all coefficients of $Q(z^\ell)=p(z)Q(z)$ for $Q=\sum_{i=0}^Lq_i z^i$. Failure rejects the dictionary. Otherwise compute $R=Q/(1-z)^s$ and check that $\gcd(R,R',\ldots,R^{(s-1)})$ is constant over $\mathbb Q$. A root is common to these derivatives exactly when it has multiplicity at least $s$. All steps terminate.

For example, at radix 3 the dictionaries $\{0,1,2\}$ and $\{0,2,4\}$ both pass the polynomial identity. Their respective $Q$ are $1-z$ and $1-z^2$. Only the first has smooth growth. At radix 6 the complete digits $0,\ldots,35$ give $Q=(1-z)(1-z^6)$ and $b(n)\sim n/6$.

## Relation to published criteria

Protasov's binary theorem and the subsequent work with Wang already connect regular power growth with rational generating functions and refinable splines. For arbitrary integer dilations, spline classifications also use polynomial divisibility $Q(z)\mid Q(z^\ell)$. The proof above gives a direct route from the unsummed integer coefficients to the finite test at every radix, including composite radices. The broader problems of monotonicity and of maximal growth for arbitrary digit sets have separate hypotheses. Priority for the general criterion has not been established. [Protasov, 2017](https://doi.org/10.1090/mcom/3128) · [Protasov and Wang, 2018](https://www.mathnet.ru/links/d119f97efb99cb274d09c0f7e0a07db7/sm9045_eng.pdf) · [Dai, Feng and Wang, §1](https://www.math.hkust.edu.hk/~yangwang/Reprints/refinable-spline-dai-feng.pdf)
