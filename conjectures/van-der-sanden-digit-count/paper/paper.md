# A universal counterexample theorem for the True Already digit-count recurrence

AI-assisted research draft, 28 November 2026. Human authorship and independent review pending.

## 1. Statement

OEIS A102827 [1] asks whether a sequence defined by cumulative digit counts avoids positive multiples of its base. We consider the literal minimum-positive-integer recurrence, as in the decimal Maple implementation. For an integer base $b\ge2$, let $a_0=1$ and let $C_d(n)$ count occurrences of digit $d$ in the ordinary base-$b$ representations of $a_0,\dots,a_n$. Define

$$
a_{n+1}=\min\{a\in\mathbb Z_{>0}:\lfloor a/b\rfloor=C_{a\bmod b}(n)\}.
$$

The candidates are precisely the positive members of $\{bC_d(n)+d:0\le d<b\}$.

**Theorem.** For every $b\ge2$ the sequence includes a positive multiple of $b$. For $b\ge3$, the first multiple is either $b$ or $2b$, at an index at most $b^3-2b^2+2b$. In base two the first multiple is $a_4=2$.

## 2. Proof

Until a zero digit occurs, $C_0(n)=0$, so the zero candidate is excluded. Let $c(n)=\min_{1\le d<b}C_d(n)$. The next term is $bc(n)+d$ for some nonzero digit $d$. Every candidate for a nonzero digit is nondecreasing, and the selected candidate strictly increases following its selection since its own final digit is counted. The candidates are distinct because their residues modulo $b$ are distinct. Hence the successive selected terms strictly increase as long as no zero candidate is available. The initial term $a_0=1$ is also smaller than the first selected term (which is $2$ for $b>2$ and $3$ for $b=2$).

For $b\ge3$, suppose that a zero digit never occurs. The strictly increasing sequence is unbounded, hence $c(n)\to\infty$. Initially $c(0)=0$. Whenever $c(n)<b^2$, the next term has at most three digits; the count of its selected nonzero digit increases by at most three. Thus $c(n+1)\le c(n)+3$. At the first crossing of $b^2$ we therefore have $b^2\le c(n)\le b^2+2$. These three possible values have base-$b$ representations $100,101,102$, all containing zero. The next term appends a nonzero digit and consequently contains a zero, contradicting the assumption.

Let $j$ be the index of the first term containing a zero digit. The selected term $a_j=bc(j-1)+d$ has nonzero first and last digits. We must have $c(j-1)\ge b$: if the count is zero the term has one digit, and if the count is between 1 and $b-1$ both digits are nonzero. Also $c(j-1)\le b^2+2$: if a crossing of $b^2$ occurs before this selection, its first crossing is bounded by the previous increment argument and immediately forces a zero in the next term. Therefore $a_j$ has at most four digits, at most two of which are zero, so $C_0(j)\in\{1,2\}$. Every nonzero digit count is at least $b$ after selection. The zero candidate $bC_0(j)\le2b$ is strictly less than each nonzero candidate, which is at least $b^2+1$. Thus $a_{j+1}\in\{b,2b\}$, and it is the first multiple.

Every term before index $j$ is distinct, zero-free and has at most three digits: a count reaching $b^2$ would have forced a zero-containing term at the next selection. There are exactly $(b-1)+(b-1)^2+(b-1)^3$ such integers, including the initial term. Hence $j+1\le(b-1)+(b-1)^2+(b-1)^3+1=b^3-2b^2+2b$.

In base two the counts yield the terms $1,3,7,13,2$ directly. This proves the theorem. QED.

## 3. Exact decimal counterexample

The accompanying checker enumerates the candidates by digit counts and independently by literal search for bases 2 through 10, and checks all bases through 30. In decimal the first zero-containing term is $a_{331}=1002$; the next term is $a_{332}=20$. The finite checks corroborate the recurrence and the universal proof but are not its logical basis. The data also exhibit $2b$ as the first multiple for bases 3 through 30; the stronger claim that this holds for all bases is not proved here.

## 4. Source interpretation

The decimal entry explicitly gives a Maple loop searching from 1, which supports the minimum-positive-integer interpretation. The base-four companion A102830 [2], however, lists 66 followed by 70, whereas the literal rule yields 66 followed by 8. Thus the theorem concerns the explicit recurrence and decimal implementation, not a variant requiring terms to increase or an unidentified rule behind inconsistent companion data. No claim is made to solve such a variant.

## References

[1] Hugo van der Sanden, OEIS A102827, entry dated February 26, 2005, https://oeis.org/A102827; Maple implementation by R. J. Mathar, March 30, 2014.

[2] Hugo van der Sanden, OEIS A102830, https://oeis.org/A102830.

[3] Eric Angelini, True so far, OEIS A102357, https://oeis.org/A102357 (credited as inspiration by the original entry).
