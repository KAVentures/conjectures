# Mean values of divisors of the form \(k^d+1\)

**AI-assisted research draft.** Independent mathematical review and publication priority pending. The OEIS entries date to 2002; the exact dates of the conjecture comments have not been independently recovered.

## Abstract

For each fixed integer $d\ge2$ let
$$a_d(n)=\#\{1\le k\le n:k^d+1\mid n^d+1\}.$$
Two conjectures in Benoit Cloitre's OEIS entries A066743 and A069929 predict that the means of $a_2$ and $a_3$ grow like positive constants times $\log\log N$. We show instead that for every fixed $d\ge2$,
$$\sum_{n\le N}a_d(n)=C_dN+O_{d,\varepsilon}(N^{\theta_d+\varepsilon}),$$
where
$$C_d=1+\sum_{k\ge1}\frac{\rho_d(k^d+1)}{k^d+1},\qquad \rho_d(q)=\#\{u\bmod q:u^d\equiv-1\bmod q\},$$
and $\theta_2=3/4$, $\theta_d=d/(d+1)$ for $d\ge3$. The constant is finite. We also establish the existence of the natural density of every level set of $a_d$.

## 1. Original statements

A066743 (entry dated January 16, 2002) predicts $N^{-1}\sum_{n\le N}a_2(n)\sim c\log\log N$ for $1<c<2$. A069929 (entry dated May 5, 2002) predicts the corresponding asymptotic for $d=3$ with $1<C<3/2$. The definitions and statements were directly checked on both primary OEIS pages. These are counts of *special-form divisors*, not the ordinary divisor function of $n^d+1$. Distinct positive $k$ give distinct divisors and distinct quotients.

## 2. Modular root bound

By the Chinese remainder theorem, $\rho_d$ is multiplicative. All roots are units. For an odd prime power $p^e$, the unit group is cyclic, so the number of roots of $u^d=-1$ is at most $d$. For a power of two, the unit group has at most two cyclic factors, one of order at most two (the small exponents are immediate), so at most $2d$ roots are possible. Thus $\rho_d(q)\le2d^{\omega(q)}$. For every $\eta>0$, $d^{\omega(q)}=O_{d,\eta}(q^\eta)$: for primes $p\ge d^{1/\eta}$ each factor $d\le p^\eta$, and the finitely many smaller primes contribute only a fixed multiplier. Consequently
$$\rho_d(k^d+1)=O_{d,\varepsilon}(k^\varepsilon).$$
The series defining $C_d$ converges, and its tail beyond $Y$ is $O_{d,\varepsilon}(Y^{1-d+\varepsilon})$ for $0<\varepsilon<d-1$. It suffices to prove the theorem for arbitrarily small positive $\varepsilon$.

## 3. Small divisors

The diagonal $n=k$ contributes $N$ for positive integer $N$. Choose a real cutoff $1\le Y<N$. For each positive integer $k\le Y$, the periodic count modulo $q=k^d+1$ satisfies
$$\#\{k<n\le N:q\mid n^d+1\}=N\rho_d(q)/q+O(\rho_d(q)+1).$$
Indeed, the count among $1,\ldots,N$ differs from its mean by at most $\rho_d(q)$; among $1,\ldots,k$ only $k$ satisfies the condition, by strict monotonicity of $n^d+1$. Summing and replacing the partial series by the full series gives
$$S_{\rm small}=(C_d-1)N+O_{d,\varepsilon}(Y^{1+\varepsilon}+NY^{1-d+\varepsilon}).$$

## 4. Large divisors: rational spacing

For an off-diagonal solution set $m=(n^d+1)/(k^d+1)\ge2$. Then
$$n^d-mk^d=m-1,\qquad (n/k)^d=m+(m-1)/k^d.$$
The mean value theorem applied to $x^{1/d}$ gives
$$0<n/k-m^{1/d}\le (m-1)/(d m^{(d-1)/d}k^d)<m^{1/d}/(dk^d).$$
Fix $m$ and restrict $k$ to $K\le k<2K$ for some $K\ge1$. The fractions $n/k$ lie in an interval of length at most $m^{1/d}/(dK^d)$. They are distinct: a fixed ratio determines $k^d=(m-1)/((n/k)^d-m)$ uniquely, hence also $n$. Any two distinct such fractions differ by at least $1/(k_1k_2)>1/(4K^2)$, irrespective of whether they are reduced. Therefore the number of solutions for that quotient and dyadic interval is at most
$$1+(4/d)m^{1/d}K^{2-d}.$$

