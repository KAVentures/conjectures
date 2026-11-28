# Divisibility by digit permutation in consecutive integer intervals

**Complete candidate proof with a finite computational base; priority and independent review unconfirmed.** AI-assisted draft, 28 November 2026.

## Original statements

OEIS A076070 and A076072, authored by Amarnath Murthy and dated 5 October 2002, respectively concern the smallest and largest multiples of n that can be formed using the digits of the n integers from n(n-1)/2+1 through n(n+1)/2, taking value zero if no such multiple exists. Both entries conjecture that no term is zero.

We prove the common existence assertion for every positive integer n. We also prove a stronger unbounded-range theorem.

**Theorem.** For every integer n>=1000 and every positive integer u, the multiset of decimal digits of u,u+1,...,u+n-1 can be arranged, without a leading zero and using each digit occurrence exactly once, into a positive integer divisible by n.

## 1. Modular coverage by adjacent swaps

Write n=2^a 5^b m with gcd(m,10)=1. Put g=gcd(m,9), M=m/g. Take k=max(a,b).

Reserve k zeros for the last k digits and one nonzero digit for the first digit. Suppose the remaining digits can be organized to include at least M-1 disjoint pairs, each of the form (0,1), (2,3), (4,5), (6,7), or (8,9). Arrange each pair in adjacent positions in increasing order; place any leftover digits between the pairs and the reserved terminal zeros.

Let N0 denote the resulting positive integer. Any such arrangement is divisible by 2^a 5^b. Furthermore, digit sums are invariant under permutations modulo 9. Since g is an odd divisor of n and divides 9, the sum

    nu+n(n-1)/2

of the original consecutive integers is divisible by g. Thus g divides N0 and every other rearrangement.

Reversing one pair changes N0 by 9*10^j, where j is the exponent of the place occupied by the less significant digit of the pair. After division by g, its residue w=(9/g)*10^j is a unit modulo M. Indeed gcd(9/g,m/g)=1 by the definition of g, and gcd(10,m)=1.

If M=1 no swaps are needed. Otherwise, in the cyclic group Z/MZ start with S={0}. Each optional pair reversal replaces S by S union (S+w). If this union has the same size as S, translation by the unit w preserves S and hence all residues lie in S. Therefore every new pair increases the size by at least one unless S is already the whole group. With M-1 pairs we can realize any residue, in particular -N0/g modulo M.

Since the pairs are disjoint, their positional changes add independently. The selected reversals make the resulting integer divisible by m while preserving the leading digit and all reserved trailing zeros. Coprimality then gives divisibility by n.

## 2. Supply of disjoint digit pairs

Let q=floor(n/1000)>=1. Temporarily pad positive integers shorter than three digits to length three. In the units, tens and hundreds positions separately, each full period of length 10, 100 or 1000 contains each digit respectively 1, 10 or 100 times. A consecutive interval of n integers contains floor(n/T) disjoint complete periods of length T (the starting residue is irrelevant).

Within these complete periods, match occurrences of 0 with 1, 2 with 3, 4 with 5, 6 with 7 and 8 with 9. Distinct positions use distinct digit occurrences. We obtain at least

    P = 5 floor(n/10)+50 floor(n/100)+500 floor(n/1000)
      >= n-55+500q

disjoint pairs of the required types. These pairs refer to digit occurrences, not to adjacency in the original numbers; adjacency is imposed later by rearrangement.

Undo the padding. At most nine artificial tens zeros (integers 1 through 9) and 99 artificial hundreds zeros (integers 1 through 99) were present, so at most 108 matched pairs disappear.

The units positions contain at least floor(n/10) genuine zeros. As n<1000(q+1) and q+1<=2^q for q>=1,

    k <= log_2 n < 10+q <= 100q <= floor(n/10).

Thus we can reserve the k trailing zeros and a genuine nonzero leading digit. Reserving them destroys at most k+1 matched pairs, which is at most 11+q. At least

    n-55+500q-108-(11+q) = n+499q-174

pairs remain. This is greater than n for q>=1 and therefore greater than M-1. The modular-coverage argument applies, proving the theorem.

## 3. Complete original conjecture: finite base

For the specific triangular-number intervals and n>=1000 the theorem applies directly. For every n from 1 through 999, verify.py gives an explicit witness. In 992 cases it generates a witness using exact modular subset-sum dynamic programming over adjacent-pair reversals; in seven cases (2,4,5,8,11,12,16) the witness is recorded directly in the script.

In every case the independent final checks compare the complete digit multiset, require a nonzero first digit and compute the residue by Horner's rule modulo n. No heuristic or floating-point equality is involved. The deterministic script is part of the proof of the finite base and requires only Python's standard library. It does not claim to compute the smallest or largest admissible arrangement.

Combining the verified finite base with the theorem proves that neither A076070 nor A076072 has a zero entry. QED (analytic argument plus exact finite verification).

## Scope

The arbitrary-interval theorem is asserted only for n>=1000. The finite checks concern the original triangular-number intervals, not all intervals of small length. The 2002 dates are the sequence attribution dates, not independently established conjecture-comment dates. Publication priority and independent review remain unconfirmed; see [sources](../SOURCES.md) and [methodology](../METHODOLOGY.md).
