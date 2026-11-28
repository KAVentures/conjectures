# Exact binary polynomial multiplicities for vertical bits of odd powers

AI-assisted research draft, 28 November 2026. Human authorship and independent review pending.

## Abstract

We prove both divisibility assertions in Karttunen's OEIS entries A037096 and A037097 by exploiting a bit-complement shift. The multiplicities are exact. A general theorem covers every odd base greater than one and every positive odd seed, giving an explicit formula for binary linear complexity. The underlying finite-field factorization and linear-complexity methods are classical; priority of their application here is unconfirmed.

## 1. Definitions and conjectures

For $n\ge3$, let $u_n(k)=\lfloor3^k/2^n\rfloor\bmod2$, and work in $\mathbb F_2[x]$. The polynomial encoding A037096 is

$$F_n(x)=\sum_{k=0}^{2^n-1}u_n(k)x^k.$$

A037097 encodes the first half, namely $G_n(x)=\sum_{k=0}^{2^{n-1}-1}u_n(k)x^k$; its source also identifies this with the upper half of the full vector, a fact proved below. The conjectured exponents are $3\cdot2^{n-2}-1$ and $2^{n-2}-1$, respectively, using A055010 and A000225. The latter source's exponent reference was corrected by Qiyuan Gu on July 24, 2026.

**Theorem 1.** Both conjectured multiplicities are exact.

**Proof.** Put $L=2^{n-2}$. The standard 2-adic lifting identity gives $v_2(3^L-1)=n$, so $3^L\equiv1+2^n\pmod{2^{n+1}}$. Since $3^k$ is odd, $3^{k+L}\equiv3^k+2^n\pmod{2^{n+1}}$. Addition of $2^n$ modulo $2^{n+1}$ toggles bit $n$. Therefore $u_n(k+L)=1+u_n(k)$ in $\mathbb F_2$ and $u_n(k+2L)=u_n(k)$.

Let $B(x)=\sum_{k=0}^{L-1}u_n(k)x^k$ and $J(x)=1+x+\cdots+x^{L-1}$. The blocks in the full coefficient vector are $B,B+J,B,B+J$. Both halves represent the same polynomial,

$$
G_n=(1+x^L)B+x^LJ=(x+1)^{L-1}((x+1)B+x^L).
$$

Here we used $1+x^L=(x+1)^L$ and $J=(x+1)^{L-1}$, since $L$ is a power of two. The last factor equals one at $x=1$, hence $v_{x+1}(G_n)=L-1$. Finally $F_n=(1+x^{2L})G_n=(x+1)^{2L}G_n$, so $v_{x+1}(F_n)=3L-1$. QED.

## 2. Arbitrary odd multipliers and seeds

**Theorem 2.** Let $g\ge3$ and $c\ge1$ be odd integers, $s=v_2(g^2-1)\ge3$, and $n\ge s$. Put $N=2^n$, $L=2^{n-s+1}$, $w(k)=\lfloor cg^k/2^n\rfloor\bmod2$, and $P=\sum_{k=0}^{N-1}w(k)x^k$. Then

$$v_{x+1}(P)=N-L-1.$$

**Proof.** For odd $g$ and $r\ge1$, repeated factoring gives $v_2(g^{2^r}-1)=s+r-1$: the case $r=1$ defines $s$, and each subsequent factor $g^{2^r}+1\equiv2\pmod8$ has valuation one. For $r=n-s+1\ge1$ this gives valuation $n$. Hence $cg^{k+L}\equiv cg^k+2^n\pmod{2^{n+1}}$ by oddness of $cg^k$. Again $w(k+L)=1+w(k)$ and $w(k+2L)=w(k)$.

Writing the first two blocks as $H$, the preceding factorization shows $v_{x+1}(H)=L-1$. There are $R=N/(2L)=2^{s-2}$ copies of $H$, giving

$$P=H\sum_{j=0}^{R-1}x^{2Lj}=H(x+1)^{N-2L}.$$

Thus the exact multiplicity is $N-L-1$. QED.

## 3. Linear complexity

For a binary sequence with period $N$ (not necessarily its least period), the standard connection polynomial degree is $N-\deg\gcd(P,x^N-1)$. This follows by reducing its formal generating series $P/(1-x^N)$ to lowest terms; the degree of the reduced denominator is the linear complexity. Since $x^N-1=(x+1)^N$, Theorem 2 gives linear complexity $L+1=2^{n-s+1}+1$. For $g=3$ this is $2^{n-2}+1$. In fact the least period is $2L$: it divides $2L$ since that is a period, and every proper divisor of $2L$ divides $L$, which cannot be a period because it flips each bit.

## 4. Verification

The accompanying script uses modular integer multiplication to generate bits, exact coefficient substitution $x\mapsto x+1$ using the subset zeta transform over GF(2), and an independent Games–Chan recursion. It checks full and half multiplicities, the complement shift, the linear complexity and published initial terms. The finite computations are corroborative; the theorem is proved symbolically.

## References

[1] Antti Karttunen, OEIS A037096, https://oeis.org/A037096, entry dated January 29, 1999.

[2] Antti Karttunen, OEIS A037097, https://oeis.org/A037097, entry dated January 29, 1999; corrected exponent reference by Qiyuan Gu, July 24, 2026.

[3] R. A. Games and A. H. Chan, A fast algorithm for determining the complexity of a binary sequence with period $2^n$, IEEE Transactions on Information Theory 28 (1982), 898–900.

[4] S. Wolfram, A New Kind of Science, Wolfram Media, 2002, p. 119 (background cited in the OEIS entries).

The proof uses classical elementary lifting and finite-field identities, not a novel general linear-complexity algorithm.
