# Limiting distribution of floor((1+1/k)^n) and a prime-counting conjecture

**Research draft, 27 November 2026.** Complete candidate resolution of the asymptotic assertion in OEIS A072923. The original entry dates from 2002; the conjecture-comment date and publication priority are not independently established.

## Statement and theorem

Let $a(n)$ count integers $1\le k\le n$ for which $\lfloor(1+1/k)^n\rfloor$ is prime. The OEIS entry conjectures linear asymptotic growth with constant approximately $0.47\ldots$.

For any set $S\subseteq\{2,3,\ldots\}$ let $A_S(n)$ count the indices whose floored value belongs to $S$. Define
$$h(j)=\min(1,1/\log j),\qquad w_j=h(j)-h(j+1)\quad(j\ge2).$$
**Theorem.** Uniformly in $S$,
$$A_S(n)=n\sum_{j\in S}w_j+O(n/\log n).$$
In particular
$$a(n)=Cn+O(n/\log n),\quad C=1-\frac1{\log3}+\sum_{\substack{p\ge3\\p\ {\rm prime}}}\left(\frac1{\log p}-\frac1{\log(p+1)}\right),$$
and $0.46064<C<0.46173$. Thus the linear asymptotic exists, but a decimal beginning $0.47$ is incorrect.

## Distribution proof

For integer $j\ge2$, the number of indices whose unrounded value is at least $j$ is
$$H_n(j)=\min\left(n,\left\lfloor\frac1{\exp((\log j)/n)-1}\right\rfloor\right).$$
For $x>0$, $1/x-1\le1/(e^x-1)\le1/x$. The upper bound follows from $e^x\ge1+x$; the lower follows from $1-e^{-x}\le x$ and $1/(e^x-1)=1/(1-e^{-x})-1$. Taking a floor and a minimum changes the comparison by at most two, uniformly in $j,n$. Thus $H_n(j)=nh(j)+O(1)$. The number of indices with floor exactly $j$ is $H_n(j)-H_n(j+1)=nw_j+O(1)$.

The weights are nonnegative and telescope to $h(2)=1$. All original floored values are at least two by Bernoulli's inequality $(1+1/k)^n\ge1+n/k\ge2$. For any cutoff $Q\ge3$, summing the uniform pointwise errors up to $Q$ gives error $O(Q)$. Both the empirical count above $Q$ and $n$ times the limiting weight above $Q$ are $O(n/\log Q)$, by the formula for $H_n$ and telescoping. Hence uniformly in $S$,
$$A_S(n)=n\sum_{j\in S}w_j+O(Q+n/\log Q).$$
Choosing $Q=\lfloor\sqrt n\rfloor$ for sufficiently large $n$ proves the theorem, except for the explicit numerical enclosure. Taking $S$ to be the primes gives the stated series. QED.

## Rigorous enclosure of the prime constant

Let $Q=100000$, $g(t)=1/(t(\log t)^2)$, and $C_Q=w_2+\sum_{3\le p\le Q}w_p$. Since $g$ decreases and $w_p=\int_p^{p+1}g(t)\,dt$ for $p\ge3$,
$$g(p+1)\le w_p\le g(p).$$
Partial summation gives
$$\sum_{p>Q}g(p)=-\pi(Q)g(Q)+\int_Q^\infty\pi(t)(-g'(t))\,dt.$$
The boundary term at infinity vanishes since $\pi(t)\le t$. Use the classical explicit Rosser–Schoenfeld bounds $t/\log t<\pi(t)<1.25506t/\log t$ for $t\ge17$. Since $-g'(t)>0$, integration gives
$$I(Q)-\pi(Q)g(Q)<\sum_{p>Q}g(p)<1.25506 I(Q)-\pi(Q)g(Q),$$
where
$$I(Q)=\int_Q^\infty \frac{t}{\log t}(-g'(t))\,dt=\frac1{2(\log Q)^2}+\frac2{3(\log Q)^3}.$$
For $p>Q$, the ratio $g(p+1)/g(p)$ is at least
$$R_Q=\frac Q{Q+1}\left(\frac{\log Q}{\log(Q+1)}\right)^2.$$
Indeed $p/(p+1)$ increases and $\log(p+1)/\log p=1+\log(1+1/p)/\log p$ decreases. Thus
$$R_Q[I(Q)-\pi(Q)g(Q)]<C-C_Q<1.25506 I(Q)-\pi(Q)g(Q).$$

The accompanying verifier sieves the primes, checks $\pi(100000)=9592$, and uses outward-rounded fixed-point integer intervals at scale $10^{24}$ to enclose all quantities. For logarithms it reduces to $1\le x\le2$ and uses the first 28 terms of
$$\log x=2\sum_{r\ge0}\frac{z^{2r+1}}{2r+1},\qquad z=\frac{x-1}{x+1}.$$
The remaining tail is bounded by $2(1/3)^{57}/(57(1-1/9))<10^{-24}$ (a deliberately loose bound; the first omitted exponent is 57). All rounding and decimal comparisons are explicit integer operations. The checked enclosures are
$$0.4571623253779<C_Q<0.4571623253781,$$
$$0.0034853<C-C_Q<0.0045591,$$
$$0.46064<C<0.46173.$$
This excludes a decimal beginning with 0.47. The displayed interval is a certified enclosure, not a claim that its midpoint is a high-precision approximation.

## Scope and credit

Credit Benoît Cloitre for the OEIS entry and conjecture, and J. Barkley Rosser and Lowell Schoenfeld for the prime-counting inequalities used for the numerical certificate. The asymptotic distribution proof is elementary and does not rely on the prime number theorem or computational evidence. No claim is made that the elementary distribution argument is a major new mathematical technique. No independent review or publication-priority certification is claimed. See [source audit](../SOURCES.md) and [methodology](../METHODOLOGY.md).
