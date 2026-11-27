# Sparse binary power series with normal reciprocals

**Draft; AI-generated proof developed in a human-directed ChatGPT session.** Independent mathematical review and publication priority are pending. Credit for the sparse random reciprocal strategy and the functional equation approach belongs to Greg Kuperberg, June 2010.

## Abstract

We prove that a random binary formal power series with independent coefficients whose probabilities decay as a small power of the index has support of density zero and reciprocal with equidistribution in every residue class and normal binary block frequencies, almost surely. This refutes Conjecture 1.2 of Cooper, Eichhorn and O'Bryant (2005 preprint). It also supplies a rigorous version of Kuperberg's previously incomplete probabilistic proposal. It does not settle the density of the reciprocal of the squares.

## Theorem

Let $b_0=1$, and independently for $j\ge1$ let $b_j$ be Bernoulli with parameter $p_j=(4j^{1/8})^{-1}$. In $\mathbb F_2[[x]]$ define $b(x)=\sum b_jx^j$ and $a(x)=1/b(x)=\sum a_jx^j$. Almost surely the support $B$ of $b$ is infinite and has natural density zero, $A$ is not eventually periodic, and for every positive integer $q$, residue $r$, and binary word $w$ of length $k\ge1$,

$$\lim_{N\to\infty}N^{-1}\sum_{1\le j\le N,\ j\equiv r\bmod q}a_j=1/(2q),$$
$$\lim_{N\to\infty}N^{-1}|\{1\le j\le N:(a_j,\ldots,a_{j+k-1})=w\}|=2^{-k}.$$

## Proof

Let $\mathcal F_j=\sigma(b_1,\ldots,b_j)$. Coefficient comparison in $ab=1$ gives $a_j=b_j+C_j$ over $\mathbb F_2$, with $C_j$ measurable in $\mathcal F_{j-1}$. Hence, for every $\mathcal F_{j-1}$-measurable bit $D_j$,
$$\Pr(a_j+D_j=1\mid\mathcal F_{j-1})\ge p_j.$$
By Frobenius, $a(x)=b(x)a(x^2)$, so
$$a_\ell=\sum_{i=0}^{\lfloor\ell/2\rfloor}a_i b_{\ell-2i}.$$

We prove a correlation estimate that covers both conclusions. Fix a nonempty finite set $H$ of nonnegative offsets, let $h_*=\max H$, and put $Y_n=(-1)^{\sum_{h\in H}a_{n+h}}$. For $m<n$, write $M=n+h_*$, $t=\max(m+h_*,\lfloor M/2\rfloor)$, and $L=\lfloor\sqrt M/4\rfloor$. Assume $n-m\ge\sqrt M$ and $M$ sufficiently large. Then $M-2i>t$ for $1\le i\le L$. All the $a_j$ occurring in the expansions of the $a_{n+h}$ are $\mathcal F_t$-measurable, as is $Y_m$. Conditional on $\mathcal F_t$, the exponent of $Y_n$ is an affine linear function of the independent $b_j$ with $j>t$.

For the fresh variable $b_{M-2i}$ its coefficient is
$$c_i=a_i+\sum_{\substack{h\in H,\ h<h_*\\h_*-h\ \mathrm{even}\\h_*-h\le 2i}}a_{i-(h_*-h)/2},$$
in $\mathbb F_2$. The terms after $a_i$ depend only on $\mathcal F_{i-1}$, so $\Pr(c_i=1\mid\mathcal F_{i-1})\ge p_i$. Other independent factors in the conditional expectation have magnitude at most one. Since $p_j$ decreases,
$$|\mathbb E(Y_nY_m\mid\mathcal F_t)|\le \prod_{i=1}^{L}(1-2p_{M-2i})^{c_i}\le \exp(-2p_M\sum_{i=1}^{L}c_i).$$
For $i\le L$,
$$\mathbb E(e^{-2p_M c_i}\mid\mathcal F_{i-1})\le1-p_i(1-e^{-2p_M})\le e^{-p_M^2},$$
using $1-e^{-2u}\ge u$ for $0\le u\le1/4$. Iterating conditional expectations yields
$$|\mathbb E Y_nY_m|\le e^{-Lp_M^2}\le e^{-cM^{1/4}}$$
for an absolute $c>0$ and all sufficiently large $M$. The threshold may depend on $H$.

For any fixed residue class $r\bmod q$, let $S_N$ be the sum of $Y_n$ over $1\le n\le N$ in that class. There are $O_H(N^{3/2})$ near-diagonal pairs with $|n-m|<\sqrt{\max(n,m)+h_*}$, each contributing at most 1 to $\mathbb E S_N^2$. The absolute sum over all remaining pairs is finite, by convergence of $\sum n e^{-cn^{1/4}}$ (and finitely many initial exceptions). Thus $\mathbb E S_N^2=O_H(N^{3/2})$. Chebyshev/Markov on $N_j=j^4$ gives summable probabilities for $|S_{N_j}|>\varepsilon N_j$. Borel–Cantelli and a countable intersection over rational $\varepsilon>0$ give $S_{N_j}/N_j\to0$ almost surely. Since each summand is bounded by 1, the ratio $N_{j+1}/N_j\to1$ extends this to all $N$. Taking $H=\{0\}$ gives the stated residue class density. Taking $q=1$ for every nonempty $H\subseteq\{0,\dots,k-1\}$ and expanding the indicator of a word in Walsh characters gives the normal block frequencies. All choices form a countable family.

Finally $\mathbb E\sum_{j=1}^N b_j=O(N^{7/8})$ and its variance is at most $N$. Chebyshev on $N_j=j^2$, Borel–Cantelli, and monotonicity extend the zero-density limit to all $N$. Since $\sum p_j=\infty$, independence and the second Borel–Cantelli lemma give infinitely many ones in $B$. If $A$ were eventually periodic, $a(x)$ would be rational over $\mathbb F_2$, as would $b(x)$. The coefficients of a rational series over a finite field are eventually periodic (a fixed linear recurrence has finitely many states). An infinite eventually periodic support has positive density, a contradiction. This proves the theorem.

The counterexample satisfies the exact hypotheses of Conjecture 1.2: it contains zero, is not periodic, and is uniformly distributed in every residue class modulo every power of two, but the reciprocal has density zero. QED.

## References and limitations

1. J. N. Cooper, D. Eichhorn, K. O'Bryant, *Reciprocals of Binary Power Series*, arXiv:math/0506496, 24 June 2005, Conjecture 1.2, p. 4; Int. J. Number Theory 2 (2006), 499–522. https://arxiv.org/abs/math/0506496
2. G. Kuperberg, answer to K. O'Bryant, *How thick is the reciprocal of the squares*, MathOverflow, June 21–23, 2010. https://mathoverflow.net/questions/26839/how-thick-is-the-reciprocal-of-the-squares — explicitly proposes sparse random support, Walsh biases, the functional equation and a fresh-variable strategy; explicitly says his argument is not rigorous. O'Bryant's update concurs.
3. Classical probability: independence, conditional expectation, Chebyshev's inequality, both Borel–Cantelli lemmas, and Walsh–Fourier inversion.

The new candidate contribution is the quantitative conditioning/iteration bound and almost-sure completion, including block frequencies. It is not a claim of independent discovery of the strategy. The finite checker verifies algebraic identities only, not the almost-sure theorem or novelty. No human referee or formal proof kernel has certified this manuscript.
