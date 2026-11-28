# An exponential lower bound for n-digit multiples of n with digit sum n

**Complete candidate proof with exact finite base.** AI-assisted draft, 28 November 2026; publication priority, conjecture-comment date and independent review unconfirmed.

## Statement

OEIS A084029 records, in row n, the first n positive n-digit multiples of n having digit sum n, padding the row with zeros if fewer than n exist. The associated conjecture states that the entire triangle contains exactly one zero. The sequence is associated with Amarnath Murthy and a May 2003 entry; see the source audit for access and dating limitations.

Let F(n) count all positive n-digit integers divisible by n with decimal digit sum n. We prove F(2)=1, and F(n)>=n for all positive integers n other than 2. Thus the sole zero is the second entry in row 2. More strongly, for n>=24, with k=max(v_2(n),v_5(n)), L=floor((n-1-k)/2), and t=ceil((n-1)/9), we prove

    F(n) >= binom(L,t) >= 2^((n-1)/9).

## 1. Construction

Write n=2^a 5^b m, with gcd(m,10)=1; put k=max(a,b), g=gcd(m,9), and M=m/g. Reserve the leading digit as 1, reserve k trailing zeros, and partition the remaining n-1-k positions into L consecutive disjoint pairs, with any one leftover position set to zero.

Choose an arbitrary subset of t active pairs. Assign positive sums s_1,...,s_t, each at most 9, totaling n-1; this is possible since t=ceil((n-1)/9) and t<=n-1 (for n>=24). For example take t-1 sums equal to 9 and the remaining sum equal to n-1-9(t-1). Set every inactive pair to 00. In the i-th active pair permit exactly the digit pairs

    (j,s_i-j),  j=0,...,s_i.

Every number constructed has exactly n digits, digit sum n, and is divisible by 2^a 5^b. Also each is divisible by g, because g divides both 9 and n and the value is congruent to its digit sum modulo 9.

## 2. Modular coverage

Let N0 be the number with every active pair set to (0,s_i). Increasing the first digit of the i-th active pair by one and decreasing the second by one changes the integer by 9*10^e_i, where e_i is the exponent of the place occupied by the less significant digit. After dividing by g, the increment w_i=(9/g)*10^e_i is a unit modulo M. This follows from gcd(9/g,m/g)=1 and gcd(m,10)=1.

If M=1 the desired divisibility already holds. Otherwise, for any nonempty proper subset S of Z/MZ and any unit w, the set S union (S+w) has strictly larger cardinality than S. Indeed, equality would mean S=S+w, and repeated translations by the generator w would fill the group starting from any element of S.

Starting from {0}, apply the update S <- S union (S+w_i) exactly s_i times for the i-th active pair. These repeated updates are precisely addition of the choices 0,w_i,...,s_i*w_i; repetitions correspond to the digit parameter j in the displayed construction, not to independent uses of a digit position. The total number of updates is n-1>=M-1. Thus the reachable set is the entire group, and in particular contains the residue -N0/g mod M. Select digit parameters attaining that residue. The resulting integer is divisible by m and by 2^a 5^b, hence by n.

This produces at least one valid integer for each choice of active subset, and distinct subsets cannot produce the same decimal string, because an active pair has strictly positive digit sum whereas an inactive one has sum zero. Therefore F(n)>=binom(L,t) whenever t<=L.

## 3. Uniform bounds for n>=24

We have k<=log_2 n<=n/4 for n>=24. For the latter inequality, the function x/4-log_2 x is increasing on x>=24 and is positive at 24. Since n-1-k is an integer,

    L >= (n-k)/2 - 1 >= 3n/8 - 1 >= n/3.

Also t=ceil((n-1)/9)<= (n+7)/9 and t>=2. For n>=24,

    2t <= 2(n+7)/9 <= n/3 <= L.

In particular t<=L-2. The binomial coefficients increase to the middle (and are symmetric), giving

    F(n) >= binom(L,t) >= binom(L,2)
         >= n(n-3)/18 >= n.

For the stronger exponential lower bound, each factor in the following product is at least two because L>=2t:

    binom(L,t) = product_{i=0}^{t-1} (L-i)/(t-i)
               >= 2^t >= 2^((n-1)/9).

This completes the proof for all n>=24.

## 4. Required exact finite base

For 1<=n<=23 use a dynamic program D_i(s,r) counting decimal strings of length i, starting with a nonzero digit, with digit sum s and residue r modulo n. Initialize D_0(0,0)=1 and all other entries zero. For each permissible next digit d (1 through 9 for the first digit, 0 through 9 thereafter; exclude sums greater than n), update

    D_(i+1)(s+d,(10r+d) mod n) += D_i(s,r).

By induction on i, each string contributes exactly once and only to its correct state. Thus D_n(n,0)=F(n). The verifier uses arbitrary-precision integers and produces these exact results:

| n | F(n) |
|---:|---:|
|1|1|
|2|1|
|3|6|
|4|7|
|5|35|
|6|166|
|7|133|
|8|701|
|9|12870|
|10|24309|
|11|2992|
|12|274855|
|13|207875|
|14|985052|
|15|20516211|
|16|18213067|
|17|35273025|
|18|1545209135|
|19|475911975|
|20|11568966142|
|21|19594422374|
|22|42555461884|
|23|90893867452|

For n=2 the sole qualifying integer is 20 (the only other two-digit positive integer of digit sum 2 is 11, which is odd). All other finite counts are at least n. Combining the exact finite base with Sections 1–3 proves that the original triangle contains exactly one zero. QED (analytic proof with finite computational base).

## Scope

The exponential bound counts qualifying integers, not entries of the truncated OEIS triangle. It is not a formula for the exact number F(n). The finite base is required by this proof as written. Additional parameter checks are supplemental. See [sources](../SOURCES.md) and [methodology](../METHODOLOGY.md).
