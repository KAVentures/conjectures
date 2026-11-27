# Balanced distinct prime factors modulo four: a disproof of Cloitre's linear growth conjecture

**AI-assisted research draft, prior-related note.** Not peer reviewed. The qualitative disproof is a consequence of the classical generalized Erdős–Kac theorem. The quantitative result below is an application of the classical uniform Selberg–Delange method; no first-discovery claim is made.

## Abstract and statement

Let $\omega_a(n)$ count distinct prime divisors congruent to $a$ modulo 4, for $a=1,3$, and set $f(n)=\omega_1(n)-\omega_3(n)$. Let $a(k)$ be the $k$th positive integer with $f(n)=0$. In a comment dated January 6, 2003, Benoit Cloitre conjectured in OEIS A078613 (sequence by Reinhard Zumkeller) that $a(k)\sim ck$, with $c$ around 4. We prove that the correct order is larger:
$$B(x):=\#\{n\le x:f(n)=0\}\sim \frac{x}{\sqrt{2\pi\log\log x}},\qquad a(k)\sim k\sqrt{2\pi\log\log k}.$$
More generally, writing $B_j(x)=\#\{n\le x:f(n)=j\}$ and $\lambda=\log\log x$, we prove the uniform absolute local limit
$$\sup_{j\in\mathbb Z}\left|\frac{B_j(x)}x-\frac{e^{-j^2/(2\lambda)}}{\sqrt{2\pi\lambda}}\right|=o(\lambda^{-1/2}).$$
This is an absolute error bound, not a uniform relative estimate in the tails.

## 1. Euler product

Let $\chi=\chi_4$ be the nonprincipal character modulo 4. Then $f(n)=\sum_{p\mid n}\chi(p)$ is strongly additive, and $g_t(n)=e^{itf(n)}$ is multiplicative for real $t$. For $\Re s>1$,
$$F_t(s):=\sum_{n\ge1}g_t(n)n^{-s}=\prod_p\frac{1+(e^{it\chi(p)}-1)p^{-s}}{1-p^{-s}}.$$
Write $z=\cos t$ and $w=i\sin t$. The equality $e^{it\chi(p)}=z+w\chi(p)$ holds for odd primes. Comparing linear Euler factors gives
$$F_t(s)=\zeta(s)^z L(s,\chi)^w H_t(s),$$
where
$$H_t(s)=(1-2^{-s})^{z-1}\prod_{p>2}(1+(e^{it\chi(p)}-1)p^{-s})(1-p^{-s})^{z-1}(1-\chi(p)p^{-s})^w.$$
Powers of $1\pm p^{-s}$ use the holomorphic logarithm given by the power series on $\Re s>0$. Each odd factor is $1+O(p^{-2\Re s})$, uniformly in $t\in[-\pi,\pi]$ (expand at $p^{-s}=0$; the linear coefficient vanishes). The product converges locally uniformly in $\Re s>1/2$, defines a holomorphic function there, and is bounded uniformly in $t$ and $s$ for $\Re s\ge3/4$. Zeros of individual numerator factors are harmless; we have not taken their logarithms. At $t=0$ every factor is 1.

## 2. Uniform Selberg–Delange input

Use the classical complex-coefficient Selberg–Delange theorem (Tenenbaum, Part II, Chapter 5, Theorem 5.2; Chang–Martin, Appendix A, Definition A.6 and Theorem A.13, with $N=0$). In the fixed-parameter form needed here: for bounded $z$, if $F(s)/\zeta(s)^z$ extends analytically to $\Re s\ge1-c_0/(1+\log^+|\Im s|)$ with bound $M(1+|\Im s|)^{1-\delta}$, and the coefficients have a nonnegative majorant Dirichlet series satisfying the same condition with bounded exponent $v$, then
$$\sum_{n\le x} a_n=x(\log x)^{z-1}\left(\frac{G(1)}{\Gamma(z)}+O(1/\log x)\right),\quad G(s)=F(s)\zeta(s)^{-z}.$$
Here constants are uniform for fixed $M,c_0,\delta$ and bounded $z,v$. The exponentially decaying remainder in the final display of the proof of Theorem A.13 is absorbed by $1/\log x$. The displayed theorem statement in the arXiv PDF appears to contain an extraneous $x$ in its exponential remainder; the proof on the following page supplies the needed decaying remainder. No nonnegative-coefficient-only corollary is used for $F_t$.

We verify these conditions. For the fixed character modulo 4, the classical zero-free region, narrowed if needed (and using $L(1,\chi)=\pi/4\ne0$), permits a holomorphic logarithm of $L$ agreeing with the absolutely convergent Euler-product logarithm on $\Re s>1$. In a further narrowed region the standard bound is $\log L(s,\chi)=O(\log\log(|\Im s|+3))$. One way to obtain this bound is to take a disk of radius $O(1/\log T)$ centered at $1+a/\log T+i\tau$ ($T=|\tau|+3$), fully inside the zero-free region and covering a narrower strip near 1. The Euler logarithm at the center is $O(\log\log T)$, and $\log|L|=O(\log\log T)$ throughout the disk: truncate the Dirichlet series at $T^2$, using bounded character partial sums for the tail, and bound the initial sum by $O(\log T)$ for $\sigma\ge1-O(1/\log T)$. Borel–Carathéodory on the smaller disk gives the asserted logarithm bound. For $\sigma\ge1+a/\log T$ the Euler bound applies directly; bounded heights are handled by compactness and the Euler product for large $\sigma$.

