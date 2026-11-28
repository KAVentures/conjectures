# Squarefree kernels near the ceiling of a square root

**AI-assisted research draft — 28 November 2026. Prior-related candidate.** The original statement is dated 18 August 2004. Roldán's 2011 related structural observation and classical squarefree-quadratic estimates are explicitly credited; no first-resolution claim is made.

## Abstract

Let $\operatorname{core}(N)$ be the unique squarefree $d$ such that $N=dm^2$ for a positive integer $m$. We correct the set identity conjectured by Ralf Stephan in OEIS A069187, and extend its structural characterization to any fixed integer offset $h=\lceil\sqrt N\rceil-\operatorname{core}(N)$. Outside a finite, explicit exceptional set, the solutions are $N=m^2(m^2+c)$ with positive squarefree $m^2+c$ and $c\in\{-2h,1-2h\}$. In particular, if $E_h(X)$ counts positive solutions up to $X$, then
$$E_h(X)=[C(-2h)+C(1-2h)]X^{1/4}+O_{h,\varepsilon}(X^{1/6+\varepsilon}),$$
where $C(c)$ is the classical squarefree-value Euler product for $m^2+c$ and $C(0)=0$. An elementary rational-spacing proof of the required classical quadratic estimate is included.

## 1. Original source and corrected identity

OEIS A069187, entered by Benoit Cloitre on April 14, 2002, lists positive $N$ with $\operatorname{core}(N)=\lceil\sqrt N\rceil$. Stephan's dated comment proposes removing from A071253 the terms indexed by A049532. The former currently has offset zero and consists of $m^2(m^2+1)$ for $m\ge0$; the latter lists positive $m$ with nonsquarefree $m^2+1$. Thus the literal set identity also includes an unwanted zero and omits the initial 1. The corrected identity is
$$A069187=\{1\}\cup\{m^2(m^2+1):m\ge1,\ m^2+1\text{ squarefree}\}.$$
If the conjecture is interpreted only for positive indices, the unwanted zero is already excluded.

To prove this, write $N=dm^2$. The defining equality is equivalent to $(d-1)^2<dm^2\le d^2$, hence $d-2+1/d<m^2\le d$. When $d=1$ the only solution is $m=1$. Otherwise integrality gives $m^2=d-1$ or $d$, and the second is impossible for squarefree $d>1$. Thus $d=m^2+1$. Conversely, for any positive $m$ with $m^2+1$ squarefree, $m^4<m^2(m^2+1)<(m^2+1)^2$, so both the ceiling and the core equal $m^2+1$. QED. Related A189883 and Antonio Roldán's May 2011 work already describe the structural square-part relationship, apart from the initial exception. We do not claim the original characterization as new.

## 2. Arbitrary fixed offsets

Let $h$ be a fixed integer and $B=\max\{h^2,(h-1)^2,1\}$. If $d>B$, then $d+h-1\ge0$, so $\lceil\sqrt N\rceil=d+h$ is equivalent to
$$(d+h-1)^2<dm^2\le(d+h)^2.$$
After dividing by $d$ this reads
$$d+2h-2+(h-1)^2/d<m^2\le d+2h+h^2/d.$$
Both fractional corrections are in $[0,1)$, so integrality gives exactly $m^2-d=2h-1$ or $2h$. All steps are reversible for $d>B$. Thus the two families are precisely the solutions with kernels exceeding $B$, subject to $d=m^2+c$ being squarefree and $d>B$. For smaller kernels, enumerate squarefree $1\le d\le B$ with $d+h\ge1$ and positive $m$ satisfying $dm^2\le(d+h)^2$, then test the original ceiling equality. This is a finite algorithm. Allowing all positive squarefree $m^2+c$ in the two families changes only finitely many terms; the two families have no overlap since the decomposition $N=dm^2$ is unique and the offsets differ.

## 3. Classical squarefree-quadratic estimate by rational spacing

For fixed nonzero integer $c$, let $\rho_c(q)$ count roots of $x^2+c\equiv0\pmod q$, and put
$$C(c)=\prod_p(1-\rho_c(p^2)/p^2).$$
For squarefree $s$, CRT and the bound of two roots modulo $p^2$ at each prime $p\nmid 2c$ show $\rho_c(s^2)\ll_{c,\eta}s^\eta$ for every $\eta>0$. The finitely many primes dividing $2c$ supply a fixed multiplier; the usual estimate $2^{\omega(s)}\ll_\eta s^\eta$ follows by bounding each factor 2 by $p^\eta$ for sufficiently large primes. Thus the product equals the absolutely convergent series $\sum_{s\ge1}\mu(s)\rho_c(s^2)/s^2$.

