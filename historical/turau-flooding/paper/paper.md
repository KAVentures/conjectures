# Counterexamples to Turau's amnesiac flooding radius bound

Historical AI-assisted research note, reconstructed from the archived draft dated 27 August 2026. **Priority unresolved; not counted as a novel resolution.** A separate public formalization project reports a matching 24-vertex construction and a family; see SOURCES.md.

Turau (arXiv:2002.10752v4, Section 8) conjectures that for connected non-bipartite graphs,
$$k\operatorname{Flood}_k(G)\ge\operatorname{Rad}(G)+k-1.$$
Here simultaneous initiators send to all neighbors in round one, and subsequently each recipient sends to all neighbors except those from whom it received in the preceding round. The flooding time is the last nonempty transmission round; the optimum over size-$k$ source sets is $\operatorname{Flood}_k$.

**Theorem.** For integers $k\ge4$, $m\ge2$, take the path on $N=k(2m+1)$ vertices $v_0,\dots,v_{N-1}$. For each $0\le i<k$, put $a_i=m+i(2m+1)$ and add a vertex $z_i$ adjacent to $v_{a_i-1},v_{a_i},v_{a_i+1}$. Then
$$r_k(G)=m,\quad\operatorname{Flood}_k(G)=m+1,\quad
\operatorname{Rad}(G)=km+\lfloor k/2\rfloor.$$
The claimed inequality fails by $\lfloor k/2\rfloor-1>0$.

**Proof.** The added vertices do not shorten distances along the backbone: replace any two-step traversal through a gadget by a backbone walk of length at most two. Thus the endpoints are distance $N-1$ apart, giving radius at least $\lceil(N-1)/2\rceil$. A central backbone vertex $v_j$ is at distance $|j-a_i|$ from $z_i$ if $j\ne a_i$, and distance one otherwise. It therefore has eccentricity $\lceil(N-1)/2\rceil=km+\lfloor k/2\rfloor$.

The $k$ centers $S=\{v_{a_i}\}$ cover every vertex within distance $m$. A ball of radius $m-1$ contains at most $2m-1$ backbone vertices, whether centered on the backbone or at a gadget (in the latter case the backbone positions are contained in the interval of radius $m-1$ around $a_i$). Therefore $k$ such balls cannot cover the $k(2m+1)$ backbone vertices. This proves $r_k=m$. Turau's Theorem 4 gives $\operatorname{Flood}_k\ge r_k+1$ for non-bipartite graphs.

For the matching upper bound use Turau's auxiliary graph (Theorem 2). Add a virtual source adjacent to $S$, assign levels $1+d(x,S)$ to the original vertices, take two copies of the original graph, retain the virtual source only in the first copy, and replace edges between vertices of equal level by edges across the copies. All other edges stay within their respective copies. Flooding time equals the virtual source's eccentricity in this graph minus one.

The equal-level edges are exactly the two edges from each $z_i$ to $v_{a_i\pm1}$, and the backbone edges joining successive blocks at their outer ends. Every first-copy vertex has a shortest path using only level-changing edges, hence distance at most $m+1$ from the virtual source. In the second copy, denoted by primes, the path through $v_{a_i},z_i,v'_{a_i+1}$ and onward along the block reaches $v'_{a_i+s}$ in $s+2$ steps from the virtual source, for $1\le s\le m$. The left side is symmetric. The copied center is reached in four steps and the copied gadget in three, via $v_{a_i}$, $v_{a_i+1}$ and $z'_i$; the center follows from there. Since $m\ge2$, all copied vertices have distance at most $m+2$. Thus $\operatorname{Flood}_G(S)\le m+1$. The graph contains triangles, so the lower bound applies and equality follows.

Subtracting $k(m+1)$ from $km+\lfloor k/2\rfloor+k-1$ gives the asserted positive deficit. In particular $k=4,m=2$ gives 24 vertices, radius 10, optimal flooding time 3, and $12<13$. QED.

The original lower bound and bipartite auxiliary-graph characterization are Turau's results; this note applies them to the family. The finite direct simulation independently checks the witness without using the auxiliary graph. It does not replace the proof for all parameters.
