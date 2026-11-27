# Bounded-error linearity for greedy difference permutations

**Research draft, 27 November 2026.** Complete candidate proof of Hegarty and Larsson's Conjecture 6.4 (2006); priority and independent review unconfirmed. See [source audit](../SOURCES.md).

## Statement

Fix positive integers $m,p,k$. At each positive integer $n$, define $\pi(n)$ to be the least unused positive integer, additionally requiring when $k\mid n$ that $\pi(n)-n$ be divisible by $m$ and that its signed value have been used at fewer than $p$ earlier constrained positions. This is the original authors' permutation $\pi^{k}_{m,p}$. Define $A=\{n:k\mid n,\ \pi(n)\ge n\}$, $B=\{n:k\mid n,\ \pi(n)<n\}$, $C=\{n:k\nmid n\}$, and $D=B\cup C$. Put $h=m/p$, $\delta=1/k$, and $F(n)=|A\cap[1,n]|$, $G(n)=|B\cap[1,n]|$.

The original conjecture asks for a uniform bound on the distance of $\pi(n)$ from one of the two integer parts $\lfloor Ln\rfloor,\lfloor ln\rfloor$, where $L,l$ are the asymptotic slopes from their Theorem 3.3.

**Theorem.** Define
$$L=\frac{1-\delta+h\delta+\sqrt{(1-\delta+h\delta)^2+4\delta}}2,\quad l=L-h\delta,\quad \alpha=(L-1)/h.$$
Then $F(n)=\alpha n+O(1)$ and
$$\pi(n)=\begin{cases}Ln+O(1),&n\in A,\\ln+O(1),&n\in D.\end{cases}$$
All constants may depend on the fixed parameters but not on $n$. These slopes agree with Theorem 3.3 of the original paper (substitute $r=s=p/m$). In particular this proves Conjecture 6.4.

## Proof

### 1. Earlier results and exact difference formulas

Use Hegarty–Larsson Proposition 3.1(i),(ii) and the permutation property on p. 5: $\pi$ is increasing separately on $A$ and $D$, and the prescribed finite-multiplicity difference multiset is exhausted in monotone order on the two constrained branches. Thus $A,B$ are infinite; enumerating them as $a_i,b_i$,
$$\pi(a_i)=a_i+m\lfloor(i-1)/p\rfloor,\qquad
\pi(b_i)=b_i-m\lceil i/p\rceil.$$
In particular
$$\pi(n)=n+hF(n)+O(1)\ (n\in A),\qquad \pi(n)=n-hG(n)+O(1)\ (n\in B),\qquad F(n)+G(n)=\lfloor\delta n\rfloor.$$
All these facts are prior work or immediate consequences of it.

### 2. Local image density and bounded gaps in the branches

Let $Y_i=\pi(a_i)$. Since $a_j-a_i\ge k(j-i)$, the difference formula gives $Y_j-Y_i\ge(k+h)(j-i)-m$ for $j>i$. For every integer interval $I$ of length $t$ (endpoint conventions alter counts by at most a constant),
$$|\pi(A)\cap I|\le t/(k+h)+O(1),\qquad
|\pi(D)\cap I|\ge \rho t-O(1),\quad \rho=1-1/(k+h)>1-\delta.$$
The second follows by complementarity of images. In particular consecutive elements of $\pi(D)$ have uniformly bounded gaps.

An interval with no element of $A$ consists entirely of $D$ positions. On such an interval, integer strict monotonicity gives $\pi(v)-\pi(u)\ge v-u$ for $u<v$. If both belong to $B$, the nonincreasing negative differences also give $\pi(v)-v\le\pi(u)-u$. Equality follows. Hence all constrained positions in the interval use the same negative difference; there are at most $p$ of these, so the interval has length $O(1)$. Thus $A$ has bounded gaps.

To prove the corresponding assertion for $B$, consider an interval $(b,n]$ without $B$ positions, where $b\in B$ is the preceding one, or $b=0$ before the first such position (set $\pi(0)=0$). Let $d_*>0$ be the magnitude of the next unused strictly negative constrained difference. By the exact difference formula, $d_*$ is constant during the interval and $d_*\le b-\pi(b)+m$, including the initial case. At a constrained position $t$ in the interval, the candidate $z_t=t-d_*$ therefore satisfies
$$z_t\ge\pi(b)+(t-b)-m.$$
Let $U_t$ be the greatest image of an earlier $D$ position (or zero if none). The number of earlier $D$ positions strictly between $b$ and $t$ is at most $(1-\delta)(t-b)+O(1)$, as they must be unconstrained. By increasing order on $D$, the number of $D$ images in $(\pi(b),U_t]$ is exactly that number when $b>0$, and also when $b=0$ with the zero convention. The lower density bound gives
$$U_t\le\pi(b)+\frac{1-\delta}{\rho}(t-b)+O(1).$$
Since $(1-\delta)/\rho<1$, for every such $t$ with $t-b$ sufficiently large, $z_t>U_t\ge0$. This candidate has available quota and is strictly smaller than $t\le\pi(t)$ (since $t\in A$). By greediness it must already have been used. It cannot be an earlier $D$ image, so it belongs to $\pi(A)$. The candidates for these multiples of $k$ form an arithmetic progression in an interval of length at most $n-b+O(1)$, with at least $\delta(n-b)-O(1)$ distinct elements. The upper image-density bound gives at most $(n-b)/(k+h)+O(1)$ elements of $\pi(A)$ there. Because $\delta>1/(k+h)$, $n-b=O(1)$. This proves bounded gaps for $B$.

