# Synchronization of the largest-decimal-digit iteration

**Research draft — 28 November 2026.** Complete candidate proof of Jason Earls's conjecture in OEIS A096306. The entry dates from 2004; the conjecture-comment date and publication priority are not independently established.

## Statement

For a positive integer $n$, let $D(n)$ be its largest decimal digit and $f(n)=n+D(n)$. Earls conjectured that every positive integer starting value eventually joins the trajectory of 1, recorded as OEIS A045844.

**Theorem.** For each integer $d\ge3$, every trajectory starting at a positive integer strictly smaller than $10^d$ passes through $10^d+101$. In particular any two positive integer trajectories eventually merge.

## Proof

Since $1\le D(n)\le9$ for every positive integer, each trajectory is strictly increasing and unbounded. Set $N=10^d$ with $d\ge3$. A trajectory starting below $N$ first enters $[N,\infty)$ at one of $N,N+1,\ldots,N+8$, because its step size is at most nine.

For $0\le x\le101<N$, the decimal digits of $N+x$ consist of an initial 1 followed by the zero-padded digits of $x$. Define $D(0)=0$ and $g(x)=x+\max(1,D(x))$. Then
$$f(N+x)=N+g(x).$$
The following finite paths give an exact synchronization certificate:
$$
0\to1\to2\to4\to8\to16\to22\to24\to28\to36\to42
\to46\to52\to57\to64\to70\to77\to84\to92\to101,
$$
$$
5\to10\to11\to12\to14\to18\to26\to32\to35\to40
\to44\to48\to56\to62\to68\to76\to83\to91\to100\to101,
$$
and
$$3\to6\to12,\qquad 7\to14.$$
Each arrow is a direct application of $g$. All nine entrance offsets belong to these paths and arrive at 101 after at most 19 steps, with every intermediate offset in $[0,101]$. Translating the paths by $N$ proves that every trajectory starting below $N$ passes through $N+101$.

For arbitrary positive starts $a,b$, choose $d\ge3$ with $10^d>\max(a,b)$. Both trajectories pass through $10^d+101$ and coincide thereafter by determinism. Taking $b=1$ proves the original conjecture. QED.

## Quantitative consequences

Writing $M=\max(a,b)$, choose the smallest integer $d\ge3$ with $10^d>M$. If $d=3$, the meeting value is at most 1101. Otherwise $10^{d-1}\le M$, so it is at most $10M+101$. Thus the first common value is at most $\max(1101,10M+101)$. This is a bound on the meeting value, not a sharp bound on iteration count. The universal synchronization points include 1101, 10101, 100101 and 1000101.

## Reproduction and scope

The displayed finite paths and the digit-padding identity suffice for the universal proof. The checker verifies each arrow and all nine paths, tests translated entrance states for powers $10^3$ through $10^{100}$ using BigInt, and uses backward dynamic programming to check all positive starting values below one million against the synchronization point 1000101. These additional tests are corroboration, not an extrapolation to all starting values.

Credit Jason Earls for the conjecture and the OEIS contributors for prior sequence data. No claim is made to originate the digit iteration. The elementary result is a complete candidate proof, not an independently reviewed or certified novel theorem. See [source audit](../SOURCES.md) and [methodology](../METHODOLOGY.md).
