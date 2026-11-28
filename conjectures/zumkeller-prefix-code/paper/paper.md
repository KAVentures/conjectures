# Prefix-free divisor codes with prescribed prime multiplicities

AI-assisted research draft, 28 November 2026. Human authorship and independent review pending.

## Abstract

We prove the existence conjecture recorded in OEIS A090335: for every positive integer $n$ there is an integer with exactly $n$ distinct prime factors whose nontrivial divisors have prefix-free binary representations. In fact there are infinitely many such integers for every base and prescribed positive prime exponents. For fixed base $b$, the least witness $a_b(n)$ satisfies $\log a_b(n)=\Theta(n\log n)$, with upper leading constant at most three. Priority and conjecture-comment age are unconfirmed.

## 1. Definitions

For integer base $b\ge2$ write integers without leading zeros. A finite set of positive integers is digit-prefix-free if no distinct member's representation is an initial segment of another's. The prefix relation from a shorter integer $d$ to a longer integer $D$ holds precisely when $d=\lfloor D/b^h\rfloor$, where $h$ is the difference of digit lengths. The original source [1] asks for existence for all $n$ in base two, excluding divisor 1.

## 2. Prescribed exponents

**Theorem 1.** For every $b\ge2$, $n\ge1$ and positive integers $e_1,\dots,e_n$, infinitely many products $N=\prod_i p_i^{e_i}$ of distinct primes have digit-prefix-free divisors greater than one.

**Proof.** Put $M=\sum_i e_i$. When $M=1$, every prime works. Otherwise set $\alpha=1/(2M)$ and $\beta=\alpha+1/(4M^2)$. We have $M\beta<1$ and $(k+1)\alpha-k\beta=(2M-k)/(4M^2)>0$ for $1\le k<M$. By the prime number theorem, for every sufficiently large integer $m$ the interval $(b^{m+\alpha},b^{m+\beta})$ contains at least $n$ primes: its prime count is asymptotic to $(b^\beta-b^\alpha)b^m/(m\log b)$, which tends to infinity. Choose $n$ distinct primes therein.

For a divisor $d=\prod p_i^{f_i}>1$, with $0\le f_i\le e_i$, put $k=\sum_i f_i$. Then

$$
b^{km+k\alpha}<d<b^{km+k\beta}.
$$

Since $0<k\alpha<k\beta<1$, its digit length is $km+1$. Distinct divisors of equal degree have equal length and cannot be prefixes of each other. If $d,D$ have degrees $k<\ell$, a prefix relation would imply

$$
0\le D/b^{\ell m}-d/b^{km}<b^{-km}.
$$

But the left-hand difference is strictly greater than $b^{\ell\alpha}-b^{k\beta}\ge b^{(k+1)\alpha}-b^{k\beta}$. Let $\delta$ be the minimum of the latter positive numbers over $1\le k<M$. Choose $m$ so large that $b^{-m}<\delta$. The difference would have to be both greater than $\delta$ and smaller than $b^{-km}\le b^{-m}<\delta$, a contradiction. As $m$ grows, the products are unbounded. This proves infinitude. Taking $b=2$ and all $e_i=1$ resolves the stated existence conjecture. QED.

## 3. Size of the least witness

**Theorem 2.** For fixed integer $b\ge2$, let $a_b(n)$ be the least qualifying integer with exactly $n$ distinct prime factors. Then

$$
n\log n-O(n)\le\log a_b(n)
\le 3n\log n+2n\log\log n+O_b(n).
$$

**Proof.** The lower bound follows from $a_b(n)\ge n!$ and Stirling's formula. For the upper bound take a power $X=b^m$ in $[C_b n^3(\log n)^2,b C_b n^3(\log n)^2)$, with a large fixed constant $C_b$ to be chosen. The PNT gives at least $c_b X/\log X$ primes in $[X,bX)$ for a positive constant $c_b$ and sufficiently large $n$. Define the phase of a prime $p$ there as $\theta_p=\log_b(p/X)\in[0,1)$, and $\varepsilon=c/(n\log X)$ for a sufficiently small positive constant $c$ depending only on $b$.

