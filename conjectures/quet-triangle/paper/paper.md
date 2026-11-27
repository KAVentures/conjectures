# Structure of Quet's greedy coprimality triangle

**AI-assisted draft; independent review pending.**

## Source and theorem

Leroy Quet introduced OEIS A101513 in January 2005. N. J. A. Sloane's dated 22 April 2005 comment conjectures that only primes at least 4 are postponed by the coprimality rule, all numbers appear, primes appear in order, $2p$ occurs one row before $p$, and a recurrence determines row maxima. Source: https://oeis.org/A101513 (indexed comment checked; direct page retrieval blocked).

The greedy triangle begins $R_1=(1),R_2=(2,3)$; $R_n$ for $n\ge3$ consists of the $n$ least unused positive integers sharing a prime divisor with at least one entry of $R_{n-1}$. Write $M_n=\max R_n$, $T_n=n(n+1)/2$, and $c(k)$ for the $k$th nonprime positive integer (including 1), with $\pi$ the prime counting function.

**Theorem.** For $n\ge5$, row $n$ consists exactly of composites in $(M_{n-1},M_n]$ and primes in $(M_{n-2}/2,M_{n-1}/2]$. At the end of row $n\ge4$, every nonprime up to $M_n$ and every prime up to $M_{n-1}/2$ has appeared, and no others. In particular Sloane's first, second, third and fifth statements hold; the fourth holds for $p\ge5$, and fails literally at $p=2,3$. Also
$$M_n=\frac{n^2}{2}+\frac{n^2}{8\log n}+o(n^2/\log n).$$

## Proof

Direct computation gives rows 3 and 4 as $(4,6,8)$ and $(9,10,12,14)$. Thus $M_3=8,M_4=14$ and the end-of-row description holds for row 4. Row 3 is checked directly, and is used only for its cutoff. For row 5 the available primes are exactly 5 and 7: these are the unused primes whose doubles lie in row 4; the formula uses $(M_3/2,M_4/2]=(4,7]$.

Assume the end-of-row description through $n-1$ for $n\ge5$. An unused prime is eligible precisely if some multiple of it lies in row $n-1$. Necessarily $2p\le M_{n-1}$, and $p>M_{n-2}/2$ by the end-of-row description. Conversely $2p$ is in the preceding composite interval if these inequalities hold (for row 4 all its entries are indeed the interval composites). Let
$$r_n=\pi(M_{n-1}/2)-\pi(M_{n-2}/2).$$
If $r_n<n$ define a candidate cutoff $M_n=c(k_{n-1}+n-r_n)$ where $k_j$ counts nonprimes up to $M_j$. Every eligible prime is less than this candidate cutoff. Every composite in $(M_{n-1},M_n]$ is eligible if
$$\min(M_{n-1}-M_{n-2},M_{n-2})\ge\lfloor\sqrt{M_n}\rfloor.$$
Indeed its least prime divisor $p\le\sqrt{M_n}$ divides a number $y$ in the preceding interval, since that interval has at least $p$ integers; $y>M_{n-2}\ge p$, hence $y$ is composite and in the previous row. Under these conditions, the candidate set is exactly the $n$ least eligible unused numbers, with no possibility of smaller unused composites. This proves the induction step subject to the inequality.

**Uniform estimate.** Every interval of $L$ consecutive integers contains at most $(8/35)L+52$ primes: blocks of 210 contain 48 coprime residues, the remainder at most 48, and primes 2,3,5,7 contribute at most 4. Set $L_j=M_j-M_{j-1}$. The interval for row $j$ contains at most $j$ composites, so $L_j\le(35/27)(j+52)$ for $j\ge4$ with the asserted structure. Counting primes in the halved interval gives $r_n\le(4/35)L_{n-1}+53\le(4/27)(n+51)+53<n$ for $n\ge2001$. Also
$$L_{n-1}\ge n-1-r_{n-1}\ge (23n-1658)/27\ge41n/50.$$
There are at most $T_n$ nonprimes up to the candidate $M_n$, so the same prime bound gives $M_n\le(35/27)(T_n+52)< (41n/50)^2$ for $n\ge2001$. The last quadratic inequality follows by expanding: the coefficient of $n^2$ in the difference is positive and the difference is increasing and positive at 2001. Finally $M_{n-2}\ge T_{n-2}>\sqrt{M_n}$, as $T_{n-2}>(41/50)n$ in this range. The eligibility inequality follows.

**Finite base.** The accompanying exact checker verifies $r_n<n$, the candidate cutoff and eligibility inequality for $5\le n\le2000$ (using integer arithmetic and an Eratosthenes sieve). It checks composite eligibility directly if the inequality fails; the only exceptional row is 6. It independently constructs the first 60 rows by the original greedy gcd rule and compares the sets and cutoffs. The sieve upper bound $2T_{2000}+10$ exceeds the needed cutoff by the same prime bound, or can be checked by the index bounds in the program. Thus the finite base and uniform induction establish the theorem. No inference from mere finite observation is made.

**Consequences.** A composite is eligible when it is first needed, because every smaller composite has already been used and the next composite interval is eligible. A prime $p\ge5$ cannot be eligible before $2p$ appears: before that row no larger multiple could have appeared, since every composite occurs in increasing order and no smaller multiple of $p$ exists. It is eligible in the immediately following row and is selected (it lies in the displayed prime interval). Hence the postponement and ordered-prime claims follow, with 2 and 3 initial exceptions to the literal fourth statement. The cutoffs grow without bound because $M_n\ge T_n$; this gives exhaustive coverage. Counting nonprimes and primes at the end of row $n\ge4$ yields
$$T_n=k_n+\pi(\lfloor c(k_{n-1})/2\rfloor),\quad k_3=4,\quad M_n=c(k_n).$$
This is Sloane's fifth recurrence. Finally $L_n=O(n)$ and the prime number theorem applied to $T_n=M_n-\pi(M_n)+\pi(M_{n-1}/2)$ gives $M_n\sim n^2/2$ and $T_n=M_n-M_n/(2\log M_n)+o(M_n/\log M_n)$. Substitution gives the stated expansion. QED.

## References

L. Quet, N. J. A. Sloane, OEIS A101513 (2005), https://oeis.org/A101513; linked sequences A018252, A104655, A104656. Classical prime number theorem for the asymptotic only. The finite proof is dependency-free and reproducible; the exact scope of the informal word “postponed” follows Sloane's indexed definition (not eligible when first considered). No previous exact proof was located in the bounded search; priority not certified.
