# Congruence obstructions for total and middle graphs of pendant cycles

**Conditional research note — not a certified resolution of the 1999 conjectures.** The theorem below is unconditional for the explicit standard definitions. Its identification with the original authors' precise conjectures is unresolved: the original full text was not accessible, and the reported cycle result conflicts with the usual total-graph interpretation. See [source audit](../SOURCES.md).

## Definitions

For a finite simple graph $H$ with $N$ vertices and $M$ edges, assign the labels $1,\ldots,M$ bijectively to edges. Write $s(v)$ for the sum of labels incident with $v$. An edge-magic labeling in the Lee–Seah–Tan sense requires all $s(v)$ to be equal modulo $N$; an edge-graceful labeling in Lo's sense requires the residues $s(v)$ to be distinct. These are not edge-magic total labelings of vertices and edges.

For a simple graph $G$, the standard total graph $T(G)$ has vertex set $V(G)\sqcup E(G)$, joining original adjacent vertices, incident vertex-edge pairs, and adjacent original edges. The middle graph $B(G)$ deletes the original vertex-vertex edges from $T(G)$.

## Theorem

For every integer $p\ge4$, let $G_p$ be a cycle of length $p-1$ with a single pendant edge. Neither $T(G_p)$ nor $B(G_p)$ admits an edge-magic or edge-graceful labeling.

**Proof.** Double counting gives
$$\sum_{v\in V(H)}s(v)=M(M+1).$$
For an edge-magic labeling this is divisible by $N$ (Lee, Seah and Tan, 1992). For an edge-graceful labeling it is congruent to $N(N-1)/2$ modulo $N$ (Lo, 1985). These are classical necessary conditions, not new results.

$G_p$ has $p$ vertices, $p$ edges and degree multiset $3,1,2,\ldots,2$. Hence $\sum_v\binom{d(v)}2=p+1$. The total and middle graphs have $N=2p$ vertices and, respectively, $M=3p+(p+1)=4p+1$ and $M=2p+(p+1)=3p+1$ edges. In the total graph,
$$M(M+1)=(4p+1)(4p+2)\equiv2\pmod{2p}.$$
In the middle graph,
$$M(M+1)\equiv(p+1)(p+2)\equiv
\begin{cases}2,&p\text{ odd},\\p+2,&p\text{ even}\end{cases}\pmod{2p},$$
because $p^2\equiv p$ for odd $p$ and $p^2\equiv0$ for even $p$. Neither residue is 0 or $p$ modulo $2p$ for $p\ge4$. But those are respectively the required magic and graceful residues. This proves the theorem. QED.

Under either of these two specified graph operations, the odd order $p=5$ disproves the literal positive magic assertion and the even order $p=4$ disproves the literal positive graceful assertion.

## Why historical interpretation is unresolved

Gallian's survey reports that Lee, Tong and Seah (1999) conjectured magicness exactly for odd $p$ and gracefulness exactly for even $p$ for total graphs of $(p,p)$ graphs, and verified the cycle cases. However the standard total graph of $C_p$ has $N=2p$ and $M=4p$; Lo's condition fails for every $p\ge3$, since $M(M+1)\equiv0$ but $N(N-1)/2\equiv p$. In contrast, the middle graph of $C_p$ has $M=3p$, so its product is congruent to $p$ for even $p$ and 0 for odd $p$, consistent with the reported *necessary* conditions. This observation does not establish that the authors used the middle graph or that their cycle constructions were correct. A missing restriction, nonstandard graph operation, or error in the reported statement could account for the conflict. Until the original full text is checked, do not claim a verified resolution of the original conjecture.

## Contribution and reproducibility

The contribution recorded here is the explicit application of the old necessary conditions to pendant cycles for both specified operations, together with a source-consistency observation. It is not a new congruence theorem. The accompanying checker constructs the graphs directly and tests exact edge counts and residues for orders 4–100 and the cycle discrepancy for orders 3–100. The general result is the elementary proof above, not the finite checks. No independent review or publication-priority claim is made.
