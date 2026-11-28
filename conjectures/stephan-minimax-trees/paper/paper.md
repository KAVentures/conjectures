# Even-order minimax trees and ordered odd-block partitions

**Research draft — 28 November 2026.** Complete candidate proof of Ralf Stephan's conjecture (85), arXiv:math/0409509 (2004), in the corrected even-order form explicitly stated in OEIS A080795 on 29 April 2004 and in Formal Conjectures issue #1473 on 4 January 2026. Independent review and publication priority remain unconfirmed.

## Abstract

Let $m_n$ count labeled ordered binary minimax trees of order $n$, and $b_n$ count ordered partitions of an $n$-element labeled set into nonempty odd-cardinality blocks. We prove $m_{2n}=2^n b_{2n}$ by extracting the even part of the classical minimax-tree exponential generating function. The argument is elementary and self-contained; the underlying enumerations and generating functions are established prior work.

## Definitions and theorem

A minimax tree is a rooted binary tree with distinct left and right child positions (either may be empty), labeled bijectively by $1,\ldots,n$, in which the root of every rooted subtree has either the least or the greatest label in that subtree. Count the empty tree once by convention, so $m_0=m_1=1$. An ordered partition is a sequence of disjoint nonempty blocks whose union is the entire labeled set; each block is unordered internally. Restrict each block to odd size, and take $b_0=1$ for the empty sequence.

**Theorem.** For every integer $n\ge0$, $m_{2n}=2^n b_{2n}$.

The 2004 paper's prose preceding (85) says $n$ nodes, whereas its coefficient uses $2n$. The explicitly dated OEIS formula and Stephan's 2026 correction resolve this discrepancy: the intended left-hand side is $m_{2n}$, not $m_n$.

## Proof

For $n\ge1$, the root of a minimax tree with $n+1$ vertices has one of two distinct extremal labels. If its left subtree has $k$ vertices, there are $\binom nk$ ways to select its labels. Standardizing the labels in each subtree gives arbitrary minimax trees of the appropriate orders, independently. Conversely the root choice and these two labeled subtrees determine the tree uniquely. Thus
$$m_{n+1}=2\sum_{k=0}^n\binom nk m_k m_{n-k}\quad(n\ge1).$$
The singleton is exceptional because its minimum and maximum coincide. Writing $M(x)=\sum_{n\ge0}m_n x^n/n!$ yields
$$M'(x)=2M(x)^2-1,\qquad M(0)=1.$$
This recurrence is also consistent with the classical minimax-tree generating function of Foata and Han.

Put $z=\sqrt2 x$, $c=\cosh z$, $s=\sinh z$. The function
$$M(x)=\frac{c-s/\sqrt2}{c-\sqrt2 s}$$
has value 1 at the origin. To check the differential equation, differentiate numerator and denominator with respect to $x$: their derivatives are respectively $\sqrt2s-c$ and $\sqrt2s-2c$. The quotient rule and $c^2-s^2=1$ give derivative $1/(c-\sqrt2s)^2$. Also
$$2(c-s/\sqrt2)^2-(c-\sqrt2s)^2=c^2-s^2=1,$$
so the proposed function satisfies the differential equation. Uniqueness follows coefficient by coefficient in the ring of formal power series over $\mathbb Q(\sqrt2)$: the constant term is fixed and the equation determines every successive coefficient. All denominators have nonzero constant term.

The even part is
$$\frac{M(x)+M(-x)}2
=\frac{c^2-s^2}{c^2-2s^2}
=\frac1{1-\sinh^2(\sqrt2x)}.$$

For the ordered partitions, the first block may have any odd size $k$, and choosing its labels leaves an arbitrary ordered odd-block partition of the remaining $n-k$ labels. Hence $b_n=\sum_{1\le k\le n,\ k\ {\rm odd}}\binom nk b_{n-k}$ for $n\ge1$. With $B(x)=\sum_{n\ge0}b_n x^n/n!$, this gives $B(x)=1+\sinh(x)B(x)$, or
$$B(x)=\frac1{1-\sinh x}.$$
This generating function is also recorded in OEIS A006154. Its even part equals
$$\frac{B(x)+B(-x)}2=\frac1{1-\sinh^2x}.$$
Replacing $x$ by $\sqrt2x$ and comparing the even parts gives
$$\sum_{n\ge0}m_{2n}\frac{x^{2n}}{(2n)!}
=\sum_{n\ge0}2^n b_{2n}\frac{x^{2n}}{(2n)!}.$$
Comparing coefficients proves the theorem. QED.

## Scope and credit

Credit Stephan for the conjecture and its correction, Foata and Han for the prior minimax-tree enumeration, and the OEIS A006154 contributors and earlier enumerative literature for the odd-block partition generating function. The proposed contribution is the explicit even-part comparison, a short consequence of known generating functions, not the underlying enumerations or a new general technique. The 2026 open marker is evidence of how the corrected problem was classified at that time, not proof of first discovery. No bijective proof is claimed. The exact finite verifier uses the two separate counting recurrences; the universal proof does not depend on these tests. See [source audit](../SOURCES.md) and [methodology](../METHODOLOGY.md).
