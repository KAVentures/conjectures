# No pure sublinear power law for higher-order Conway recurrences

**Research draft, 27 November 2026.** Complete candidate disproof of the dated asymptotic conjecture of Benoît Cloitre in OEIS A087817. Publication priority and independent review remain unconfirmed.

## Abstract

Roger L. Bagula's 2003 recurrence, recorded in OEIS A087817, is defined by two initial ones and a depth-three composition term. In 2004 Benoît Cloitre conjectured that its growth was asymptotic to a power of the index with exponent approximately 0.677. We prove that no pure sublinear positive power law, even with an arbitrary positive leading constant, is possible at any fixed composition depth at least two. The argument telescopes exact recurrence identities along a descending chain, avoiding differentiation of an asymptotic equivalence or assumptions on monotonicity.

## Definition and theorem

For an integer $d\ge2$ let $a=a_d$ be the integer sequence
$$a(1)=a(2)=1,\qquad
a(n)=a^{\circ d}(n-1)+a(n-a(n-1))\quad(n\ge3),$$
where $a^{\circ d}$ denotes $d$-fold function composition.

**Theorem.** There do not exist constants $C>0$ and $0<\alpha<1$ for which $a_d(n)\sim Cn^\alpha$.

The depth-three case is precisely A087817, so this disproves the conjectured asymptotic in the comment dated 5 June 2004.

## Proof

**Well-definedness.** For all integers $n\ge2$, $1\le a(n)\le n-1$. At $n=2$ this holds. Given the earlier terms, $b=a(n-1)$ lies in $[1,n-2]$. Every iterate starting at $b$ stays in $[1,b]$, since $a(j)\le j$ for all known $j\ge1$. The argument $n-b$ lies in $[2,n-1]$. Thus the recurrence uses only known positive indices and gives $1\le a(n)\le b+(n-b-1)=n-1$, completing induction.

**Composition asymptotics.** Suppose $a(n)\sim Cn^\alpha$ with $C>0$ and $0<\alpha<1$. Every fixed iterate tends to infinity, and by induction on $d$,
$$a^{\circ d}(n)\sim K n^{\alpha^d},\qquad K=C^{1+\alpha+\cdots+\alpha^{d-1}}.$$
Consequently $a^{\circ d}(n-1)\sim K n^{\alpha^d}$.

**Descending chain.** For an integer $N$ tending to infinity, set $x_0=N$ and, while $x_j>N/2$, set $x_{j+1}=x_j-a(x_j-1)$. Let $J$ be the first index with $x_J\le N/2$. This exists since the steps are positive integers (take $N\ge6$). Uniformly for $0\le j<J$, $x_j\in(N/2,N]$ and
$$h_j=x_j-x_{j+1}=a(x_j-1)=Cx_j^\alpha(1+o(1)).$$
Here and below uniformity follows from the ordinary asymptotic equivalences on all indices at least $N/2-1$; the little-oh terms have suprema tending to zero. Since $h_j=O(N^\alpha)=o(N)$ uniformly, the final overshoot gives $x_J=N/2+O(N^\alpha)$, so $x_J/N\to1/2$ and $x_J\to\infty$.

The recurrence gives the exact equality
$$a(x_j)-a(x_{j+1})=a^{\circ d}(x_j-1).$$
Write $g(x)=Cx^\alpha$ for real $x>0$. By the mean value theorem, with $\xi_j$ between $x_{j+1}$ and $x_j$,
$$g(x_j)-g(x_{j+1})=C\alpha \xi_j^{\alpha-1}h_j
=C^2\alpha x_j^{2\alpha-1}(1+o(1)),$$
uniformly because $h_j/x_j=O(N^{\alpha-1})$. These differences are positive. Therefore the ratios
$$R_j=\frac{a(x_j)-a(x_{j+1})}{g(x_j)-g(x_{j+1})}
=\frac{C^{\alpha+\cdots+\alpha^{d-1}-1}}{\alpha}
x_j^{\alpha^d-2\alpha+1}(1+o(1))$$
also obey a uniform asymptotic.

**Telescoping comparison.** The weighted average of the $R_j$ with positive weights $g(x_j)-g(x_{j+1})$ equals exactly
$$\frac{a(N)-a(x_J)}{g(N)-g(x_J)}.$$
By the assumed equivalence and $x_J/N\to1/2$, both numerator and denominator are asymptotic to $CN^\alpha(1-2^{-\alpha})>0$. Hence this weighted average tends to 1.

If $\alpha^d-2\alpha+1$ is positive, all the $R_j$ tend uniformly to infinity; if it is negative, all tend uniformly to zero. Either contradicts the limiting average of 1. Thus
$$\alpha^d=2\alpha-1.$$
For $0<\alpha<1$ this gives
$$\alpha+\cdots+\alpha^{d-1}
=\frac{\alpha-\alpha^d}{1-\alpha}=1.$$
Substitution into the formula for $R_j$ yields $R_j\to1/\alpha$ uniformly, independent of $C$. Their weighted average must therefore tend to $1/\alpha$. Comparing with the limit 1 forces $\alpha=1$, a contradiction. QED.

## Consequences and limitations

For $d=3$, the exponent condition alone would give $\alpha^3-2\alpha+1=(\alpha-1)(\alpha^2+\alpha-1)=0$, so the only sublinear root is $(\sqrt5-1)/2$. The leading-constant condition rules out even that root. For $d=2$ the exponent equation has no sublinear root in the first place.

The theorem does not determine the true growth rate, does not exclude asymptotics containing a slowly varying factor, and does not rule out convergence of $\log a(n)/\log n$ to a sublinear value. It is important to distinguish a pure power asymptotic from these weaker notions. No finite computation is necessary for the proof.

## Reproduction and attribution

The recurrence originates with Roger L. Bagula (5 October 2003, OEIS A087817), and the conjecture with Benoît Cloitre (5 June 2004). Higher fixed depths already appear in OEIS A087836 and A107436, and depth two is the classical Hofstadter–Conway sequence A004001. Neither the sequence nor its higher-depth generalizations are claimed as original here. The proposed contribution is the descending-chain telescoping comparison yielding a simultaneous exponent and constant obstruction. The proof and code were generated with ChatGPT under human research direction; independent review and priority confirmation are pending.

The exact verifier generates one million terms at each depth 2–5, cross-checks literal nested formulas for initial terms, checks the A087817 prefix, and verifies descending-chain telescopes. These tests are illustrative and do not establish the universal asymptotic theorem. See [SOURCES.md](../SOURCES.md) and [METHODOLOGY.md](../METHODOLOGY.md).
