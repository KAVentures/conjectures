# A harmonious graph with no sequential labeling

**Research draft, 27 November 2026.** AI-generated mathematical argument and computational certificate, prepared at the direction of the repository maintainer. Human author approval, independent mathematical review and publication priority are not established.

## Statement

Gallian and Jungreis, *Labeling Books* (1988), p. 53, asked whether every harmonious graph admits a sequential labeling. For a connected simple graph with $q$ edges and at most $q$ vertices, harmonious means that an injection into $\mathbb Z_q$ induces distinct edge sums modulo $q$. Sequential means that an injection into $\{0,\ldots,q-1\}$ induces $q$ consecutive ordinary integer edge sums. We answer the stated question negatively.

**Theorem.** The graph obtained from $K_{100}$ by attaching 5,149 leaves to one vertex $u$ and one leaf to another vertex $v$ is harmonious but not sequential. It has 5,250 vertices and 10,100 edges.

## Harmonious labeling

Put $q=10100$. For $0\le i<100$, let $a_i$ be the representative in $[0,q-1]$ satisfying
$$a_i\equiv i\pmod{100},\qquad a_i\equiv 2^i-1\pmod{101}.$$
This is a translate of the classical Ruzsa modular Sidon construction (not new). The Chinese remainder theorem gives existence and uniqueness. The number 2 has order 100 modulo the prime 101: $2^{50}\equiv100$ and $2^{20}\equiv95$; the prime divisors of 100 are 2 and 5.

Write $A=\{a_i:0\le i<100\}$. If $a_i-a_j=a_k-a_l$ modulo $q$ with $i\ne j$ and $k\ne l$, reduction modulo 100 gives $i-j=k-l=d\ne0$ in $\mathbb Z_{100}$. Reduction modulo 101 then gives
$$2^j(2^d-1)=2^l(2^d-1).$$
Since $2^d\ne1$, cancellation gives $j=l$ and $i=k$. Thus nonzero ordered differences are unique. In particular all sums $a_i+a_j$ for $i<j$ are distinct modulo $q$ (and no such sum equals a double $2a_k$). Let $S$ be the set of these 4,950 sums and $R=\mathbb Z_q\setminus S$.

We have $a_0=0$, $a_1=1$, and $0\notin S$: if distinct elements summed to zero, neither could be zero and the two ordered differences $a_i-0$ and $0-a_j$ would coincide. Also $A\setminus\{0\}\subset S$ by adding $a_0$. Direct substitution gives $a_{12}=5812$, $a_{87}=4287$, so $10099\in S$. It is not in $A$: its residue modulo 100 is 99, while its residue modulo 101 is 100; $2^{99}-1\equiv50\pmod{101}$.

Label the clique with $A$, using 0 at $u$ and 1 at $v$. Label the leaves at $u$ with $R\setminus\{0\}$, and the leaf at $v$ with 10099. These labels are pairwise distinct. Their induced edge residues partition $\mathbb Z_q$ into $S$, $R\setminus\{0\}$, and $\{0\}$, respectively. The graph is therefore harmonious.

## Integer obstruction

A weak Sidon set has distinct sums of unordered pairs of distinct elements. The following finite bound is an elementary instance of the classical short-difference technique of Lindström, Ruzsa and Kayll (see sources).

**Lemma.** No weak Sidon set of 98 integers has diameter at most 5,049.

**Proof.** Write $x_1<\cdots<x_{98}$ and $L=x_{98}-x_1$. Count the multiset $D$ of positive differences $x_{i+h}-x_i$ for $1\le h\le10$ and $1\le i\le98-h$. There are 925 entries. Two distinct occurrences of a positive difference cannot have disjoint endpoints, for $b-a=d-c$ would imply $b+c=d+a$. If they share an endpoint they must be consecutive steps of a three-term arithmetic progression. Three distinct occurrences of the same difference are impossible: ordering their starting points, the first and third intervals have disjoint endpoints (each pair would otherwise have to share an endpoint, which is impossible for three intervals of the same positive length). Further, a midpoint cannot support two distinct three-term progressions since their distinct endpoint pairs would have equal sum. Hence at most 98 values in $D$ occur twice, and at least 827 distinct positive values occur. Therefore
$$\sum_{d\in D}d\ge 827\cdot828/2=342378.$$
For a fixed $h$, telescoping gives
$$\sum_{i=1}^{98-h}(x_{i+h}-x_i)=\sum_{i=99-h}^{98}x_i-\sum_{i=1}^{h}x_i\le hL.$$
Summing over $h$ yields $\sum_{d\in D}d\le55L\le277695$, a contradiction. QED.

Now suppose the graph had a sequential labeling, and order the clique labels $b_1<\cdots<b_{100}$. The pair sums in this clique are distinct, and the largest and smallest belong to the same interval of $q$ consecutive integers. Thus
$$2(b_{99}-b_2)\le b_{100}+b_{99}-b_1-b_2\le10099.$$
The 98 interior labels would constitute a weak Sidon set of diameter at most 5,049, contrary to the lemma. This argument even excludes arbitrary distinct integer vertex labels with consecutive edge sums, not only labels in $[0,q-1]$. QED.

## Scope

This resolves the stated general question if the argument survives review. It does not resolve the Graham–Sloane harmonious-tree conjecture. The witness is not claimed minimal. The number-theoretic ingredients are established methods; the proposed contribution is their combination into this explicit graph counterexample. No exhaustive graph enumeration or floating-point argument is required. See SOURCES.md and METHODOLOGY.md for attribution and limits.
