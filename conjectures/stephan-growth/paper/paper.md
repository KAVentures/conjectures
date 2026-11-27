# Two-term logarithmic growth of OEIS A085765

**AI-assisted draft; exact conjecture-comment date and priority unverified.**

## Statement

Ralf Stephan's OEIS A085765 (entry dated July 22, 2003) contains the conjecture that $\log a(n)/\log n$ is unbounded. The current entry records the recurrence (see Alois P. Heinz's program): $b(0)=1$, $b(2n)=a(n)$, $b(2n+1)=b(n)$, $a(n)=\sum_{j=0}^n b(j)$. The exact date of the growth comment was not independently recovered.

**Theorem.** As $n\to\infty$,
$$\log a(n)=\frac{(\log n)^2}{2\log2}-\frac{\log n\log\log n}{\log2}+O(\log n).$$
Thus the ratio in the conjecture actually tends to infinity.

## Proof

Let $A(x),B(x)$ be the ordinary generating functions of $a,b$. Then $A=B/(1-x)$ and $B(x)=A(x^2)+xB(x^2)$. Iteration in the formal power series ring yields
$$A(x)=\frac1{1-x}\prod_{j\ge0}\left(\frac1{1-x^{2^{j+1}}}+x^{2^j}\right).$$
If $\preceq$ denotes coefficientwise inequality, then
$$\frac1{1-y^2}\preceq\frac1{1-y^2}+y\preceq\frac1{1-y}.$$
The binary partition series $P(x)=\prod_{j\ge0}(1-x^{2^j})^{-1}$ therefore satisfies $P(x)\preceq A(x)\preceq P(x)/(1-x)$. Binary partition counts $P(n)$ are nondecreasing (append a part 1), hence $P(n)\le a(n)\le(n+1)P(n)$ and $\log a(n)=\log P(n)+O(\log n)$.

For clarity we derive the needed classical binary-partition growth. Put $t=(\log n)/n$, $u=\log(1/t)$ and $J=\lfloor u/\log2\rfloor$. Positivity gives
$$\log P(n)\le tn-\sum_{j\ge0}\log(1-e^{-t2^j}).$$
For $j\le J$, $1-e^{-t2^j}\ge t2^j/2$, so the sum of negative logarithms there is at most $u^2/(2\log2)+O(u)$. The tail is $O(1)$: for $j=J+1+\ell$ the argument $t2^j>2^\ell$, and $\sum_{\ell\ge0}-\log(1-e^{-2^\ell})$ converges. Substituting $u=\log n-\log\log n$ yields the desired upper bound.

For the lower bound choose $k=\lfloor(\log n-\log\log n)/\log2\rfloor$ (positive for large $n$) and freely choose integers $0\le m_j\le\lfloor n/(k2^j)\rfloor$ for $1\le j\le k$. Their weighted sum is at most $n$; fill the remainder with ones. Distinct tuples give distinct partitions, so
$$P(n)\ge\prod_{j=1}^k(1+\lfloor n/(k2^j)\rfloor)\ge(n/k)^k2^{-k(k+1)/2}.$$
Taking logarithms and using $k=(\log n-\log\log n)/\log2+O(1)$ and $\log k=\log\log n-\log\log2+O(\log\log n/\log n)$ gives
$$\log P(n)\ge(\log n)^2/(2\log2)-(\log n\log\log n)/\log2-O(\log n).$$
The sandwich proves the theorem. QED.

Consequences: $a(n)/n^c\to\infty$ for fixed $c>0$ and $a(n)/r^n\to0$ for fixed $r>1$. The Dirichlet series $\sum_{n\ge1}a(n)^{-s}$ converges absolutely for $\Re s>0$.

## Sources

OEIS A085765, https://oeis.org/A085765; internal format https://oeis.org/A085765/internal (entry date and recurrence). The parity conjecture in the same entry was resolved in 2007 and is not claimed here. K. Mahler, *On a special functional equation* (1940); N. G. de Bruijn, *On Mahler's partition problem* (1948): classical binary partition asymptotics. The candidate contribution is the direct coefficientwise sandwich for this specific sequence, not binary partition asymptotics. The exact conjecture date and any previous proof are not certified.
