# Edge-graceful disjoint unions of even-regular graphs

**Research draft — 27 November 2026.** A complete candidate proof of Riskin and Weidman's Conjecture 1 (2006); priority and independent review remain unconfirmed. See [source audit](../SOURCES.md) and [methodology](../METHODOLOGY.md).

## Abstract

Riskin and Weidman established odd-copy closure for even-regular edge-graceful graphs under a coprimality hypothesis or a striation hypothesis. We give a direct construction for arbitrary edge-graceful base labelings and arbitrary 2-factorizations. The construction partitions the new labels into consecutive blocks, one per original edge, and orders the blocks forwards or backwards across copies according to a balanced sign assignment on the factors. The parity obstruction in the converse was already established by Riskin and Weidman.

## Statement and background

A finite loopless multigraph with $p\ge1$ vertices and $q$ edges is edge-graceful if it admits a bijection $f:E(G)\to\{1,\ldots,q\}$ whose incident sums are distinct modulo $p$. Parallel edges are treated as individually distinguishable edges. The notation $kG$ means the disjoint union of $k$ copies of $G$. Riskin and Weidman's Conjecture 1, in their preprint posted 9 May 2006, asks for odd-copy closure of $2r$-regular edge-graceful graphs.

**Theorem.** For every integer $r\ge1$, every finite nonempty loopless $2r$-regular edge-graceful multigraph $G$, and every positive integer $k$, the graph $kG$ is edge-graceful if and only if $k$ is odd.

Only sufficiency is the proposed new result; necessity is Lemma 2 of the original paper. If degree zero is allowed, an edge-graceful edgeless graph must have exactly one vertex, so the positive-degree hypothesis is essential (the conjecture is understood in the positive-degree setting of the original theorems).

## Proof of sufficiency

Fix an arbitrary edge-graceful labeling $f$ of $G$. Write $p=|V(G)|$ and $q=rp=|E(G)|$. By Petersen's classical 2-factorization theorem, decompose the edge set into spanning 2-factors $F_1,\ldots,F_r$. For completeness, orient an Euler circuit in each connected component; each vertex then has $r$ incoming and $r$ outgoing edges. Splitting each vertex into a left and right copy, directed edges form an $r$-regular bipartite multigraph. Hall's theorem and repeated deletion of a perfect matching decompose it into $r$ perfect matchings. On identifying the vertex copies, each matching gives a spanning directed cycle cover and hence a 2-factor, allowing length-two cycles of parallel edges.

Let $a=\lfloor r/2\rfloor+1$ and $b=r-a$. Give the first $a$ factors positive sign and the remaining $b$ factors negative sign. Each vertex meets exactly $2a$ positive and $2b$ negative edges. The difference $a-b$ is 1 for odd $r$ and 2 for even $r$. In particular, $\gcd(2(a-b),k)=1$ when $k$ is odd.

Index copies by $t=0,\ldots,k-1$. Define
$$
L(e,t)=
\begin{cases}
k(f(e)-1)+t+1,&e\text{ positive},\\
k(f(e)-1)+k-t,&e\text{ negative}.
\end{cases}
$$
For each fixed edge $e$ the labels of its copies are exactly the $k$ consecutive integers from $k(f(e)-1)+1$ to $kf(e)$. The blocks partition $1,\ldots,kq$, so $L$ is bijective.

Let $S(v)=\sum_{e\ni v}f(e)$ be the original integer vertex sum. The new integer sum is
$$
W(v,t)=k(S(v)-2r)+2(a-b)t+2a+2bk.
$$
Suppose $W(v,t)\equiv W(w,u)\pmod{kp}$. Reduction modulo $k$ gives $2(a-b)(t-u)\equiv0\pmod k$. Since $2(a-b)$ is a unit modulo odd $k$, and the copy indices are in $[0,k-1]$, we have $t=u$ (also immediate for $k=1$). The original congruence now implies $S(v)\equiv S(w)\pmod p$, so $v=w$ by edge-gracefulness of $f$. Therefore all $kp$ vertex residues are distinct, proving sufficiency. QED.

## Known necessity (Riskin–Weidman, Lemma 2)

For any edge-graceful graph on $N$ vertices and $M$ edges, double-counting incident sums gives Lo's congruence
$$M(M+1)\equiv N(N-1)/2\pmod N.$$
If $k$ is even then $N=kp$ is even and $M=rN$; the left side is zero and the right side is $N/2$ modulo $N$, impossible. This is the original authors' necessity argument, included only for completeness. QED.

## Scope and relationship to prior work

Theorem 2 of Riskin–Weidman uses copy-based shifts and assumes $\gcd(r,kp)=1$. Their Theorem 3 already uses positive and negative factor shifts under the additional striation assumption (each factor's labels represent all residues modulo $p$). Thus the signed-factor idea is theirs, not claimed new here. The proposed contribution is to allocate a consecutive block to each original edge and apply forward/reverse ordering within that block. This makes copy indices distinguishable modulo $k$ first, eliminating the need for striation or the coprimality condition on $r$. No claim is made to resolve their separate Conjecture 2 about striæform graphs, nor any conjecture asserting every even-regular graph is edge-graceful.

The proof is analytical; finite exact-integer checks accompany it but are not the basis for the universal result. The checker verifies actual edge labels and vertex residues, including parallel edges, disconnected bases, and supplied factorizations not satisfying the striation property. Non-striation of a particular labeling/factorization does not establish that the graph admits no striation whatsoever.

## References

1. A. Riskin and G. Weidman, *On edge graceful labelings of disjoint unions of 2r-regular edge graceful graphs*, Bull. Inst. Combin. Appl. 52 (2008), 45–50; [arXiv:math/0605234](https://arxiv.org/abs/math/0605234), posted 9 May 2006, Conjecture 1, Theorems 2–3, Lemma 2.
2. S. P. Lo, *On edge graceful labelings of graphs*, Congressus Numerantium 50 (1985), 231–241.
3. J. Petersen, *Die Theorie der regulären Graphs*, Acta Mathematica 15 (1891), 193–220.
4. P. Hall, *On representatives of subsets*, Journal of the London Mathematical Society s1-10 (1935), 26–30.
5. J. A. Gallian, *A Dynamic Survey of Graph Labeling*, Electronic Journal of Combinatorics, DS6, 29th ed. (6 November 2026), §7.3, p. 313, ref. 3181. [Official PDF](https://www.combinatorics.org/ojs/index.php/eljc/article/download/DS6/pdf/0).
