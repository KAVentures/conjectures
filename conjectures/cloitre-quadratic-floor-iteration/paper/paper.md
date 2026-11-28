# Quadratic floor iteration and unbounded half-interval discrepancy

**AI-assisted research draft.** Independent mathematical review and publication priority pending. The dated conjecture is confirmed; Kesten's 1966 bounded-remainder theorem already supplies the discrepancy obstruction once the exact reduction is made.

## Abstract

For each integer $z\ge1$ put $r=(z+\sqrt{z^2+4z})/2$. Let $a_z(n)$ enumerate the positive seeds $m$ for which the iteration $b_1=m$, $b_{k+1}=\lfloor rb_k\rfloor$ consists entirely of odd integers. We prove that membership is equivalent to oddness of the first two terms. The sequence satisfies $a_z(n)=4n+O_z(\log n)$, but its deviation from $4n$ is unbounded in absolute value, refuting Benoit Cloitre's August 10, 2003 conjecture of ultimate periodicity for every $z$. We determine all consecutive gaps and give an exact counterexample to the proposed numerical bound for $z=2$.

## 1. Statement and source

OEIS A086844, introduced by Philippe Deléham on August 9, 2003, is the case $z=2$, $r=1+\sqrt3$. Cloitre's comment dated August 10, 2003 conjectures that $a_z(n)-4n$ is ultimately periodic for every positive integer $z$. His separate formula comment on the same date observes gaps 2, 4 or 6 in the original sequence and suggests $a_2(n)=4n+O(1)$, specifically $|a_2(n)-4n|\le9$. Both comments were directly retrieved at https://oeis.org/A086844.

## 2. Exact reduction

For $z\ge1$, $(z+1)^2<z^2+4z<(z+2)^2$, so $r$ is irrational. It satisfies $r^2=zr+z$ and $z<r<z+1$. For a positive integer $x$, let $y=\lfloor rx\rfloor$ and $u=rx-y\in(0,1)$. Then
$$ry=r^2x-ru=z(x+y)+(z-r)u,$$
with $-1<(z-r)u<0$. Consequently
$$\lfloor r\lfloor rx\rfloor\rfloor=z(x+\lfloor rx\rfloor)-1.$$
Every orbit obeys the exact recurrence $b_{k+2}=z(b_{k+1}+b_k)-1$. If its first two terms are odd then all are odd by induction, and the converse is immediate.

Write $m=2j+1$, $j\ge0$. The second term is odd exactly when $\{rj+r/2\}\in I=[1/2,1)$. Thus for $N\ge1$ define
$$B(N)=\sum_{j=0}^{N-1}{\bf1}_I(\{rj+r/2\}),\quad D(N)=B(N)-N/2.$$
Weyl equidistribution gives $B(N)\sim N/2$; in particular the admissible seeds have density $1/4$. Setting $N_n=(a_z(n)+1)/2$, we have $B(N_n)=n$ and
$$a_z(n)-4n=-4D(N_n)-1.$$

## 3. Unbounded discrepancy

The interval length $1/2$ does not belong to $\mathbb Z+r\mathbb Z$, since $r$ is irrational. Kesten's classical bounded-remainder theorem therefore supplies the obstruction. For completeness, here is a direct Fourier proof for the precise starting point.

On the unit circle let $f(x)={\bf1}_I(x)-1/2$ and $S_N(x)=\sum_{j=0}^{N-1}f(x+jr)$. Suppose $|S_N(r/2)|\le C$ for all $N\ge0$. Then $|S_N(r/2+mr)|\le2C$ for every $m\ge0$ by subtracting two prefix sums. The forward orbit is dense, and $S_N$ is locally constant except at finitely many endpoints. Hence $\int_0^1|S_N(x)|^2\,dx\le4C^2$.

For nonzero $k$, the magnitude of the Fourier coefficient of $f$ is $1/(\pi|k|)$ if $k$ is odd, and zero otherwise. Parseval gives
$$\int_0^1|S_N(x)|^2\,dx=\sum_{k\ne0}|\widehat f(k)|^2\frac{|1-e^{2\pi ikNr}|^2}{|1-e^{2\pi ikr}|^2}.$$
Average over $N=1,\ldots,M$. For each fixed nonzero $k$, the numerator average tends to 2, by the finite geometric-sum identity and irrationality. Applying the upper bound to each finite subset of frequencies and then taking the supremum of finite subsets gives
$$\sum_{k\ne0}\frac{|\widehat f(k)|^2}{|1-e^{2\pi ikr}|^2}\le2C^2.$$
But the denominators $q_i$ of continued-fraction convergents of $r$ include infinitely many distinct odd integers, since consecutive denominators are coprime and tend to infinity. For each of these, $\|q_ir\|<1/q_i$, so $|1-e^{2\pi iq_ir}|<2\pi/q_i$. Its term in the sum exceeds $1/(4\pi^4)$. The series diverges, a contradiction.