Let $Q_c(M)$ count integers $1\le m\le M$ for which $m^2+c$ is positive and squarefree. Möbius inversion gives
$$Q_c(M)=\sum_{\substack{1\le m\le M\\m^2+c>0}}\sum_{s^2\mid m^2+c}\mu(s).$$
Use $Y=M^{2/3}$ and take $0<\eta<1$. Summing first over $s\le Y$ and counting residue classes gives
$$MC(c)+O_{c,\eta}(Y^{1+\eta}+MY^{-1+\eta}).$$
Indeed, the count among $1,\ldots,\lfloor M\rfloor$ is $M\rho_c(s^2)/s^2+O(\rho_c(s^2))$; excluding the $O_c(1)$ indices with nonpositive polynomial values contributes $O_c(Y)$ in total, even if a zero polynomial value is divisible by every $s^2$. Extending the absolutely convergent series contributes the stated tail error.

For the remaining terms, it suffices to bound the number of positive pairs $(m,s)$ with $m\le M$, $s>Y$, $s^2\mid m^2+c$ and positive $m^2+c$. Put $q=(m^2+c)/s^2\ge1$. Then $q\ll_c M^{2/3}$ and $s\ll_c M$. Fix $q$ and a dyadic interval $K\le s<2K$ in this range. The ratios $m/s$ all lie on the same side of $\sqrt q$, since
$$(m/s)^2=q-c/s^2,\qquad |m/s-\sqrt q|=|c|/[s^2(m/s+\sqrt q)]\le |c|/(K^2\sqrt q).$$
They are distinct for distinct pairs: the ratio determines $s^2=c/(q-(m/s)^2)$ uniquely because $c\ne0$. Any two distinct such fractions differ by at least $1/(s_1s_2)>1/(4K^2)$. Consequently the interval of ratios contains at most $1+4|c|/\sqrt q=O_c(1)$ solutions. Summing over $q$ and $O_c(\log M)$ dyadic intervals bounds the large-divisor remainder by $O_c(M^{2/3}\log M)$.

Combining, choosing the auxiliary $\eta$ sufficiently small and absorbing logarithms proves
$$Q_c(M)=C(c)M+O_{c,\varepsilon}(M^{2/3+\varepsilon}).$$
For $c=0$ only $m=1$ gives a positive squarefree square, so $Q_0(M)=O(1)$ and we define $C(0)=0$. The estimate and exponent for nonzero $c$ are classical in scope (Estermann); the elementary spacing proof is supplied for self-containedness, not claimed as a new squarefree-polynomial theorem.

## 4. Offset asymptotics

For fixed $c$, the function $m^2(m^2+c)$ is eventually strictly increasing and positive, and the upper index cutoff at $X$ is $X^{1/4}+O_c(1)$ (solve the quadratic inequality in $m^2$). Discarding finitely many initial indices and using the uniqueness of the squarefree decomposition, Section 2 yields
$$E_h(X)=Q_{-2h}(X^{1/4})+Q_{1-2h}(X^{1/4})+O_h(1).$$
Applying Section 3 with suitably rescaled $\varepsilon$ proves
$$E_h(X)=[C(-2h)+C(1-2h)]X^{1/4}+O_{h,\varepsilon}(X^{1/6+\varepsilon}).$$
The formula is valid even if an Euler product vanishes; no positivity assumption on arbitrary $c$ is needed.

For $h=0$, $C(1)=\prod_{p\equiv1\bmod4}(1-2/p^2)$, since $x^2+1$ has no root modulo 4 or modulo primes $3\bmod4$, and two simple roots modulo $p^2$ for $p\equiv1\bmod4$. This positive classical constant is approximately 0.8948412245 (OEIS A335963 and A049532). Heath-Brown's 2012 theorem gives $Q_1(M)=C(1)M+O_\varepsilon(M^{7/12+\varepsilon})$ and hence $E_0(X)=C(1)X^{1/4}+O_\varepsilon(X^{7/48+\varepsilon})$. This improvement is explicitly a corollary of prior work. Inverting the positive leading asymptotic yields $a(n)\sim(n/C(1))^4$ for A069187.

## 5. References and limitations

- OEIS A069187 (https://oeis.org/A069187), Benoit Cloitre, April 14, 2002; Ralf Stephan conjecture comment dated August 18, 2004.
- OEIS A071253 (https://oeis.org/A071253) and A049532 (https://oeis.org/A049532), comparison sequences; current A071253 offset zero.
- OEIS A189883 (https://oeis.org/A189883) and Antonio Roldán Martínez, *Números y hoja de cálculo*, May 2011 (https://hojaynumeros.blogspot.com/2011/05/?m=0), prior structural relationship.
- T. Estermann, *Einige Sätze über quadratfreie Zahlen*, Math. Ann. 105 (1931), 653–662, classical squarefree quadratic estimates.
- D. R. Heath-Brown, *Square-free values of n²+1*, Acta Arithmetica 155 (2012), 1–13, https://doi.org/10.4064/aa155-1-1 ; https://arxiv.org/abs/1010.6217 .
- OEIS A335963 (https://oeis.org/A335963), classical density constant.

The candidate contribution is the fixed-offset classification and quantitative counting law as applied to this family. The original structural relationship and squarefree-value estimates are prior-related. No exact earlier fixed-offset theorem was located in bounded searches, but this is not a comprehensive priority audit. The finite checker supplements the proof; no independent mathematical review or proof-kernel verification is claimed.
