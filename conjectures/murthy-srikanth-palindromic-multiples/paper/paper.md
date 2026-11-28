# Existence and exponential multiplicity of exact-length palindromic multiples

**Complete candidate proof with exact finite base.** AI-assisted draft, 28 November 2026; priority, conjecture-comment dates and independent review unconfirmed.

## Statement

OEIS A084013 and A084015, attributed to Amarnath Murthy and Meenakshi Srikanth on 23 May 2003, respectively seek the smallest and largest n-digit palindromic multiple of n, with zero used if none exists. When 10 divides n, the entries allow left-zero padding for the palindrome test. Both assert that no entry is zero.

We prove both existence assertions for all positive integers n. More strongly, if F(n) denotes the number of admissible n-digit multiples, then F(n)>=10^(n/8) for every n>=64. Here an admissible string has n digits and a nonzero first digit; when 10 divides n we permit palindromicity after left-zero padding. Our construction appends z=v_10(n) trailing zeros to an ordinary palindrome, which satisfies this convention by prepending z zeros for the palindrome test. No claim is made to compute the smallest or largest admissible value.

## 1. Cyclic group expansion

Let S be a nonempty subset of Z/MZ, with M>=1. Suppose gcd(u,v,M)=1. Then

    |S+{0,u,...,9u}+{0,v,...,9v}| >= min(M, |S|+9).

For M=1 the conclusion is immediate. Otherwise write A_w(S)=S union (S+w). Each application increases cardinality by at least one unless the set is invariant under translation by w. Once invariance holds, all subsequent applications of A_w leave the set unchanged; moreover any application of A_v preserves invariance under w, because translations commute.

Apply A_u nine times and then A_v nine times. If either series grows at every step, the claimed bound follows. Otherwise the first series reaches u-invariance, which survives the second series; the second reaches v-invariance as well. Since u and v together generate the entire cyclic group, the final nonempty set is the whole group. Repeated applications correspond exactly to adding the digit choices 0,...,9 times the coefficient; no variable is used outside its permitted digit range.

## 2. Palindrome coefficients

Write n=2^a 5^b m with gcd(m,10)=1. Set z=min(a,b), L=n-z, s=max(a,b)-z, t=max(1,s). We seek a length-L palindrome P such that n divides 10^z P. It suffices that 2^(a-z)5^(b-z) and m both divide P.

Index mirrored pairs from the outside by i=0,...,floor(L/2)-1. Their decimal coefficients are

    w_i=10^i+10^(L-1-i).

For two consecutive pair indices,

    10 w_(i+1)-w_i=99*10^i.

Thus any prime dividing both coefficients and m divides 99. But w_i is 2 modulo 3. If L is odd, the two powers of 10 in w_i have the same parity of exponent, and w_i is +/-2 modulo 11. If L is even, both coefficients are divisible by 11, and every such palindrome is divisible by 11 (there is no central digit).

Set h=11 if L is even and 11 divides m, and h=1 otherwise. Set M=m/h. For every consecutive pair of available coefficients,

    gcd(w_i/h,w_(i+1)/h,M)=1.

When h=1 this follows from the preceding observations; when h=11 divide the coefficient identity by 11 to obtain 9*10^i. The divided coefficients are still nonzero modulo 3, since 11 is a unit modulo 3. This also covers higher powers of 11 in m.

## 3. Outer digits and free variables

Reserve the last t digits of P and mirror them at the beginning. When s>0, fix the suffix to the decimal representation, padded on the left to t=s digits, of 2^s if a>b, or 5^s if b>a. Its length is at most s, and its last digit is nonzero. When s=0 choose the one-digit suffix 1. The reflected first digit is therefore nonzero. The suffix guarantees divisibility by 2^(a-z)5^(b-z) because this factor divides 10^t and the suffix integer.

Set the central digit, if present, to zero. There remain R=floor(L/2)-t free mirrored pairs, which can be grouped into J=floor(R/2)=floor((L-2t)/4) disjoint consecutive pairs of variables, with a possible leftover variable.

For n>=24 we have z+2t<=2 log_2 n: if s>=1, z+2s<=2max(a,b)<=2log_2 n; if s=0, z+2<=log_2 n+2<=2log_2 n. Consequently

    J >= (n-2log_2 n-3)/4.

In particular the reserved digits are disjoint. The inequality 9J>=n holds for n>=24, since 5n-18log_2 n-27 is positive at n=24 and strictly increasing thereafter (its derivative is 5-18/(n ln 2)>0). Hence 9J>=M-1.

Let P0 be the fixed palindrome with all free digits zero. It is divisible by h, as is every permitted modification. Allow each free mirrored pair digit to run independently from 0 to 9. On dividing by h, each group of two consecutive variables adds a set of residues of the form in Section 1. By Section 2 each group increases the reachable set by at least nine unless it is already the whole group Z/MZ. Starting with residue zero, J groups therefore reach all residues, including -P0/h modulo M. If M=1 the congruence is automatic. This yields a palindrome P divisible by m without disturbing the outer digits. It follows that n divides 10^z P.

The resulting decimal representation has exactly n digits and, if z>0, is an ordinary palindrome with z trailing zeros, hence meets the permitted zero-padding convention. This proves existence for all n>=24.

## 4. Exponential multiplicity

Only J0=ceil((M-1)/9) of the J groups are needed to guarantee complete modular coverage. Reserve these groups for the congruence, and choose each of the other R-2J0 free mirrored digits arbitrarily. This arbitrary choice changes the baseline residue but not the coefficient condition or the fixed outer digits; the reserved groups still solve the resulting congruence. Different choices give distinct integers. Thus

    F(n)>=10^(R-2J0).

Using R>= (n-z-2t-1)/2 >= n/2-log_2 n-1/2, M<=n, and the integer ceiling estimate J0<=(n+7)/9, we obtain

    R-2J0 >= 5n/18-log_2 n-37/18
            >= 5n/18-log_2 n-3
            >= n/8                    (n>=64).

For the last inequality, (5/18-1/8)n-log_2 n-3 is positive at 64 and increasing thereafter, as its derivative is 11/72-1/(n ln 2)>0. This proves the claimed exponential lower bound.

## 5. Required finite base

For 1<=n<=23 the accompanying standard-library Python program assigns mirrored digits by exact residue dynamic programming, including a central digit when L is odd. Start with the state 0 and an empty string. For each coefficient, try digits 0 through 9 (1 through 9 for the outermost pair or single digit), and retain one prefix per resulting residue modulo n. The coefficients include the factor 10^z for the appended zeros. Future possibilities depend only on the current residue, so retaining one representative per residue does not lose a possible solution. The program reconstructs a witness of residue zero, then independently verifies its length, nonzero leading digit, residue by Horner's rule, and palindromicity (after stripping trailing zeros only if 10 divides n).

All 23 required witnesses appear in expected.txt; several coincide with already published OEIS terms and are not claimed as new numbers. Together with Section 3 these exact witnesses complete the existence proof for all n. QED (analytic proof with exact finite base).

## Scope

The proof establishes existence, not an extremal formula for either sequence. The exponent is a lower bound, not an asymptotic equality. The finite base is required by the proof as written; further construction and parameter checks are supplemental. See [sources](../SOURCES.md) and [methodology](../METHODOLOGY.md).
