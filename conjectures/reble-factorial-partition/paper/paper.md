# A constructive proof of Reble's factorial-partition conjecture

**Complete candidate proof, publication priority and independent review unconfirmed.** AI-assisted draft, 28 November 2026.

## Statement

For n>=1, partition {1,...,2n} into sets A,B of size n. Minimize the positive integer ratio R=prod(A)/prod(B) over partitions for which the ratio is an integer. In OEIS A085057, Don Reble (1 July 2003) conjectured that the minimum equals the squarefree kernel of (2n)!, i.e. the product of primes whose exponents in (2n)! are odd. Here "squarefree part" means that kernel, not the radical.

We prove the conjecture by an explicit greedy construction.

## Lower bound and swaps

Any admissible integer R satisfies R=(2n)!/prod(B)^2, so v_p(R) is a nonnegative integer with the same parity as v_p((2n)!). The squarefree kernel therefore divides R and is a lower bound.

Initially take B={1,...,n}, A={n+1,...,2n}, with ratio C=binom(2n,n). For each prime p let d_p=floor(v_p(C)/2). A swap of u in the original B and pu in the original A changes the ratio by 1/p². If all swaps have disjoint endpoints, their effects multiply. Exactly d_p swaps at each p would give C/prod(p^(2d_p)), which is the desired kernel since C=(2n)!/(n!)². Both sets retain size n.

## Greedy construction

Put x=sqrt(2n). By Legendre's formula,

    v_p(C)=sum_{j>=1}(floor(2n/p^j)-2floor(n/p^j)).

Each term is 0 or 1, and only powers at most 2n contribute. Thus d_p<=floor(log_p x), and no swaps are required for primes p>x.

Process primes in decreasing order, choosing at each step any unused candidate pair (u,pu), with n/p<u<=2n/p. Since p>=2, u<=n and pu>n. The candidate pairs for a fixed p are disjoint, and their number is

    M_p=floor(2n/p)-floor(n/p)>=x²/(2p)-1.

A previously used pair eliminates at most two of these candidates. Let T=sum_p d_p. It suffices to show M_p>2s at each step, where s is the number of swaps already used (a sharper count for large p is below).

### Case 1: p>=3 and p>sqrt(x)

If d_p>0, then p<=x and d_p=1. Each larger prime q<=x requires at most one swap. The number of such odd primes is at most floor((x-p)/2); at most x-p candidates have been eliminated. By AM-GM,

    M_p-(x-p)>=x²/(2p)+p-x-1
               >=(sqrt(2)-1)x-1>0,

as x>=p>=3. Hence the required swap exists.

### Case 2: x>=16 and p<=sqrt(x)

Set L=floor(log_2 x). By counting prime powers and using pi(t)<=(t+1)/2 for t>=2,

    2T <= sum_{j=1}^L (x^(1/j)+1)
       <= x+(L-1)sqrt(x)+L <=2x.

For the last inequality, L<=sqrt(x) since L>=4 and 2^(L/2)>=L (induction from L=4, using (L+1)/L<=5/4<sqrt(2)).

Consequently

    M_p>=x^(3/2)/2-1>=2x-1>=2T-1.

At any step at most 2(T-1) candidates are eliminated, so an unused pair remains.

These two cases cover all primes when x>=16.

### Case 3: x<16 (n<128)

Case 1 still handles every p>=3 with p>sqrt(x). The only other possible primes are p=2 or p=3.

For p=3<=sqrt(x), x>=9 and n>=41. At most six swaps at primes >=3 are required altogether: d_3<=2, and each of 5,7,11,13 contributes at most one. Before any required 3-swap at most five swaps have occurred, eliminating at most ten candidates, whereas M_3>=n/3-1>10.

For p=2 the candidate count is ceil(n/2). The bound d_p<=floor(log_p x) gives the following elementary estimates:

| n | Upper bound on T | Lower bound on M_2 |
|---|---:|---:|
| 9–12 | 3 | 5 |
| 13–20 | 4 | 7 |
| 21–32 | 6 | 11 |
| 33–127 | 9 | 17 |

Indeed, in these ranges x is respectively less than 5, less than 7, at most 8, and less than 16. In the first range the only relevant primes are 2,3, with bounds 2,1. In the second the bounds at 2,3,5 are 2,1,1. In the third the bounds at 2,3,5,7 are 3,1,1,1. In the fourth the bounds at 2,3,5,7,11,13 are 3,2,1,1,1,1. In all four ranges M_2>=2T-1.

For n=1,2 there are no required swaps (directly C=2,6). For n=3,4, x<3 so only p=2 is relevant and d_2<=1. For n=5,6,7, x<4 and T<=2, hence M_2>=3. Finally n=8 has C=12870 and v_2(C)=1, so no 2-swap is needed. This exhausts the small cases.

Thus the greedy construction always succeeds. Swapping the specified disjoint pairs produces an equal-cardinality partition attaining the lower bound. QED.

## Verification

Run node verify.cjs (standard library only). It checks every n=1,...,4999, constructs the partitions, verifies endpoint disjointness and independently factors the elements of both sets to check all prime exponents of the ratio. It also checks the candidate-count inequality directly for all nontrivial prime requirements below n=128. These tests are supplemental: the proof above covers the finite range analytically and does not rely on code.

See the source and methodology notes for limitations on novelty, open status, and human review.
