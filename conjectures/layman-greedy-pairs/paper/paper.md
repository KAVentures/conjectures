# Bounded-error asymptotics for Layman's generalized greedy pairs

**Complete direct proof; related prior literature, priority and current open status unconfirmed.** AI-assisted draft, 28 November 2026.

## Statement

The generalization attributed to John W. Layman in OEIS A072061 (8 July 2004) concerns the sequence starting at a(1)=1, with even-indexed terms a(2n)=a(2n-1)+floor(2kn) and each subsequent odd-indexed term the smallest positive integer not already used, for a fixed real k>0. The proposed ratio limit is k+sqrt(k²+1).

We prove a stronger quantitative statement. Define

    alpha = 1-k+sqrt(k²+1),
    beta  = 1+k+sqrt(k²+1),
    d = 2k,
    h = ceil(1/d)-1,
    D = beta(h+1)/(beta-2).

For every n>=1,

    |a(2n-1)-alpha*n| <= D,
    |a(2n)-beta*n| <= D+1.

In particular the proposed ratio limit holds, with error O_k(1/n). No rationality hypothesis is required.

## Proof

Let x_n=a(2n-1) and y_n=a(2n)=x_n+floor(d*n). The mex rule implies x_n is strictly increasing: all integers smaller than x_n have been used and x_n is used at step n. Since floor(d*n) is nondecreasing, y_n is strictly increasing too.

A coincidence x_i=y_j with i>j is prohibited by mex; with i<j it is prohibited by x_i<x_j<=y_j. Hence the only coincidences are x_i=y_i, precisely for i<=h. This also handles d<1, when the two subsequences are not initially disjoint.

Let j=j_n be the number of earlier y_i strictly below x_n. Since y_i>=x_i for every i and x_i increases, 0<=j<=n-1. Set m=min(j,h). All x_n-1 positive integers below x_n have already appeared, and their number equals (n-1)+j-m by inclusion-exclusion. Thus

    x_n=n+j-m,        j=x_n-n+m.                  (1)

We have y_j<x_n<=y_(j+1), interpreting y_0=0. The upper endpoint y_(j+1) is an earlier term unless j=n-1.

Direct calculation gives 1<alpha<2<beta, beta-alpha=d, and beta(alpha-1)=alpha. Define e_i=x_i-alpha*i. Then y_i=beta*i+e_i-f_i with f_i=d*i-floor(d*i) in [0,1). Use induction assuming |e_i|<=D for all i<n; set e_0=f_0=0. The strict lower endpoint inequality gives

    beta*j-D-1 < x_n.

Substitute (1) and x_n=alpha*n+e_n. Cancel the n terms via beta(alpha-1)=alpha, to obtain

    (beta-1)e_n < D+1-beta*m <= D+1.

Since (beta-2)D=beta(h+1)>=1, this yields e_n<=D.

If j+1<n, use x_n<=y_(j+1)<=beta(j+1)+D. The same cancellation yields

    (beta-1)e_n >= -beta(m+1)-D
                  >= -beta(h+1)-D
                  = -(beta-1)D.

Hence e_n>=-D. If j=n-1, equation (1) gives instead

    e_n=(2-alpha)n-1-m >= -1-h >= -D.

Both arguments apply when n=1 (the upper endpoint is then the boundary case), so induction proves the asserted bound. Finally y_n-beta*n=e_n-f_n gives the second inequality.

Since x_n>=n, the ratio error is bounded explicitly:

    |y_n/x_n-beta/alpha|
      <= [alpha(D+1)+beta*D]/(alpha*n).

The identity beta/alpha=k+sqrt(k²+1) finishes the proof. QED.

## Reproduction and scope

The standard-library Node.js verifier checks 255 distinct positive rational values of d (therefore also k=d/2), 10,000 pairs each. It generates the literal mex recurrence, counts overlaps and verifies (1) and monotonicity. Integer square-root brackets give certified rational bounds on alpha; the tested error bound is the slightly looser integer ceiling of (h+1)(1+4/d), which dominates D because beta-2>=d/2. All sequence and inequality checks use exact integers, without floating-point square roots. The proof, not sampling, establishes the exact displayed D and the conclusion for all positive real k.

This is not a claim that the original asymptotic or the bounded-error refinement is new. See [sources](../SOURCES.md) for closely related earlier work and the limitations of the literature check.
