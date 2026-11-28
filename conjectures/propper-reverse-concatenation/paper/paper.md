# Prime-power divisibility of reverse concatenations

**Research draft — 28 November 2026.** Complete candidate proof of Ryan Propper's conjecture dated 29 July 2005 in OEIS A077183. Independent review and publication priority remain unconfirmed.

## Statement

For an integer base $b\ge2$, let $R_b(k)$ be the base-$b$ integer obtained by concatenating the ordinary digit representations of $k,k-1,\ldots,1$ in that order. Propper conjectured that every prime with prime index greater than three divides some decimal reverse concatenation (equivalently, A077183 has a positive entry for every index greater than three).

**Theorem.** For every prime $p$ and integer $e\ge1$, there exist infinitely many positive $k$ with $p^e\mid R_b(k)$ if and only if $p\nmid b$.

## Proof

Write $\ell_b(i)$ for the digit length of $i$, and $L(k)=\sum_{i=1}^k\ell_b(i)$ with $L(0)=0$. Set $R_b(0)=0$. Prepending the digits gives
$$R_b(k)=R_b(k-1)+kb^{L(k-1)}.$$
This recurrence and its summed form are classical; see Alexander (2001). In a block of $d$-digit integers, set $A=b^{d-1}$, $r=b^d$ and $U=b^{L(A-1)}$. Then
$$R_b(A-1+t)=R_b(A-1)+U\sum_{i=0}^{t-1}(A+i)r^i,\qquad 0\le t\le(b-1)b^{d-1}.\tag{1}$$
Work modulo $M=p^e$, assuming $p\nmid b$ so $U$ is a unit.

### Case 1: $p\nmid b(b-1)$

Here $p$ is odd. Choose arbitrarily large digit lengths $d=p^{e-1}(1+j(p-1))$ for integers $j\ge0$. With $T=p-1$, Euler's theorem implies $r^T\equiv1\pmod M$, and Fermat's theorem gives $r\equiv b\not\equiv1\pmod p$ (since $p^{e-1}\equiv1\pmod{p-1}$). Thus $r-1$ is a unit modulo $M$. The geometric sum and its weighted counterpart satisfy
$$\sum_{i=0}^{T-1}r^i\equiv0,\qquad (r-1)\sum_{i=0}^{T-1}ir^i\equiv T\pmod M.$$
The second identity follows by subtracting the two shifted sums, using $r^T\equiv1$ and the first identity.

Subtracting (1) at $t$ from (1) at $t+T$ gives, whenever both are in the block,
$$R_b(A-1+t+T)-R_b(A-1+t)\equiv Ur^t T/(r-1)\pmod M.$$
Division denotes multiplication by the modular inverse. This difference is a unit and is unchanged when $t$ increases by $T$. Thus for $t=T,2T,\ldots,MT$ the residues form an arithmetic progression of $M$ terms with unit increment. They exhaust all residues modulo $M$. Every chosen block of length at least $MT$ therefore contains a positive index divisible in the stated sense. There are infinitely many such disjoint blocks.

### Case 2: odd $p$ with $p\mid b-1$

Choose arbitrarily large $d$ divisible by $\varphi(M)$, so $r\equiv1\pmod M$. Writing $Q(k)=k(k+1)/2$, equation (1) becomes
$$R_b(k)\equiv R_b(A-1)+U[Q(k)-Q(A-1)]\pmod M.$$
Set $c=Q(A-1)-U^{-1}R_b(A-1)$ modulo $M$. As $b\equiv1\pmod p$, the original recurrence gives $R_b(A-1)\equiv Q(A-1)$ and $U\equiv1\pmod p$. Hence $c\equiv0\pmod p$. The polynomial $f(k)=k(k+1)-2c$ has the simple root $k=0$ modulo $p$, since $f'(0)=1$. By simple-root Hensel lifting (or successive choices of $k+tp^j$ using the invertible derivative), there is a root modulo $p^e$. Because 2 is invertible, this solves $Q(k)\equiv c\pmod M$. Triangular-number residues have period $M$ for odd $M$, so a block of at least $M$ indices contains a solution. Infinitely many chosen blocks qualify.

### Case 3: $p=2$ and odd $b$

Choose arbitrarily large $d$ divisible by $\varphi(2^e)$, giving $r\equiv1\pmod{2^e}$. The same reduction to $Q(k)\equiv c\pmod{2^e}$ applies. For every $h\ge1$,
$$Q(k+2^h)-Q(k)=2^{h-1}(2k+1+2^h)\equiv2^{h-1}\pmod{2^h}.$$
Starting with the trivial congruence modulo 1, any solution at modulus $2^{h-1}$ can be adjusted by $2^h$ to hit the required residue modulo $2^h$. Thus triangular numbers are surjective modulo $2^e$. Their residues have period $2^{e+1}$, as is also immediate from the identity. Every sufficiently large chosen block contains a solution.

### Necessity

The last base-$b$ digit is 1, so $R_b(k)\equiv1\pmod b$ for positive $k$. No prime dividing $b$ divides any such term. This proves both directions. QED.