Call $\theta\in[0,1)$ bad if $\|k\theta\|<4\varepsilon$ for some integer $1\le k\le n$, where $\|\cdot\|$ denotes distance to the nearest integer. For each $k$ the bad set has total length at most $8\varepsilon$ and at most $k+1$ intervals. Thus their union has length at most $8n\varepsilon$ and can be represented by $O(n^2)$ intervals. The map $\theta\mapsto Xb^\theta$ has derivative at most $bX\log b$. The image of the bad set contains at most $8bX(\log b)n\varepsilon+O(n^2)$ integers, by bounding each interval's integer count by its length plus one. Take $c$ so small that the first term is at most $c_b X/(4\log X)$. The $O(n^2)$ term is $o(X/\log X)$. At least $c_b X/(2\log X)$ primes therefore have good phase, for sufficiently large $n$.

Partition $[0,1)$ into $\lceil n/\varepsilon\rceil$ equal half-open bins. At least one contains $\Omega_b(X/(n^2(\log X)^2))$ good primes, with implied positive constant independent of $C_b$. Since $\log X\sim3\log n$ for each fixed $C_b$, choosing $C_b$ sufficiently large guarantees at least $n$ distinct primes in this bin. Form their squarefree product $N$ and choose $\theta_0$ as the phase of one of these primes.

For any divisor $d>1$ of degree $k$, $\log_b d=km+k\theta_0+u_d$ with $|u_d|\le k\varepsilon/n\le\varepsilon$. Since $\|k\theta_0\|\ge4\varepsilon$, the integer part of this logarithm depends only on $k$; thus distinct divisors of equal degree have equal digit lengths. For degrees $k\ne\ell$, the circular distance between the fractional parts of their logarithms is at least $\|(k-\ell)\theta_0\|-2\varepsilon\ge2\varepsilon$, using $1\le|k-\ell|\le n$. Ordinary absolute distance is no smaller. Their mantissas $b^{\{\log_b d\}}$ and $b^{\{\log_b D\}}$ therefore differ by at least $2\varepsilon\log b$ by the mean value theorem.

On the other hand, if $d$ is a prefix of $D$ with digit lengths $L<L+h$, then $d\le D/b^h<d+1$. Dividing by $b^{L-1}$ shows their mantissas differ by less than $b^{-(L-1)}\le X^{-1}$, since every nontrivial divisor is at least $X$. For sufficiently large $n$, $2\varepsilon\log b>X^{-1}$. This contradicts the separation above. The prefix-free product satisfies $N<(bX)^n$, proving the claimed bound after taking logarithms. QED.

## 4. Exact witnesses and verification

Take the first $n$ entries from the following list, for $n=11,12,16$:

135271, 135277, 135281, 135283, 135301, 135319, 135329, 135347, 135349, 135353, 135367, 135389, 135391, 135403, 135409, 135427.

The companion checker proves primality by trial division, enumerates every nontrivial divisor with BigInt, sorts the digit strings lexicographically and checks each adjacent pair for a prefix. This suffices because every string with a given prefix lies in a contiguous lexicographic interval, whose first element is the prefix itself if present. Counts are 2047, 4095 and 65535. These are existence examples, not claims of minimality. The universal results are analytic, not inferred from finite experiments.

## References

[1] R. Zumkeller, OEIS A090335, entry dated November 26, 2003, https://oeis.org/A090335. Related entries A090332 and A090334.

[2] The classical prime number theorem; Stirling's formula. No short-interval prime theorem is used: Theorem 2 uses only a fixed-ratio interval and a count of all integers in excluded regions.

[3] On Prefix-Free and Suffix-Free Sequences of Integers, in Numbers, Information and Complexity (2000), pp. 1–16, https://www.math.uni-bielefeld.de/ahlswede/homepage/public/151.pdf. This work concerns prefixes of ordered prime-factor lists, not digit representations, and is distinct from [1].