For $d=2$, choose $Y=N^{3/4}$. For $k>Y$ and $n\le N$, $m\le2N^{1/2}$; the spacing bound is $O(1+\sqrt m)$. Cover the large $k$ by $O(\log N)$ intervals $[K,2K)$, starting with $K=Y$ (exclude $k=Y$ when it is an integer). Summing over the integer quotients and intervals yields
$$S_{\rm large}\ll(\log N)\sum_{2\le m\le2N^{1/2}}(1+\sqrt m)\ll N^{3/4}\log N.$$
Together with the small-divisor bound and diagonal this gives the asserted quadratic estimate (use a sufficiently small auxiliary exponent and absorb logarithms in $N^\varepsilon$).

For $d\ge3$ choose $Y=N^{d/(d+1)}$. Then $m\le2N^{d/(d+1)}$, and $K\ge Y$ implies
$$m^{1/d}K^{2-d}\ll_d N^{(1+d(2-d))/(d+1)}\le1\cdot O_d(1),$$
since $1+d(2-d)<0$ for $d\ge3$. Thus there are $O_d(1)$ solutions for each quotient and interval. The sum is $O_d(N^{d/(d+1)}\log N)$. The small-divisor error $Y^{1+\varepsilon}+NY^{1-d+\varepsilon}$ is $O_{d,\varepsilon}(N^{d/(d+1)+\varepsilon})$ after choosing the auxiliary exponent sufficiently small. Adding the diagonal completes the theorem. For real $N$, replacing it by its floor affects the main term by $O(1)$. In particular both conjectures are false, since the means converge to finite positive constants. QED.

## 5. Limiting distribution

Fix a positive integer $J$. For each positive integer $K$ define
$$b_K(n)=1+\sum_{1\le k\le K}{\bf1}_{k^d+1\mid n^d+1}.$$
This is periodic, so every level set has natural density. For $n>K$, $a_d(n)-b_K(n)$ is the nonnegative count of off-diagonal solutions with $k>K$. By the mean theorem and periodic counting of finitely many terms,
$$\limsup_{N\to\infty}\frac{\#\{n\le N:a_d(n)\ne b_K(n)\}}N\le \sum_{k>K}\frac{\rho_d(k^d+1)}{k^d+1}.$$
The omitted $n\le K$ contribute only $O(K/N)$. The difference between the empirical frequencies of $a_d(n)=J$ and $b_K(n)=J$ is bounded by the mismatch frequency. Hence the difference between the upper and lower densities of the first level set is at most twice the displayed tail, tending to zero. This proves existence of each density. In fact the densities sum to one: Markov's inequality and the bounded mean give $\limsup_{N\to\infty}N^{-1}\#\{n\le N:a_d(n)>J\}\le C_d/J$. The case $d=2,J=1$ addresses existence of the density of OEIS A066755, not the numerical value conjectured there in 2025.

## 6. Reproducibility and attribution

The accompanying script calculates the first 10,000 terms of each of the $d=2,3$ constant series including the diagonal contribution, by factoring the relevant moduli and counting roots in unit groups. For the cubic modulus use $k^3+1=(k+1)(k^2-k+1)$ and merge prime multiplicities. Every term is rounded down at scale $10^{18}$, and the sum is displayed rounded down to 12 decimal places. The total rounding error before display is less than $10^{-14}$, plus less than $10^{-12}$ for display. These are strict finite-series lower approximations to the full constants, not error-certified approximations of the infinite tails. Small root counts are independently checked by direct modular enumeration. Direct divisibility enumeration for degrees 2 through 5 also checks the rational-spacing bound on finite groups, using its integer-powered form. These checks are supplementary to the analytic proof.

Sources: Benoit Cloitre, OEIS A066743 (https://oeis.org/A066743) and A069929 (https://oeis.org/A069929). A066755 (https://oeis.org/A066755) includes a later numerical density suggestion by Amiram Eldar (May 2025). Credit the classical cyclic-unit-group structure, CRT, elementary mean value theorem, and spacing of rational numbers. The candidate contribution is the large-divisor spacing argument and its combination with periodic counting to give a power-saving error and limiting densities. Ordinary divisor sums of polynomial values are a different problem. No earlier exact proof was located in bounded searches, but priority and precise conjecture-comment ages remain unconfirmed. No formal proof kernel or independent referee review has been performed.
