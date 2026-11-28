# Square-divisibility and polygonal properties of McGarvey's quadratic recurrence

**Research draft — 28 November 2026.** Candidate resolution of the three assertions dated 8 August 2004 in OEIS A001566. Prior-related classification: the polygonal assertion follows from previously published enumeration formulas, and the original comment contains an arithmetic inconsistency. Publication priority and independent review remain unconfirmed.

## Statement and source interpretation

Let $u_0=3$, $u_{n+1}=u_n^2-2$. McGarvey's comment gives the transform as $u_n=8a+7$ but lists $a=0,1,55,121771,\ldots$. Direct substitution shows that these examples instead agree with $u_n=40a+7$. We consider both interpretations, without silently replacing the printed formula. The intended positive sequence is
$$b_n=(u_n-7)/40,\qquad n\ge2,$$
with initial values $1,55,121771,593128762435,\ldots$. The zero at $n=1$ is excluded when discussing squarefreeness or positive polygonal numbers.

**Theorem.** For every $n\ge2$, $b_n$ is an integer and
$$25\mid b_n\iff n\equiv1\pmod{10},\qquad 361\mid b_n\iff n\equiv1\pmod9.$$
Also $b_n\equiv0\pmod{55}$ for odd $n$, and $b_n\equiv1\pmod{55}$ for even $n$. Every $b_n$ is both triangular and heptagonal. In particular at least one fifth of the indices yield nonsquarefree values in the sense of lower asymptotic density.

## Exact modular cycles

Since $u_1=7$ and $7^2-2\equiv7\pmod{40}$, integrality follows by induction. For any positive integer $q$, $q\mid b_n$ holds exactly when $u_n\equiv7\pmod{40q}$.

Modulo 1000 the orbit starting at $u_1$ is the cycle
$$7,47,207,847,407,647,607,447,807,247,$$
with the next value again 7. Modulo 14440 the cycle is
$$7,47,2207,4567,6127,10567,11407,807,1447,$$
again followed by 7. Every transition is squaring and subtracting two modulo the given modulus. The entries in each displayed cycle are distinct. Determinism proves the two equivalences with periods ten and nine respectively (1000=40*25, 14440=40*361). Since 25 and 361 are prime squares, the two residue classes consist of nonsquarefree values. Their union has natural density $1/10+1/9-1/90=1/5$ by the Chinese remainder theorem. The set of all nonsquarefree indices therefore has lower density at least one fifth. No claim is made that its full density exists or equals this bound. For instance $n=10$ is a counterexample.

Modulo 2200 the orbit from $u_1$ alternates 7 and 47: $7^2-2=47$, $47^2-2=2207\equiv7$. Since 2200=40*55, the stated residues of $b_n$ modulo 55 follow, proving the alternating assertion including its converse.

## Polygonal representations

Let $F_j,L_j$ denote the classical Fibonacci and Lucas numbers with $F_0=0,F_1=1,L_0=2,L_1=1$. The doubling identity $L_{2j}=L_j^2-2(-1)^j$, together with $L_2=3$, gives $u_n=L_{2^{n+1}}$ by induction. The Lucas characterization is already recorded in OEIS A001566. Put $m=2^n$. The classical identity $L_m^2-5F_m^2=4(-1)^m=4$ and doubling give
$$b_n=(F_m^2-1)/8,\qquad 40b_n+9=L_m^2.$$
Since Fibonacci parity repeats $0,1,1$ modulo 2 and $m$ is not divisible by three, $F_m$ is odd. Also $L_m=u_{n-1}\equiv7\pmod{10}$ for $n\ge2$ by the recurrence. Thus $j=(F_m-1)/2$ and $k=(L_m+3)/10$ are positive integers. Direct substitution yields
$$b_n=\frac{j(j+1)}2=\frac{k(5k-3)}2.$$
This proves the triangular and heptagonal assertion.

This is not claimed as novel: Tuenter's 2 March 2026 formula in OEIS A046194 expresses its terms as $(L_{12r-8+4(r\bmod 2)}-7)/40$, which directly includes $b_n$. For even $n\ge2$, take $r=(2^{n+1}+4)/12$ (odd); for odd $n\ge3$, take $r=(2^{n+1}+8)/12$ (even). These integrality and parity properties follow from powers of two modulo 24. This recovers the source's positions 1,2,3,6,11,... and establishes prior implication of the polygonal assertion.

## Literal printed interpretation

If the transform is instead read literally, $c_n=(u_n-7)/8=5b_n$. Its positive terms start $5,275,608855,\ldots$. Squarefreeness fails at $275=25\cdot11$. The polygonal assertion fails at 5, which is not triangular. The alternating divisibility assertion still holds exactly: $55\mid c_n$ iff $11\mid b_n$, which holds iff $n$ is odd by the established residues modulo 55. Including the initial zero would make a universal squarefreeness assertion false immediately, so both versions above deliberately address the substantive positive sequence.

## Scope

The exact finite modular certificates and classical identities establish all claims. McGarvey is credited for the original assertions; the classical Lucas identities, previously documented representation of $u_n$, and Tuenter's prior polygonal enumeration are not claimed new. The proposed potentially new contribution is the two exact prime-square congruence classifications and their lower-density consequence, not the polygonal subset result. No certified priority or independent review is claimed. See [source audit](../SOURCES.md) and [methodology](../METHODOLOGY.md).
