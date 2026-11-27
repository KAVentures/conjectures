# Many irreducible partitions into five squares or triangular numbers

**AI-assisted draft; independent mathematical review and priority pending.**

## Statements

OEIS A109036 and A109038, both entered by Franklin T. Adams-Watters on June 16, 2005, conjecture that the numbers of irreducible partitions of $n$ into smaller positive squares and smaller positive triangular numbers, respectively, tend to infinity. A partition is irreducible if no subpartition of at least two parts sums to a member of the same family strictly smaller than $n$. Comment revision dates were not retrieved.

**Theorem.** For each family there is a constant $c>0$ such that every sufficiently large integer $n$ has at least $cn^{3/2}$ irreducible unordered partitions into five distinct positive members of the family. Thus both conjectures hold. Moreover almost all ordered five-part representations are irreducible with distinct parts, with exceptional proportion $O_\varepsilon(n^{-1/2+\varepsilon})$ for each $\varepsilon>0$.

## Proof

Let $S$ be either the positive squares or positive triangular numbers. Let $R_j(m)$ be the number of ordered $j$-tuples in $S$ summing to $m$. Use $R_j(m)=0$ for $m\le0$. For fixed $\eta>0$, Jacobi's two-square formula and the divisor bound imply $R_2(m)=O_\eta(m^\eta)$ for squares. For triangulars, each $T_x=x(x+1)/2$ satisfies $8T_x+1=(2x+1)^2$, so an ordered pair induces a pair of squares summing to $8m+2$ and the same bound follows. Since there are $O(\sqrt m)$ eligible single parts, summation gives $R_3(m)=O_\eta(m^{1/2+\eta})$, $R_4(m)=O_\eta(m^{1+\eta})$.

**Lower bound for all five-part representations.** Jacobi's identity for signed integer four-square representations (zeros permitted) is
$$r_4(m)=8\sum_{d\mid m,\ 4\nmid d}d.$$
If $4\nmid m$ it is at least $8m$. Representations with zero coordinates contribute $O_\eta(m^{1/2+\eta})$ by the preceding bounds (including the finitely many lower-dimensional patterns and sign choices). Divide the remaining count by 16 to convert to positive ordered squares. Thus $R_4(m)\ge m/4$ for large $m$ with $4\nmid m$. Among positive $x\le\sqrt{n/2}$ at least one parity class satisfies $4\nmid n-x^2$ (check residues 0,1 for squares). There are $\Omega(\sqrt n)$ such $x$, and $n-x^2\ge n/2$. Summing $R_4(n-x^2)$ gives $R_5(n)=\Omega(n^{3/2})$.

For triangular numbers, the classical four-triangular-number identity counts ordered representations allowing zero as $t_4(m)=\sigma(2m+1)\ge2m+1$. Removing zero-coordinate representations costs $O_\eta(m^{1/2+\eta})$ by the same bounds; hence $R_4(m)=\Omega(m)$ for all sufficiently large $m$. Choose the fifth triangular part at most $n/2$, giving $\Omega(\sqrt n)$ choices, and sum. Again $R_5(n)=\Omega(n^{3/2})$.

**Remove reducible tuples.** All parts are positive, so a reducible tuple has a subset of 2, 3 or 4 positions whose sum is in $S$. For a fixed two-position subset the count is bounded by
$$\sum_{s\in S,\ s<n}R_2(s)R_3(n-s)=O_\eta(n^{1+2\eta}),$$
using $O(\sqrt n)$ summands. For a three-position subset interchange $R_2,R_3$. For a four-position subset the remaining part lies in $S$, so there are at most $R_2(n)=O_\eta(n^\eta)$ possible $s$ with $s,n-s\in S$ and the count is at most $\sum R_4(s)=O_\eta(n^{1+2\eta})$. A union bound over the finitely many subsets gives the same order. For repeated parts, each fixed pair of equal positions contributes at most $\sum_{s\in S,\,2s<n}R_3(n-2s)=O_\eta(n^{1+\eta})$. Union over the ten pairs.

Choose $\eta=1/8$. The total bad count is $O(n^{5/4})=o(n^{3/2})$, whereas the total count is at least $c_0n^{3/2}$. The good ordered tuples thus number at least $(c_0/2)n^{3/2}$ for sufficiently large $n$. Divide by $5!$ because all parts are distinct. The parts are automatically smaller than $n$. Both original limits follow. Dividing the bad-count bound by the lower bound for $R_5$ and taking $\eta=\varepsilon/2$ proves the exceptional proportion statement. QED.

## Sources and classical identities

F. T. Adams-Watters, OEIS A109036, https://oeis.org/A109036, and A109038, https://oeis.org/A109038; companion entries A109035 and A109037 note the related non-special-index questions. Standard Jacobi two- and four-square representation formulas and four-triangular-number formula (also follows from the four-square formula by extracting odd-coordinate representations). The latter identity can be derived directly: signed odd representations of $8m+4$ correspond sixteen-to-one to nonnegative triangular quadruples, and even representations correspond to $r_4(2m+1)$; the only possible parity patterns at residue 4 modulo 8 are all odd or all even. Jacobi's formula gives $r_4(8m+4)=24\sigma(2m+1)$ and $r_4(2m+1)=8\sigma(2m+1)$, yielding $t_4(m)=\sigma(2m+1)$.

The candidate contribution is the five-part counting and exclusion argument, not the classical formulas. No earlier exact proof was located in bounded search. The checker corroborates finite representation counts and the identity; the theorem is analytic, not inferred from experiments.
