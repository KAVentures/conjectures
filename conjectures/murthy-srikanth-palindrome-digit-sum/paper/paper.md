# Simultaneously divisible palindromes and digit sums

**Complete candidate proof with exact computational base.** AI-assisted draft, 28 November 2026. Priority, original conjecture-comment date and independent review unconfirmed.

## Statement

OEIS A084017, attributed to Amarnath Murthy and Meenakshi Srikanth on 23 May 2003, seeks the smallest n-digit palindromic multiple of n whose digit sum is also a multiple of n. A zero is recorded if no such number exists. For n divisible by ten, the original entry permits leading-zero padding in testing palindromicity. Its conjecture is that no entry is zero.

We prove the existence assertion for every positive integer n. The construction uses an ordinary palindrome followed by z trailing zeros, where z=v_10(n); equivalently it becomes a palindrome after prepending z zeros. It does not claim to compute the smallest admissible number.

## 1. Cyclic group expansion

Let u,v generate Z/MZ, with M>=1, and let S be nonempty. For any positive integer c,

    |S+{0,u,...,cu}+{0,v,...,cv}| >= min(M, |S|+c).

For M=1 this is immediate. Otherwise apply S <- S union (S+u) c times, followed by c applications of S <- S union (S+v). Each step increases the size by at least one unless the set is invariant under the corresponding translation. Invariance, once reached, survives any later translation-union operation because translations commute. If either series grows at every step, the bound holds. Otherwise the final set is invariant under both generators and hence, since it is nonempty, is the whole group. Repeated applications for one coefficient correspond exactly to the allowed multiples 0,...,c, not to independent uses of a digit outside its range.

## 2. Palindrome coefficients with fixed digit sum

Write n=2^a 5^b m, with gcd(m,10)=1. Put z=min(a,b), L=n-z, s=max(a,b)-z, t=max(1,s). The desired integer is 10^z P for a length-L palindrome P.

Index its mirrored digit variables by i=0,...,floor(L/2)-1, starting at the outermost pair. Their coefficients are w_i=10^i+10^(L-1-i). Transferring one unit from variable i+1 to variable i preserves the digit sum and changes P by

    D_i=w_i-w_(i+1)=9(10^(L-2-i)-10^i).

For four consecutive available variables,

    100 D_(i+2)-D_i = -81*11*101*10^i.

Define H=81 for odd L and H=891=81*11 for even L. Put h=gcd(m,H), M=m/h. Every available D_i is divisible by 81, since 10^j is 1 modulo 9 for each nonnegative j. If L is even, D_i is also divisible by 11, because L-2-i and i have the same parity. Thus h divides D_i in all cases.

We show gcd(D_i/h,D_(i+2)/h,M)=1 for groups chosen as follows: if L is odd choose any available group; if L is even require i congruent to L/2 modulo 2. Since m is coprime to 10, the displayed identity restricts common prime divisors before division by h to 3,11,101, with common valuation at most 4 at 3 and at most 1 at each of 11 and 101.

For odd L, D_i is nonzero modulo 11 because the exponents have opposite parity. It is also nonzero modulo 101 because 10 has order 4 modulo 101 and the exponent difference L-2-2i is odd. For even L with the specified alignment, L-2-2i is 2 modulo 4, so D_i is again nonzero modulo 101. The common possible prime-power factors of D_i,D_(i+2) and m are therefore contained in h. More explicitly, if a prime still divides M, then either it does not divide H (and cannot divide both coefficients), or its exponent in h is exactly its exponent in H, and division by h removes all possible common powers. This proves the claimed gcd.

## 3. Fixed digit sum forces divisibility by h

For nonnegative j, the binomial theorem gives 10^j congruent to 1+9j modulo 81. Let d_j denote the decimal digit in place j of P, and S=sum_j d_j. Symmetry gives

    2 sum_j j d_j=(L-1)S.

Hence

    P = S+9 sum_j j d_j (mod 81)
      = (1+9(L-1)/2)S (mod 81),

where division by 2 is multiplication by its inverse modulo 81. In particular any palindrome with n dividing S is divisible by gcd(m,81). If L is even, the alternating digit sum is zero, so 11 divides P. Combining the coprime factors proves h divides P.

## 4. Reserve the outer digits

For n>=128 reserve the outermost t mirrored digit variables. If s>0, fix the last t digits to the padded decimal representation of 2^s (when a>b) or 5^s (when b>a). Its length is at most s=t, because the power is less than 10^s. Its last digit is nonzero, making the reflected first digit nonzero. If s=0 choose the one-digit suffix 1. The suffix guarantees divisibility by 2^(a-z)5^(b-z), since this factor divides 10^t and the suffix integer.

