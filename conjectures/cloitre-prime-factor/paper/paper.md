# Eventual prime-block stabilization of Cloitre's largest-prime-factor recurrence

**AI-assisted research draft.** Human and independent referee review pending; priority unconfirmed. The prime-seed structure was already recorded by Max Alekseyev (2008, seed 2) and Don Reble (2022, general prime seeds). The candidate contribution is stabilization for arbitrary integer seeds, including composites, and the resulting full-scope asymptotic and recurrence assertions.

## Abstract

Given an integer $m\ge2$, define $a_1=m$ and $a_n=P^+(\sum_{j<n}a_j)$ for $n\ge2$, where $P^+$ is the largest prime divisor. We prove that every seed eventually enters a consecutive-prime block regime with an additive index shift depending on the seed. A 2003 conjecture of Benoit Cloitre has two parts: a logarithmic error bound around $n/2$, and infinitely many primes $p$ with $a_{2p}=p$. The first is false for every seed, by Westzynthius's theorem, and the second is true for every seed. The proof extends the known prime-seed formula to arbitrary seeds.

## 1. Statement

Let $p_i$ denote the $i$th prime. For every $m\ge2$ there is an integer $C_m$ such that for every sufficiently large $i$ the entire block of occurrences of $p_i$ is
$$p_{i-1}+p_i+C_m\le n\le p_i+p_{i+1}+C_m-1.$$
In particular $a_n\sim n/2$, but
$$\limsup_{n\to\infty}\frac{a_n-n/2}{\log n}=+\infty,\qquad
\liminf_{n\to\infty}\frac{a_n-n/2}{\log n}=-\infty.$$
Also $a_{2p}=p$ for infinitely many primes $p$.

The original dated comment is in OEIS A076973 (Benoit Cloitre, June 4, 2003); the same general question appears in A083370. The two assertions are distinct; disproving the first does not disprove the second.

## 2. A monotone integer at prime transitions

Let $S_n=\sum_{j\le n}a_j$. At an index $N\ge2$ with $S_{N-1}=pk$, where $p=P^+(S_{N-1})$, all prime divisors of $k$ are at most $p$ (allow $k=1$). The recurrence adds $p$ repeatedly until the cofactor first reaches an integer $L>k$ with $P^+(L)>p$. Such an integer always exists: if $q$ is the next prime after $p$ and $c=\lceil k/p\rceil$, then $k\le cp<cq$, and $cq$ has a prime divisor at least $q$. Thus $L\le cq$.

Write $r=P^+(L)>p$ and $L=jr$. As $r\ge q$, we have $j\le c$. The next block begins at index $N'=N+L-k$, with sum $S_{N'-1}=pL=r(jp)$. Its cofactor is $k'=jp$. Consequently
$$c'=\lceil k'/r\rceil=\lceil jp/r\rceil\le j\le c.$$
Transitions strictly increase the prime and always occur in finitely many steps; hence there are infinitely many transitions and $c$ eventually stabilizes.

## 3. Stabilization at one

Suppose the eventual constant is $c\ge2$. Equality in the preceding chain forces $j=c$. Since $L=cr\le cq$ and $r\ge q$, it also forces $r=q$. Therefore every sufficiently late transition moves to the immediately next prime, and the block for $p_i$ begins with cofactor $cp_{i-1}$ and ends when the cofactor reaches $cp_{i+1}$.

No integer strictly between these endpoints can have a prime divisor greater than $p_i$, by the definition of the first transition. Bertrand's postulate gives $p_i<2p_{i-1}\le cp_{i-1}$. Thus the open interval $(cp_{i-1},cp_{i+1})$ contains no prime at all. Consecutive such intervals overlap in the nonempty interval $(cp_i,cp_{i+1})$, and their endpoints tend to infinity. Their union for all sufficiently large $i$ is a full real half-line. This contradicts the infinitude of primes. So the eventual constant is $c=1$.

## 4. Exact blocks

When $c=1$, the cofactor is $k\le p$. Every integer between $k$ and the next prime $q$, exclusive of $q$, has all prime divisors at most $p$. Hence $L=q$, the next prime is $q$, and the next cofactor is $p$. After at most one such transition, the block at $p_i$ has initial cofactor $p_{i-1}$ and length $p_{i+1}-p_{i-1}$. If $N_i$ is its first index, then
$$N_{i+1}-N_i=p_{i+1}-p_{i-1},$$
so $N_i-p_{i-1}-p_i$ is eventually constant, $C_m$. The last index is $N_{i+1}-1=p_i+p_{i+1}+C_m-1$, as claimed. All earlier values are smaller than sufficiently late $p_i$ (the one exceptional seed term is finite), so the block statement is an equivalence.

For a prime seed $m$, the initial run of $m$ has length $q$, where $q$ is the next prime after $m$: $S_1=m$, and the first subsequent transition occurs at sum $mq$, after $q$ total copies of $m$. The block of $q$ starts at $q+1$, giving $C_m=1-m$. This is precisely the already known prime-seed result, not a new claim.

## 5. Resolution of the two assertions

The prime number theorem implies $p_{i+1}/p_i\to1$ and $p_{i-1}/p_i\to1$. Therefore, throughout the block, $n/(2p_i)\to1$. At the first and last indices the deviations are respectively
$$p_i-\frac{N_i}{2}=\frac{p_i-p_{i-1}-C_m}{2},\qquad
p_i-\frac{N_{i+1}-1}{2}=-\frac{p_{i+1}-p_i+C_m-1}{2}.$$
Westzynthius's 1931 theorem states $\limsup (p_{i+1}-p_i)/\log p_i=+\infty$. Since the logarithms of both endpoint indices are asymptotic to $\log p_i$ (and also to $\log p_{i-1}$), it yields the two claimed infinite normalized deviations. In particular $a_n=n/2+O(\log n)$ fails for every seed.

For sufficiently large $p_i$, the equality $a_{2p_i}=p_i$ holds exactly when
$$p_i-p_{i-1}\ge C_m,\qquad p_{i+1}-p_i\ge1-C_m.$$
Since $C_m$ is integral, either $C_m\le0$ or $C_m\ge1$, so at least one of the conditions is automatic. The other asks that an adjacent prime gap exceed a fixed threshold. Prime gaps are unbounded (the factorial construction gives arbitrarily long runs of composites) and hence exceed any fixed threshold infinitely often. In either case infinitely many $p_i$ satisfy both conditions. This proves the second assertion for every seed. QED.

## References

- OEIS A076973, Amarnath Murthy (sequence, 2002), Benoit Cloitre (conjecture, June 4, 2003), Max Alekseyev (seed-2 formula, October 21, 2008). https://oeis.org/A076973
- OEIS A083370, Benoit Cloitre, June 4, 2003. https://oeis.org/A083370
- OEIS A083371, Don Reble's comment dated January 22, 2022: prime-seed block lengths, telescoping formula and gap characterization. https://oeis.org/A083371
- E. Westzynthius, *Über die Verteilung der Zahlen, die zu den n ersten Primzahlen teilerfremd sind*, Commentationes Physico-Mathematicae, Societas Scientiarum Fennica 5 (1931), 1–37. Modern summary: https://t5k.org/notes/gaps.html
- Classical Bertrand postulate and prime number theorem.

The proof is analytic; the finite checker is supplementary. The candidate novelty is the all-seed stabilization argument; both prime-seed consequences follow from existing formulas and classical prime-gap results. No first-resolution claim is made for those special cases or for the original universal asymptotic assertion considered merely as a counterexample at one prime seed.