## Explicit quadratic decimal bound

For prime $p\ge7$, let $d_0$ be the least positive digit length with $9\cdot10^{d_0-1}\ge p(p-1)$. At least one of $d_0,d_0+1$ has $10^d\not\equiv1\pmod p$; otherwise their quotient gives $10\equiv1\pmod p$, impossible. The Case 1 argument with $M=p$, $T=p-1$ works at that digit length by Fermat's theorem. Hence some witness $k<10^{d_0+1}$. Since $d_0\ge2$, minimality gives $9\cdot10^{d_0-2}<p(p-1)$, yielding
$$k_p<\frac{1000}{9}p(p-1),$$
where $k_p$ is the least positive witness. The omitted eligible prime 3 divides $R_{10}(2)=21$. This initial bound is unconditional; the next section improves it to 13p(p-1).

## Stronger local equidistribution and improved decimal bound

The preceding infinite-divisibility proof is retained, including the exceptional primes dividing $b-1$. We now prove a stronger statement for digit blocks where $q=b^d\not\equiv1\pmod p$, assuming $p\nmid b$. Write $r=\operatorname{ord}_p(q)$, so $r\mid p-1$. For any $e\ge1$, **every interval of $rp^e$ consecutive indices contained in this digit block contains each residue modulo $p^e$ exactly $r$ times**. In particular every residue is attained infinitely often when $p\nmid b(b-1)$: there are infinitely many arbitrarily large $d$ not divisible by $\operatorname{ord}_p(b)$.

Use equation (1) with its base denoted by $q$ instead of $r$ (the latter now denotes the order). For $h\ge0$, let $H=rp^h$. Since $q^r\equiv1\pmod p$, repeated binomial expansion yields $q^H\equiv1\pmod{p^{h+1}}$. As $q-1$ is invertible modulo $p^{h+1}$, the identities
$\sum_{i=0}^{H-1}q^i=(q^H-1)/(q-1),\qquad (q-1)\sum_{i=0}^{H-1}iq^i=Hq^H-q\sum_{i=0}^{H-1}q^i$
give respectively $0$ and $H$ modulo $p^{h+1}$ for the geometric sum and the left side of the weighted identity. The weighted identity follows directly by subtracting shifted sums. Consequently, writing $F(j)=R_b(A-1+j)$, whenever both indices are in the block,
$F(j+rp^h)-F(j)\equiv p^h Uq^j r/(q-1)\pmod{p^{h+1}}.$
Fix an arbitrary starting index in the block, and split the consecutive interval into its $r$ offset classes with $j=j_0+rt$. In any one class the increment above has coefficient $V=Uq^{j_0}r/(q-1)$ modulo $p$, independent of $t$ and nonzero. At $h=0$ the first $p$ values exhaust all residues modulo $p$. Inductively suppose the first $p^h$ values exhaust residues modulo $p^h$. Write $t=u+vp^h$, $0\le u<p^h$, $0\le v<p$. Repeating the increment congruence gives $F(j_0+r(u+vp^h))\equiv F(j_0+ru)+vp^hV\pmod{p^{h+1}}$. These are exactly the $p$ lifts of the residue indexed by $u$. This proves bijectivity within the class modulo $p^{h+1}$. Combining all $r$ offset classes proves the theorem. No indices outside the chosen interval are needed in this induction.

For the decimal first-witness bound choose $A=10^{d_0-1}$ with $d_0$ minimal such that $9A\ge p(p-1)$. For $p\ge7$, $d_0\ge2$ and minimality gives $A<10p(p-1)/9$. If $10^{d_0}\equiv1\pmod p$, increase $d_0$ by one and replace $A$ by $10A$; the new exponent cannot also be congruent to 1, since $p\nmid9$. The resulting $A<100p(p-1)/9$ and the block contains at least $p(p-1)\ge pr$ indices. The first $pr$ of these contain a zero residue by the local equidistribution theorem. Therefore
$k_p\le A+pr-1< (100/9+1)p(p-1)<13p(p-1).$
This strengthens the earlier bound in the archive. For $p=3$, $R_{10}(n)\equiv n(n+1)/2\pmod3$, and the first witness is 2. Arbitrary-residue equidistribution is not claimed for odd primes dividing $b-1$ (triangular residues need not be surjective there); the preceding proof covers infinite zero residues for those primes. The new exact period checker verifies finite instances of this theorem independently of the earlier divisibility scan.

## Credit and reproducibility

The underlying reverse-concatenation formula is prior work, including Sam Alexander, *A Note on Smarandache Reverse Sequence* (2001). Propper posed the dated decimal conjecture. Euler/Fermat congruences and simple-root lifting are classical. The proposed contribution is the application of constant unit increments on suitable digit blocks, together with the exceptional-prime cases, infinite recurrence and quadratic decimal witness bound. The accompanying checker independently searches actual modular witnesses and compares small cases to literal digit concatenation. Finite tests are not the universal proof. See [source audit](../SOURCES.md) and [methodology](../METHODOLOGY.md).
