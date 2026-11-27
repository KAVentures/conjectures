# An admissible family refuting Cooper's uniform power-sum bound

**AI-assisted draft; priority and independent review pending.**

## Statement and source

In *Quasirandom Arithmetic Permutations*, arXiv:math/0310384v2 (28 February 2006), §3.3, pp. 11–12, J. N. Cooper defines
$$S(a,k,M)=\sum_{s=1}^{M} e^{2\pi i a s^k/p}.$$
Conjecture 3 proposes the uniform bound $|S(a,k,M)|\ll p^{3/4}$ for prime $p$, $2\le k<p$, $\gcd(k,p-1)=1$, and nonzero $a\bmod p$. The preceding paragraph already mentions Karacuba's result against a broader uniform power-saving assertion. This note addresses the explicit coprimality restriction. We do not claim priority for general counterexamples to uniform power savings.

## Theorem

For every prime $p\equiv1\bmod4$, put $k=(p+1)/2$, $a=1$, $M=\lfloor p/6\rfloor$. Then
$$|S(1,k,M)|\ge p/12-1/2.$$
In particular the worst-case uniform order is $\Theta(p)$, not $O(p^{3/4})$.

## Proof

Write $p=4m+1$. Then $\gcd(k,p-1)=\gcd(2m+1,4m)=\gcd(2m+1,2)=1$; also $2\le k<p$. Euler's criterion shows $s^k\equiv s(\frac{s}{p})\equiv\pm s\bmod p$ for $1\le s<p$. Since cosine is even, for $1\le s\le M$,
$$\Re e^{2\pi i s^k/p}=\cos(2\pi s/p)\ge1/2.$$
Summing proves $\Re S\ge M/2\ge p/12-1/2$. There are infinitely many primes $1\bmod4$ (Dirichlet's theorem, or the usual elementary proof), so the ratio to $p^{3/4}$ is unbounded. The trivial upper bound $|S|\le M\le p$ gives the stated order. QED.

The exponentiation map is genuinely a permutation of $\mathbb F_p$, not merely a power map with large fibers. In fact for the complete sum $M=p$ it has sum zero for nonzero $a$; therefore the Karacuba complete-sum example cited in the source cannot have the permutation property as stated for that example. The exact hypotheses of Karacuba's original theorem have not been independently checked here. Do not infer more about that result.

## References

J. N. Cooper, *Quasirandom Arithmetic Permutations*, arXiv:math/0310384 (2003; v2 2006), J. Number Theory 114 (2005), §3.3. https://arxiv.org/abs/math/0310384. See reference [18] therein for the earlier result attributed to Karacuba. Classical Euler criterion and infinitude of primes in the class $1\bmod4$.

The candidate contribution is the simple admissible family and explicit bound. No claim is made that the signed-identity map itself is new. The checker verifies the exact modular identity, exponent admissibility and arc bound's hypotheses over a finite range; the analytic argument proves the universal assertion.