Set the central digit, if present, to zero. There are R=floor(L/2)-t free mirrored variables. The estimates z+2t<=2 log_2 n (if s>0 use z+2s<=2max(a,b); otherwise use z+2<=log_2 n+2<=2log_2 n) imply

    R >= n/2-log_2 n-1/2.

Put W=M-1 and J=ceil(W/9), with J=0 if W=0. Partition W into J positive caps c_l<=9 (take consecutive caps of 9 and a final remainder if necessary). Allocate J groups of four consecutive free variables. If L is even and t has the wrong parity, start at t+1 rather than t, leaving variable t available for digit-sum adjustment. Otherwise start at t. Every group begins with the alignment in Section 2, because the starts differ by four. Denote the alignment shift by delta in {0,1}; delta=0 for odd L.

In group l at indices i,i+1,i+2,i+3, assign the baseline variables (0,c_l,0,c_l), and permit each of the two pairs to vary independently as (j,c_l-j), j=0,...,c_l. Thus the group contributes 2c_l to the sum of mirrored variables and 4c_l to the full digit sum, unchanged by subsequent variation.

We prove there is room for the groups and sufficient unallocated capacity.

### Case I: M=n

Here n=m is coprime to 10 and odd, so z=0, t=1, delta=0, and R=(n-3)/2. Since J<= (n+7)/9,

    R-4J >= (n-83)/18 >= 1   (n>=128).

The outer digit and allocated groups contribute total digit sum 2+4(n-1)=4n-2. Set one unallocated mirrored variable to 1 and all the others to zero. The full digit sum is now 4n.

### Case II: M<=n/2

These cases exhaust the possibilities because M divides n. Put U=R-4J. Using J<=(M+7)/9 gives

    U >= 5n/18-log_2 n-65/18.

In particular, for n>=128,

    9(U-1) >= (5/2)n-9log_2 n-83/2 >= n.

The final inequality follows since (3/2)x-9log_2 x-83/2 is positive at x=128 and has derivative 3/2-9/(x ln 2)>0 thereafter. Thus U>=delta, ensuring that the aligned groups actually fit, and U free variables remain outside the groups (including the skipped variable if any). They can contribute any integer from 0 to 9U to the half-digit-sum. The existing half-digit-sum is an integer because the central digit is zero. Choose the unique correction in [0,n/gcd(n,2)-1] that makes the half-digit-sum divisible by n/gcd(n,2). It is within capacity, and it can be distributed among U variables with each digit between 0 and 9. The resulting full digit sum is a multiple of n, and is positive because the leading digit is nonzero.

## 5. Finish the congruence without changing the digit sum

The fixed baseline now satisfies h|P by Section 3. Consider P/h modulo M. For each allocated group the allowed changes are exactly

    {0,D_i/h,...,c_l D_i/h}
      + {0,D_(i+2)/h,...,c_l D_(i+2)/h}.

The two increments generate Z/MZ by Section 2. Starting with {0}, the expansion lemma shows that the reachable changes fill the whole group after at most sum_l c_l=M-1 growth steps (in the lower-bound sense of Section 1). In particular we can attain the negative of the baseline residue. If M=1 the baseline already works. The chosen variations retain the digit sum and the fixed outer digits. They make hM=m divide P; the suffix guarantees the other prime factors. Thus n divides 10^z P and its digit sum is a positive multiple of n. The integer has n digits, and the appended zeros obey the original padding convention.

This proves the assertion for n>=128.

## 6. Required finite base

For 1<=n<=127, verify.py constructs exact witnesses by residue dynamic programming. For each mirrored variable (or the central digit) retain the reachable state pairs (digit sum mod n, numerical value mod n), represented as bitsets. Include the factor 10^z in all numerical coefficients, use weight 2 for a mirrored pair and weight 1 for the central digit. The first variable is restricted to 1,...,9 and the others to 0,...,9. Each transition adds the chosen digit times the two coefficients modulo n. An early stop upon reaching (0,0) is valid because unassigned variables can be set to zero. Backtracking reconstructs a witness. Independent assertions verify n-digit length, nonzero leading digit, digit-sum divisibility, numerical divisibility by Horner's rule, and palindromicity under the specified convention.

All 127 required cases pass. Combined with Sections 1–5 this proves the conjecture for every positive integer n. QED (analytic proof with exact finite computational base).

## Scope

The proof establishes existence, not an extremal formula or the stronger assertion that the digit sum can always equal n. The archive version corrects an omitted one-position alignment allowance in the discovery conversation; the original verifier already contained this adjustment. See [sources](../SOURCES.md) and [methodology](../METHODOLOGY.md).
