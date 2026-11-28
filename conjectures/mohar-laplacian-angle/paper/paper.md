# A ten-vertex counterexample to Mohar's 2001 Laplacian-angle conjecture

**Status:** Complete candidate counterexample to the literal statement of Conjecture 2; priority and independent human review pending. AI-assisted research draft, 28 November 2026.

## Target and result

Bojan Mohar, *Are planar graphs characterized by their Laplacian spectrum?*, revised 14 December 2001, [Conjecture 2](https://www.sfu.ca/~mohar/Problems/P0202PlanarSpectralReconstruction.html), asserts that Laplacian eigenvalues and angles determine 3-connected planar graphs up to isomorphism. The squared angle at vertex v for eigenvalue λ is the diagonal entry at v of the orthogonal spectral projector onto the λ-eigenspace. We exhibit two nonisomorphic 3-connected planar simple graphs with identical eigenvalues and projector diagonals, under the same vertex labeling.

## Construction

Let X={0,1,2,3}, Y={4,5,6,7,8,9}. Associate Y in order with the two-element subsets 01,02,03,12,13,23 of X. Define G by joining each Y vertex to its associated pair and H by joining it to the complementary pair. In both graphs add exactly the five edges 46,47,48,56,59 within Y. No other edges are present. Both graphs have 10 vertices and 17 edges.

| Vertex | Neighbors in G within Y | Neighbors in H within Y |
|---|---|---|
|0|4,5,6|7,8,9|
|1|4,7,8|5,6,9|
|2|5,7,9|4,6,8|
|3|6,8,9|4,5,7|

### Planarity

Before adding the five edges, each graph is a once-subdivided K4. For each of the five added edges, the two associated pairs intersect in exactly one element; their complements also intersect in exactly one element. Thus their corresponding original K4 edges share a vertex and lie on a common triangular face of the tetrahedral embedding. Add the edges inside those faces. Within any face, the only possible additions connect the three edge-subdivision vertices, so all additions can be drawn without crossing. Both graphs are planar. Explicit genus-zero rotation systems are additionally checked in verify.py.

### 3-connectivity

Delete at most two vertices. If no X vertex is deleted, the surviving X vertices remain connected via the paths of K4 minus at most two edges, and each remaining Y vertex has a surviving X neighbor. If one X is deleted, the three surviving X vertices remain connected via a triangle minus at most one edge, and each surviving Y vertex still has an X neighbor. If two X vertices are deleted, the two remaining X vertices are joined by their subdivided K4 edge; exactly one Y vertex has lost both X neighbors. All Y vertices have at least one neighbor in Y (as seen from the five added edges). That exceptional vertex has a surviving Y neighbor that has an X neighbor. The graph remains connected in all cases. Both graphs are 3-connected.

### Nonisomorphism

In H, vertex 0 has degree 3 and all three neighbors 7,8,9 have degree 3. In G every degree-3 vertex has a neighbor of degree at least 4: vertices 0,1,7,8 are adjacent to 4, vertex 2 to 5, vertex 3 to 6, and vertex 9 to 5. Thus G and H cannot be isomorphic.

### Laplacian similarity

Write B for the 4-by-6 pair-incidence matrix and J for an all-ones matrix of the indicated dimensions. Every column of B sums to 2 and every row sums to 3. Let L be the Laplacian of G. The Y-by-Y block C is identical in G and H, because each Y vertex has exactly two X neighbors in both. Consequently

    L = [[3I_4, -B], [-B^T, C]].

Let R=(1/2)J_4-I_4 and Q=diag(R,I_6). Then R is a symmetric orthogonal involution and RB=J_{4,6}-B. Hence the Laplacian M of H satisfies M=QLQ. This is a Godsil–McKay-type switching, not a claim of invention of the switching method.

### Equality of all vertex angles

Let U be the span of the indicator vectors 1_X and 1_Y. Since every X vertex has three Y neighbors and every Y vertex has two X neighbors, L1_X=3*1_X-2*1_Y and L1_Y=-L1_X. Thus U is invariant under L, and since L is symmetric U-perp is also invariant. Every orthogonal spectral projector P of L preserves both spaces (each projector is a polynomial in L).

For x in X write e_x=u+w, with u=(1/4)1_X in U and w=e_x-u in U-perp. Then Qe_x=u-w. The spectral projector for the corresponding eigenvalue of M is QPQ. Its diagonal at x is

    (u-w)^T P (u-w) = u^T P u + w^T P w
                    = (u+w)^T P (u+w) = e_x^T P e_x,

because the cross terms vanish. For y in Y, Qe_y=e_y, so the diagonal equality is immediate. Therefore every spectral projector has identical diagonal entries label by label. The eigenvalues and angles agree exactly. This completes the disproof. ∎

## Exact verification

The shared Laplacian characteristic polynomial is

    t^10 - 34t^9 + 501t^8 - 4190t^7 + 21861t^6 - 73570t^5
    + 159181t^4 - 212830t^3 + 159112t^2 - 50560t.

Run python3 verify.py (standard library only). It checks the explicit rotation systems, all 112 connectivity cases using both reachability and exact upstream constraint certificates, integer-scaled orthogonal similarity, vertex moments for k=0..10, and characteristic polynomial by Newton identities. The engine is used for certificate replay, not claimed to have invented switching. The optional search.py records discovery; it requires NumPy and NetworkX and uses modular moments as a filter, not as proof. Its integer products are safe for this small degree bound.

## Scope

This witness is not cubic and does not resolve Mohar's separate Conjecture 1 or the narrower fullerene problem. No claim is made of smallest possible order or publication priority. See [source audit](../SOURCES.md) and [methodology](../METHODOLOGY.md).
