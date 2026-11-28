# Completeness of greedy distinct gaps between composite integers

AI-assisted research draft, 28 November 2026. Human authorship and independent review pending.

## Abstract

We prove the conjecture recorded in OEIS A084759 by Amarnath Murthy and Meenakshi Srikanth: the successive differences of the greedy increasing composite sequence with no repeated difference exhaust all positive integers. The result holds from any composite initial value and with any finite initially forbidden set. The proof uses eventual parity rigidity and a prime-valued quadratic contradiction. Explicit quadratic bounds on term growth follow directly from the greedy rule.

## 1. Definition and result

Let $a_1\ge4$ be composite, and let $F$ be any finite subset of the positive integers. For each $j\ge1$ define the gap $d_j$ as the least positive integer not in $F\cup\{d_1,\ldots,d_{j-1}\}$ for which $a_j+d_j$ is composite, and put $a_{j+1}=a_j+d_j$. The minimum exists: infinitely many positive differences of the same parity as $a_j$ give even composite targets, and only finitely many are forbidden. This also establishes an infinite sequence of distinct admissible differences.

**Theorem.** Every positive integer outside $F$ occurs exactly once as a gap.

**Proof.** Suppose some gap outside $F$ never occurs and let $r$ be the least such gap. All smaller positive gaps are either in $F$ or eventually used. Choose $N$ such that at step $N$ all smaller gaps are unavailable. For all $j\ge N$, the gap $r$ remains available, and if $a_j+r$ were composite then greediness would select $r$, a contradiction. Since $a_j+r>2$, it must be an odd prime. Thus all terms $a_j$ with $j\ge N$ have parity opposite to $r$.

If $r$ is even, all those terms are odd. Choose a positive odd gap $s$ outside the finite set of forbidden and previously used gaps at step $N$. The gap $s$ cannot ever be selected from step $N$ onward, since it would produce an even term. Yet $a_j+s$ is always even and greater than two, hence composite, so $s$ is admissible at every step $j\ge N$. Greediness forces $d_j\le s$ for every such $j$. Infinitely many distinct positive gaps cannot all be bounded by $s$. Contradiction.

If $r$ is odd, all terms from step $N$ onward are even. All subsequent gaps must therefore be even, and every available positive even gap is admissible. It follows that each subsequent gap is the least available positive even gap. The initially forbidden set and the gaps used before step $N$ form a finite set. Once all smaller available even gaps have been exhausted, the gaps are consecutive even integers $E,E+2,E+4,\ldots$ for some positive even $E$ starting at some step $K\ge N$. Put $A=a_K$. For every integer $t\ge0$,

$$
a_{K+t}=A+Et+t(t-1)=A+t^2+(E-1)t.
$$

By the missing-gap assumption, $P(t)=A+r+t^2+(E-1)t$ is prime for every nonnegative integer $t$. In particular $p=P(0)=A+r$ is prime. But

$$
P(p)=p+p^2+(E-1)p=p(p+E),
$$

which is composite. Contradiction.

Both cases are impossible, proving the theorem. QED.

Setting $a_1=4$ and $F=\varnothing$ proves the conjecture of [1] as interpreted by the explicit gap statement in its comments.

## 2. Growth bounds

Write $f=|F|$. The first $n-1$ gaps are distinct positive integers, so $a_n\ge a_1+n(n-1)/2$. At step $j$, the $j+f$ smallest positive integers of parity equal to $a_j$ all lead to even composite targets. At most $j-1+f$ are unavailable, so $d_j\le2(j+f)$. Summing gives the slightly more general bound

$$
a_1+\frac{n(n-1)}2\le a_n\le a_1+n(n-1)+2f(n-1).
$$

For fixed $F$ and $a_1$, $a_n=\Theta(n^2)$. In particular the unseeded sequence has the stated bounds with $f=0$.

## 3. Reproduction and scope

The checker implements the literal greedy search with exact integer trial division and checks the published first 54 terms of A084759, uniqueness, initial exclusions, quadratic bounds, and coverage of gaps through 100 in several finite-seed experiments. The universal conclusion follows from the proof, not from finite experiments. The related conjectures on prime terms (A084758) and squarefree terms (A084760) are not addressed.

## References

[1] Amarnath Murthy and Meenakshi Srikanth, OEIS A084759, entry dated June 17, 2003, https://oeis.org/A084759. David Wasserman extended the terms in 2005.
[2] Related but distinct greedy prime and squarefree sequences: https://oeis.org/A084758 and https://oeis.org/A084760.