Thus $D(N)$ is unbounded in absolute value. If $D(N_n)$ were bounded then all $D(N)$ would be bounded: between two consecutive hit indices $N_n$ and $N_{n+1}$, the count is constant until the jump of 1 at the latter endpoint, and the discrepancy decreases linearly in between. The initial segment is finite. The exact relation in Section 2 now implies $\sup_n|a_z(n)-4n|=\infty$. Ultimate periodicity would imply boundedness, so the conjecture is false for every $z\ge1$.

## 4. Logarithmic upper bound

Quadratic irrationality implies bounded continued-fraction partial quotients. For a convergent $p_i/q_i$, $|r-p_i/q_i|<q_i^{-2}$. The first $q_i$ rotation points starting at any phase can be paired with the equally spaced grid with the same phase and increment $p_i/q_i$, each at circular distance less than $1/q_i$. Only $O(1)$ grid points within $1/q_i$ of the two interval endpoints can change membership, and the grid itself has discrepancy at most 1. Thus every block of length $q_i$ has bounded discrepancy uniformly in its phase and $i$ (small denominators are harmless).

Greedily subtract the largest denominator $q_i\le N$ from the remaining length, using it at most $a_{i+1}+1$ times before passing to smaller denominators, by $q_{i+1}=a_{i+1}q_i+q_{i-1}$. Bounded partial quotients and geometric growth every two steps show that this decomposes a prefix of length $N$ into $O_z(\log(N+1))$ such blocks. Hence $D(N)=O_z(\log(N+1))$. Since $a_z(n)\sim4n$, Section 2 gives $a_z(n)=4n+O_z(\log(n+1))$.

## 5. Exact gaps

Put $\delta=z+1-r=1/(r+1)$, where the equality follows from the quadratic equation. Then $0<\delta<1/2$ and the rotation is subtraction of $\delta$ modulo one. A run in the complement $[0,1/2)$ immediately following a point in $I$ begins at $y\in[1/2-\delta,1/2)$. Its length is $s=\lfloor y/\delta\rfloor+1$: after $s$ subtractions the point wraps into $I$, and before that it stays in the complement. Since $1/(2\delta)$ is irrational, $s$ is either $\lfloor1/(2\delta)\rfloor$ or $\lceil1/(2\delta)\rceil$, each attained on a nonempty open subinterval of entry phases. Density of the rotation orbit implies both entry types occur infinitely often. Two consecutive points in $I$ also occur infinitely often since $\delta<1/2$.

Successive admissible seeds thus differ by 2 when no complement point intervenes, and by $2(s+1)$ otherwise. All three possibilities occur infinitely often. With $t=(r+1)/2$, the exact gap set is
$$\{2,\ 2(\lfloor t\rfloor+1),\ 2(\lceil t\rceil+1)\}.$$
For $z=2$ this confirms Cloitre's observed set $\{2,4,6\}$.

## 6. Exact finite counterexample

For $z=2$, $\lfloor rm\rfloor=m+\lfloor\sqrt{3m^2}\rfloor$. Exact integer-square-root enumeration yields $a_2(838)=3363$, so $a_2(838)-4\cdot838=11$. This is the first violation of the proposed bound 9, as the checker verifies all preceding admissible seeds. The checker reproduces the published 58-term prefix and checks the gap formula and recurrence for parameters 1 through 20 over the stated finite ranges. The finite computations are not required for the universal proof.

## References and credit

- Philippe Deléham and Benoit Cloitre, OEIS A086844, https://oeis.org/A086844 (entry August 9, 2003; conjecture and observation August 10, 2003).
- H. Kesten, *On a conjecture of Erdős and Szüsz related to uniform distribution mod 1*, Acta Arithmetica 12 (1966), 193–212. The bounded-remainder characterization is prior work, not claimed as new.
- L. Kuipers and H. Niederreiter, *Uniform Distribution of Sequences*, Wiley, 1974. Classical irrational rotation, Fourier and continued-fraction methods.
- Classical Lagrange theorem on periodic continued fractions of quadratic irrationals.

The candidate contribution is the exact quadratic floor reduction, its application to all parameters of the dated conjecture, and the gap classification. The central discrepancy obstruction and logarithmic upper bound use classical mathematics. Priority is not established by the absence of an earlier explicit resolution in bounded searches. No formal certification or independent human review has occurred.
