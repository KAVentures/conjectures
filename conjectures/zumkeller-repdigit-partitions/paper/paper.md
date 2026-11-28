# Bounded repdigit-partition counts and asymptotic uniqueness

**AI-assisted research draft — 28 November 2026.** Complete candidate proof; exact conjecture-comment date, independent review and publication priority remain unconfirmed.

## Abstract

Let $P_b(n)$ count partitions of a nonnegative integer $n$ into positive base-$b$ repdigits, with at most one part of each repeated digit. We prove $0\le P_b(n)\le(b-1)!$ for every integer base $b\ge2$. This answers the bounded first-difference conjecture listed for OEIS A109969, associated with Reinhard Zumkeller's decimal partition sequence A109968 (July 6, 2005). Further,
$$\sum_{0\le n\le X} P_b(n)=(\log_b X)^{b-1}+O_b((\log X)^{b-2}),$$
and the number of $n\le X$ with exactly one such partition has the same asymptotic. Thus almost every representable integer, relative to the representable set, has a unique partition. These are unconditional results for the stated definition.

## 1. Definition and source

A109968 counts decimal repdigit partitions with distinct repeated digits. A109969 is its first-difference sequence, and the OEIS Wiki conjecture list records its boundedness conjecture. The associated entry A109968 is attributed to Reinhard Zumkeller, July 6, 2005. The A109969 conjecture-comment date and its individual authorship were not independently verified; we credit Zumkeller for the associated partition sequence without asserting priority of the comment. The definition and source identity are corroborated by the indexed A109968 internal entry and sequence cross-references. The conjecture entry itself was not directly accessible during the original investigation.

In an integer base $b\ge2$ write $D=b-1$ and
$$R_d(l)=d(b^l-1)/(b-1),\qquad 1\le d\le D,\quad l\ge0.$$
Length zero denotes an omitted digit; $R_d(0)=0$. A partition corresponds bijectively to a vector $(l_1,\ldots,l_D)$ of nonnegative lengths satisfying $n=\sum_dR_d(l_d)$. We include the empty partition of zero. For example, the decimal partition $60=55+4+1$ is allowed, but $66=55+5+6$ is not. The published example $P_{10}(60)=38$ is reproduced by the checker.

## 2. Uniform factorial bound

For a subset $S\subseteq\{1,\ldots,D\}$ of $k$ digits, let $F_S(n)$ count partitions with digits drawn from $S$, each at most once. We prove $F_S(n)\le k!$ by induction on $k$ for every $n\ge0$. If $k=0$ the only partition is the empty one at $n=0$, so the bound holds. For any $k$, $n=0$ has exactly one partition.

For $k\ge1$ and $n>0$, any partition has at most $k$ positive parts. Its largest part lies in $[n/k,n]$. For any fixed digit $d$, successive positive repdigits obey
$$R_d(l+1)=bR_d(l)+d>bR_d(l).$$
Thus the interval, whose endpoint ratio is $k\le b-1$, contains at most one repdigit of each available digit. There are at most $k$ possibilities for the largest part (the canonical repdigits for different digits are distinct). Removing that part removes its digit from $S$ and leaves at most $(k-1)!$ partitions of the remainder by induction. Hence $F_S(n)\le k(k-1)!=k!$.

Taking the full digit set yields $P_b(n)\le(b-1)!$. In particular $|P_b(n+1)-P_b(n)|\le(b-1)!$, proving the boundedness conjecture. The factorial bound is not asserted to be sharp.

## 3. Total count asymptotic

For any positive length $l$, $b^{l-1}\le R_d(l)<b^l$. A vector contributing to the total count for $n\le X$ must therefore have every coordinate at most $1+\lfloor\log_b X\rfloor$. Conversely, for $X\ge D$, every vector with coordinates at most $L=\lfloor\log_b(X/D)\rfloor$ represents a number at most $X$: its sum is less than $Db^L\le X$ (the zero vector also qualifies). Consequently
$$(L+1)^D\le\sum_{0\le n\le X}P_b(n)\le(\lfloor\log_b X\rfloor+2)^D.$$
Both bounding expressions are $(\log_b X)^D+O_b((\log X)^{D-1})$. This proves the total count asymptotic. The convention for zero affects the result only by 1.