For $n\in D$ after the first $B$ position, let $b$ be the greatest $B$ position at most $n$. We have $n-b=O(1)$. Since the consecutive images of $D$ have bounded gaps and there are at most $n-b$ intervening indices in $D$, also $\pi(n)-\pi(b)=O(1)$. Together with the exact formula at $b$ and the Lipschitz bound $|F(n)-F(b)|\le n-b$, this yields
$$\pi(n)=(1-h\delta)n+hF(n)+O(1)\quad(n\in D).$$
Finitely many initial positions can be absorbed in the error constant.

### 3. The counting identity and a strict contraction

The positive root $L$ satisfies $L^2-(1-\delta+h\delta)L-\delta=0$, so $L>1$ and
$$l=L-h\delta=1-\delta+\delta/L,\qquad 0<l<1,\quad 0<\alpha<\delta.$$
Also $l=1-h\delta+h\alpha$ and
$$(1-\alpha)L=l(L-\alpha).$$
For the last identity, $L(1-l)=\delta(L-1)$ and $L-l=h\delta$ imply $L(1-l)=\alpha(L-l)$.

For sufficiently large $n\in A$, put $y=\pi(n)$ and choose the greatest $j\in D$ with $\pi(j)\le y$. This exists by bounded image gaps and infinite $D$, and $\pi(j)=y+O(1)$. Counting the images in $[1,y]$ gives exactly
$$j-F(j)=y-F(n),$$
since $\pi$ is a permutation and each branch is increasing.

Set $E(n)=F(n)-\alpha n$. The two branch formulas and the counting identity give
$$y=Ln+hE(n)+O(1),$$
$$lj+hE(j)=Ln+hE(n)+O(1),$$
$$(1-\alpha)j-E(j)=(L-\alpha)n+(h-1)E(n)+O(1).$$
Multiply the last line by $l$ and eliminate $lj$ using the previous line. The linear terms cancel, leaving
$$(h(1-\alpha)+l)E(j)=(h(1-\alpha)+l-hl)E(n)+O(1).$$
Writing $H=1+h(1-\delta)=h(1-\alpha)+l$, we have $H-hl=1-h\delta/L=l/L$. Hence
$$E(j)=qE(n)+O(1),\qquad q=\frac{l}{LH}\in(0,1).$$

### 4. Extend the contraction to every index

Consecutive $A$ indices have bounded gaps, and by the exact difference formula their images also have bounded gaps. The map $n\mapsto j(n)$ defined above is nondecreasing and unbounded on $A$. For consecutive $A$ indices, the number of intervening $D$ images is bounded by the gap between the corresponding $y$ values. Since $D$ indices have bounded gaps (they include $B$), the distinct indices in the range of $j$ have bounded gaps as well.

For every $j\in D$, $\pi(j)\le j$: on $B$ this is definitional, and on $C$ it follows since at most $j-1$ positive integers have been used. Therefore
$$j(n)\ge\pi(j(n))=n+hF(n)+O(1)>n$$
for all sufficiently large $n\in A$, because $A$ is infinite and $F(n)\to\infty$.

Given sufficiently large $N$, take a range value $j(n)\le N$ with $N-j(n)=O(1)$, choosing $n$ sufficiently large that $n<j(n)$. Since $F$ changes by at most one per step, $E(N)=E(j(n))+O(1)$. The contraction implies
$$|E(N)|\le q|E(n)|+K,\qquad n<N,$$
with a uniform constant $K$. Strong induction, starting with a bound $M$ for the finite initial segment and taking $M\ge K/(1-q)$, gives $|E(N)|\le M$ for all $N$. This proves the claimed counting discrepancy. Substitution in the two branch formulas completes the theorem. Replacing linear functions by their floors changes the bound by less than one. QED.

## Contribution and limitations

Hegarty and Larsson's Proposition 3.1 and Theorem 3.3 are essential prior results. Their asymptotic proof already uses a fixed-point contraction on normalized densities; the contribution proposed here is a uniform bounded-gap argument and a contraction on the *unnormalized* counting error. The case $k=1$ is covered by prior approximate-linearity work of Fraenkel and Peled, and the original paper handles $(m,p,k)=(1,1,2)$. No claim of novelty is made for those cases or the asymptotic slopes. No current authoritative open-problem marker was obtained for the full three-parameter statement. Priority and independent review remain pending. The theorem does not claim optimal constants.

The verifier uses the original difference formulas as a fast generator and cross-checks its first 200 terms per triple against a literal independent greedy search. Integer square root inequalities give exact branch-floor comparisons. Observed finite errors do not establish the theorem. See [methodology](../METHODOLOGY.md).
