# Cube-sum permutations: a sharp eventual existence threshold

AI-assisted research draft, 28 November 2026. Human authorship and independent review pending.

## Abstract

We prove the eventual existence conjecture recorded in OEIS A006063: every integer $n\ge173$ admits a permutation $\pi$ of $[n]=\{1,\ldots,n\}$ such that $i+\pi(i)$ is a perfect cube for every $i$. An interval-reflection extension and exact finite certificates establish the sharp threshold, exactly 124 exceptions, and the formula $a(k)=k+124$ for every $k\ge49$, where $a$ enumerates the admissible sizes. The proof is computer-assisted; it does not rely on an unbounded numerical extrapolation.

## 1. Statement

The original card-arranging problem is attributed to Martin Gardner's March 1975 Mathematical Games column [1]. The current OEIS entry [2] conjectures eventual existence for every size $n\ge173$ and records verification through 1000 by Robert Israel on August 28, 2018. We call $n$ admissible if it has a permutation satisfying the cube condition, and declare 0 admissible by the empty permutation.

## 2. Reflection lemma and strong induction

**Lemma.** If $m$ is admissible and $0\le m<n$ with $m+n+1=c^3$ for a positive integer $c$, then $n$ is admissible.

**Proof.** Preserve a valid permutation of $[m]$ and set $\pi(i)=c^3-i$ for $m<i\le n$. The second rule reverses precisely the interval $[m+1,n]$ and has constant cube sum $c^3$. The two disjoint parts give the required permutation. QED.

**Theorem.** All integers $n\ge173$ are admissible, and 173 is the least such universal threshold.

**Proof.** The accompanying exact finite certificate checker establishes admissibility for each $173\le n\le364$ and a Hall obstruction at 172. For $n\ge365$, suppose every integer from 173 to $n-1$ is admissible. Set $c=\lfloor\sqrt[3]{2n}\rfloor$ and $m=c^3-n-1$. Then $c\ge9$ and $c^3\le2n<(c+1)^3$. Consequently $m\le n-1$, while

$$
m>\frac{c^3-3c^2-3c-3}{2}\ge228.
$$

The latter polynomial increases for integral $c\ge9$, as the numerator increases by $3c^2-3c-5>0$ when $c$ is increased by one. Thus $173\le m<n$, so $m$ is admissible by induction and the lemma applies. Strong induction completes the existence proof. The obstruction at 172 proves sharpness. QED.

## 3. Finite certificates and exact enumeration

For $1\le n\le364$, form the bipartite graph with two copies of $[n]$ and edges $(u,v)$ whenever $u+v$ is a cube. The existence of a perfect matching is equivalent to admissibility.

The script verify.cjs uses augmenting-path search. It does not merely trust the solver's decision. For positive instances it independently checks that the returned permutation is bijective and all sums are cubes. For negative instances, a failed augmenting search returns reachable left vertices $U$ and right vertices $V$. It explicitly verifies $V=N(U)$ and $|V|<|U|$, a Hall obstruction [3]. Each positive or negative decision therefore has a directly checkable certificate. All 364 finite instances are checked.

The admissible sizes below 173 are exactly:

7, 19, 26, 37, 44, 56, 63, 66, 68, 80, 82, 85, 87, 98, 100, 103, 105, 110, 112, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 135, 147, 149, 150, 151, 152, 155, 156, 159, 171.

There are 48 such sizes, leaving 124 exceptions among the first 172 integers and none thereafter. The enumeration $a(k)$ therefore satisfies $a(k)=k+124$ for every $k\ge49$. This is the least possible starting index: $a(48)=171\ne172$.

## 4. Constructive algorithm

For an input $n\ge365$, iteratively reduce $n$ to $m=c^3-n-1$ with $c=\lfloor\sqrt[3]{2n}\rfloor$, recording the reflection interval. The parameter strictly decreases: $2m=2c^3-2n-2\le c^3-2$, so the next cube-root parameter is less than $c$. The reduction terminates at a certified base size in $[173,364]$. Construct that finite matching and fill the disjoint recorded intervals by reflection. This yields at most $O(n^{1/3})$ reflection blocks and $O(n)$ word operations for explicit output in a word-RAM model with words holding integers of size $O(n)$ and integer arithmetic. For example, an initial cube-root search by increasing integers and subsequent decrementing search takes $O(n^{1/3})$ total cube evaluations; the bounded base matcher has constant cost. All integer arithmetic in the checker is exact within the tested range.

## References

[1] M. Gardner, Mathematical Games, Scientific American, March 1975; reprinted in Time Travel and Other Mathematical Bewilderments, Freeman, 1988, p. 81 (bibliographic attribution via OEIS).

[2] N. J. A. Sloane and contributors, OEIS A006063, https://oeis.org/A006063. Revisions by Franklin T. Adams-Watters and Ray Chandler in July 2004; finite verification by Robert Israel in August 2018.

[3] P. Hall, On representatives of subsets, Journal of the London Mathematical Society 10 (1935), 26–30. Standard Hall marriage theorem and classical augmenting-path matching techniques.