## 4. Generic vectors are unique

Call a vector generic if every length is at least $2b$ and the lengths are pairwise distinct. By the upper bound on lengths from Section 3, the number of nongeneric vectors contributing below $X$ is $O_b((\log X)^{D-1})$: fixing one short coordinate (including zero), or equating two coordinates, removes at least one free choice. This also covers $D=1$.

Let $n$ be represented by a generic vector. Set $S=\sum_{d=1}^D d=b(b-1)/2$ and
$$W=(b-1)n+S=\sum_{d=1}^D d\,b^{l_d}.$$
Its canonical base-$b$ expansion has exactly $D$ nonzero digits, digit sum $S$, and at least $2b$ trailing zeros. Suppose another permitted vector represents the same $n$, with present digits having sum $S'\le S$. Write $W'=(b-1)n+S'$, the sum of those present digits times their respective powers of $b$. Its canonical digit sum satisfies $s_b(W')\le S'$ because carrying reduces digit sums by multiples of $b-1$.

If the other vector omits a digit, then $c=S-S'\in[1,S]$ and $W'=W-c$. Since $0<c<b^{2b}$, its last $2b$ digits are the canonical expansion, padded to that length, of $b^{2b}-c$. The complementary-digit identity gives
$$s_b(b^{2b}-c)=2b(b-1)-s_b(c-1)\ge 2b(b-1)-S+1>S.$$
Here $s_b(c-1)\le c-1\le S-1$. This contradicts $s_b(W')\le S'$.

Otherwise $S'=S$ and $W'=W$. The alternative expression contains exactly $D$ summands whose coefficient sum is $S$. No carry is possible when normalizing it to canonical form, since any carry would reduce that digit sum below $S$. Since the canonical form has exactly $D$ occupied positions, each position receives exactly one summand. Its coefficient and exponent are fixed by the canonical expansion. Hence the alternative vector equals the generic vector. This proves uniqueness.

## 5. Counting uniquely representable integers

Every generic vector represents a distinct uniquely representable integer. Therefore the number $U_b(X)$ of integers $0\le n\le X$ with $P_b(n)=1$ lies between the total vector count minus the nongeneric vector count and the total vector count. Section 3 and Section 4 prove
$$U_b(X)=(\log_b X)^D+O_b((\log X)^{D-1}).$$
Likewise the number $V_b(X)$ of representable integers is between $U_b(X)$ and the total vector count, so it has the same asymptotic. Hence $U_b(X)/V_b(X)\to1$. In particular the count of multiply representable integers is $O_b((\log X)^{b-2})$. The uniqueness is relative to the sparse representable set, not to all integers.

## 6. Reproducibility and attribution

The checker performs exact bounded integer DP (one factor per digit, using the previous DP array for all positive lengths) through decimal $n=100000$, cross-checks with independent length-vector enumeration for bases 2 through 10, and checks uniqueness of generic vectors in complete finite competitor domains for bases 2 through 5 using BigInt. The finite computations are not required for any universal theorem. The observed decimal maximum and first-difference range are not global bounds.

Sources: OEIS A109968 (https://oeis.org/A109968 and https://oeis.org/A109968/internal), associated A109969 (https://oeis.org/A109969), and the conjecture catalogue https://oeis.org/wiki/Talk:Conjectures/List. Credit Reinhard Zumkeller for the associated sequence and the OEIS contributors for the recorded conjecture. The proof uses elementary lacunarity, digit sums and counting; these tools are not new. No earlier explicit proof or asymptotic uniqueness result was identified in bounded searches, which do not certify publication priority or present open status. See the accompanying source audit and methodology.