It follows that $G_t(s)=L(s,\chi)^w H_t(s)$ is analytic in that region and bounded by a fixed power of $\log(|\Im s|+3)$ uniformly in $t$ since $|w|\le1$. Choose $c_0$ small enough that $\Re s\ge3/4$, and $\delta=1/2$ and $M$ sufficiently large. The majorant has all coefficients 1 since $|g_t(n)|=1$, and its series $\zeta(s)$ satisfies the condition with $v=1$. Both $|z|$ and $|v|$ are at most 1. Thus the theorem applies uniformly:
$$\frac1x\sum_{n\le x}e^{itf(n)}=A(t)e^{\lambda(\cos t-1)}+O(1/\log x),\qquad A(t)=\frac{L(1,\chi)^wH_t(1)}{\Gamma(\cos t)}.$$
The reciprocal gamma function is entire, so this expression remains valid at its zeros. Uniform convergence of the Euler factors shows $A$ is continuous and bounded, with $A(0)=1$. No zero-free hypothesis beyond the classical unconditional one is assumed.

## 3. Fourier inversion and uniform local limit

Integer-valuedness gives
$$\frac{B_j(x)}x=\frac1{2\pi}\int_{-\pi}^{\pi}A(t)e^{\lambda(\cos t-1)}e^{-ijt}\,dt+O(1/\log x)$$
uniformly in integer $j$. Set $u=t\sqrt\lambda$ and extend the rescaled amplitude by zero outside $[-\pi\sqrt\lambda,\pi\sqrt\lambda]$:
$$K_\lambda(u)=\mathbf 1_{|u|\le\pi\sqrt\lambda} A(u/\sqrt\lambda)\exp\{\lambda(\cos(u/\sqrt\lambda)-1)\}.$$
Pointwise $K_\lambda(u)\to e^{-u^2/2}$. The inequality $1-\cos t\ge 2t^2/\pi^2$ for $|t|\le\pi$ yields the integrable majorant $\|A\|_\infty e^{-2u^2/\pi^2}$. By dominated convergence the convergence is in $L^1(\mathbb R)$.

Since $|e^{-iju/\sqrt\lambda}|=1$, the error in the rescaled Fourier integral is bounded by the same $L^1$ norm for every $j$. The Gaussian Fourier transform then yields
$$\sqrt\lambda\,\frac{B_j(x)}x=\frac1{\sqrt{2\pi}}e^{-j^2/(2\lambda)}+o(1),$$
uniformly in $j$, because $\sqrt\lambda/\log x\to0$. Taking $j=0$ proves the asymptotic for $B(x)$.

## 4. Inversion and disproof

The sequence is infinite by the asymptotic (also because powers of 2 all belong). Since $B(a(k))=k$,
$$k\sim a(k)/\sqrt{2\pi\log\log a(k)}.$$
Taking logarithms gives $\log k\sim\log a(k)$, hence $\log\log a(k)\sim\log\log k$. Substitution proves the stated formula for $a(k)$ and in particular $a(k)/k\to\infty$. This refutes the original linear asymptotic. QED.

## 5. Classical qualitative argument and attribution

Already the generalized Erdős–Kac theorem for bounded strongly additive functions proves the qualitative assertion: Mertens' theorem in arithmetic progressions gives $\sum_{p\le x}\chi(p)/p=O(1)$ and $\sum_{p\le x}\chi(p)^2/p=\log\log x+O(1)$. The standardized $f(n)$ therefore tends in distribution to a continuous Gaussian; its atom at zero must tend to zero (bound it by any fixed centered interval and then shrink that interval). This suffices to rule out positive density and the proposed linear growth. It is not a new theorem. The local calculation above gives the stronger constant and uniform absolute local limit using established analytic machinery. No independent novelty certification, proof-kernel verification, or referee review has been performed.

## References

- OEIS A078613, Reinhard Zumkeller (sequence), Benoit Cloitre (dated comment, January 6, 2003): https://oeis.org/A078613 and https://oeis.org/A078613/internal.
- P. Erdős and M. Kac, *The Gaussian law of errors in the theory of additive number theoretic functions*, American Journal of Mathematics 62 (1940), 738–742.
- G. Tenenbaum, *Introduction to Analytic and Probabilistic Number Theory*, 3rd ed., AMS, 2015, Part II, Chapter 5 (Selberg–Delange), and probabilistic number theory chapters.
- B. Chang and G. Martin, *The smallest invariant factor of the multiplicative group*, arXiv:1908.00035, Appendix A, Definition A.4, Definition A.6, Theorem A.13 and its proof. https://arxiv.org/abs/1908.00035
- Classical zero-free region and Dirichlet $L$-function estimates (e.g. H. Davenport, *Multiplicative Number Theory*, 3rd ed.).

The finite program verifies the interpretation of distinct prime factors and exact counts, not the limiting formula. Convergence is extremely slow and finite counts are not evidence of publication priority.
